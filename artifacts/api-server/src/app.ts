import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import pinoHttp from "pino-http";
import path from "path";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.set("trust proxy", 1);

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/healthz", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

const sessionSecret = process.env["SESSION_SECRET"];
if (!sessionSecret) {
  throw new Error("SESSION_SECRET environment variable is required.");
}

const mongoUri = process.env["MONGODB_URI"];
if (!mongoUri) {
  throw new Error("MONGODB_URI environment variable is required.");
}

app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: mongoUri,
      dbName: "dpsmunsocWebsite",
      collectionName: "sessions",
      ttl: 8 * 60 * 60,
      autoRemove: "native",
      touchAfter: 24 * 3600,
    }),
    cookie: {
      httpOnly: true,
      secure: process.env["NODE_ENV"] === "production",
      sameSite: "lax",
      maxAge: 8 * 60 * 60 * 1000,
    },
  }),
);

// Serve large PDFs that exceed Replit's static CDN size limit via Express streaming
const pdfsDir = path.resolve(__dirname, "..", "pdfs");
app.use("/api/pdfs", express.static(pdfsDir, { maxAge: "1d" }));

app.use("/api", router);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const isMongoError =
    err instanceof Error &&
    (err.name === "MongoError" ||
      err.name === "MongoServerError" ||
      err.name === "MongoNetworkError" ||
      err.message?.toLowerCase().includes("mongo") ||
      err.message?.toLowerCase().includes("buffering timed out"));

  if (isMongoError) {
    logger.warn({ err }, "MongoDB error on request — returning 503");
    res.status(503).json({
      error: "Database temporarily unavailable. Please try again in a moment.",
    });
    return;
  }

  logger.error({ err }, "Unhandled error");
  res.status(500).json({ error: "Internal server error" });
});

export default app;
