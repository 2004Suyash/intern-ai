import multer, { FileFilterCallback } from "multer";
import { NextFunction, Request, Response } from "express";
import { env } from "../config/env";
import { AppError } from "./errorMiddleware";

const ALLOWED_CV_MIME_TYPES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function cvFileFilter(
  _req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
): void {
  if (ALLOWED_CV_MIME_TYPES.has(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new AppError("Only PDF and DOCX files are allowed", 400, "INVALID_FILE_TYPE"));
  }
}

const multerCv = multer({
  storage: multer.memoryStorage(),
  fileFilter: cvFileFilter,
  limits: {
    fileSize: env.upload.maxFileSize, // 5 MB default
  },
}).fields([
  { name: "resume", maxCount: 1 },
  { name: "cv", maxCount: 1 },
]);

/**
 * Accepts multipart upload using either field name "resume" or "cv" and normalizes req.file.
 */
export function uploadCv(req: Request, res: Response, next: NextFunction): void {
  multerCv(req, res, (err: unknown) => {
    if (err) {
      next(err);
      return;
    }
    const files = req.files as Record<string, Express.Multer.File[]> | undefined;
    if (!req.file && files) {
      req.file = files.resume?.[0] ?? files.cv?.[0];
    }
    next();
  });
}

export const uploadResume = uploadCv;
export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: cvFileFilter,
  limits: { fileSize: env.upload.maxFileSize },
});
