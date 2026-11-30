import { Router } from "express";
import * as ctrl from "../controllers/outcomeController";
import { authenticate, requireAdmin, requireStudent } from "../middleware/authMiddleware";

const router = Router();

router.get("/outcomes/me", authenticate, requireStudent, ctrl.getStudentOutcomes);
router.get("/outcomes/:id", authenticate, ctrl.getStudentOutcomes);
router.post("/outcomes/generate", authenticate, requireAdmin, ctrl.generateOutcome);
router.get("/insights/me", authenticate, requireStudent, ctrl.getPerformanceInsights);
router.get("/insights/:id", authenticate, ctrl.getPerformanceInsights);

export default router;
