import { existsSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import app from "./app";
import { logger } from "./lib/logger";
import { connectMongoWithRetry } from "./lib/mongodb";
import { startGoogleSheetsSync } from "./lib/google-sheets-sync/runtime";

// ── Env var validation ─────────────────────────────────────────────────────────
const REQUIRED_VARS = ["PORT", "MONGODB_URI", "ADMIN_PASSWORD"] as const;
const missingVars = REQUIRED_VARS.filter((v) => !process.env[v]);

if (missingVars.length > 0) {
  logger.error(
    { missingVars },
    "Missing required environment variables — check Replit Secrets",
  );
  // Non-fatal: server will still start but affected routes will error clearly
}

const rawPort = process.env["PORT"];
if (!rawPort) {
  throw new Error("PORT environment variable is required but was not provided.");
}
const port = Number(rawPort);
if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

if (process.env["NODE_ENV"] === "production") {
  const frontend = fileURLToPath(new URL("../../dps-mun/dist/public/", import.meta.url));
  const index = join(frontend, "index.html");
  if (existsSync(index)) {
    // Serve the built site on the API's origin so the existing /api calls and admin cookies work.
    app.use("/api", (_req, res) => { res.sendStatus(404); });
    app.use(express.static(frontend));
    app.get("/{*route}", (req, res, next) => {
      if (extname(req.path) || !req.accepts("html")) return next();
      res.sendFile(index);
    });
  }
}

// ── MongoDB first, then server ─────────────────────────────────────────────────
// Attempt MongoDB connection before accepting traffic so that the first
// requests don't race against a cold connection.
logger.info("MongoDB: initiating startup connection…");

connectMongoWithRetry().then(() => {
  logger.info("MongoDB: startup connection complete — server is ready");
}).catch(() => {
  logger.error(
    "MongoDB: startup connection exhausted — API routes will return 503 until DB reconnects",
  );
});

startGoogleSheetsSync(app);

// Start listening immediately so Replit health checks pass even while
// MongoDB is still trying to connect. DB-dependent routes are guarded.
app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }
  logger.info({ port }, "Server listening");
});
