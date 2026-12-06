import { columns, dataSheets, eventSheets, firstDataRow, type CellValue, type DataSheet } from "./rows";

type Request = Record<string, unknown>;
export type Worksheet = {
  sheetId: number;
  title: string;
  sheetType: string;
  gridProperties?: { rowCount: number; columnCount: number };
};
export const worksheetTitles = ["Overview", ...dataSheets] as const;
type SheetTitle = typeof worksheetTitles[number];
export const workbookMarker = { metadataKey: "dpsmunsocRegistrationSync", metadataValue: "1" };

const gold = { red: 0.84, green: 0.69, blue: 0.22 };
const black = { red: 0.09, green: 0.08, blue: 0.06 };
const dark = { red: 0.17, green: 0.15, blue: 0.12 };
const light = { red: 0.99, green: 0.98, blue: 0.95 };
const titleFormat = {
  backgroundColor: black,
  textFormat: { bold: true, fontSize: 16, foregroundColor: gold },
  verticalAlignment: "MIDDLE",
};
const headerFormat = {
  ...titleFormat,
  backgroundColor: dark,
  textFormat: { ...titleFormat.textFormat, fontSize: 10 },
  wrapStrategy: "WRAP",
};
const metricFormat = {
  ...titleFormat,
  backgroundColor: light,
  textFormat: { bold: true, fontSize: 23, foregroundColor: black },
};
const dataFormat = { wrapStrategy: "WRAP", verticalAlignment: "TOP" };
const range = (sheetId: number, startRowIndex: number, endRowIndex: number, startColumnIndex: number, endColumnIndex: number) =>
  ({ sheetId, startRowIndex, endRowIndex, startColumnIndex, endColumnIndex });
const text = (stringValue: string) => ({ userEnteredValue: { stringValue } });
const formula = (formulaValue: string) => ({ userEnteredValue: { formulaValue } });
const rows = (sheetId: number, rowIndex: number, ...values: Record<string, unknown>[][]): Request => ({
  updateCells: {
    start: { sheetId, rowIndex, columnIndex: 0 },
    rows: values.map((cells) => ({ values: cells })),
    fields: "userEnteredValue",
  },
});
const format = (grid: ReturnType<typeof range>, userEnteredFormat: Record<string, unknown>): Request =>
  ({ repeatCell: { range: grid, cell: { userEnteredFormat }, fields: "userEnteredFormat" } });
const merge = (grid: ReturnType<typeof range>): Request => ({ mergeCells: { range: grid, mergeType: "MERGE_ALL" } });
const dimension = (sheetId: number, dimension: "COLUMNS" | "ROWS", index: number, pixelSize: number): Request => ({
  updateDimensionProperties: {
    range: { sheetId, dimension, startIndex: index, endIndex: index + 1 },
    properties: { pixelSize },
    fields: "pixelSize",
  },
});

export function quoteSheet(title: string): string {
  return "'" + title.replaceAll("'", "''") + "'";
}

const countRecords = (title: DataSheet) => `=COUNTA(${quoteSheet(title)}!A${firstDataRow}:A)`;

function overview(sheetId: number): Request[] {
  const tableStart = 6;
  const source = (columnIndex: number) => ({ sourceRange: {
    sources: [range(sheetId, tableStart, tableStart + eventSheets.length + 1, columnIndex, columnIndex + 1)],
  } });
  const tiles = [range(sheetId, 3, 4, 0, 2), range(sheetId, 3, 4, 2, 4)];
  const numbers = [range(sheetId, 4, 5, 0, 2), range(sheetId, 4, 5, 2, 4)];
  return [
    rows(sheetId, 0, [text("DPSMUNSOC Registrations Master")], [text("Live registrations and contact submissions")]),
    rows(sheetId, 3, [text("Total registrations"), {}, text("Total contacts")], [
      formula("=SUM(B8:B11)"), {}, formula(countRecords("Contacts")),
    ]),
    rows(sheetId, tableStart, [text("Event"), text("Registrations")],
      ...eventSheets.map((title) => [text(title), formula(countRecords(title))])),
    merge(range(sheetId, 0, 1, 0, 6)),
    merge(range(sheetId, 1, 2, 0, 6)),
    format(range(sheetId, 0, 1, 0, 6), titleFormat),
    format(range(sheetId, 1, 2, 0, 6), headerFormat),
    ...tiles.flatMap((tile) => [merge(tile), format(tile, headerFormat)]),
    ...numbers.flatMap((number) => [merge(number), format(number, metricFormat)]),
    format(range(sheetId, tableStart, tableStart + 1, 0, 2), headerFormat),
    format(range(sheetId, tableStart + 1, tableStart + eventSheets.length + 1, 0, 2), { backgroundColor: light }),
    ...[185, 130, 185, 130, 185, 130].map((width, index) => dimension(sheetId, "COLUMNS", index, width)),
    dimension(sheetId, "ROWS", 0, 36),
    dimension(sheetId, "ROWS", 1, 26),
    dimension(sheetId, "ROWS", 4, 46),
    {
      addChart: {
        chart: {
          spec: {
            title: "Registrations by event",
            backgroundColorStyle: { rgbColor: light },
            basicChart: {
              chartType: "COLUMN",
              legendPosition: "NO_LEGEND",
              headerCount: 1,
              domains: [{ domain: source(0) }],
              series: [{ series: source(1), targetAxis: "LEFT_AXIS", colorStyle: { rgbColor: gold } }],
            },
          },
          position: { overlayPosition: {
            anchorCell: { sheetId, rowIndex: tableStart, columnIndex: 3 },
            widthPixels: 525,
            heightPixels: 315,
          } },
        },
      },
    },
  ];
}

