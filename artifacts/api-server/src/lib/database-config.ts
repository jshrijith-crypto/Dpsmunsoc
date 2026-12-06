import mongoose from "mongoose";

const uri = process.env["MONGODB_URI"];
if (!uri) {
  throw new Error("MONGODB_URI environment variable is required.");
}

const localOnly = process.env["NODE_ENV"] !== "production" || Boolean(process.env["CODEX_ENVIRONMENT_ID"]);
const localConnectionError =
  "In Codex Cloud and outside production, MONGODB_URI must use mongodb:// with exactly one loopback host (localhost, 127.0.0.1, or [::1]), directConnection=true, and no proxy.";

if (localOnly && !uri.startsWith("mongodb://")) {
  throw new Error(localConnectionError);
}

let options;
try {
  // The driver parses the URI here. It opens no connection until asked to connect.
  options = new mongoose.mongo.MongoClient(uri).options;
} catch {
  throw new Error(
    localOnly ? localConnectionError : "MONGODB_URI is not a valid MongoDB connection string.",
  );
}

if (localOnly) {
  const [host] = options.hosts;
  const loopbackHosts = new Set(["localhost", "127.0.0.1", "::1"]);
  if (
    options.hosts.length !== 1 ||
    !host?.host ||
    !loopbackHosts.has(host.host) ||
    options.directConnection !== true ||
    options.proxyHost !== undefined
  ) {
    throw new Error(localConnectionError);
  }
}

export const databaseConfig = {
  uri,
  dbName: "dpsmunsocWebsite",
} as const;
