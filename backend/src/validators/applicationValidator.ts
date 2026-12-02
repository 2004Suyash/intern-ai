import { z } from "zod";

export const applicantDetailsSchema = z
  .object({
    fullName: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(6),
    degreeName: z.string().min(1),
    branch: z.string().min(1),
    university: z.string().min(1),
    cgpa: z.coerce.number().min(0).max(10).default(0),
    graduationYear: z.coerce.number().int().min(2000).max(2035).default(2026),
    linkedinUrl: z.string().optional().default(""),
    githubUrl: z.string().optional().default(""),
    experienceType: z.enum(["Fresher", "Experienced"]).default("Fresher"),
    experienceSummary: z.string().optional().default(""),
    skills: z.array(z.string()).optional().default([]),
    cvFileName: z.string().optional().default(""),
    cvUrl: z.string().optional().default(""),
    coverLetter: z.string().optional().default(""),
  })
  .optional();

export const createApplicationSchema = z.object({
  internshipId: z.string().min(1),
  resumeId: z.string().optional(),
  applicantDetails: applicantDetailsSchema,
});

export const updateStatusSchema = z.object({
  status: z.enum(["Applied", "Shortlisted", "Rejected", "Waitlisted", "Allocated", "Withdrawn"]),
  notes: z.string().optional(),
});
