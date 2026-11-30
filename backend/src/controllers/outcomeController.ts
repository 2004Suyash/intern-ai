import { Request, Response } from "express";
import { asyncHandler, AppError } from "../middleware/errorMiddleware";
import { sendCreated, sendSuccess } from "../utils/apiResponse";
import { Student } from "../models/Student";
import { requireStudentByUserId } from "../utils/studentLookup";
import * as outcomeService from "../services/outcomeService";

export const getStudentOutcomes = asyncHandler(async (req: Request, res: Response) => {
  const student = req.params.id
    ? await Student.findById(req.params.id).lean()
    : await Student.findOne({ userId: req.user!.userId }).lean();
  if (!student) throw new AppError("Student not found", 404, "NOT_FOUND");
  const outcomes = await outcomeService.getStudentOutcomes(String(student._id));
  sendSuccess(res, outcomes);
});

export const generateOutcome = asyncHandler(async (req: Request, res: Response) => {
  const { studentId, internshipId } = req.body;
  const outcome = await outcomeService.generateOutcome(studentId, internshipId);
  sendCreated(res, outcome, "Outcome generated");
});

export const getPerformanceInsights = asyncHandler(async (req: Request, res: Response) => {
  const studentId =
    req.params.id ?? String((await requireStudentByUserId(req.user!.userId))._id);
  const insights = await outcomeService.getPerformanceInsights(studentId);
  sendSuccess(res, insights);
});
