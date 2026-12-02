"use client";

import { mockApplications } from "@/data/applications";
import { mockInternships } from "@/data/internships";
import { mockStudents } from "@/data/students";
import { companyApiService } from "@/services/api/companyApiService";
import { studentApiService } from "@/services/api/studentApiService";
import { ensureBackendAccessToken } from "@/services/auth/sessionSync";
import type { Allocation } from "@/types/allocation";
import type {
  ApplicantDetails,
  Application,
  ApplicationStatus,
  ScoreBreakdown,
} from "@/types/application";
import type { Internship } from "@/types/internship";
import type { Notification } from "@/types/notification";
import type { Student } from "@/types/student";

const LIVE_APPLICATIONS_KEY = "internai_live_applications";
const APPLICATION_OVERRIDES_KEY = "internai_application_overrides";
const LIVE_NOTIFICATIONS_KEY = "internai_live_notifications";
export const APPLICATIONS_CHANGED_EVENT = "internai:applications-changed";

interface ApplicationOverride {
  status: ApplicationStatus;
  notes?: string;
  updatedAt: string;
}

function isBrowser() {
  return typeof window !== "undefined";
}

function isMongoObjectId(id: string) {
  return /^[a-f\d]{24}$/i.test(id);
}

function emitApplicationsChanged() {
  if (isBrowser()) {
    window.dispatchEvent(new Event(APPLICATIONS_CHANGED_EVENT));
  }
}

export function readLiveApplications(): Application[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(LIVE_APPLICATIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Application[]) : [];
  } catch {
    return [];
  }
}

function writeLiveApplications(apps: Application[]) {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(LIVE_APPLICATIONS_KEY, JSON.stringify(apps));
  } catch {
    // If large DataURL caused QuotaExceededError, strip heavy base64 cvUrl and retry cleanly
    const compact = apps.map((app) =>
      app.applicantDetails?.cvUrl?.startsWith("data:")
        ? {
            ...app,
            applicantDetails: {
              ...app.applicantDetails,
              cvUrl: undefined,
            },
          }
        : app
    );
    try {
      localStorage.setItem(LIVE_APPLICATIONS_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage errors
    }
  }
}

function readApplicationOverrides(): Record<string, ApplicationOverride> {
  if (!isBrowser()) return {};
  try {
    const raw = localStorage.getItem(APPLICATION_OVERRIDES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ApplicationOverride>) : {};
  } catch {
    return {};
  }
}

function writeApplicationOverride(id: string, override: ApplicationOverride) {
  if (!isBrowser()) return;
  try {
    const current = readApplicationOverrides();
    current[id] = override;
    localStorage.setItem(APPLICATION_OVERRIDES_KEY, JSON.stringify(current));
  } catch {
    // ignore storage errors
  }
}

function applyOverride(
  app: Application,
  overrides: Record<string, ApplicationOverride>
): Application {
  const override = overrides[app.id];
  if (!override) return app;
  return {
    ...app,
    status: override.status,
    notes: override.notes !== undefined ? override.notes : app.notes,
    updatedAt: override.updatedAt,
  };
}

