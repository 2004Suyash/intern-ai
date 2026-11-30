import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorMiddleware";
import { sendSuccess } from "../utils/apiResponse";
import { requireStudentByUserId } from "../utils/studentLookup";
import * as skillGapService from "../services/skillGapService";

export const getStudentSkillGap = asyncHandler(async (req: Request, res: Response) => {
  const student = await requireStudentByUserId(req.user!.userId);
  const data = await skillGapService.getStudentSkillGap(String(student._id));
  sendSuccess(res, data);
});

export const getSkillGapForInternship = asyncHandler(async (req: Request, res: Response) => {
  const student = await requireStudentByUserId(req.user!.userId);
  const data = await skillGapService.getSkillGapForInternship(
    String(student._id),
    req.params.internshipId
  );
  sendSuccess(res, data);
});

export const getSkillGapByStudentId = asyncHandler(async (req: Request, res: Response) => {
  const data = await skillGapService.getStudentSkillGap(req.params.studentId);
  sendSuccess(res, data);
});
