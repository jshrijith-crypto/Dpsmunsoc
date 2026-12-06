import mongoose from "mongoose";
import { type Request, type Response, type NextFunction } from "express";
import { databaseConfig } from "./database-config";
import { logger } from "./logger";

// ── Connection event listeners ─────────────────────────────────────────────────

mongoose.connection.on("connected", () => {
  logger.info("MongoDB: connected");
});

mongoose.connection.on("disconnected", () => {
  logger.warn("MongoDB: disconnected — driver will attempt automatic reconnection");
});

mongoose.connection.on("reconnected", () => {
  logger.info("MongoDB: reconnected");
});

mongoose.connection.on("error", (err) => {
  logger.error({ err }, "MongoDB: connection error");
});

// ── Core connect ───────────────────────────────────────────────────────────────

export async function connectMongoDB(): Promise<void> {
  const state = mongoose.connection.readyState;
  if (state === 1) return; // already connected
  if (state === 2) {
    // Currently connecting — wait up to 15 s for it to resolve
    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error("MongoDB connection pending timeout")),
        15000,
      );
      mongoose.connection.once("connected", () => { clearTimeout(timeout); resolve(); });
      mongoose.connection.once("error", (err) => { clearTimeout(timeout); reject(err); });
    });
    return;
  }

  await mongoose.connect(databaseConfig.uri, {
    dbName: databaseConfig.dbName,
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 15000,
    heartbeatFrequencyMS: 10000,
    maxPoolSize: 10,
    minPoolSize: 1,
    retryWrites: true,
    retryReads: true,
  });
}

// ── Retry wrapper ──────────────────────────────────────────────────────────────

const MAX_RETRIES = 10;
const BASE_DELAY_MS = 2000;
const MAX_DELAY_MS = 30000;

export async function connectMongoWithRetry(): Promise<void> {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      await connectMongoDB();
      return;
    } catch (err) {
      const delay = Math.min(BASE_DELAY_MS * 2 ** (attempt - 1), MAX_DELAY_MS);
      logger.warn(
        { attempt, nextRetryMs: delay },
        `MongoDB connection attempt ${attempt}/${MAX_RETRIES} failed — retrying`,
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  logger.error(
    "MongoDB: all connection attempts exhausted — DB-dependent routes will return 503",
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────────

export function isMongoConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

/**
 * Express middleware — returns a clean 503 immediately if MongoDB is not
 * connected or connecting, rather than waiting for serverSelectionTimeoutMS.
 * Apply to any route that requires the database.
 */
export function requireDB(_req: Request, res: Response, next: NextFunction): void {
  const state = mongoose.connection.readyState;
  if (state === 1 || state === 2) {
    next();
    return;
  }
  res.status(503).json({
    success: false,
    message: "Database temporarily unavailable. Please try again shortly.",
  });
}

export default mongoose;
