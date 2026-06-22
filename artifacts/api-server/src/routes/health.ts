import { Router, type IRouter } from "express";
import mongoose from "../lib/mongodb";

const router: IRouter = Router();

function mongoStatus(): { state: string; connected: boolean; readyState: number } {
  const readyState = mongoose.connection.readyState;
  const states: Record<number, string> = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
    99: "uninitialized",
  };
  return {
    state: states[readyState] ?? "unknown",
    connected: readyState === 1,
    readyState,
  };
}

// Simple liveness probe — always 200, no DB check
router.get("/healthz", (_req, res) => {
  res.status(200).json({
    server: "ok",
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Full health check — 200 if healthy, 503 if DB is down
router.get("/health", (_req, res) => {
  const mongo = mongoStatus();
  const httpStatus = mongo.connected ? 200 : 503;
  res.status(httpStatus).json({
    server: "ok",
    database: mongo.state,          // human-readable: "connected" | "disconnected" | "connecting" …
    mongo,                          // full detail for debugging
    uptime: Math.floor(process.uptime()),
    environment: process.env["NODE_ENV"] ?? "development",
    timestamp: new Date().toISOString(),
  });
});

export default router;
