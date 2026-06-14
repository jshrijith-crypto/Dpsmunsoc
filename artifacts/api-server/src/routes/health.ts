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

router.get("/healthz", (_req, res) => {
  const mongo = mongoStatus();
  res.status(200).json({
    status: "ok",
    mongo,
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

router.get("/health", (_req, res) => {
  const mongo = mongoStatus();
  const httpStatus = mongo.connected ? 200 : 503;
  res.status(httpStatus).json({
    status: mongo.connected ? "ok" : "degraded",
    server: "running",
    mongo,
    uptime: Math.floor(process.uptime()),
    environment: process.env["NODE_ENV"] ?? "development",
    timestamp: new Date().toISOString(),
  });
});

export default router;
