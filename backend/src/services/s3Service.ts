import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { S3_BUCKET_NAME, s3Client } from "../config/s3";
import { AppError } from "../middleware/errorMiddleware";
import { logger } from "../utils/logger";

const PRESIGNED_URL_TTL_SECONDS = 900; // 15 minutes

function sanitizeFileName(fileName: string): string {
  const base = fileName.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/_{2,}/g, "_");
  return base || "resume.pdf";
}

function assertS3Configured(): void {
  if (!S3_BUCKET_NAME) {
    throw new AppError("AWS_BUCKET_NAME is not configured", 500, "S3_NOT_CONFIGURED");
  }
}

/**
 * Uploads a CV/Resume buffer to AWS S3 under cvs/<studentId>_<timestamp>_<filename>
 * and returns the S3 object key.
 */
export async function uploadCvToS3(
  studentId: string,
  file: Express.Multer.File
): Promise<string> {
  assertS3Configured();

  const sanitizedFilename = sanitizeFileName(file.originalname);
  const key = `cvs/${studentId}_${Date.now()}_${sanitizedFilename}`;

  await s3Client.send(
    new PutObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    })
  );

  return key;
}

/**
 * Safely deletes a previously uploaded CV object from AWS S3.
 */
export async function deleteCvFromS3(key?: string | null): Promise<void> {
  if (!key || !S3_BUCKET_NAME) return;

  try {
    await s3Client.send(
      new DeleteObjectCommand({
        Bucket: S3_BUCKET_NAME,
        Key: key,
      })
    );
  } catch (err) {
    logger.warn(`Failed to delete previous CV from S3 (${key}):`, err);
  }
}

/**
 * Generates a temporary 15-minute presigned GetObject URL for viewing/downloading a private CV.
 */
export async function getCvSignedUrl(key: string): Promise<string> {
  assertS3Configured();

  const command = new GetObjectCommand({
    Bucket: S3_BUCKET_NAME,
    Key: key,
  });

  return getSignedUrl(s3Client, command, { expiresIn: PRESIGNED_URL_TTL_SECONDS });
}
