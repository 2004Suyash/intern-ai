"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Student } from "@/types/student";
import type { Recommendation } from "@/types/recommendation";
import type { ReadinessBreakdown } from "@/types/readiness";
import { mockStudents } from "@/data/students";
import { mockInternships } from "@/data/internships";
import { mockRecommendations } from "@/data/recommendations";
import { mockAssessmentResults } from "@/data/assessments";
import { mockSuitabilityResults } from "@/data/suitability";
import { mockReadinessProfiles } from "@/data/readiness";
import { mockCheckIns } from "@/data/verification";
import { mockStudentFeedback, mockInternshipOutcomes } from "@/data/evaluations";
import { useAuthStore } from "@/store/authStore";
import { studentApiService } from "@/services/api/studentApiService";
import { ensureBackendAccessToken } from "@/services/auth/sessionSync";
import {
  saveLocalStudentAvatar,
  saveLocalStudentProfile,
} from "@/services/auth/localAuthStorage";
import {
  APPLICATIONS_CHANGED_EVENT,
  buildAllocationFromApplication,
  getMergedStudentApplications,
} from "@/services/applicationStore";

function toStringList(items: unknown, fallback: string[]): string[] {
  if (!Array.isArray(items)) return fallback;
  return items
    .map((item) => {
      if (typeof item === "string") return item.trim();
      if (item && typeof item === "object" && "name" in item) {
        return String((item as { name?: unknown }).name ?? "").trim();
      }
      return "";
    })
    .filter(Boolean);
}

function computeProfileCompletion(student: {
  fullName?: string;
  phone?: string;
  city?: string;
  university?: string;
  degree?: string;
  education?: unknown[];
  skills?: string[];
  resumeKey?: string | null;
  resumeOriginalName?: string | null;
  resumeUrl?: string | null;
  preferredLocations?: string[];
  preferredSectors?: string[];
}): number {
  let score = 0;
  if (student.fullName?.trim()) score += 15;
  if (student.phone?.trim() || student.city?.trim()) score += 15;
  if (
    student.university?.trim() ||
    student.degree?.trim() ||
    (student.education?.length ?? 0) > 0
  ) {
    score += 25;
  }
  if ((student.skills?.length ?? 0) > 0) score += 20;
  if (student.resumeKey || student.resumeOriginalName || student.resumeUrl) score += 15;
  if (
    (student.preferredLocations?.length ?? 0) > 0 ||
    (student.preferredSectors?.length ?? 0) > 0
  ) {
    score += 10;
  }
  return Math.min(100, score);
}

