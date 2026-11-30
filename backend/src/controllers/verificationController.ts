import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorMiddleware";
import { sendSuccess } from "../utils/apiResponse";
import * as verificationService from "../services/verificationService";

export const generateQR = asyncHandler(async (req: Request, res: Response) => {
  const data = await verificationService.generateQR(req.user!.userId);
  sendSuccess(res, data);
});

export const verifyQR = asyncHandler(async (req: Request, res: Response) => {
  const { token } = req.body;
  const data = await verificationService.verifyQR(token);
  sendSuccess(res, data, data.verified ? "Verified" : "Verification failed");
});

export const verifyHardware = asyncHandler(async (req: Request, res: Response) => {
  const method = req.path.split("/").pop()?.toUpperCase() as "RFID" | "FINGERPRINT" | "FACE";
  const data = await verificationService.simulateHardwareVerification(method, req.user!.userId);
  sendSuccess(res, data);
});
