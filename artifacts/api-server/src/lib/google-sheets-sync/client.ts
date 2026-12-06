import { createSign } from "node:crypto";
import { columns, dataSheets, firstDataRow, type CellValue, type DataSheet } from "./rows";
import { quoteSheet, workbookMarker, workbookRequests, worksheetTitles, writeRowRequest, type Worksheet } from "./workbook";

const tokenUrl = "https://oauth2.googleapis.com/token";
const sheetsScope = "https://www.googleapis.com/auth/spreadsheets";
const requestTimeoutMs = 12_000;

export function configuredSpreadsheetId(value: string | undefined): string | undefined {
  const id = value?.trim();
  return id && /^[A-Za-z0-9_-]+$/.test(id) ? id : undefined;
}

type FailureCode = "credentials" | "google_network" | "google_auth" | "google_api" |
  "destination_layout" | "destination_row_occupied" | "source_missing" | "unsupported_event" | "database";

export class SyncFailure extends Error {
  constructor(readonly code: FailureCode, readonly status?: number, readonly retryAfterMs?: number) {
    super(code);
  }
}

export interface SheetsAdapter {
  prepare(): Promise<void>;
  containsId(sheet: DataSheet, id: string): Promise<boolean>;
  writeRow(sheet: DataSheet, row: number, values: readonly CellValue[]): Promise<void>;
}

type SheetsMetadata = {
  sheets?: { properties: Worksheet }[];
  developerMetadata?: { metadataKey: string; metadataValue: string }[];
};

function retryAfter(value: string | null): number | undefined {
  if (!value) return undefined;
  const seconds = Number(value);
  if (Number.isFinite(seconds) && seconds >= 0) return Math.min(seconds, 31_536_000) * 1000;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? Math.max(0, timestamp - Date.now()) : undefined;
}

function serviceAccount(value: string | undefined): { email: string; privateKey: string } {
  try {
    const account = JSON.parse(value ?? "");
    if (account.type === "service_account" && typeof account.client_email === "string" &&
        account.client_email.endsWith(".gserviceaccount.com") && typeof account.private_key === "string") {
      return { email: account.client_email, privateKey: account.private_key };
    }
  } catch {
    // A parse error can contain credential excerpts.
  }
  throw new SyncFailure("credentials");
}

function columnLetter(width: number): string {
  let letter = "";
  for (let index = width; index > 0; index = Math.floor((index - 1) / 26)) {
    letter = String.fromCharCode(65 + (index - 1) % 26) + letter;
  }
  return letter;
}

export class GoogleSheetsAdapter implements SheetsAdapter {
  private accessToken?: { value: string; expiresAt: number };
  private sheets?: Map<string, Worksheet>;
  private readonly apiUrl: string;

  constructor(
    spreadsheetId: string,
    private readonly credentialJson: () => string | undefined,
    private readonly request: typeof fetch = fetch,
  ) {
    this.apiUrl = "https://sheets.googleapis.com/v4/spreadsheets/" + encodeURIComponent(spreadsheetId);
  }

  private async send<T>(url: string, init: RequestInit, kind: "google_auth" | "google_api"): Promise<T> {
    try {
      const response = await this.request(url, {
        ...init,
        signal: AbortSignal.timeout(requestTimeoutMs),
        redirect: "error",
      });
      if (!response.ok) {
        // Google error bodies can include ranges, identifiers, or rejected input.
        await response.body?.cancel().catch(() => undefined);
        throw new SyncFailure(kind, response.status, retryAfter(response.headers.get("retry-after")));
      }
      return await response.json() as T;
    } catch (error) {
      if (error instanceof SyncFailure) throw error;
      throw new SyncFailure("google_network");
    }
  }