function normalizeStudentRecord(raw: Record<string, unknown>, base: Student): Student {
  const rawEducation = Array.isArray(raw.education) ? raw.education : [];
  const education =
    rawEducation.length > 0
      ? rawEducation.map((edu, idx) => {
          const item = (edu || {}) as Record<string, unknown>;
          return {
            id: String(item.id || item._id || `edu_${idx}`),
            degree: String(item.degree || raw.degree || base.degree || ""),
            institution: String(item.institution || raw.university || base.university || ""),
            branch: String(item.branch || raw.branch || base.branch || ""),
            cgpa: typeof item.cgpa === "number" ? item.cgpa : Number(raw.cgpa || base.cgpa || 0),
            startYear: typeof item.startYear === "number" ? item.startYear : 2022,
            endYear: typeof item.endYear === "number" ? item.endYear : null,
            isCurrently: Boolean(item.isCurrently ?? true),
          };
        })
      : base.education;

  const rawWorkMode = raw.workMode || raw.preferredWorkMode || base.workMode;
  const workMode: Student["workMode"] =
    rawWorkMode === "Remote" ||
    rawWorkMode === "Hybrid" ||
    rawWorkMode === "On-site" ||
    rawWorkMode === "Any"
      ? rawWorkMode
      : "Hybrid";

  const resolvedAvatar =
    typeof raw.profilePhoto === "string"
      ? raw.profilePhoto
      : typeof raw.avatar === "string"
      ? raw.avatar
      : base.avatar;

  const resolvedEmail = String(raw.email || base.email || "").toLowerCase();
  const isSeedAarav = resolvedEmail === "aarav@student.com";
  const rawLinkedin = typeof raw.linkedinUrl === "string" ? raw.linkedinUrl : base.linkedinUrl;
  const rawGithub = typeof raw.githubUrl === "string" ? raw.githubUrl : base.githubUrl;

  const skills = toStringList(raw.skills, base.skills);
  const interests = toStringList(raw.interests, base.interests);
  const preferredLocations = toStringList(raw.preferredLocations, base.preferredLocations);
  const preferredSectors = toStringList(raw.preferredSectors, base.preferredSectors);
  const fullName = String(raw.fullName || base.fullName);
  const phone = String(raw.phone ?? base.phone ?? "");
  const state = String(raw.state ?? base.state ?? "");
  const city = String(raw.city ?? base.city ?? "");
  const university = String(raw.university ?? base.university ?? "");
  const branch = String(raw.branch ?? base.branch ?? "");
  const degree = String(raw.degree ?? base.degree ?? "");
  const resumeKey = (raw.resumeKey as string | null | undefined) ?? base.resumeKey;
  const resumeOriginalName =
    (raw.resumeOriginalName as string | null | undefined) ?? base.resumeOriginalName;
  const resumeUrl = (raw.resumeUrl as string | null | undefined) ?? base.resumeUrl;

  const computedCompletion = computeProfileCompletion({
    fullName,
    phone,
    city,
    university,
    degree,
    education,
    skills,
    resumeKey,
    resumeOriginalName,
    resumeUrl,
    preferredLocations,
    preferredSectors,
  });

  return {
    ...base,
    id: String(raw._id || raw.id || base.id),
    userId: String(raw.userId || base.userId),
    fullName,
    email: String(raw.email || base.email),
    phone,
    avatar: resolvedAvatar || undefined,
    dateOfBirth: String(raw.dateOfBirth || base.dateOfBirth || ""),
    gender: (raw.gender as Student["gender"]) || base.gender,
    state,
    city,
    university,
    branch,
    degree,
    cgpa: typeof raw.cgpa === "number" ? raw.cgpa : Number(raw.cgpa ?? base.cgpa ?? 0),
    graduationYear:
      typeof raw.graduationYear === "number" && raw.graduationYear > 0
        ? raw.graduationYear
        : base.graduationYear,
    education,
    skills,
    interests,
    preferredLocations,
    preferredSectors,
    workMode,
    previousInternships: Array.isArray(raw.previousInternships)
      ? (raw.previousInternships as Student["previousInternships"])
      : base.previousInternships,
    profileCompletion: isSeedAarav
      ? typeof raw.profileCompletion === "number"
        ? raw.profileCompletion
        : base.profileCompletion
      : computedCompletion,
    verificationStatus:
      (raw.verificationStatus as Student["verificationStatus"]) || base.verificationStatus,
    isActive: typeof raw.isActive === "boolean" ? raw.isActive : base.isActive,
    resumeKey,
    resumeOriginalName,
    resumeUpdatedAt: (raw.resumeUpdatedAt as string | null | undefined) ?? base.resumeUpdatedAt,
    resumeUrl,
    previewUrl: (raw.previewUrl as string | null | undefined) ?? base.previewUrl,
    linkedinUrl:
      !isSeedAarav && rawLinkedin === "https://linkedin.com/in/aarav-sharma" ? "" : rawLinkedin,
    githubUrl:
      !isSeedAarav && rawGithub === "https://github.com/aarav-sharma" ? "" : rawGithub,
    createdAt: String(raw.createdAt || base.createdAt),
    updatedAt: String(raw.updatedAt || base.updatedAt),
  };
}

