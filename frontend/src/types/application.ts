export type ApplicationStatus =
  | "Applied"
  | "Shortlisted"
  | "Rejected"
  | "Waitlisted"
  | "Allocated"
  | "Withdrawn";

export type ExperienceLevel = "Fresher" | "Experienced";

export interface ApplicantDetails {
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
  experienceType: ExperienceLevel;
  experienceSummary?: string;
  skills: string[];
  cvFileName?: string;
  cvUrl?: string;
  coverLetter?: string;
}

export interface ScoreBreakdown {
  skillMatch: number;
  qualification: number;
  location: number;
  interest: number;
  experience: number;
  overall: number;
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  internshipId: string;
  internshipTitle: string;
  companyId: string;
  companyName: string;

  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;

  coverLetter?: string;
  applicantDetails?: ApplicantDetails;
  matchedSkills?: string[];
  missingSkills?: string[];
  notes?: string;
  matchScore: number;

  // Score breakdown
  scoreBreakdown: ScoreBreakdown;
}
