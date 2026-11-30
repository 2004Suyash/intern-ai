import { Router } from "express";
import * as ctrl from "../controllers/skillGapController";
import { authenticate, requireAdmin, requireStudent } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authenticate, requireStudent, ctrl.getStudentSkillGap);
router.get("/internship/:internshipId", authenticate, requireStudent, ctrl.getSkillGapForInternship);
router.get("/admin/:studentId", authenticate, requireAdmin, ctrl.getSkillGapByStudentId);

export default router;
