import { Router } from "express";
import * as ctrl from "../controllers/fairnessController";
import { authenticate, requireAdmin } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authenticate, requireAdmin, ctrl.getFairnessDashboard);
router.get("/:internshipId", authenticate, requireAdmin, ctrl.getFairnessDashboard);

export default router;