export function workbookRequests(existing: Worksheet[], blankTabs: Map<SheetTitle, Worksheet>): Request[] {
  const occupiedIds = new Set(existing.map(({ sheetId }) => sheetId));
  let nextId = 11000;
  const tabs = worksheetTitles.map((title) => {
    const blank = blankTabs.get(title);
    while (occupiedIds.has(nextId)) nextId++;
    const sheetId = blank?.sheetId ?? nextId++;
    const isOverview = title === "Overview";
    const gridSize = {
      rowCount: Math.max(isOverview ? 25 : 1000, blank?.gridProperties?.rowCount ?? 0),
      columnCount: Math.max(isOverview ? 6 : columns[title].length, blank?.gridProperties?.columnCount ?? 0),
    };
    const gridStyle = isOverview ? { hideGridlines: true } : { frozenRowCount: 2 };
    const properties = { sheetId, title, gridProperties: { ...gridSize, ...gridStyle }, tabColorStyle: { rgbColor: gold } };
    const create: Request = blank ? {
      updateSheetProperties: {
        properties,
        fields: "title,tabColorStyle,gridProperties.rowCount,gridProperties.columnCount,gridProperties." +
          (isOverview ? "hideGridlines" : "frozenRowCount"),
      },
    } : { addSheet: { properties } };
    return { sheetId, title, create };
  });
  const overviewId = tabs[0]!.sheetId;
  return [
    { updateSpreadsheetProperties: { properties: { timeZone: "Asia/Kolkata" }, fields: "timeZone" } },
    ...tabs.map(({ create }) => create),
    ...overview(overviewId),
    ...tabs.flatMap(({ sheetId, title }) => {
      if (title === "Overview") return [];
      const fields = columns[title];
      return [
        rows(sheetId, 0, [text(title)], fields.map(({ title: header }) => text(header))),
        merge(range(sheetId, 0, 1, 0, fields.length)),
        format(range(sheetId, 0, 1, 0, fields.length), titleFormat),
        format(range(sheetId, 1, 2, 0, fields.length), headerFormat),
        dimension(sheetId, "ROWS", 0, 33),
        dimension(sheetId, "ROWS", 1, 36),
        { setBasicFilter: { filter: { range: { sheetId, startRowIndex: firstDataRow - 2, startColumnIndex: 0, endColumnIndex: fields.length } } } },
        ...fields.map(({ width }, index) => dimension(sheetId, "COLUMNS", index, width)),
      ];
    }),
    // This ID must be unique within the workbook. It makes racing setup batches atomic even if all tabs already existed.
    { createDeveloperMetadata: { developerMetadata: {
      ...workbookMarker, metadataId: 1687333271, location: { spreadsheet: true }, visibility: "DOCUMENT",
    } } },
  ];
}

export function writeRowRequest(sheetId: number, sheet: DataSheet, row: number, values: readonly CellValue[]): Request {
  const formatted = values.map((value, index) => {
    const kind = columns[sheet][index]?.kind;
    const numberFormat = kind === "datetime"
      ? { type: "DATE_TIME", pattern: "yyyy-mm-dd hh:mm:ss" }
      : kind === "text" ? { type: "TEXT" } : undefined;
    return {
      userEnteredValue: typeof value === "number" ? { numberValue: value } : { stringValue: value },
      userEnteredFormat: { ...dataFormat, numberFormat },
    };
  });
  return { updateCells: {
    start: { sheetId, rowIndex: row - 1, columnIndex: 0 },
    rows: [{ values: formatted }],
    fields: "userEnteredValue,userEnteredFormat.numberFormat,userEnteredFormat.wrapStrategy,userEnteredFormat.verticalAlignment",
  } };
}
