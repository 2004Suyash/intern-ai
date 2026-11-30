import { Resume } from "../models/Resume";
import { Student } from "../models/Student";
import { AppError } from "../middleware/errorMiddleware";
import { deleteCvFromS3, getCvSignedUrl, uploadCvToS3 } from "./s3Service";

export async function uploadResume(
  studentUserId: string,
  file: Express.Multer.File
) {
  const student = await Student.findOne({ userId: studentUserId });
  if (!student) throw new AppError("Student profile not found", 404, "NOT_FOUND");

  const previousKey = student.resumeKey;
  const key = await uploadCvToS3(String(student._id), file);

  if (previousKey) {
    await deleteCvFromS3(previousKey);
  }

  await Resume.updateMany({ studentId: student._id }, { isActive: false });

  const now = new Date();
  const resume = await Resume.create({
    studentId: student._id,
    userId: studentUserId,
    fileName: file.originalname,
    filePath: key,
    fileSize: file.size,
    mimeType: file.mimetype,
    isActive: true,
    uploadedAt: now,
  });

  student.resumeKey = key;
  student.resumeOriginalName = file.originalname;
  student.resumeUpdatedAt = now;
  student.resumeUrl = key;
  await student.save();

  const previewUrl = await getCvSignedUrl(key);
  return { ...resume.toObject(), previewUrl };
}

export async function getMyResumes(studentUserId: string) {
  const student = await Student.findOne({ userId: studentUserId }).lean();
  if (!student) throw new AppError("Profile not found", 404, "NOT_FOUND");
  return Resume.find({ studentId: student._id }).sort({ uploadedAt: -1 }).lean();
}

export async function deleteResume(studentUserId: string, resumeId: string) {
  const student = await Student.findOne({ userId: studentUserId });
  if (!student) throw new AppError("Profile not found", 404, "NOT_FOUND");

  const resume = await Resume.findOne({ _id: resumeId, studentId: student._id });
  if (!resume) throw new AppError("Resume not found", 404, "NOT_FOUND");

  await deleteCvFromS3(resume.filePath);
  if (student.resumeKey === resume.filePath) {
    student.resumeKey = null;
    student.resumeOriginalName = null;
    student.resumeUpdatedAt = null;
    student.resumeUrl = null;
    await student.save();
  }
  await resume.deleteOne();
}
