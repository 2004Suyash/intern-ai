"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Student } from "@/types/student";
import { mockStudents } from "@/data/students";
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

function normalizeStudentRecord(raw: Record<string, unknown>, base: Student): Student {
  const rawEducation = Array.isArray(raw.education) ? raw.education : [];
  const education =
    rawEducation.length > 0
      ? rawEducation.map((edu, idx) => {
          const item = (edu || {}) as Record<string, unknown>;
          return {
            id: String(item.id || item._id || `edu_${idx}`),
            degree: String(item.degree || raw.degree || base.degree || "B.Tech"),
            institution: String(item.institution || raw.university || base.university || "University"),
            branch: String(item.branch || raw.branch || base.branch || "Computer Science"),
            cgpa: typeof item.cgpa === "number" ? item.cgpa : Number(raw.cgpa || base.cgpa || 0),
            startYear: typeof item.startYear === "number" ? item.startYear : 2022,
            endYear: typeof item.endYear === "number" ? item.endYear : null,
            isCurrently: Boolean(item.isCurrently ?? true),
          };
        })
      : base.education;

  const rawWorkMode = raw.workMode || raw.preferredWorkMode || base.workMode;
  const workMode: Student["workMode"] =
    rawWorkMode === "Remote" || rawWorkMode === "Hybrid" || rawWorkMode === "On-site" || rawWorkMode === "Any"
      ? rawWorkMode
      : "Any";

  const resolvedAvatar =
    typeof raw.profilePhoto === "string"
      ? raw.profilePhoto
      : typeof raw.avatar === "string"
      ? raw.avatar
      : base.avatar;

  return {
    ...base,
    id: String(raw._id || raw.id || base.id),
    userId: String(raw.userId || base.userId),
    fullName: String(raw.fullName || base.fullName),
    email: String(raw.email || base.email),
    phone: String(raw.phone || base.phone || ""),
    avatar: resolvedAvatar || undefined,
    dateOfBirth: String(raw.dateOfBirth || base.dateOfBirth || ""),
    gender: (raw.gender as Student["gender"]) || base.gender,
    state: String(raw.state || base.state || "India"),
    city: String(raw.city || base.city || "New Delhi"),
    university: String(raw.university || base.university || ""),
    branch: String(raw.branch || base.branch || ""),
    degree: String(raw.degree || base.degree || ""),
    cgpa: typeof raw.cgpa === "number" && raw.cgpa > 0 ? raw.cgpa : base.cgpa,
    graduationYear:
      typeof raw.graduationYear === "number" && raw.graduationYear > 0
        ? raw.graduationYear
        : base.graduationYear,
    education,
    skills: toStringList(raw.skills, base.skills),
    interests: toStringList(raw.interests, base.interests),
    preferredLocations: toStringList(raw.preferredLocations, base.preferredLocations),
    preferredSectors: toStringList(raw.preferredSectors, base.preferredSectors),
    workMode,
    previousInternships: Array.isArray(raw.previousInternships)
      ? (raw.previousInternships as Student["previousInternships"])
      : base.previousInternships,
    profileCompletion:
      typeof raw.profileCompletion === "number" ? raw.profileCompletion : base.profileCompletion,
    verificationStatus:
      (raw.verificationStatus as Student["verificationStatus"]) || base.verificationStatus,
    isActive: typeof raw.isActive === "boolean" ? raw.isActive : base.isActive,
    resumeKey: (raw.resumeKey as string | null | undefined) ?? base.resumeKey,
    resumeOriginalName:
      (raw.resumeOriginalName as string | null | undefined) ?? base.resumeOriginalName,
    resumeUpdatedAt: (raw.resumeUpdatedAt as string | null | undefined) ?? base.resumeUpdatedAt,
    resumeUrl: (raw.resumeUrl as string | null | undefined) ?? base.resumeUrl,
    previewUrl: (raw.previewUrl as string | null | undefined) ?? base.previewUrl,
    linkedinUrl: typeof raw.linkedinUrl === "string" ? raw.linkedinUrl : base.linkedinUrl,
    githubUrl: typeof raw.githubUrl === "string" ? raw.githubUrl : base.githubUrl,
    createdAt: String(raw.createdAt || base.createdAt),
    updatedAt: String(raw.updatedAt || base.updatedAt),
  };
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

  const localBaseStudent = useMemo<Student | null>(() => {
    if (!user) return null;

    const templateBase: Student = {
      ...mockStudents[0],
      id: `s_${user.id}`,
      userId: user.id,
      fullName: user.name || "Student",
      email: user.email,
      avatar: user.avatar,
    };

    if (typeof window !== "undefined") {
      try {
        const custom = JSON.parse(localStorage.getItem("internai_custom_students") || "[]");
        const found = custom.find(
          (s: Record<string, unknown>) =>
            s.userId === user.id ||
            String(s.email || "").toLowerCase() === user.email?.toLowerCase()
        );
        if (found) return normalizeStudentRecord(found, templateBase);
      } catch {
        // ignore storage errors
      }
    }

    const foundMock = mockStudents.find(
      (s) => s.userId === user.id || s.email?.toLowerCase() === user.email?.toLowerCase()
    );
    if (foundMock) return foundMock;

    if (user.role === "student") {
      return templateBase;
    }
    return null;
  }, [user]);

  useEffect(() => {
    let active = true;
    if (!user || user.role !== "student") {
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

  const student = useMemo<Student | null>(() => {
    if (!localBaseStudent) return null;
    const base = liveStudent ? normalizeStudentRecord(liveStudent, localBaseStudent) : localBaseStudent;
    return user?.avatar !== undefined
      ? { ...base, avatar: user.avatar || undefined }
      : base;
  }, [localBaseStudent, liveStudent, user]);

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
    return getMergedStudentApplications(student?.id, student?.email);
  }, [student?.id, student?.email, appRevision]);

  const recommendations = useMemo(() => {
    const list = mockRecommendations.filter((r) => r.studentId === student?.id);
    return list.length > 0 ? list : mockRecommendations.slice(0, 5);
  }, [student?.id]);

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
    const list = mockAssessmentResults.filter((r) => r.studentId === student?.id);
    return list.length > 0 ? list : mockAssessmentResults;
  }, [student?.id]);

  const suitabilityResults = useMemo(() => {
    const list = mockSuitabilityResults.filter((r) => r.studentId === student?.id);
    return list.length > 0 ? list : mockSuitabilityResults.slice(0, 3);
  }, [student?.id]);

  const readinessProfiles = useMemo(() => {
    const list = mockReadinessProfiles.filter((r) => r.studentId === student?.id);
    return list.length > 0 ? list : mockReadinessProfiles.slice(0, 1);
  }, [student?.id]);

  const checkIns = useMemo(() => {
    const list = mockCheckIns.filter((c) => c.studentId === student?.id);
    return list.length > 0 ? list : mockCheckIns.slice(0, 3);
  }, [student?.id]);

  const feedbacks = useMemo(() => {
    const list = mockStudentFeedback.filter((f) => f.studentId === student?.id);
    return list.length > 0 ? list : mockStudentFeedback.slice(0, 2);
  }, [student?.id]);

  const outcomes = useMemo(() => {
    const list = mockInternshipOutcomes.filter((o) => o.studentId === student?.id);
    return list.length > 0 ? list : mockInternshipOutcomes.slice(0, 1);
  }, [student?.id]);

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
      applicationsCount:    applications.length,
      recommendationsCount: recommendations.length,
      shortlistedCount:     applications.filter((a) => a.status === "Shortlisted").length,
      allocationsCount:     allocations.filter((a) => a.status === "Approved").length,
      topMatchScore:        recommendations[0]?.matchScore ?? 0,
      topSuitability:       suitabilityResults[0]?.overallScore ?? 0,
      currentReadiness:     readinessProfiles[0]?.currentReadiness ?? 0,
      assessmentsPassed:    assessmentResults.filter((r) => r.passed).length,
    },
  };
}
