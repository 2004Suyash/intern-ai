import mongoose from "mongoose";
import { Internship } from "../models/Internship";
import { Student } from "../models/Student";
import { Rule } from "../models/Rule";
import { ScoreWeights } from "../utils/scoreCalculator";

export const DEFAULT_SCORE_WEIGHTS: ScoreWeights = {
  skillMatch: 40,
  qualification: 20,
  location: 15,
  interest: 15,
  experience: 10,
};

export const DEFAULT_ELIGIBILITY_CRITERIA = {
  minimumCGPA: 6.0,
  minimumSkills: 2,
  requireResume: false,
  requireVerification: false,
  allowedBranches: [] as string[],
};

export async function getAllocationWeights(): Promise<ScoreWeights> {
  const rule = await Rule.findOne({ type: "matching", isActive: true }).lean();
  if (rule?.weights) return rule.weights as ScoreWeights;
  return DEFAULT_SCORE_WEIGHTS;
}

export async function getEligibilityCriteria() {
  const rule = await Rule.findOne({ type: "eligibility", isActive: true }).lean();
  return rule?.eligibilityCriteria ?? DEFAULT_ELIGIBILITY_CRITERIA;
}

export function buildStudentProfile(student: InstanceType<typeof Student>) {
  return {
    skills: student.skills.map((sk: { name: string }) => sk.name),
    interests: student.interests,
    preferredLocations: student.preferredLocations,
    preferredSectors: student.preferredSectors,
    preferredWorkMode: student.preferredWorkMode,
    cgpa: student.cgpa,
    graduationYear: student.graduationYear,
    branch: student.branch,
    degree: student.degree,
    city: student.city ?? "",
    state: student.state ?? "",
    experienceCount: (student.projects?.length ?? 0) + (student.previousInternships?.length ?? 0),
  };
}

export function buildInternshipProfile(internship: InstanceType<typeof Internship>) {
  return {
    requiredSkills: internship.requiredSkills,
    sector: internship.sector,
    location: `${internship.city}, ${internship.state}`,
    city: internship.city,
    state: internship.state,
    workMode: internship.workMode,
    minimumCGPA: internship.minimumCGPA,
    eligibleBranches: internship.eligibleBranches,
    qualification: internship.qualification,
  };
}

export function isStudentEligibleForRule(
  student: InstanceType<typeof Student>,
  eligibility: typeof DEFAULT_ELIGIBILITY_CRITERIA
): boolean {
  if (student.cgpa < eligibility.minimumCGPA) return false;
  if (student.skills.length < eligibility.minimumSkills) return false;
  if (eligibility.requireVerification && student.verificationStatus !== "Verified") return false;
  return true;
}

export function supportsMongoTransactions(): boolean {
  const desc = (mongoose.connection as unknown as {
    client?: { topology?: { description?: { setName?: string; type?: string } } };
  }).client?.topology?.description;
  return Boolean(
    desc?.setName || desc?.type === "ReplicaSetWithPrimary" || desc?.type === "Sharded"
  );
}
