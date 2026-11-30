import { Router } from "express";

import adminRoutes from "./adminRoutes";
import allocationRoutes from "./allocationRoutes";
import applicationRoutes from "./applicationRoutes";
import assessmentRoutes from "./assessmentRoutes";
import auditLogRoutes from "./auditLogRoutes";
import authRoutes from "./authRoutes";
import careerRoadmapRoutes from "./careerRoadmapRoutes";
import checkInRoutes from "./checkInRoutes";
import companyRoutes from "./companyRoutes";
import fairnessRoutes from "./fairnessRoutes";
import feedbackRoutes from "./feedbackRoutes";
import internshipRoutes from "./internshipRoutes";
import matchingRoutes from "./matchingRoutes";
import notificationRoutes from "./notificationRoutes";
import outcomeRoutes from "./outcomeRoutes";
import readinessRoutes from "./readinessRoutes";
import reportRoutes from "./reportRoutes";
import resumeRoutes from "./resumeRoutes";
import ruleRoutes from "./ruleRoutes";
import simulatorRoutes from "./simulatorRoutes";
import skillEvidenceRoutes from "./skillEvidenceRoutes";
import skillGapRoutes from "./skillGapRoutes";
import skillRoutes from "./skillRoutes";
import studentRoutes from "./studentRoutes";
import suitabilityRoutes from "./suitabilityRoutes";
import swapRoutes from "./swapRoutes";
import verificationRoutes from "./verificationRoutes";

const apiRouter = Router();

// Core domain routes
apiRouter.use("/auth", authRoutes);
apiRouter.use("/students", studentRoutes);
apiRouter.use("/companies", companyRoutes);
apiRouter.use("/internships", internshipRoutes);
apiRouter.use("/applications", applicationRoutes);
apiRouter.use("/allocations", allocationRoutes);
apiRouter.use("/matching", matchingRoutes);
apiRouter.use("/assessments", assessmentRoutes);
apiRouter.use("/notifications", notificationRoutes);
apiRouter.use("/rules", ruleRoutes);
apiRouter.use("/audit-logs", auditLogRoutes);
apiRouter.use("/reports", reportRoutes);
apiRouter.use("/feedback", feedbackRoutes);
apiRouter.use("/resumes", resumeRoutes);
apiRouter.use("/admin", adminRoutes);
apiRouter.use("/skill-evidence", skillEvidenceRoutes);

// Intelligence, analytics, verification & governance routes
apiRouter.use("/skill-gap", skillGapRoutes);
apiRouter.use("/suitability", suitabilityRoutes);
apiRouter.use("/readiness", readinessRoutes);
apiRouter.use("/simulator", simulatorRoutes);
apiRouter.use("/career-roadmap", careerRoadmapRoutes);
apiRouter.use("/verification", verificationRoutes);
apiRouter.use("/swaps", swapRoutes);
apiRouter.use("/fairness", fairnessRoutes);

// Multi-prefix routes (/skills, /sectors, /locations, /check-in, /check-out, /outcomes, /insights)
apiRouter.use("/", skillRoutes);
apiRouter.use("/", checkInRoutes);
apiRouter.use("/", outcomeRoutes);

export default apiRouter;
