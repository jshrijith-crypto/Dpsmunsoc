import type { Express, Request } from "express";
import mongoose, { type mongo } from "mongoose";
import { databaseConfig } from "../database-config";
import { logger } from "../logger";
import { configuredSpreadsheetId, GoogleSheetsAdapter } from "./client";
import { RegistrationSheetSync } from "./queue";
import type { SourceCollection } from "./rows";

export async function enqueueSheetSubmission(
  req: Request,
  collection: SourceCollection,
  saved: { _id: mongo.ObjectId; submittedAt: Date; event?: string },
): Promise<void> {
  const worker = req.app.locals["googleSheetsSync"] as RegistrationSheetSync | undefined;
  if (!worker) return;
  try {
    await worker.enqueue(collection, saved);
  } catch {
    // A post-save sync problem must not change the submission response.
    req.log.warn({ collection }, "Google Sheets enqueue deferred to reconciliation");
  }
}

export function startGoogleSheetsSync(app: Express): void {
  if (process.env["NODE_ENV"] !== "production" || process.env["GOOGLE_SHEETS_SYNC_ENABLED"] !== "true") return;

  const spreadsheetId = configuredSpreadsheetId(process.env["GOOGLE_SPREADSHEET_ID"]);
  if (!spreadsheetId) {
    logger.warn("Google Sheets sync requires a valid GOOGLE_SPREADSHEET_ID");
    return;
  }

  const options = new mongoose.mongo.MongoClient(databaseConfig.uri).options;
  const hosts = options.srvHost ? [options.srvHost] : options.hosts.map(({ host }) => host);
  // A test process set to production by mistake must still never publish its loopback data.
  if (!hosts.length || !hosts.every((host) => host?.toLowerCase().endsWith(".mongodb.net"))) {
    logger.warn("Google Sheets sync requires the production MongoDB Atlas database");
    return;
  }

  const startAt = new Date();
  const sheets = new GoogleSheetsAdapter(spreadsheetId, () => process.env["GOOGLE_SERVICE_ACCOUNT_JSON"]);
  const poll = async () => {
    try {
      const db = mongoose.connection.db;
      if (db && mongoose.connection.readyState === 1) {
        const worker = app.locals["googleSheetsSync"] ??= new RegistrationSheetSync(
          db, spreadsheetId, startAt, sheets, (failure, context, attempts) => {
            logger.warn({ code: failure.code, status: failure.status, context, attempts }, "Google Sheets synchronization will retry");
          },
        );
        try {
          await worker.reconcile();
        } catch {
          logger.warn("Google Sheets reconciliation will retry");
        }
        await worker.runOnce();
      }
    } catch {
      logger.warn("Google Sheets worker could not read or update its queue");
    } finally {
      setTimeout(poll, 3000).unref();
    }
  };
  void poll();
}
