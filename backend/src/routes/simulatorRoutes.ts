import { Router } from "express";
import * as ctrl from "../controllers/simulatorController";
import { authenticate, requireStudent } from "../middleware/authMiddleware";

const router = Router();

router.post("/", authenticate, requireStudent, ctrl.runSimulator);

export default router;
