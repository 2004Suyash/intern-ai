import { Router } from "express";
import * as ctrl from "../controllers/suitabilityController";
import { authenticate } from "../middleware/authMiddleware";

const router = Router();

router.get("/application/:applicationId", authenticate, ctrl.getSuitabilityByApplication);
router.get("/:studentId/:internshipId", authenticate, ctrl.getSuitability);

export default router;
