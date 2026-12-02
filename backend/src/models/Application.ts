import mongoose, { Document, Schema, Types } from "mongoose";

export interface IScoreBreakdown {
  skillMatch: number;
  qualification: number;
  location: number;
  interest: number;
  experience: number;
}

export interface IApplicantDetails {
  fullName: string;
  email: string;
  phone: string;
  degreeName: string;
  branch: string;
  university: string;
  cgpa: number;
  graduationYear: number;
  linkedinUrl?: string;
  githubUrl?: string;
  experienceType: "Fresher" | "Experienced";
  experienceSummary?: string;
  skills?: string[];
  cvFileName?: string;
  cvUrl?: string;
  coverLetter?: string;
}

export interface IApplication extends Document {
  studentId: Types.ObjectId;
  internshipId: Types.ObjectId;
  companyId: Types.ObjectId;
  studentName: string;
  internshipTitle: string;
  companyName: string;
  resumeId?: Types.ObjectId;
  applicantDetails?: IApplicantDetails;
  matchScore: number;
  scoreBreakdown: IScoreBreakdown;
  matchedSkills: string[];
  missingSkills: string[];
  status: "Applied" | "Shortlisted" | "Rejected" | "Waitlisted" | "Allocated" | "Withdrawn";
  appliedAt: Date;
  shortlistedAt?: Date;
  rejectedAt?: Date;
  withdrawnAt?: Date;
  allocatedAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ScoreBreakdownSchema = new Schema<IScoreBreakdown>(
  {
    skillMatch: { type: Number, default: 0 },
    qualification: { type: Number, default: 0 },
    location: { type: Number, default: 0 },
    interest: { type: Number, default: 0 },
    experience: { type: Number, default: 0 },
  },
  { _id: false }
);

const ApplicantDetailsSchema = new Schema<IApplicantDetails>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    degreeName: { type: String, required: true },
    branch: { type: String, required: true },
    university: { type: String, required: true },
    cgpa: { type: Number, default: 0 },
    graduationYear: { type: Number, default: 2026 },
    linkedinUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    experienceType: { type: String, enum: ["Fresher", "Experienced"], default: "Fresher" },
    experienceSummary: { type: String, default: "" },
    skills: [{ type: String }],
    cvFileName: { type: String, default: "" },
    cvUrl: { type: String, default: "" },
    coverLetter: { type: String, default: "" },
  },
  { _id: false }
);

const ApplicationSchema = new Schema<IApplication>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    internshipId: { type: Schema.Types.ObjectId, ref: "Internship", required: true },
    companyId: { type: Schema.Types.ObjectId, ref: "Company", required: true },
    studentName: { type: String, required: true },
    internshipTitle: { type: String, required: true },
    companyName: { type: String, required: true },
    resumeId: { type: Schema.Types.ObjectId, ref: "Resume" },
    applicantDetails: { type: ApplicantDetailsSchema },
    matchScore: { type: Number, default: 0, min: 0, max: 100 },
    scoreBreakdown: { type: ScoreBreakdownSchema, default: {} },
    matchedSkills: [{ type: String }],
    missingSkills: [{ type: String }],
    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Rejected", "Waitlisted", "Allocated", "Withdrawn"],
      default: "Applied",
    },
    appliedAt: { type: Date, default: Date.now },
    shortlistedAt: { type: Date },
    rejectedAt: { type: Date },
    withdrawnAt: { type: Date },
    allocatedAt: { type: Date },
    notes: { type: String },
  },
  { timestamps: true }
);

// Prevent duplicate applications
ApplicationSchema.index({ studentId: 1, internshipId: 1 }, { unique: true });
ApplicationSchema.index({ studentId: 1 });
ApplicationSchema.index({ internshipId: 1 });
ApplicationSchema.index({ companyId: 1 });
ApplicationSchema.index({ status: 1 });

export const Application = mongoose.model<IApplication>("Application", ApplicationSchema);
