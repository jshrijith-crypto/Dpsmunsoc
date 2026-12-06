import { configuredSpreadsheetId, GoogleSheetsAdapter, SyncFailure } from "./lib/google-sheets-sync/client";

async function initialize() {
  if (process.env["CODEX_ENVIRONMENT_ID"]) {
    console.error("Workbook setup is disabled in Codex Cloud. Run this command in Replit.");
    process.exitCode = 1;
    return;
  }

  const spreadsheetId = configuredSpreadsheetId(process.env["GOOGLE_SPREADSHEET_ID"]);
  if (!spreadsheetId) {
    console.error("Set GOOGLE_SPREADSHEET_ID to the spreadsheet ID in Replit Secrets.");
    process.exitCode = 1;
    return;
  }

  try {
    const sheets = new GoogleSheetsAdapter(spreadsheetId, () => process.env["GOOGLE_SERVICE_ACCOUNT_JSON"]);
    await sheets.prepare();
    console.log("Google Sheets workbook is ready. Live sync is controlled separately in the deployment.");
  } catch (error) {
    const reason = error instanceof SyncFailure ? error.code + (error.status ? " (HTTP " + error.status + ")" : "") : "unexpected_error";
    console.error("Google Sheets workbook setup failed: " + reason);
    process.exitCode = 1;
  }
}

void initialize();