  private async token(): Promise<string> {
    if (this.accessToken && Date.now() < this.accessToken.expiresAt - 60_000) return this.accessToken.value;
    const account = serviceAccount(this.credentialJson());
    const issuedAt = Math.floor(Date.now() / 1000);
    const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
    const unsigned = encode({ alg: "RS256", typ: "JWT" }) + "." + encode({
      iss: account.email, scope: sheetsScope, aud: tokenUrl, iat: issuedAt, exp: issuedAt + 3600,
    });
    let signature: string;
    try {
      signature = createSign("RSA-SHA256").update(unsigned).sign(account.privateKey, "base64url");
    } catch {
      throw new SyncFailure("credentials");
    }
    const result = await this.send<{ access_token?: string; expires_in?: number }>(tokenUrl, {
      method: "POST",
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: unsigned + "." + signature,
      }),
    }, "google_auth");
    if (!result.access_token || typeof result.expires_in !== "number" || !Number.isFinite(result.expires_in)) {
      throw new SyncFailure("google_auth");
    }
    this.accessToken = { value: result.access_token, expiresAt: issuedAt * 1000 + result.expires_in * 1000 };
    return this.accessToken.value;
  }

  private async api<T>(path: string, body?: unknown): Promise<T> {
    const token = await this.token();
    try {
      return await this.send<T>(this.apiUrl + path, {
        method: body === undefined ? "GET" : "POST",
        headers: {
          authorization: "Bearer " + token,
          ...(body === undefined ? {} : { "content-type": "application/json" }),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      }, "google_api");
    } catch (error) {
      if (error instanceof SyncFailure && error.status === 401) this.accessToken = undefined;
      throw error;
    }
  }

  private async metadata(): Promise<SheetsMetadata> {
    const fields = "developerMetadata(metadataKey,metadataValue),sheets(properties(sheetId,title,sheetType,gridProperties(rowCount,columnCount)))";
    return this.api("?" + new URLSearchParams({ fields }));
  }

  private async values(range: string, render: "FORMULA" | "UNFORMATTED_VALUE" = "UNFORMATTED_VALUE") {
    const payload = await this.api<{ values?: unknown[][] }>(
      "/values/" + encodeURIComponent(range) + "?" + new URLSearchParams({ valueRenderOption: render }),
    );
    return payload.values ?? [];
  }

  private async configure(metadata: SheetsMetadata): Promise<boolean> {
    const marker = metadata.developerMetadata?.find(({ metadataKey }) => metadataKey === workbookMarker.metadataKey);
    if (!marker) return false;
    const sheets = new Map(metadata.sheets?.map(({ properties }) => [properties.title, properties]));
    if (marker.metadataValue !== workbookMarker.metadataValue || sheets.get("Overview")?.sheetType !== "GRID" ||
        dataSheets.some((title) => {
          const sheet = sheets.get(title);
          return sheet?.sheetType !== "GRID" || !sheet.gridProperties ||
            sheet.gridProperties.columnCount < columns[title].length;
        })) {
      throw new SyncFailure("destination_layout");
    }
    const query = new URLSearchParams({ valueRenderOption: "FORMULA" });
    for (const title of dataSheets) {
      query.append("ranges", quoteSheet(title) + "!A2:" + columnLetter(columns[title].length) + "2");
    }
    const { valueRanges } = await this.api<{ valueRanges?: { values?: unknown[][] }[] }>("/values:batchGet?" + query);
    if (!valueRanges || valueRanges.length !== dataSheets.length || dataSheets.some((title, index) =>
      columns[title].some((column, position) => valueRanges[index]?.values?.[0]?.[position] !== column.title))) {
      throw new SyncFailure("destination_layout");
    }
    this.sheets = sheets;
    return true;
  }

  private async initialize(existing: SheetsMetadata): Promise<void> {
    const worksheets = existing.sheets?.map(({ properties }) => properties) ?? [];
    const blankTabs = new Map<typeof worksheetTitles[number], Worksheet>();
    const defaultSheet = worksheets.find((sheet) => sheet.title === "Sheet1") ??
      (worksheets.length === 1 && !worksheetTitles.some((title) => title === worksheets[0]?.title) ? worksheets[0] : undefined);
    for (const title of worksheetTitles) {
      const namedTab = worksheets.find((sheet) => sheet.title === title);
      const candidate = namedTab ?? (title === "Overview" ? defaultSheet : undefined);
      if (!candidate) continue;
      if (candidate.sheetType !== "GRID" || !candidate.gridProperties ||
          (await this.values(quoteSheet(candidate.title), "FORMULA")).some((row) => row.length > 0)) {
        // On a partially laid-out workbook an unrelated default sheet may belong to the owner.
        if (!namedTab && worksheets.length > 1) continue;
        throw new SyncFailure("destination_layout");
      }
      blankTabs.set(title, candidate);
    }
    // A single atomic batch has no delete request and only writes to new or verified-empty tabs.
    await this.api(":batchUpdate", { requests: workbookRequests(worksheets, blankTabs) });
  }

  async prepare(): Promise<void> {
    if (this.sheets) return;
    const existing = await this.metadata();
    if (await this.configure(existing)) return;
    try {
      await this.initialize(existing);
    } catch (error) {
      // A second initializer may have won the race, or Google may have committed a timed-out batch.
      const latest = await this.metadata();
      if (await this.configure(latest)) return;
      throw error;
    }
    if (!await this.configure(await this.metadata())) throw new SyncFailure("destination_layout");
  }

  async containsId(sheet: DataSheet, id: string): Promise<boolean> {
    const ids = await this.values(quoteSheet(sheet) + "!A" + firstDataRow + ":A");
    return ids.some(([value]) => value === id);
  }

  async writeRow(sheet: DataSheet, row: number, values: readonly CellValue[]): Promise<void> {
    if (row < firstDataRow || values.length !== columns[sheet].length) throw new SyncFailure("destination_layout");
    let target = this.sheets?.get(sheet);
    if (!target?.gridProperties || row > target.gridProperties.rowCount) {
      if (!await this.configure(await this.metadata())) throw new SyncFailure("destination_layout");
      target = this.sheets?.get(sheet);
    }
    if (!target?.gridProperties) throw new SyncFailure("destination_layout");

    const requests: Record<string, unknown>[] = [];
    const { rowCount } = target.gridProperties;
    if (row <= rowCount) {
      const last = columnLetter(values.length);
      const [present] = await this.values(quoteSheet(sheet) + "!A" + row + ":" + last + row, "FORMULA");
      if (present?.[0] === values[0]) return;
      if (present?.some((entry) => entry != null && entry !== "")) throw new SyncFailure("destination_row_occupied");
    } else {
      const length = Math.max(row - rowCount, 250);
      requests.push({ appendDimension: { sheetId: target.sheetId, dimension: "ROWS", length } });
    }
    requests.push(writeRowRequest(target.sheetId, sheet, row, values));
    await this.api(":batchUpdate", { requests });
    if (row > rowCount) this.sheets = undefined;
  }
}
