"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useStudent } from "@/hooks/useStudent";
import {
  APPLICATIONS_CHANGED_EVENT,
  getMergedStudentApplications,
  normalizeBackendApplication,
} from "@/services/applicationStore";
import { studentApiService } from "@/services/api/studentApiService";
import { ensureBackendAccessToken } from "@/services/auth/sessionSync";
import type { Application, ApplicationStatus } from "@/types/application";

export function useApplications() {
  const user = useAuthStore((s) => s.user);
  const { student } = useStudent();
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | "all">("all");
  const [revision, setRevision] = useState(0);
  const [backendApps, setBackendApps] = useState<Application[]>([]);

  useEffect(() => {
    const onChanged = () => setRevision((r) => r + 1);
    window.addEventListener(APPLICATIONS_CHANGED_EVENT, onChanged);
    return () => window.removeEventListener(APPLICATIONS_CHANGED_EVENT, onChanged);
  }, []);

  useEffect(() => {
    let active = true;
    if (!user || user.role !== "student") return;

    (async () => {
      try {
        const token = await ensureBackendAccessToken();
        if (!token || !active) return;
        const res = (await studentApiService.getMyApplications({ limit: 50 })) as {
          data?: Record<string, unknown>[];
        };
        if (active && Array.isArray(res?.data)) {
          setBackendApps(res.data.map(normalizeBackendApplication));
        }
      } catch {
        // Keep local merged applications if backend is offline
      }
    })();

    return () => {
      active = false;
    };
  }, [user, revision]);

  const all = useMemo(() => {
    void revision;
    const localMerged = getMergedStudentApplications(student?.id, student?.email || user?.email);
    const seen = new Set(localMerged.map((a) => a.id));
    return [...localMerged, ...backendApps.filter((a) => !seen.has(a.id))];
  }, [student?.id, student?.email, user?.email, backendApps, revision]);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return all;
    return all.filter((a) => a.status === statusFilter);
  }, [all, statusFilter]);

  return {
    applications: filtered,
    allApplications: all,
    statusFilter,
    setStatusFilter,
    counts: {
      all: all.length,
      Applied: all.filter((a) => a.status === "Applied").length,
      Shortlisted: all.filter((a) => a.status === "Shortlisted").length,
      Rejected: all.filter((a) => a.status === "Rejected").length,
      Waitlisted: all.filter((a) => a.status === "Waitlisted").length,
      Allocated: all.filter((a) => a.status === "Allocated").length,
      Withdrawn: all.filter((a) => a.status === "Withdrawn").length,
    },
  };
}