function buildDynamicRecommendations(student: Student, appliedIds: Set<string>): Recommendation[] {
  if (!student.skills || student.skills.length === 0) return [];
  const studentSkillsLower = new Set(student.skills.map((s) => s.trim().toLowerCase()));

  return mockInternships
    .filter((i) => i.status === "Active")
    .map((internship) => {
      const matched = internship.requiredSkills.filter((req) =>
        studentSkillsLower.has(req.trim().toLowerCase())
      );
      const skillMatch =
        internship.requiredSkills.length > 0
          ? Math.round((matched.length / internship.requiredSkills.length) * 100)
          : 70;
      const qualification =
        student.cgpa > 0 && internship.minimumCGPA > 0
          ? Math.min(100, Math.round((student.cgpa / internship.minimumCGPA) * 90))
          : 75;
      const location =
        student.preferredLocations?.some(
          (l) => l.toLowerCase() === internship.city.toLowerCase() || l.toLowerCase() === "remote"
        )
          ? 95
          : 70;
      const interest = 80;
      const experience = (student.previousInternships?.length ?? 0) > 0 ? 90 : 70;
      const matchScore = Math.round(
        skillMatch * 0.45 +
          qualification * 0.2 +
          location * 0.15 +
          interest * 0.1 +
          experience * 0.1
      );

      return {
        id: `rec_${student.id}_${internship.id}`,
        studentId: student.id,
        internshipId: internship.id,
        internshipTitle: internship.title,
        companyId: internship.companyId,
        companyName: internship.companyName,
        sector: internship.sector,
        location: `${internship.city}, ${internship.state}`,
        workMode: internship.workMode,
        stipendMin: internship.stipendMin,
        stipendMax: internship.stipendMax,
        duration: internship.duration,
        matchScore,
        scoreBreakdown: { skillMatch, qualification, location, interest, experience },
        matchReasons:
          matched.length > 0
            ? [`Matched skills: ${matched.join(", ")}`]
            : ["Aligned with your academic stream"],
        whyThisMatch:
          matched.length > 0
            ? `Matches ${matched.length} of ${internship.requiredSkills.length} required skills.`
            : "Fits your graduation background.",
        isSaved: false,
        isApplied: appliedIds.has(internship.id),
        createdAt: internship.createdAt,
      };
    })
    .filter((rec) => rec.scoreBreakdown.skillMatch > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
}

export function useStudent() {
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const [liveStudent, setLiveStudent] = useState<Record<string, unknown> | null>(null);
  const [appRevision, setAppRevision] = useState(0);

  useEffect(() => {
    const onChanged = () => setAppRevision((r) => r + 1);
    window.addEventListener(APPLICATIONS_CHANGED_EVENT, onChanged);
    return () => window.removeEventListener(APPLICATIONS_CHANGED_EVENT, onChanged);
  }, []);

  const localBaseStudent = useMemo<Student>(() => {
    if (!user) return mockStudents[0];

    const isDemoSeedUser =
      user.id === "u1" || user.email?.toLowerCase() === "aarav@student.com";

    const emptyBase: Student = {
      id: `s_${user.id}`,
      userId: user.id,
      fullName: user.name || "Student",
      email: user.email,
      phone: "",
      avatar: user.avatar,
      dateOfBirth: "",
      gender: "Prefer not to say",
      state: "",
      city: "",
      education: [],
      university: "",
      branch: "",
      degree: "",
      cgpa: 0,
      graduationYear: 2026,
      skills: [],
      interests: [],
      preferredLocations: [],
      preferredSectors: [],
      workMode: "Hybrid",
      previousInternships: [],
      profileCompletion: 15,
      verificationStatus: "Pending",
      isActive: true,
      linkedinUrl: "",
      githubUrl: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const templateBase = isDemoSeedUser
      ? {
          ...mockStudents[0],
          id: `s_${user.id}`,
          userId: user.id,
          fullName: user.name || mockStudents[0].fullName,
          email: user.email,
          avatar: user.avatar,
        }
      : emptyBase;

    if (typeof window !== "undefined") {
      try {
        const custom = JSON.parse(localStorage.getItem("internai_custom_students") || "[]");
        const found = custom.find(
          (s: Record<string, unknown>) =>
            s.userId === user.id ||
            (user.email &&
              String(s.email || "").toLowerCase() === user.email.toLowerCase())
        );
        if (found) return normalizeStudentRecord(found, templateBase);
      } catch {
        // ignore storage errors
      }
    }

    const foundMock = mockStudents.find(
      (s) =>
        s.userId === user.id ||
        (user.email && s.email?.toLowerCase() === user.email.toLowerCase())
    );
    if (foundMock) return foundMock;

    return templateBase;
  }, [user]);

  useEffect(() => {
    let active = true;
    const isStudentRole = !user?.role || user.role.toLowerCase() === "student";
    if (!user || !isStudentRole) {
      return () => {
        active = false;
      };
    }

    (async () => {
      try {
        const token = await ensureBackendAccessToken();
        if (!token || !active) return;
        const res = (await studentApiService.getProfile()) as {
          data?: Record<string, unknown>;
        };
        if (active && res?.data) {
          setLiveStudent(res.data);
        }
      } catch {
        // Keep local normalized fallback if backend profile fetch fails
      }
    })();

    return () => {
      active = false;
    };
  }, [user]);

  const student = useMemo<Student>(() => {
    const isStudentRole = !user?.role || user.role.toLowerCase() === "student";
    const base =
      isStudentRole && liveStudent
        ? normalizeStudentRecord(liveStudent, localBaseStudent)
        : localBaseStudent;
    return user?.avatar !== undefined
      ? { ...base, avatar: user.avatar || undefined }
      : base;
  }, [localBaseStudent, liveStudent, user]);

  const isSeedStudent =
    student.id === "s1" || student.email?.toLowerCase() === "aarav@student.com";

  const updateAvatar = useCallback(
    async (avatarUrl: string) => {
      if (!user) return;
      updateUser({ avatar: avatarUrl });
      saveLocalStudentAvatar(
        { userId: user.id, email: user.email, name: user.name },
        avatarUrl
      );
      setLiveStudent((prev) =>
        prev ? { ...prev, profilePhoto: avatarUrl, avatar: avatarUrl } : prev
      );

      try {
        const token = await ensureBackendAccessToken();
        if (token) {
          await studentApiService.updateProfile({ profilePhoto: avatarUrl });
        }
      } catch {
        // Local persistence remains active when backend is offline
      }
    },
    [user, updateUser]
  );

  const applications = useMemo(() => {
    void appRevision;
    return getMergedStudentApplications(student.id, student.email);
  }, [student.id, student.email, appRevision]);

  const recommendations = useMemo(() => {
    if (isSeedStudent) {
      const seeded = mockRecommendations.filter((r) => r.studentId === student.id);
      if (seeded.length > 0) return seeded;
    }
    const appliedIds = new Set(applications.map((a) => a.internshipId));
    return buildDynamicRecommendations(student, appliedIds);
  }, [isSeedStudent, student, applications]);

  const allocations = useMemo(
    () =>
      applications
        .filter((a) => a.status === "Allocated")
        .map(buildAllocationFromApplication),
    [applications]
  );

  const activeAllocation = useMemo(
    () => allocations.find((a) => a.status === "Approved") ?? allocations[0] ?? null,
    [allocations]
  );

  const assessmentResults = useMemo(() => {
    if (isSeedStudent) return mockAssessmentResults.filter((r) => r.studentId === student.id);
    return mockAssessmentResults.filter((r) => r.studentId === student.id);
  }, [isSeedStudent, student.id]);

  const suitabilityResults = useMemo(() => {
    if (isSeedStudent) return mockSuitabilityResults.filter((r) => r.studentId === student.id);
    return mockSuitabilityResults.filter((r) => r.studentId === student.id);
  }, [isSeedStudent, student.id]);

  const computedReadiness = useMemo<ReadinessBreakdown>(() => {
    if (isSeedStudent) {
      const seedProfile = mockReadinessProfiles.find((r) => r.studentId === student.id);
      if (seedProfile) return seedProfile.breakdown;
    }
    const skillReadiness = Math.min(100, (student.skills?.length ?? 0) * 18);
    const assessmentReadiness =
      assessmentResults.length > 0
        ? Math.round(
            assessmentResults.reduce((sum, item) => sum + item.percentage, 0) /
              assessmentResults.length
          )
        : 0;
    const projectReadiness = Math.min(
      100,
      (student.previousInternships?.length ?? 0) * 40 +
        (student.resumeKey || student.resumeOriginalName ? 35 : 0) +
        (student.githubUrl ? 25 : 0)
    );
    const qualificationReadiness =
      student.cgpa > 0
        ? Math.min(100, Math.round(student.cgpa * 10))
        : student.university
        ? 60
        : 0;
    const experienceReadiness = Math.min(100, (student.previousInternships?.length ?? 0) * 50);
    const profileScore = student.profileCompletion ?? 0;
    const overallReadiness = Math.round(
      skillReadiness * 0.3 +
        assessmentReadiness * 0.25 +
        projectReadiness * 0.15 +
        qualificationReadiness * 0.15 +
        profileScore * 0.15
    );

    return {
      skillReadiness,
      assessmentReadiness,
      projectReadiness,
      qualificationReadiness,
      experienceReadiness,
      overallReadiness,
    };
  }, [isSeedStudent, student, assessmentResults]);

  const readinessProfiles = useMemo(() => {
    if (isSeedStudent) {
      const list = mockReadinessProfiles.filter((r) => r.studentId === student.id);
      if (list.length > 0) return list;
    }
    return [
      {
        id: `readiness_${student.id}`,
        studentId: student.id,
        internshipId: "",
        internshipTitle: "Target Internship",
        companyName: "",
        currentReadiness: computedReadiness.overallReadiness,
        breakdown: computedReadiness,
        actions: [],
        calculatedAt: student.updatedAt,
      },
    ];
  }, [isSeedStudent, student.id, student.updatedAt, computedReadiness]);

  const checkIns = useMemo(
    () => mockCheckIns.filter((c) => c.studentId === student.id),
    [student.id]
  );

  const feedbacks = useMemo(
    () => mockStudentFeedback.filter((f) => f.studentId === student.id),
    [student.id]
  );

  const outcomes = useMemo(
    () => mockInternshipOutcomes.filter((o) => o.studentId === student.id),
    [student.id]
  );

  const updateProfile = useCallback(
    async (updates: Partial<Student>) => {
      if (!user || !student) return;

      const mergedEducation = updates.education ?? student.education;
      const primaryEdu = mergedEducation[0];
      const normalizedUpdates: Partial<Student> = {
        ...updates,
        university: updates.university ?? primaryEdu?.institution ?? student.university,
        cgpa: updates.cgpa ?? primaryEdu?.cgpa ?? student.cgpa,
      };

      if (normalizedUpdates.fullName && normalizedUpdates.fullName !== user.name) {
        updateUser({ name: normalizedUpdates.fullName });
      }

      const savedLocal = saveLocalStudentProfile(
        { userId: user.id, email: user.email, name: user.name },
        normalizedUpdates as Record<string, unknown>
      );

      setLiveStudent((prev) => ({
        ...(prev ?? savedLocal ?? {}),
        ...normalizedUpdates,
      }));

      try {
        const token = await ensureBackendAccessToken();
        if (!token) return;

        const profilePayload: Record<string, unknown> = {
          fullName: normalizedUpdates.fullName,
          phone: normalizedUpdates.phone,
          city: normalizedUpdates.city,
          state: normalizedUpdates.state,
          degree: normalizedUpdates.degree,
          branch: normalizedUpdates.branch,
          university: normalizedUpdates.university,
          cgpa: normalizedUpdates.cgpa,
          graduationYear: normalizedUpdates.graduationYear,
          linkedinUrl: normalizedUpdates.linkedinUrl ?? "",
          githubUrl: normalizedUpdates.githubUrl ?? "",
          interests: normalizedUpdates.interests,
          preferredLocations: normalizedUpdates.preferredLocations,
          preferredSectors: normalizedUpdates.preferredSectors,
          preferredWorkMode:
            normalizedUpdates.workMode === "Any" ? "Hybrid" : normalizedUpdates.workMode,
          previousInternships: (normalizedUpdates.previousInternships ?? []).map((exp) => ({
            company: exp.company,
            role: exp.role,
            duration: exp.duration,
            year: exp.year,
            description: exp.description,
          })),
        };

        await studentApiService.updateProfile(profilePayload);

        if (normalizedUpdates.skills) {
          await studentApiService.updateSkills(
            normalizedUpdates.skills.map((name) => ({
              name,
              level: "Intermediate",
              yearsOfExperience: 0,
            }))
          );
        }

        if (normalizedUpdates.education) {
          await studentApiService.updateEducation(
            normalizedUpdates.education.map((edu) => ({
              degree: edu.degree,
              branch: edu.branch || normalizedUpdates.branch || "Computer Science",
              institution: edu.institution,
              cgpa: Number(edu.cgpa) || 0,
              startYear: Number(edu.startYear) || 2022,
              endYear: edu.isCurrently ? undefined : Number(edu.endYear) || undefined,
              isCurrently: Boolean(edu.isCurrently),
            }))
          );
        }
      } catch {
        // Local persistence keeps edits intact if backend is offline
      }
    },
    [user, student, updateUser]
  );

  const topRecommendationScore = recommendations[0]?.matchScore ?? 0;
  const topApplicationScore =
    applications.length > 0 ? Math.max(...applications.map((a) => a.matchScore)) : 0;
  const topSuitabilityScore =
    suitabilityResults[0]?.overallScore ??
    (recommendations.length > 0
      ? Math.round((topRecommendationScore + computedReadiness.overallReadiness) / 2)
      : topApplicationScore);

  return {
    student,
    updateAvatar,
    updateProfile,
    applications,
    recommendations,
    allocations,
    activeAllocation,
    assessmentResults,
    suitabilityResults,
    readinessProfiles,
    checkIns,
    feedbacks,
    outcomes,
    stats: {
      applicationsCount: applications.length,
      recommendationsCount: recommendations.length,
      shortlistedCount: applications.filter((a) => a.status === "Shortlisted").length,
      allocationsCount: allocations.length,
      topMatchScore: Math.max(topRecommendationScore, topApplicationScore),
      topSuitability: topSuitabilityScore,
      currentReadiness: computedReadiness.overallReadiness,
      assessmentsPassed: assessmentResults.filter((r) => r.passed).length,
    },
  };
}
