"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Company } from "@/types/company";
import { mockCompanies } from "@/data/companies";
import { mockInternships } from "@/data/internships";
import { useAuthStore } from "@/store/authStore";
import { companyApiService } from "@/services/api/companyApiService";
import { ensureBackendAccessToken } from "@/services/auth/sessionSync";
import { saveLocalCompanyProfile } from "@/services/auth/localAuthStorage";
import {
  APPLICATIONS_CHANGED_EVENT,
  getMergedCompanyApplications,
  normalizeBackendApplication,
} from "@/services/applicationStore";
import type { Application } from "@/types/application";

function normalizeCompanyRecord(raw: Record<string, unknown>, base: Company): Company {
  const resolvedLogo =
    typeof raw.logo === "string"
      ? raw.logo
      : typeof raw.avatar === "string"
      ? raw.avatar
      : base.logo;

  return {
    ...base,
    id: String(raw._id || raw.id || base.id),
    userId: String(raw.userId || base.userId),
    companyName: String(raw.companyName || base.companyName),
    email: String(raw.email || base.email),
    phone: String(raw.phone ?? base.phone ?? ""),
    logo: resolvedLogo || undefined,
    website: typeof raw.website === "string" ? raw.website : base.website,
    sector: String(raw.sector || raw.industry || base.sector || "Software Development"),
    description: String(raw.description ?? base.description ?? ""),
    state: String(raw.state || base.state || "Karnataka"),
    city: String(raw.city || base.city || "Bengaluru"),
    address: String(raw.address || base.address || ""),
    employeeCount: String(raw.employeeCount || raw.companySize || base.employeeCount || "51-200"),
    establishedYear:
      typeof raw.establishedYear === "number" && raw.establishedYear > 0
        ? raw.establishedYear
        : base.establishedYear,
    verificationStatus:
      (raw.verificationStatus as Company["verificationStatus"]) || base.verificationStatus,
    isActive: typeof raw.isActive === "boolean" ? raw.isActive : base.isActive,
    totalInternships:
      typeof raw.totalInternships === "number" ? raw.totalInternships : base.totalInternships,
    activeInternships:
      typeof raw.activeInternships === "number" ? raw.activeInternships : base.activeInternships,
    totalSeats: typeof raw.totalSeats === "number" ? raw.totalSeats : base.totalSeats,
    allocatedSeats:
      typeof raw.allocatedSeats === "number" ? raw.allocatedSeats : base.allocatedSeats,
    createdAt: String(raw.createdAt || base.createdAt),
    updatedAt: String(raw.updatedAt || base.updatedAt),
  };
}

