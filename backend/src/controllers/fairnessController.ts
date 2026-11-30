import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorMiddleware";
import { sendSuccess } from "../utils/apiResponse";
import { getFairnessMetrics } from "../services/fairnessService";

export const getFairnessDashboard = asyncHandler(async (req: Request, res: Response) => {
  const data = await getFairnessMetrics(req.params.internshipId);
  sendSuccess(res, data);
});
