import { Router } from "express";
import * as ctrl from "../controllers/checkInController";
import {
  authenticate,
  requireAdmin,
  requireCompany,
  requireStudent,
} from "../middleware/authMiddleware";

const router = Router();

router.post("/check-in", authenticate, requireStudent, ctrl.checkIn);
router.post("/check-out", authenticate, requireStudent, ctrl.checkOut);
router.get("/check-in/student", authenticate, requireStudent, ctrl.getStudentCheckIns);
router.get("/check-in/company", authenticate, requireCompany, ctrl.getCompanyCheckIns);
router.get("/check-in/admin", authenticate, requireAdmin, ctrl.getAllCheckIns);

export default router;
