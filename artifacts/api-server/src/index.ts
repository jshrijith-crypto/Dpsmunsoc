import app from "./app";
import { logger } from "./lib/logger";
import { connectMongoWithRetry } from "./lib/mongodb";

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

// Start listening immediately so Replit health checks pass even while
// MongoDB is still trying to connect. DB-dependent routes are guarded.
app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }
  logger.info({ port }, "Server listening");
});
