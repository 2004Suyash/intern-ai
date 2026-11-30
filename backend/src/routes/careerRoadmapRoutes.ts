import { Router } from "express";
import * as ctrl from "../controllers/careerRoadmapController";
import { authenticate, requireStudent } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authenticate, requireStudent, ctrl.getRoadmap);
router.post("/generate", authenticate, requireStudent, ctrl.generateRoadmap);
router.put("/:id", authenticate, requireStudent, ctrl.updateRoadmapProgress);

export default router;
