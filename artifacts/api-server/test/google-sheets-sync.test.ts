import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { generateKeyPairSync, randomUUID, verify } from "node:crypto";
import type { AddressInfo } from "node:net";
import { test } from "node:test";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";
import * as XLSX from "xlsx";
import { GoogleSheetsAdapter, SyncFailure, type SheetsAdapter } from "../src/lib/google-sheets-sync/client";
import { RegistrationSheetSync } from "../src/lib/google-sheets-sync/queue";
import { columns, type CellValue, type DataSheet, dataSheets } from "../src/lib/google-sheets-sync/rows";
import { workbookMarker, type Worksheet } from "../src/lib/google-sheets-sync/workbook";

const mongoPort = Number(process.env["GOOGLE_SHEETS_TEST_MONGO_PORT"] ?? 27017);
assert.ok(Number.isInteger(mongoPort) && mongoPort > 0 && mongoPort <= 65_535);
const localUri = `mongodb://127.0.0.1:${mongoPort}/?directConnection=true`;
const fakeId = "mock-dps-sheets";
const submittedAt = new Date();
const cutoff = new Date(submittedAt.getTime() - 30_000);
const silent = () => undefined;
const participant = {
  name: "Synthetic Sheets QA",
  email: "synthetic@example.invalid",
  emailId: "alternate@example.invalid",
  phone: "+91 000 123 4567",
  age: 16,
  munExperience: "Synthetic practice conference",
  institutionCategory: "School (Class 7–12)",
  college: "Synthetic QA School",
  accommodation: "No",
  preferences: ["UNSC", "UNHRC", "ECOSOC"].map((committee) => ({
    committee,
    portfolios: [1, 2, 3].map((choice) => committee + " synthetic " + choice),
  })),
};
const contact = { name: "Synthetic Contact", email: "contact@example.invalid", message: "=Synthetic message for local QA." };

class MockSheets implements SheetsAdapter {
  readonly rows = new Map<DataSheet, Map<number, readonly CellValue[]>>();
  containsChecks = 0;
  failBefore?: SyncFailure;
  loseResponse = false;

  async prepare() {}
  async containsId(sheet: DataSheet, id: string) {
    this.containsChecks++;
    return [...(this.rows.get(sheet)?.values() ?? [])].some((row) => row[0] === id);
  }
  async writeRow(sheet: DataSheet, index: number, row: readonly CellValue[]) {
    if (this.failBefore) {
      const failure = this.failBefore;
      this.failBefore = undefined;
      throw failure;
    }
    const records = this.rows.get(sheet) ?? new Map();
    this.rows.set(sheet, records);
    assert.ok(!records.has(index) || records.get(index)?.[0] === row[0], "A row can only be reused by its own job");
    records.set(index, row);
    if (this.loseResponse) {
      this.loseResponse = false;
      throw new SyncFailure("google_network");
    }
  }
}

async function restartWorker(dbName: string, clockMs: number) {
  assert.match(dbName, /^sheets_qa_[a-f0-9]+$/);
  const client = new mongoose.mongo.MongoClient(localUri, { serverSelectionTimeoutMS: 3000 });
  try {
    const sheets = new MockSheets();
    const worker = new RegistrationSheetSync(client.db(dbName), fakeId, new Date(), sheets, silent, () => new Date(clockMs));
    await worker.runOnce();
    assert.equal(sheets.rows.get("Contacts")?.size, 1);
  } finally {
    await client.close();
  }
}

