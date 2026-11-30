import { Request, Response } from "express";
import { asyncHandler } from "../middleware/errorMiddleware";
import { sendCreated, sendList, sendSuccess } from "../utils/apiResponse";
import { buildPaginationMeta, getPagination } from "../utils/pagination";
import * as checkInService from "../services/checkInService";

export const checkIn = asyncHandler(async (req: Request, res: Response) => {
  const { method, token } = req.body;
  const record = await checkInService.checkIn({
    studentUserId: req.user!.userId,
    method,
    token,
  });
  sendCreated(res, record, "Checked in successfully");
});

export const checkOut = asyncHandler(async (req: Request, res: Response) => {
  const record = await checkInService.checkOut(req.user!.userId);
  sendSuccess(res, record, "Checked out successfully");
});

export const getStudentCheckIns = asyncHandler(async (req: Request, res: Response) => {
  const data = await checkInService.getStudentCheckIns(req.user!.userId);
  sendSuccess(res, data);
});

export const getCompanyCheckIns = asyncHandler(async (req: Request, res: Response) => {
  const data = await checkInService.getCompanyCheckIns(req.user!.userId);
  sendSuccess(res, data);
});

export const getAllCheckIns = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = getPagination(req);
  const { date } = req.query as { date?: string };
  const { data, total } = await checkInService.getAllCheckIns({ page, limit, date });
  sendList(res, data, buildPaginationMeta(page, limit, total));
});