export function normalizeBackendApplication(raw: Record<string, unknown>): Application {
  const breakdownRaw = (raw.scoreBreakdown as Record<string, unknown>) || {};
  const matchScore = Number(raw.matchScore ?? breakdownRaw.overall ?? 0);
  const detailsRaw = raw.applicantDetails as Record<string, unknown> | undefined;

  return {
    id: String(raw._id || raw.id || ""),
    studentId: String(raw.studentId || ""),
    studentName: String(raw.studentName || detailsRaw?.fullName || "Student"),
    internshipId: String(raw.internshipId || ""),
    internshipTitle: String(raw.internshipTitle || "Internship"),
    companyId: String(raw.companyId || ""),
    companyName: String(raw.companyName || "Company"),
    status: (raw.status as ApplicationStatus) || "Applied",
    appliedAt: String(raw.appliedAt || raw.createdAt || new Date().toISOString()),
    updatedAt: String(raw.updatedAt || raw.appliedAt || new Date().toISOString()),
    coverLetter: detailsRaw?.coverLetter ? String(detailsRaw.coverLetter) : undefined,
    notes: typeof raw.notes === "string" ? raw.notes : undefined,
    matchedSkills: Array.isArray(raw.matchedSkills) ? raw.matchedSkills.map(String) : undefined,
    missingSkills: Array.isArray(raw.missingSkills) ? raw.missingSkills.map(String) : undefined,
    applicantDetails: detailsRaw
      ? {
          fullName: String(detailsRaw.fullName || raw.studentName || ""),
          email: String(detailsRaw.email || ""),
          phone: String(detailsRaw.phone || ""),
          degreeName: String(detailsRaw.degreeName || ""),
          branch: String(detailsRaw.branch || ""),
          university: String(detailsRaw.university || ""),
          cgpa: Number(detailsRaw.cgpa ?? 0),
          graduationYear: Number(detailsRaw.graduationYear ?? 2026),
          linkedinUrl: detailsRaw.linkedinUrl ? String(detailsRaw.linkedinUrl) : "",
          githubUrl: detailsRaw.githubUrl ? String(detailsRaw.githubUrl) : "",
          experienceType:
            detailsRaw.experienceType === "Experienced" ? "Experienced" : "Fresher",
          experienceSummary: detailsRaw.experienceSummary
            ? String(detailsRaw.experienceSummary)
            : "",
          skills: Array.isArray(detailsRaw.skills) ? detailsRaw.skills.map(String) : [],
          cvFileName: detailsRaw.cvFileName ? String(detailsRaw.cvFileName) : undefined,
          cvUrl: detailsRaw.cvUrl ? String(detailsRaw.cvUrl) : undefined,
          coverLetter: detailsRaw.coverLetter ? String(detailsRaw.coverLetter) : undefined,
        }
      : undefined,
    matchScore,
    scoreBreakdown: {
      skillMatch: Number(breakdownRaw.skillMatch ?? matchScore),
      qualification: Number(breakdownRaw.qualification ?? 85),
      location: Number(breakdownRaw.location ?? 85),
      interest: Number(breakdownRaw.interest ?? 85),
      experience: Number(breakdownRaw.experience ?? 75),
      overall: Number(breakdownRaw.overall ?? matchScore),
    },
  };
}

export function computeApplicationMatch(
  details: ApplicantDetails,
  internship: Internship
): {
  matchScore: number;
  scoreBreakdown: ScoreBreakdown;
  matchedSkills: string[];
  missingSkills: string[];
} {
  const applicantSkillsLower = new Set(details.skills.map((s) => s.trim().toLowerCase()));
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const reqSkill of internship.requiredSkills) {
    if (applicantSkillsLower.has(reqSkill.trim().toLowerCase())) {
      matchedSkills.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  }

  const skillMatch =
    internship.requiredSkills.length > 0
      ? Math.round((matchedSkills.length / internship.requiredSkills.length) * 100)
      : 80;

  const cgpaRatio =
    internship.minimumCGPA > 0
      ? Math.min(100, Math.round((details.cgpa / internship.minimumCGPA) * 90))
      : 90;

  const branchMatched = internship.eligibleBranches.some(
    (b) =>
      details.branch.toLowerCase().includes(b.toLowerCase()) ||
      b.toLowerCase().includes(details.branch.toLowerCase())
  );
  const qualification = Math.min(100, Math.round((cgpaRatio + (branchMatched ? 100 : 75)) / 2));

  const experience = details.experienceType === "Experienced" ? 92 : 74;
  const location = 85;
  const interest = details.coverLetter?.trim() ? 92 : 82;

  const overall = Math.round(
    skillMatch * 0.4 +
      qualification * 0.25 +
      experience * 0.15 +
      location * 0.1 +
      interest * 0.1
  );

  return {
    matchScore: Math.max(40, Math.min(99, overall)),
    scoreBreakdown: {
      skillMatch,
      qualification,
      location,
      interest,
      experience,
      overall: Math.max(40, Math.min(99, overall)),
    },
    matchedSkills,
    missingSkills,
  };
}

function readFileAsDataUrl(file: File): Promise<string | undefined> {
  return new Promise((resolve) => {
    if (file.size > 2 * 1024 * 1024) {
      resolve(undefined);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : undefined);
    reader.onerror = () => resolve(undefined);
    reader.readAsDataURL(file);
  });
}

