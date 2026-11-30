import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorMiddleware";
import { sendSuccess } from "../utils/apiResponse";
import { requireStudentByUserId } from "../utils/studentLookup";
import * as simulatorService from "../services/simulatorService";

export const runSimulator = asyncHandler(async (req: Request, res: Response) => {
  const student = await requireStudentByUserId(req.user!.userId);
  const { internshipId, changes } = req.body;
  const data = await simulatorService.runSimulation({
    studentId: String(student._id),
    internshipId,
    changes,
  });
  sendSuccess(res, data);
});
