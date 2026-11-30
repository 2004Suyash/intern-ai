import { S3Client } from "@aws-sdk/client-s3";
import { env } from "./env";

export const S3_BUCKET_NAME = env.aws.bucketName || process.env.AWS_BUCKET_NAME || "";

export const s3Client = new S3Client({
  region: env.aws.region || process.env.AWS_REGION || "ap-south-1",
  credentials:
    env.aws.accessKeyId && env.aws.secretAccessKey
      ? {
          accessKeyId: env.aws.accessKeyId,
          secretAccessKey: env.aws.secretAccessKey,
        }
      : undefined,
});
