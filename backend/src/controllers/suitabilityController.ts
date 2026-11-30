import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorMiddleware";
import { sendSuccess } from "../utils/apiResponse";
import * as suitabilityService from "../services/suitabilityService";

export const getSuitability = asyncHandler(async (req: Request, res: Response) => {
  const data = await suitabilityService.getSuitabilityScore(
    req.params.studentId,
    req.params.internshipId
  );
  sendSuccess(res, data);
});

export const getSuitabilityByApplication = asyncHandler(async (req: Request, res: Response) => {
  const data = await suitabilityService.getSuitabilityByApplication(req.params.applicationId);
  sendSuccess(res, data);
});
