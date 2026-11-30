import { Student } from "../models/Student";
import { AppError } from "../middleware/errorMiddleware";

export async function requireStudentByUserId(userId: string) {
  const student = await Student.findOne({ userId }).lean();
  if (!student) throw new AppError("Profile not found", 404, "NOT_FOUND");
  return student;
}
