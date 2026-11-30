import { Router } from "express";
import * as ctrl from "../controllers/readinessController";
import { authenticate, requireStudent } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authenticate, requireStudent, ctrl.getReadiness);

export default router;