export async function submitApplicationWorkflow(params: {
  student: Student;
  internship: Internship;
  details: ApplicantDetails;
  cvFile?: File | null;
}): Promise<Application> {
  const { student, internship, details, cvFile } = params;

  let cvFileName = details.cvFileName;
  let cvUrl = details.cvUrl;
  let resumeId: string | undefined;

  if (cvFile) {
    cvFileName = cvFile.name;
    try {
      const token = await ensureBackendAccessToken();
      if (token) {
        const uploadRes = await studentApiService.uploadResume(cvFile);
        cvFileName = uploadRes.data?.fileName || cvFile.name;
        cvUrl = uploadRes.data?.previewUrl || cvUrl;
      }
    } catch {
      // Fallback to local data URL when backend/S3 is offline
    }
    if (!cvUrl) {
      cvUrl = await readFileAsDataUrl(cvFile);
    }
  }

  const finalDetails: ApplicantDetails = {
    ...details,
    cvFileName,
    cvUrl,
  };

  const match = computeApplicationMatch(finalDetails, internship);
  const now = new Date().toISOString();

  let backendApp: Application | null = null;
  if (isMongoObjectId(internship.id)) {
    try {
      const token = await ensureBackendAccessToken();
      if (token) {
        const res = (await studentApiService.applyForInternship(internship.id, {
          resumeId,
          applicantDetails: finalDetails as unknown as Record<string, unknown>,
        })) as { data?: Record<string, unknown> };
        if (res?.data) {
          backendApp = normalizeBackendApplication(res.data);
        }
      }
    } catch {
      // Persist locally if backend is unreachable
    }
  }

  const newApp: Application = backendApp ?? {
    id: `app_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    studentId: student.id,
    studentName: finalDetails.fullName,
    studentAvatar: student.avatar,
    internshipId: internship.id,
    internshipTitle: internship.title,
    companyId: internship.companyId,
    companyName: internship.companyName,
    status: "Applied",
    appliedAt: now,
    updatedAt: now,
    coverLetter: finalDetails.coverLetter,
    applicantDetails: finalDetails,
    matchedSkills: match.matchedSkills,
    missingSkills: match.missingSkills,
    matchScore: match.matchScore,
    scoreBreakdown: match.scoreBreakdown,
  };

  const existing = readLiveApplications().filter(
    (item) =>
      !(
        item.internshipId === internship.id &&
        (item.studentId === student.id ||
          item.applicantDetails?.email?.toLowerCase() === finalDetails.email.toLowerCase())
      )
  );
  writeLiveApplications([newApp, ...existing]);
  emitApplicationsChanged();

  return newApp;
}

interface StoredDecisionNotification extends Notification {
  studentId?: string;
  studentEmail?: string;
  applicationId?: string;
}

function readLiveNotifications(): StoredDecisionNotification[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(LIVE_NOTIFICATIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as StoredDecisionNotification[]) : [];
  } catch {
    return [];
  }
}

function pushApplicationDecisionNotification(app: Application, status: ApplicationStatus, notes?: string) {
  if (!isBrowser()) return;
  if (!["Allocated", "Shortlisted", "Rejected", "Waitlisted"].includes(status)) return;

  const titleByStatus: Record<string, string> = {
    Allocated: `Application Approved — ${app.internshipTitle}`,
    Shortlisted: `Shortlisted — ${app.internshipTitle}`,
    Rejected: `Application Update — ${app.internshipTitle}`,
    Waitlisted: `Application Waitlisted — ${app.internshipTitle}`,
  };

  const messageByStatus: Record<string, string> = {
    Allocated: `${app.companyName} approved your application for ${app.internshipTitle}. Check My Allocation for details.`,
    Shortlisted: `${app.companyName} shortlisted your application for ${app.internshipTitle}.`,
    Rejected: notes
      ? `${app.companyName} did not select your application for ${app.internshipTitle}. Remark: ${notes}`
      : `${app.companyName} did not select your application for ${app.internshipTitle}.`,
    Waitlisted: notes
      ? `${app.companyName} placed your application on hold for ${app.internshipTitle}. Note: ${notes}`
      : `${app.companyName} placed your application on the waitlist for ${app.internshipTitle}.`,
  };

  const entry: StoredDecisionNotification = {
    id: `notif_app_${app.id}_${status}_${Date.now()}`,
    userId: app.studentId,
    studentId: app.studentId,
    studentEmail: app.applicantDetails?.email?.toLowerCase(),
    applicationId: app.id,
    type: status === "Allocated" ? "ALLOCATION" : status === "Shortlisted" ? "SHORTLIST" : "APPLICATION",
    title: titleByStatus[status] || `Update — ${app.internshipTitle}`,
    message: messageByStatus[status] || `Your application status changed to ${status}.`,
    isRead: false,
    link: status === "Allocated" ? "/student/allocations" : `/student/applications/${app.id}`,
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = readLiveNotifications().filter((n) => n.applicationId !== app.id);
    localStorage.setItem(LIVE_NOTIFICATIONS_KEY, JSON.stringify([entry, ...existing]));
  } catch {
    // ignore storage errors
  }
}

export async function updateApplicationDecisionWorkflow(params: {
  applicationId: string;
  status: ApplicationStatus;
  notes?: string;
}): Promise<Application | null> {
  const { applicationId, status, notes } = params;
  const now = new Date().toISOString();

  if (isMongoObjectId(applicationId)) {
    try {
      const token = await ensureBackendAccessToken();
      if (token) {
        await companyApiService.updateApplicationStatus(applicationId, status, notes);
      }
    } catch {
      // Local override remains intact
    }
  }

  const live = readLiveApplications();
  let updated: Application | null = null;

  const nextLive = live.map((app) => {
    if (app.id !== applicationId) return app;
    updated = {
      ...app,
      status,
      notes: notes !== undefined ? notes : app.notes,
      updatedAt: now,
    };
    return updated;
  });

  if (updated) {
    writeLiveApplications(nextLive);
  }

  writeApplicationOverride(applicationId, { status, notes, updatedAt: now });

  const resolvedApp =
    updated ??
    (() => {
      const mockMatch = mockApplications.find((a) => a.id === applicationId);
      return mockMatch ? { ...mockMatch, status, notes, updatedAt: now } : null;
    })();

  if (resolvedApp) {
    pushApplicationDecisionNotification(resolvedApp, status, notes);
  }

  emitApplicationsChanged();
  return resolvedApp;
}

export function getMergedStudentApplications(
  studentId?: string,
  studentEmail?: string
): Application[] {
  const overrides = readApplicationOverrides();
  return readLiveApplications()
    .filter((app) => {
      if (studentId && app.studentId === studentId) return true;
      if (
        studentEmail &&
        app.applicantDetails?.email?.toLowerCase() === studentEmail.toLowerCase()
      ) {
        return true;
      }
      return false;
    })
    .map((app) => applyOverride(app, overrides));
}

export function getMergedCompanyApplications(
  companyId?: string,
  companyName?: string
): Application[] {
  const overrides = readApplicationOverrides();
  const allLive = readLiveApplications().map((app) => applyOverride(app, overrides));
  const normalizedName = companyName?.trim().toLowerCase();

  return allLive.filter((app) => {
    if (!companyId && !normalizedName) return true;
    if (companyId && app.companyId === companyId) return true;
    if (normalizedName && app.companyName.trim().toLowerCase() === normalizedName) return true;
    // Live submissions targeting shared catalog internships (e.g. c1..c20) remain reviewable by test/Mongo company accounts
    if (/^c\d+$/.test(app.companyId)) return true;
    return false;
  });
}

export function getMergedApplicationById(id: string): Application | null {
  const overrides = readApplicationOverrides();
  const live = readLiveApplications().find((a) => a.id === id);
  if (live) return applyOverride(live, overrides);
  const mock = mockApplications.find((a) => a.id === id);
  return mock ? applyOverride(mock, overrides) : null;
}

export function hasStudentAppliedToInternship(
  internshipId: string,
  studentId?: string,
  studentEmail?: string
): Application | null {
  const apps = getMergedStudentApplications(studentId, studentEmail);
  return apps.find((a) => a.internshipId === internshipId && a.status !== "Withdrawn") ?? null;
}

export function buildFallbackApplicantDetails(app: Application): ApplicantDetails {
  if (app.applicantDetails) return app.applicantDetails;
  const student = mockStudents.find((s) => s.id === app.studentId);
  return {
    fullName: student?.fullName || app.studentName,
    email: student?.email || "",
    phone: student?.phone || "",
    degreeName: student?.degree || "B.Tech",
    branch: student?.branch || "Computer Science",
    university: student?.university || "",
    cgpa: student?.cgpa ?? 0,
    graduationYear: student?.graduationYear ?? 2026,
    linkedinUrl: student?.linkedinUrl || "",
    githubUrl: student?.githubUrl || "",
    experienceType:
      (student?.previousInternships?.length ?? 0) > 0 ? "Experienced" : "Fresher",
    experienceSummary:
      student?.previousInternships
        ?.map((p) => `${p.role} at ${p.company} (${p.duration})`)
        .join("; ") || "",
    skills: student?.skills || [],
    cvFileName: student?.resumeOriginalName || undefined,
    cvUrl: student?.previewUrl || student?.resumeUrl || undefined,
    coverLetter: app.coverLetter,
  };
}

export function buildAllocationFromApplication(app: Application): Allocation {
  const internship = mockInternships.find((i) => i.id === app.internshipId);
  const location = internship ? `${internship.city}, ${internship.state}` : "Bengaluru, Karnataka";
  return {
    id: `alloc_${app.id}`,
    studentId: app.studentId,
    studentName: app.studentName,
    internshipId: app.internshipId,
    internshipTitle: app.internshipTitle,
    companyId: app.companyId,
    companyName: app.companyName,
    location,
    workMode: internship?.workMode || "Hybrid",
    startDate: internship?.startDate || app.appliedAt,
    endDate: internship?.endDate || app.updatedAt,
    stipend: internship?.stipendMax || internship?.stipendMin || 20000,
    matchScore: app.matchScore,
    scoreBreakdown: {
      skillMatch: app.scoreBreakdown.skillMatch,
      qualification: app.scoreBreakdown.qualification,
      location: app.scoreBreakdown.location,
      interest: app.scoreBreakdown.interest,
      experience: app.scoreBreakdown.experience,
      overall: app.scoreBreakdown.overall,
    },
    status: "Approved",
    reviewedAt: app.updatedAt,
    reviewNotes: app.notes,
    selectionReasons: app.matchedSkills?.length
      ? [`Matched skills: ${app.matchedSkills.join(", ")}`]
      : [`Approved by ${app.companyName}`],
    createdAt: app.appliedAt,
    updatedAt: app.updatedAt,
  };
}

export function getLiveNotificationsForStudent(params: {
  userId?: string;
  studentId?: string;
  email?: string;
  applications: Application[];
}): Notification[] {
  const { userId, studentId, email, applications } = params;
  const emailLower = email?.toLowerCase();

  const stored = readLiveNotifications().filter((n) => {
    if (userId && n.userId === userId) return true;
    if (studentId && n.studentId === studentId) return true;
    if (emailLower && n.studentEmail === emailLower) return true;
    return applications.some((app) => app.id === n.applicationId);
  });

  const seenAppIds = new Set(stored.map((n) => n.applicationId).filter(Boolean));
  const derived: Notification[] = applications
    .filter((app) => ["Allocated", "Shortlisted", "Rejected"].includes(app.status) && !seenAppIds.has(app.id))
    .map((app) => ({
      id: `notif_derived_${app.id}_${app.status}`,
      userId: userId || app.studentId,
      type:
        app.status === "Allocated"
          ? "ALLOCATION"
          : app.status === "Shortlisted"
          ? "SHORTLIST"
          : "APPLICATION",
      title:
        app.status === "Allocated"
          ? `Application Approved — ${app.internshipTitle}`
          : app.status === "Shortlisted"
          ? `Shortlisted — ${app.internshipTitle}`
          : `Application Update — ${app.internshipTitle}`,
      message:
        app.status === "Allocated"
          ? `${app.companyName} approved your application for ${app.internshipTitle}.`
          : app.status === "Rejected" && app.notes
          ? `${app.companyName} rejected your application. Remark: ${app.notes}`
          : `${app.companyName} updated your application status to ${app.status}.`,
      isRead: false,
      link:
        app.status === "Allocated" ? "/student/allocations" : `/student/applications/${app.id}`,
      createdAt: app.updatedAt,
    }));

  return [...stored, ...derived].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
