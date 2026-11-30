import { Request, Response } from "express";
import { asyncHandler, AppError } from "../middleware/errorMiddleware";
import { sendCreated, sendList, sendSuccess } from "../utils/apiResponse";
import { buildPaginationMeta, getPagination } from "../utils/pagination";
import { Swap } from "../models/Swap";
import * as swapService from "../services/swapService";

export const requestSwap = asyncHandler(async (req: Request, res: Response) => {
  const { targetStudentId, reason } = req.body;
  const data = await swapService.requestSwap({
    requestingStudentUserId: req.user!.userId,
    targetStudentId,
    reason,
  });
  sendCreated(res, data, "Swap request submitted");
});

export const getSwaps = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit } = getPagination(req);
  const { status } = req.query as { status?: string };
  const { data, total } = await swapService.getSwaps({ page, limit, status });
  sendList(res, data, buildPaginationMeta(page, limit, total));
});

export const getSwapById = asyncHandler(async (req: Request, res: Response) => {
  const swap = await Swap.findById(req.params.id).lean();
  if (!swap) throw new AppError("Swap not found", 404, "NOT_FOUND");
  sendSuccess(res, swap);
});

export const approveSwap = asyncHandler(async (req: Request, res: Response) => {
  const swap = await swapService.approveSwap(
    req.params.id,
    req.user!.userId,
    req.user!.name,
    req.body.notes
  );
  sendSuccess(res, swap, "Swap approved");
});

export const rejectSwap = asyncHandler(async (req: Request, res: Response) => {
  const swap = await swapService.rejectSwap(
    req.params.id,
    req.user!.userId,
    req.user!.name,
    req.body.notes
  );
  sendSuccess(res, swap, "Swap rejected");
});