if (process.argv[2] === "--restart-worker") {
  void restartWorker(process.argv[3] ?? "", Number(process.argv[4])).catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
} else {
  test("actual API and loopback MongoDB with a mocked Sheets worker", async (t) => {
    process.env["NODE_ENV"] = "test";
    process.env["MONGODB_URI"] = localUri;
    process.env["ADMIN_PASSWORD"] = randomUUID();
    process.env["SESSION_SECRET"] = randomUUID();
    process.env["GOOGLE_SHEETS_SYNC_ENABLED"] = "true";
    process.env["GOOGLE_SPREADSHEET_ID"] = fakeId;
    delete process.env["GOOGLE_SERVICE_ACCOUNT_JSON"];
    process.env["LOG_LEVEL"] = "silent";
    const dbName = "sheets_qa_" + randomUUID().replaceAll("-", "");
    const { databaseConfig } = await import("../src/lib/database-config");
    Object.assign(databaseConfig, { dbName });
    const sessionStores: MongoStore[] = [];
    const create = MongoStore.create;
    MongoStore.create = (...args) => {
      const store = create(...args);
      sessionStores.push(store);
      return store;
    };
    t.after(async () => {
      MongoStore.create = create;
      await Promise.all(sessionStores.map((store) => store.close()));
      await mongoose.connection.db?.dropDatabase();
      await mongoose.disconnect();
    });

    // The production entry point is deliberately bypassed in tests. All sheet calls go to a mock.
    const { default: app } = await import("../src/app");
    const { connectMongoDB } = await import("../src/lib/mongodb");
    const { startGoogleSheetsSync } = await import("../src/lib/google-sheets-sync/runtime");
    startGoogleSheetsSync(app);
    assert.equal(app.locals["googleSheetsSync"], undefined);
    process.env["NODE_ENV"] = "production";
    startGoogleSheetsSync(app);
    assert.equal(app.locals["googleSheetsSync"], undefined, "A loopback database may not activate the real Google client");
    process.env["NODE_ENV"] = "test";
    await connectMongoDB();
    const db = mongoose.connection.db!;
    const jobs = db.collection("google_sheets_sync_jobs");
    const registrations = db.collection("registrations");
    const contacts = db.collection("contacts");
    const sheets = new MockSheets();
    let now = new Date();
    const clock = () => now;
    let worker = new RegistrationSheetSync(db, fakeId, cutoff, sheets, silent, clock);
    app.locals["googleSheetsSync"] = worker;

    const server = app.listen(0, "127.0.0.1");
    await new Promise<void>((resolve) => server.once("listening", resolve));
    t.after(() => { server.closeAllConnections(); server.close(); });
    const base = "http://127.0.0.1:" + (server.address() as AddressInfo).port + "/api";
    const post = (path: string, body: unknown) => fetch(base + path, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });

    await t.test("closed Forum submissions and unauthenticated admin reads stay blocked", async () => {
      for (const event of ["intramun", "synthesis", "policyx"]) {
        assert.equal((await post("/register/forum/" + event, {})).status, 403);
      }
      assert.equal((await post("/register", { event: "intramun-2026" })).status, 403);
      assert.equal((await fetch(base + "/registrations")).status, 401);
      assert.equal((await fetch(base + "/contacts")).status, 401);
      assert.equal(await registrations.countDocuments(), 0);
      assert.equal(await jobs.countDocuments(), 0);
    });

    let firstId: string;
    let duplicateId: string;
    await t.test("a Google outage preserves submissions, jobs, distinct IDs, and Google retry guidance", async () => {
      sheets.failBefore = new SyncFailure("google_api", 429, 75_000);
      const first = await post("/register/future-mun", participant);
      assert.equal(first.status, 201);
      firstId = (await first.json()).id;
      assert.equal(await registrations.countDocuments(), 1);
      const waiting = await jobs.findOne({ sourceCollection: "registrations" });
      assert.ok(waiting);
      assert.equal(waiting.status, "pending");
      assert.equal(waiting.sourceId.toHexString(), firstId);
      now = new Date(now.getTime() + 100);
      await worker.runOnce();
      const retry = await jobs.findOne({ _id: waiting._id });
      assert.ok(retry);
      assert.equal(retry.status, "retry");
      assert.equal(retry.attempts, 1);
      assert.deepEqual(retry.lastError, { code: "google_api", status: 429 });
      assert.equal(retry.nextAttemptAt.getTime() - now.getTime(), 75_000);
      const duplicate = await post("/register/future-mun", participant);
      assert.equal(duplicate.status, 201);
      duplicateId = (await duplicate.json()).id;
      assert.notEqual(duplicateId, firstId);
      await worker.runOnce();
      assert.equal(sheets.rows.size, 0, "No worker may ignore the provider's shared retry window");
      now = new Date(now.getTime() + 76_000);
    });

    await t.test("outage recovery, technical retries, and all nine portfolio preferences", async () => {
      sheets.loseResponse = true;
      await worker.runOnce();
      await worker.runOnce();
      assert.equal(sheets.rows.get("Future MUN")?.size, 2);
      now = new Date(now.getTime() + 15_000);
      await worker.runOnce();
      assert.equal(sheets.rows.get("Future MUN")?.size, 2);
      assert.ok(sheets.containsChecks >= 2);
      assert.equal(await jobs.countDocuments({ status: "synced" }), 2);

      for (const id of [firstId!, duplicateId!]) {
        const row = [...sheets.rows.get("Future MUN")!.values()].find(([key]) => key === id)!;
        const fields = Object.fromEntries(columns["Future MUN"].map(({ title }, index) => [title, row[index]]));
        assert.equal(fields["Email"], participant.email);
        assert.equal(fields["Email ID"], participant.emailId);
        assert.equal(fields["Contact Number"], participant.phone);
        assert.equal(fields["Accommodation"], participant.accommodation);
        for (const [index, preference] of participant.preferences.entries()) {
          assert.equal(fields["Committee Preference " + (index + 1)], preference.committee);
          for (const [rank, value] of preference.portfolios.entries()) {
            assert.equal(fields["Committee " + (index + 1) + " Portfolio " + (rank + 1)], value);
          }
        }
      }
    });

    await t.test("contacts still succeed if enqueue fails, with recovery after a process restart", async () => {
      const original = worker.enqueue.bind(worker);
      worker.enqueue = async () => { throw new Error("simulated unavailable queue"); };
      try {
        assert.equal((await post("/contact", contact)).status, 201);
      } finally {
        worker.enqueue = original;
      }
      assert.equal(await contacts.countDocuments(), 1);
      assert.equal(await jobs.countDocuments({ sourceCollection: "contacts" }), 0);
      const old = new Date(cutoff.getTime() - 60_000);
      const historyId = mongoose.mongo.ObjectId.createFromTime(Math.floor(old.getTime() / 1000));
      await registrations.insertOne({ _id: historyId, event: "future-mun", submittedAt: old });
      await contacts.insertOne({ ...contact, submittedAt: old });
      worker = new RegistrationSheetSync(db, fakeId, new Date(), sheets, silent, clock);
      app.locals["googleSheetsSync"] = worker;
      await worker.reconcile();
      assert.equal(await jobs.countDocuments({ sourceId: historyId }), 0);
      assert.equal(await jobs.countDocuments({ sourceCollection: "contacts", status: "pending" }), 1);
      execFileSync(process.execPath, [__filename, "--restart-worker", dbName, String(now.getTime())], {
        timeout: 10_000, env: { ...process.env, NODE_TEST_CONTEXT: "" },
      });
      assert.equal(await jobs.countDocuments({ sourceCollection: "contacts", status: "synced" }), 1);
    });

    await t.test("Forum and contact schemas map to their tabs, without reopening the Forum", async () => {
      const teammate = { name: "Synthetic Teammate", email: "teammate@example.invalid", phone: "001 2345678", classSection: "QA", rollNumber: "007" };
      const examples = [
        { event: "IntraMUN 2026", sheet: "IntraMUN", fields: { munExperience: "QA text", committeePreferences: ["AIPPM"], portfolioPreferences: [{ committee: "AIPPM", portfolios: ["QA-1", "QA-2", "QA-3"] }] } },
        { event: "Synthesis 2026", sheet: "Synthesis", fields: { synthesisFormat: "both", teammate } },
        { event: "Policy X 2026", sheet: "PolicyX", fields: { participant2: teammate, institutionPreference: "DRDO", institutionPreference1: "DRDO", institutionPreference2: "RBI" } },
      ] as const;
      for (const sample of examples) {
        await registrations.insertOne({ ...teammate, ...sample.fields, event: sample.event, submittedAt: new Date() });
      }
      const pipeline = new RegistrationSheetSync(db, fakeId, new Date(), sheets, silent, clock);
      await pipeline.reconcile();
      for (const _sample of examples) await pipeline.runOnce();
      for (const { sheet } of examples) {
        const [row] = sheets.rows.get(sheet)!.values();
        assert.equal(row!.length, columns[sheet].length);
      }
      assert.ok([...sheets.rows.get("IntraMUN")!.values()][0]!.includes("QA text"));
      assert.ok([...sheets.rows.get("Synthesis")!.values()][0]!.includes("001 2345678"));
      assert.ok([...sheets.rows.get("PolicyX")!.values()][0]!.includes("RBI"));
      sheets.failBefore = new SyncFailure("google_api", 503);
      assert.equal((await post("/contact", contact)).status, 201);
      await pipeline.runOnce();
      assert.equal(await jobs.countDocuments({ sourceCollection: "contacts", status: "retry" }), 1);
      now = new Date(now.getTime() + 7000);
      await Promise.all([pipeline.runOnce(), worker.runOnce()]);
      assert.equal(sheets.rows.get("Contacts")?.size, 1);
      const [contactRow] = sheets.rows.get("Contacts")!.values();
      assert.equal(contactRow![4], contact.message);
    });

    await t.test("an initialized queue remains bound to its original destination", async () => {
      const other = new RegistrationSheetSync(db, "another-mock-destination", cutoff, sheets, silent, clock);
      await assert.rejects(other.runOnce(), { code: "destination_layout" });
    });

    await t.test("an expired lease and late write converge on the same reserved row", { timeout: 5000 }, async () => {
      const before = sheets.rows.get("Contacts")!.size;
      let writeStarted!: () => void;
      let allowLateWrite!: () => void;
      const entered = new Promise<void>((resolve) => { writeStarted = resolve; });
      const blocked = new Promise<void>((resolve) => { allowLateWrite = resolve; });
      const delayed: SheetsAdapter = {
        prepare: () => sheets.prepare(),
        containsId: (name, id) => sheets.containsId(name, id),
        async writeRow(name, row, values) {
          writeStarted();
          await blocked;
          await sheets.writeRow(name, row, values);
        },
      };
      const first = new RegistrationSheetSync(db, fakeId, cutoff, delayed, silent, clock);
      assert.equal((await post("/contact", contact)).status, 201);
      const late = first.runOnce();
      try {
        await entered;
        now = new Date(now.getTime() + 91_000);
        await worker.runOnce();
      } finally {
        allowLateWrite();
        await late;
      }
      assert.equal(sheets.rows.get("Contacts")?.size, before + 1);
      assert.equal(await jobs.countDocuments({ sourceCollection: "contacts", status: "synced", attempts: 2 }), 2);
    });

    await t.test("existing Admin sessions, counts, protected records, and all XLSX exports", async () => {
      const authorized = await post("/admin/login", { password: process.env["ADMIN_PASSWORD"] });
      assert.equal(authorized.status, 200);
      const cookie = authorized.headers.get("set-cookie")?.split(";")[0];
      assert.ok(cookie);
      const request = (path: string) => fetch(base + path, { headers: { cookie } });
      assert.equal((await (await request("/admin/me")).json()).authenticated, true);
      assert.equal((await (await request("/registrations/stats")).json()).total, await registrations.countDocuments());
      assert.equal((await (await request("/contacts")).json()).contacts.length, await contacts.countDocuments());
      for (const event of ["intramun", "synthesis", "policyx", "futuremun", "overview", "contacts"]) {
        const path = event === "contacts" ? "/contacts/export" : "/registrations/export?event=" + event;
        const response = await request(path);
        assert.equal(response.status, 200);
        assert.equal(XLSX.read(Buffer.from(await response.arrayBuffer())).SheetNames.length, 1);
      }
      const logout = await fetch(base + "/admin/logout", { method: "POST", headers: { cookie } });
      assert.equal(logout.status, 200);
      assert.equal((await request("/registrations")).status, 401);
    });
  });

  test("Google v4 request contract, atomic formatting, live formula references, and RAW cell types", async () => {
    const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
    const keyJson = JSON.stringify({
      type: "service_account",
      client_email: "mock@synthetic.iam.gserviceaccount.com",
      private_key: privateKey.export({ type: "pkcs8", format: "pem" }),
    });
    const defaultSheet: Worksheet = {
      sheetId: 0, title: "Sheet1", sheetType: "GRID", gridProperties: { rowCount: 1000, columnCount: 26 },
    };
    let metadata = { sheets: [{ properties: defaultSheet }], developerMetadata: [] as typeof workbookMarker[] };
    const grids = new Map<number, Map<number, any[]>>();
    const setup: Record<string, any>[] = [];
    let loseSetupResponse = false;
    let tokenCalls = 0;
    const readValues = (range: string) => {
      const [, title, row, through, endRow] = /^'([^']+)'(?:!A(\d+):([A-Z]+)(\d+)?)?$/.exec(range) ?? [];
      const sheet = metadata.sheets.find(({ properties }) => properties.title === title)?.properties;
      const grid = sheet && grids.get(sheet.sheetId);
      if (!grid) return [];
      const start = row ? Number(row) - 1 : 0;
      const matching = !row || (through === "A" && !endRow)
        ? [...grid.entries()].filter(([index]) => index >= start)
        : [[start, grid.get(start) ?? []] as const];
      return matching.map(([, cells]) => cells.map((cell) =>
        cell.userEnteredValue?.stringValue ?? cell.userEnteredValue?.numberValue ?? cell.userEnteredValue?.formulaValue ?? "",
      ));
    };
    const request: typeof fetch = async (input, init) => {
      const url = new URL(String(input));
      if (url.hostname === "oauth2.googleapis.com") {
        tokenCalls++;
        const [header, claims, signature] = (init?.body as URLSearchParams).get("assertion")!.split(".");
        assert.ok(verify("RSA-SHA256", Buffer.from(header + "." + claims), publicKey, Buffer.from(signature!, "base64url")));
        assert.equal(JSON.parse(Buffer.from(claims!, "base64url").toString()).scope, "https://www.googleapis.com/auth/spreadsheets");
        return Response.json({ access_token: "mock-token", expires_in: 3600 });
      }
      assert.equal(url.hostname, "sheets.googleapis.com");
      assert.match(url.pathname, /^\/v4\/spreadsheets\/mock-dps-sheets(?:|\/|:)/);
      assert.equal((init?.headers as Record<string, string>)["authorization"], "Bearer mock-token");
      if (url.pathname.endsWith(":batchUpdate")) {
        const requests: Record<string, any>[] = JSON.parse(String(init?.body)).requests;
        if (requests.some((entry) => entry.createDeveloperMetadata)) {
          assert.equal(metadata.developerMetadata.length, 0, "A repeated initialization batch may not add another marker");
          setup.push(...requests);
          metadata.developerMetadata = [workbookMarker];
          for (const entry of requests) {
            if (entry.addSheet) metadata.sheets.push({ properties: { ...entry.addSheet.properties, sheetType: "GRID" } });
            if (entry.updateSheetProperties) {
              const props = entry.updateSheetProperties.properties;
              const stored = metadata.sheets.find(({ properties }) => properties.sheetId === props.sheetId)!;
              stored.properties = { ...stored.properties, ...props };
            }
          }
        }
        for (const entry of requests) {
          if (!entry.updateCells) continue;
          const { start, rows } = entry.updateCells;
          const grid = grids.get(start.sheetId) ?? new Map();
          grids.set(start.sheetId, grid);
          rows.forEach(({ values }: { values: any[] }, index: number) => grid.set(start.rowIndex + index, values));
        }
        if (loseSetupResponse && requests.some((entry) => entry.createDeveloperMetadata)) {
          loseSetupResponse = false;
          throw Error("synthetic timeout after commit");
        }
        return Response.json({});
      }
      if (url.pathname.endsWith("/values:batchGet")) {
        return Response.json({ valueRanges: url.searchParams.getAll("ranges").map((range) => ({ values: readValues(range) })) });
      }
      if (url.pathname.includes("/values/")) {
        return Response.json({ values: readValues(decodeURIComponent(url.pathname.split("/values/")[1]!)) });
      }
      return Response.json(metadata);
    };
    const adapter = new GoogleSheetsAdapter(fakeId, () => keyJson, request);
    await adapter.prepare();
    assert.deepEqual(metadata.sheets.map(({ properties }) => properties.title), ["Overview", ...dataSheets]);
    assert.equal(setup.filter((entry) => entry.setBasicFilter).length, 5);
    assert.equal(setup.filter((entry) => entry.addChart).length, 1);
    assert.equal(setup.filter((entry) => entry.addSheet?.properties.gridProperties.frozenRowCount === 2).length, 5);
    const overview = grids.get(0)!;
    const evaluateCount = (formula: string) => {
      const [, tab] = /^=COUNTA\('([^']+)'!A3:A\)$/.exec(formula) ?? [];
      const sheet = metadata.sheets.find(({ properties }) => properties.title === tab)!.properties;
      return [...grids.get(sheet.sheetId)!].filter(([index, cells]) => index >= 2 && cells[0]?.userEnteredValue?.stringValue).length;
    };
    const futureCount = overview.get(10)![1].userEnteredValue.formulaValue;
    assert.equal(overview.get(4)![0].userEnteredValue.formulaValue, "=SUM(B8:B11)");
    assert.equal(evaluateCount(futureCount), 0);
    const values = columns["Future MUN"].map(({ kind }, index) => kind === "datetime" ? 46000.25 :
      index === 0 ? "synthetic-id" : index === 4 ? "001 2345678" : "=Never executed");
    await adapter.writeRow("Future MUN", 3, values);
    await adapter.writeRow("Future MUN", 3, values);
    await assert.rejects(adapter.writeRow("Future MUN", 3, ["other-id", ...values.slice(1)]), { code: "destination_row_occupied" });
    assert.equal(evaluateCount(futureCount), 1);
    assert.equal(await adapter.containsId("Future MUN", "synthetic-id"), true);
    const future = metadata.sheets.find(({ properties }) => properties.title === "Future MUN")!;
    const row = grids.get(future.properties.sheetId)!.get(2)!;
    assert.deepEqual(row[2].userEnteredValue, { stringValue: "=Never executed" });
    assert.deepEqual(row[4].userEnteredValue, { stringValue: "001 2345678" });
    assert.equal(row[4].userEnteredFormat.numberFormat.type, "TEXT");
    assert.equal(row[1].userEnteredFormat.numberFormat.type, "DATE_TIME");
    const another = new GoogleSheetsAdapter(fakeId, () => keyJson, request);
    await another.prepare();
    assert.equal(tokenCalls, 2);
    assert.equal(evaluateCount(futureCount), 1);
    assert.equal(setup.filter((entry) => entry.addChart).length, 1);

    const data = JSON.stringify(grids.get(future.properties.sheetId)!.get(2));
    grids.get(future.properties.sheetId)!.get(1)![4].userEnteredValue.stringValue = "Unexpected header";
    await assert.rejects(new GoogleSheetsAdapter(fakeId, () => keyJson, request).prepare(), { code: "destination_layout" });
    assert.equal(JSON.stringify(grids.get(future.properties.sheetId)!.get(2)), data);

    // An unmarked workbook with a partially staged layout must preserve existing records.
    metadata = {
      sheets: [
        { properties: { ...defaultSheet, title: "Contacts" } },
        { properties: { ...defaultSheet, title: "IntraMUN", sheetId: 11000 } },
        { properties: { ...defaultSheet, sheetId: 9 } },
      ],
      developerMetadata: [],
    };
    grids.clear();
    const existingRows = new Map([[2, [{ userEnteredValue: { stringValue: "existing-record" } }]]]);
    grids.set(0, existingRows);
    const previousSetupSize = setup.length;
    await assert.rejects(new GoogleSheetsAdapter(fakeId, () => keyJson, request).prepare(), { code: "destination_layout" });
    assert.equal(setup.length, previousSetupSize);
    assert.equal(grids.get(0), existingRows);

    grids.clear();
    loseSetupResponse = true;
    await new GoogleSheetsAdapter(fakeId, () => keyJson, request).prepare();
    assert.deepEqual(metadata.sheets.map(({ properties }) => properties.title).sort(), ["Overview", ...dataSheets].sort());
    assert.equal(metadata.sheets.find(({ properties }) => properties.title === "IntraMUN")?.properties.sheetId, 11000);
    assert.equal(metadata.sheets.find(({ properties }) => properties.title === "Overview")?.properties.sheetId, 9);
    assert.equal(metadata.developerMetadata.length, 1);
    const partialSetup = setup.slice(previousSetupSize);
    assert.equal(partialSetup.filter((entry) => entry.addSheet).length, 3);
    assert.ok(partialSetup.every((entry) => !entry.deleteSheet && (!entry.updateCells || entry.updateCells.start.rowIndex <= 6)));
  });
}
