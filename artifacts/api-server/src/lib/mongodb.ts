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
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 10000,
    heartbeatFrequencyMS: 10000,
    maxPoolSize: 10,
    minPoolSize: 2,
  });
}

export default mongoose;