export function useCompany() {
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const [liveCompany, setLiveCompany] = useState<Record<string, unknown> | null>(null);
  const [appRevision, setAppRevision] = useState(0);
  const [backendApps, setBackendApps] = useState<Application[]>([]);

  useEffect(() => {
    const onChanged = () => setAppRevision((r) => r + 1);
    window.addEventListener(APPLICATIONS_CHANGED_EVENT, onChanged);
    return () => window.removeEventListener(APPLICATIONS_CHANGED_EVENT, onChanged);
  }, []);

  const localBaseCompany = useMemo<Company>(() => {
    if (!user || user.role !== "company") {
      return mockCompanies[0];
    }

    const templateBase: Company = {
      ...mockCompanies[0],
      id: `c_${user.id}`,
      userId: user.id,
      companyName: user.name || "Company",
      email: user.email,
      logo: user.avatar,
    };

    if (typeof window !== "undefined") {
      try {
        const custom = JSON.parse(localStorage.getItem("internai_custom_companies") || "[]");
        const found = custom.find(
          (c: Record<string, unknown>) =>
            c.userId === user.id ||
            String(c.email || "").toLowerCase() === user.email?.toLowerCase()
        );
        if (found) return normalizeCompanyRecord(found, templateBase);
      } catch {
        // ignore storage errors
      }
    }

    const foundMock = mockCompanies.find(
      (c) => c.userId === user.id || c.email?.toLowerCase() === user.email?.toLowerCase()
    );
    if (foundMock) return foundMock;

    return templateBase;
  }, [user]);

  useEffect(() => {
    let active = true;
    if (!user || user.role !== "company") {
      return () => {
        active = false;
      };
    }

    (async () => {
      try {
        const token = await ensureBackendAccessToken();
        if (!token || !active) return;
        const res = (await companyApiService.getProfile()) as {
          data?: Record<string, unknown>;
        };
        if (active && res?.data) {
          setLiveCompany(res.data);
        }

        const appsRes = (await companyApiService.getApplications({ limit: 50 })) as {
          data?: Record<string, unknown>[];
        };
        if (active && Array.isArray(appsRes?.data)) {
          setBackendApps(appsRes.data.map(normalizeBackendApplication));
        }
      } catch {
        // Keep local normalized fallback if backend fetch fails
      }
    })();

    return () => {
      active = false;
    };
  }, [user]);

  const company = useMemo<Company>(() => {
    const base =
      user?.role === "company" && liveCompany
        ? normalizeCompanyRecord(liveCompany, localBaseCompany)
        : localBaseCompany;
    return user?.role === "company" && user?.avatar !== undefined
      ? { ...base, logo: user.avatar || undefined }
      : base;
  }, [localBaseCompany, liveCompany, user]);

  const internships = useMemo(() => {
    const companyNameLower = company?.companyName?.trim().toLowerCase();
    const list = mockInternships.filter(
      (i) =>
        i.companyId === company?.id ||
        (companyNameLower && i.companyName.trim().toLowerCase() === companyNameLower)
    );
    return list.length > 0 ? list : mockInternships.slice(0, 3);
  }, [company?.id, company?.companyName]);

  const applications = useMemo(() => {
    void appRevision;
    const mergedLocal = getMergedCompanyApplications(company?.id, company?.companyName);
    const seen = new Set(mergedLocal.map((a) => a.id));
    return [...mergedLocal, ...backendApps.filter((a) => !seen.has(a.id))];
  }, [company?.id, company?.companyName, backendApps, appRevision]);

  const allocations = useMemo(
    () =>
      applications
        .filter((a) => a.status === "Allocated")
        .map((a) => ({
          id: `alloc_${a.id}`,
          studentId: a.studentId,
          studentName: a.studentName,
          internshipId: a.internshipId,
          internshipTitle: a.internshipTitle,
          companyId: a.companyId,
          companyName: a.companyName,
          location: "India",
          workMode: "Hybrid",
          startDate: a.appliedAt,
          endDate: a.updatedAt,
          stipend: 20000,
          matchScore: a.matchScore,
          scoreBreakdown: {
            skillMatch: a.scoreBreakdown.skillMatch,
            qualification: a.scoreBreakdown.qualification,
            location: a.scoreBreakdown.location,
            interest: a.scoreBreakdown.interest,
            experience: a.scoreBreakdown.experience,
            overall: a.scoreBreakdown.overall,
          },
          allocationRound: 1,
          allocatedAt: a.updatedAt,
          status: "Approved" as const,
          isConfirmed: true,
          selectionReasons: a.matchedSkills?.length
            ? [`Matched skills: ${a.matchedSkills.join(", ")}`]
            : ["Approved by hiring team"],
          createdAt: a.appliedAt,
          updatedAt: a.updatedAt,
        })),
    [applications]
  );

  const updateAvatar = useCallback(
    async (avatarUrl: string) => {
      if (!user) return;
      updateUser({ avatar: avatarUrl });
      saveLocalCompanyProfile(
        { userId: user.id, email: user.email, name: user.name },
        { logo: avatarUrl, avatar: avatarUrl }
      );
      setLiveCompany((prev) =>
        prev ? { ...prev, logo: avatarUrl, avatar: avatarUrl } : prev
      );

      try {
        const token = await ensureBackendAccessToken();
        if (token) {
          await companyApiService.updateProfile({ logo: avatarUrl });
        }
      } catch {
        // Local persistence keeps logo intact when backend is offline
      }
    },
    [user, updateUser]
  );

  const updateProfile = useCallback(
    async (updates: Partial<Company>) => {
      if (!user || !company) return;

      if (updates.companyName && updates.companyName !== user.name) {
        updateUser({ name: updates.companyName });
      }

      const savedLocal = saveLocalCompanyProfile(
        { userId: user.id, email: user.email, name: user.name },
        { ...updates, industry: updates.sector ?? company.sector } as Record<string, unknown>
      );

      setLiveCompany((prev) => ({
        ...(prev ?? savedLocal ?? {}),
        ...updates,
      }));

      try {
        const token = await ensureBackendAccessToken();
        if (!token) return;

        await companyApiService.updateProfile({
          companyName: updates.companyName,
          industry: updates.sector,
          phone: updates.phone,
          website: updates.website,
          city: updates.city,
          state: updates.state,
          address: updates.address,
          companySize: updates.employeeCount,
          description: updates.description,
        });
      } catch {
        // Local persistence keeps edits intact when backend is offline
      }
    },
    [user, company, updateUser]
  );

  return {
    company,
    updateAvatar,
    updateProfile,
    internships,
    applications,
    allocations,
    stats: {
      activeInternships: internships.filter((i) => i.status === "Active").length,
      totalApplications: applications.length,
      shortlistedCount: applications.filter((a) => a.status === "Shortlisted").length,
      allocatedCount: applications.filter((a) => a.status === "Allocated").length,
      availableSeats: internships.reduce((sum, i) => sum + i.availableSeats, 0),
    },
  };
}
