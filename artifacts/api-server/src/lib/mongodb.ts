import mongoose from "mongoose";
import { logger } from "./logger";

if (!process.env["MONGODB_URI"]) {
  throw new Error("MONGODB_URI must be set.");
}

const MONGODB_URI = process.env["MONGODB_URI"];

let isConnected = false;

export async function connectMongoDB(): Promise<void> {
  if (isConnected) return;

  await mongoose.connect(MONGODB_URI, {
    dbName: "dpsmunsocWebsite",
  });

  isConnected = true;
  logger.info("Connected to MongoDB Atlas");
}

export default mongoose;
