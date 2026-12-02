import { api, ApiError, getApiBaseUrl } from "./apiClient";
import { ensureBackendAccessToken } from "../auth/sessionSync";
import type { StudentResumeData } from "@/types/student";

export const studentApiService = {
  getProfile: () =>
    api.get("/students/profile"),

  updateProfile: (data: Record<string, unknown>) =>
    api.put("/students/profile", data),

  updateSkills: (skills: unknown[]) =>
    api.put("/students/skills", { skills }),

  updateEducation: (education: unknown[]) =>
    api.put("/students/education", { education }),

  getDashboard: () =>
    api.get("/students/dashboard"),

  getById: (id: string) =>
    api.get(`/students/${id}`),

  // Applications
  getMyApplications: (params?: { page?: number; limit?: number; status?: string }) =>
    api.get("/applications/my", params),

  applyForInternship: (
    internshipId: string,
    payload?: { resumeId?: string; applicantDetails?: Record<string, unknown> }
  ) =>
    api.post("/applications", {
      internshipId,
      resumeId: payload?.resumeId,
      applicantDetails: payload?.applicantDetails,
    }),

  withdrawApplication: (id: string) =>
    api.put(`/applications/${id}/withdraw`),

  getApplicationById: (id: string) =>
    api.get(`/applications/${id}`),

  // Allocations
  getMyAllocations: () =>
    api.get("/allocations/student/my"),

  // Recommendations
  getRecommendations: () =>
    api.get("/matching/recommendations"),

  generateRecommendations: () =>
    api.post("/matching/recommendations/generate"),

  // Notifications
  getNotifications: (params?: { page?: number; limit?: number }) =>
    api.get("/notifications", params),

  getUnreadCount: () =>
    api.get("/notifications/unread-count"),

  markNotificationRead: (id: string) =>
    api.patch(`/notifications/${id}/read`),

  markAllRead: () =>
    api.patch("/notifications/read-all"),

  // Skill gap & intelligence
  getSkillGap: () =>
    api.get("/skill-gap"),

  getSkillGapForInternship: (internshipId: string) =>
    api.get(`/skill-gap/internship/${internshipId}`),

  getReadiness: (internshipId?: string) =>
    api.get("/readiness", internshipId ? { internshipId } : undefined),

  runSimulator: (internshipId: string, changes: Record<string, unknown>) =>
    api.post("/simulator", { internshipId, changes }),

  getRoadmap: () =>
    api.get("/career-roadmap"),

  generateRoadmap: (internshipId?: string) =>
    api.post("/career-roadmap/generate", internshipId ? { internshipId } : {}),

  updateRoadmapProgress: (id: string, stepId: string, status: string) =>
    api.put(`/career-roadmap/${id}`, { stepId, status }),

  // Resume (AWS S3 + MongoDB Atlas)
  getResume: async () => {
    await ensureBackendAccessToken();
    return api.get<{ success: boolean; data: StudentResumeData }>("/students/resume");
  },

  uploadResume: async (
    file: File
  ): Promise<{ success: boolean; message: string; data: StudentResumeData }> => {
    let token = await ensureBackendAccessToken();
    if (!token) {
      throw new ApiError(
        "Unable to connect to your live student session. Please sign out and sign in again.",
        401,
        "UNAUTHORIZED"
      );
    }

    const sendUpload = async (bearerToken: string) => {
      const form = new FormData();
      form.append("resume", file);

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30000);

      try {
        const res = await fetch(`${getApiBaseUrl()}/students/resume`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${bearerToken}` },
          body: form,
          signal: controller.signal,
        });
        clearTimeout(timer);

        const data = await res
          .json()
          .catch(() => ({ success: false, message: "Invalid response from server" }));

        return { res, data };
      } catch (err: unknown) {
        clearTimeout(timer);
        if (err instanceof ApiError) throw err;
        throw new ApiError("Backend server is offline or upload timed out", 503, "NETWORK_ERROR");
      }
    };

    let { res, data } = await sendUpload(token);

    if (res.status === 401) {
      const refreshedToken = await ensureBackendAccessToken(true);
      if (refreshedToken) {
        token = refreshedToken;
        ({ res, data } = await sendUpload(token));
      }
    }

    if (!res.ok || !data.success) {
      throw new ApiError(
        data.message ?? "Failed to upload resume",
        res.status,
        data.error?.code
      );
    }

    return data;
  },

  getResumes: () =>
    api.get("/resumes"),

  deleteResume: (id: string) =>
    api.delete(`/resumes/${id}`),

  // Verification & check-in
  generateQR: () =>
    api.post("/verification/generate-qr"),

  checkIn: (method: string, token?: string) =>
    api.post("/check-in", { method, token }),

  checkOut: () =>
    api.post("/check-out"),

  getCheckIns: () =>
    api.get("/check-in/student"),

  // Feedback
  submitFeedback: (data: Record<string, unknown>) =>
    api.post("/feedback", data),

  getMyFeedback: () =>
    api.get("/feedback/my"),

  // Outcomes & insights
  getOutcomes: () =>
    api.get("/outcomes/me"),

  getInsights: () =>
    api.get("/insights/me"),

  // Swap
  requestSwap: (targetStudentId: string, reason: string) =>
    api.post("/swaps/request", { targetStudentId, reason }),
};
