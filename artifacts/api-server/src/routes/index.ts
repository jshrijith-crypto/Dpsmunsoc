import { Router, type IRouter } from "express";
import healthRouter from "./health";
import registrationRouter from "./registration";
import contactRouter from "./contact";
import exportRouter from "./export";
import adminRouter from "./admin";
import { requireDB } from "../lib/mongodb";

const router: IRouter = Router();

// Health and admin routes never require DB guard (health always responds;
// admin login uses session store separately)
router.use(healthRouter);
router.use(adminRouter);

// All data routes are guarded — returns clean 503 if DB is not reachable
// rather than waiting for the full serverSelectionTimeoutMS (15 s).
router.use(requireDB);
router.use(exportRouter);
router.use(registrationRouter);
router.use(contactRouter);

export default router;
