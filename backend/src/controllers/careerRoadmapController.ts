import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorMiddleware";
import { sendCreated, sendSuccess } from "../utils/apiResponse";
import { requireStudentByUserId } from "../utils/studentLookup";
import * as roadmapService from "../services/careerRoadmapService";

export const getRoadmap = asyncHandler(async (req: Request, res: Response) => {
  const student = await requireStudentByUserId(req.user!.userId);
  const roadmap = await roadmapService.getRoadmap(String(student._id));
  sendSuccess(res, roadmap);
});

export const generateRoadmap = asyncHandler(async (req: Request, res: Response) => {
  const student = await requireStudentByUserId(req.user!.userId);
  const { internshipId } = req.body;
  const roadmap = await roadmapService.generateRoadmap(String(student._id), internshipId);
  sendCreated(res, roadmap, "Career roadmap generated");
});

export const updateRoadmapProgress = asyncHandler(async (req: Request, res: Response) => {
  const { stepId, status } = req.body;
  const roadmap = await roadmapService.updateStepProgress(req.params.id, stepId, status);
  sendSuccess(res, roadmap, "Progress updated");
});
