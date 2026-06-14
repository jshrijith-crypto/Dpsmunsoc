import mongoose from "mongoose";
import { logger } from "./logger";

if (!process.env["MONGODB_URI"]) {
  throw new Error("MONGODB_URI must be set.");
}

const MONGODB_URI = process.env["MONGODB_URI"];

mongoose.connection.on("connected", () => {
  logger.info("MongoDB Atlas: connected");
});

mongoose.connection.on("disconnected", () => {
  logger.warn("MongoDB Atlas: disconnected — Mongoose will retry automatically");
});

mongoose.connection.on("reconnected", () => {
  logger.info("MongoDB Atlas: reconnected");
});

mongoose.connection.on("error", (err) => {
  logger.error({ err }, "MongoDB Atlas: connection error");
});

export async function connectMongoDB(): Promise<void> {
  if (mongoose.connection.readyState === 1) return;

  await mongoose.connect(MONGODB_URI, {
    dbName: "dpsmunsocWebsite",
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
        { err, attempt, nextRetryMs: delay },
        `MongoDB connection attempt ${attempt}/${MAX_RETRIES} failed — retrying`,
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  logger.error(
    "MongoDB: all connection attempts exhausted — DB-dependent routes will return 503 until reconnected",
  );
}

export default mongoose;
