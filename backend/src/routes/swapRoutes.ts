import { Router } from "express";
import * as ctrl from "../controllers/swapController";
import { authenticate, requireAdmin, requireStudent } from "../middleware/authMiddleware";

const router = Router();

router.post("/request", authenticate, requireStudent, ctrl.requestSwap);
router.get("/", authenticate, requireAdmin, ctrl.getSwaps);
router.get("/:id", authenticate, ctrl.getSwapById);
router.post("/:id/approve", authenticate, requireAdmin, ctrl.approveSwap);
router.post("/:id/reject", authenticate, requireAdmin, ctrl.rejectSwap);

export default router;
