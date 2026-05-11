import { Router, type IRouter } from "express";
import healthRouter from "./health";
import registrationRouter from "./registration";
import contactRouter from "./contact";
import exportRouter from "./export";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminRouter);
router.use(exportRouter);
router.use(registrationRouter);
router.use(contactRouter);

export default router;
