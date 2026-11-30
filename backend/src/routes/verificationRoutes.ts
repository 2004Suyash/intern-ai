import { Router } from "express";
import * as ctrl from "../controllers/verificationController";
import { authenticate, requireStudent } from "../middleware/authMiddleware";

const router = Router();

router.post("/generate-qr", authenticate, requireStudent, ctrl.generateQR);
router.post("/verify-qr", authenticate, ctrl.verifyQR);
router.post("/rfid", authenticate, requireStudent, ctrl.verifyHardware);
router.post("/fingerprint", authenticate, requireStudent, ctrl.verifyHardware);
router.post("/face", authenticate, requireStudent, ctrl.verifyHardware);

export default router;
