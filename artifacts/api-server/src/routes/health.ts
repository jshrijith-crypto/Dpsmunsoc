import { Router, type IRouter } from "express";
import mongoose from "../lib/mongodb";

const router: IRouter = Router();

function mongoStatus(): { state: string; connected: boolean } {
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
  };
}

router.get("/healthz", (_req, res) => {
  const mongo = mongoStatus();
  res.json({
    status: mongo.connected ? "ok" : "degraded",
    mongo,
    timestamp: new Date().toISOString(),
  });
});

router.get("/health", (_req, res) => {
  const mongo = mongoStatus();
  res.status(mongo.connected ? 200 : 503).json({
    status: mongo.connected ? "ok" : "degraded",
    mongo,
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

export default router;
