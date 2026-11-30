import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorMiddleware";
import { sendSuccess } from "../utils/apiResponse";
import { requireStudentByUserId } from "../utils/studentLookup";
import * as readinessService from "../services/readinessService";

export const getReadiness = asyncHandler(async (req: Request, res: Response) => {
  const student = await requireStudentByUserId(req.user!.userId);
  const internshipId = req.query.internshipId as string | undefined;
  const data = await readinessService.getReadiness(String(student._id), internshipId);
  sendSuccess(res, data);
});
