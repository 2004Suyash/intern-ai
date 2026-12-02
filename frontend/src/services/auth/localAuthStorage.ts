import { mockCompanies } from "@/data/companies";
import { mockStudents } from "@/data/students";
import type { UserRole } from "@/types/user";

const REGISTERED_USERS_KEY = "internai_registered_users";
const CUSTOM_STUDENTS_KEY = "internai_custom_students";
const CUSTOM_COMPANIES_KEY = "internai_custom_companies";
const CUSTOM_ADMINS_KEY = "internai_custom_admins";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  phone?: string;
  isVerified: boolean;
  createdAt: string;
}

export function getStoredUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveStoredUser(user: StoredUser): void {
  if (typeof window === "undefined") return;
  try {
    const list = getStoredUsers().filter(
      (u) => u.email.toLowerCase() !== user.email.toLowerCase()
    );
    list.push(user);
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

export function persistAccessToken(accessToken?: string): void {
  if (typeof window === "undefined" || !accessToken) return;
  try {
    localStorage.setItem("auth-storage", JSON.stringify({ state: { accessToken } }));
    localStorage.setItem("intern-ai-token", accessToken);
  } catch {
    // ignore storage errors
  }
}

export function ensureLocalRoleProfile(params: {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  isGoogle?: boolean;
}): void {
  if (typeof window === "undefined") return;
  const { userId, name, email, role, phone, isGoogle } = params;
  const emailLower = email.toLowerCase();

  try {
    if (role === "student") {
      const customStudents = JSON.parse(localStorage.getItem(CUSTOM_STUDENTS_KEY) || "[]");
      if (customStudents.some((s: { email: string }) => s.email.toLowerCase() === emailLower)) {
        return;
      }

      const now = new Date().toISOString();
      customStudents.push({
        id: `s_${userId}`,
        userId,
        fullName: name,
        email: emailLower,
        phone: phone || "",
        dateOfBirth: "",
        gender: "Prefer not to say",
        state: "",
        city: "",
        university: "",
        branch: "",
        degree: "",
        cgpa: 0,
        graduationYear: 2026,
        education: [],
        skills: [],
        interests: [],
        preferredLocations: [],
        preferredSectors: [],
        workMode: "Hybrid",
        previousInternships: [],
        profileCompletion: 20,
        verificationStatus: "Pending",
        isActive: true,
        createdAt: now,
        updatedAt: now,
      });
      localStorage.setItem(CUSTOM_STUDENTS_KEY, JSON.stringify(customStudents));
    } else if (role === "company") {
      const customCompanies = JSON.parse(localStorage.getItem(CUSTOM_COMPANIES_KEY) || "[]");
      if (customCompanies.some((c: { email: string }) => c.email.toLowerCase() === emailLower)) {
        return;
      }

      const now = new Date().toISOString();
      customCompanies.push({
        id: `c_${userId}`,
        userId,
        companyName: name,
        email: emailLower,
        phone: phone || "9876543210",
        website: isGoogle ? "https://internai.gov.in" : "https://example.com",
        industry: isGoogle ? "Information Technology" : "Software Development",
        companyType: "Private",
        employeeCount: "51-200",
        city: "Bengaluru",
        state: "Karnataka",
        address: isGoogle ? "Tech Park, Cyber Hub" : "Tech Park, Outer Ring Road",
        description: isGoogle
          ? "AI-driven technology enterprise."
          : "Innovative enterprise and software engineering company.",
        verificationStatus: "Verified",
        isActive: true,
        createdAt: now,
        updatedAt: now,
      });
      localStorage.setItem(CUSTOM_COMPANIES_KEY, JSON.stringify(customCompanies));
    } else if (role === "admin") {
      const customAdmins = JSON.parse(localStorage.getItem(CUSTOM_ADMINS_KEY) || "[]");
      if (customAdmins.some((a: { email: string }) => a.email.toLowerCase() === emailLower)) {
        return;
      }

      const now = new Date().toISOString();
      customAdmins.push({
        id: `a_${userId}`,
        userId,
        fullName: name,
        email: emailLower,
        phone: phone || "9876543212",
        department: "PM Internship Operations",
        designation: "Platform Administrator",
        accessLevel: "platform_admin",
        isActive: true,
        createdAt: now,
        updatedAt: now,
      });
      localStorage.setItem(CUSTOM_ADMINS_KEY, JSON.stringify(customAdmins));
    }
  } catch {
    // ignore storage errors
  }
}

export function getLocalStudentProfile(userId: string) {
  if (typeof window !== "undefined") {
    try {
      const custom = JSON.parse(localStorage.getItem(CUSTOM_STUDENTS_KEY) || "[]");
      const found = custom.find(
        (s: { userId: string; id: string }) => s.userId === userId || s.id === userId
      );
      if (found) return found;
    } catch {
      // ignore storage errors
    }
  }
  return (
    mockStudents.find((s) => s.userId === userId || s.id === userId) ??
    (userId === "u1_seed" ? mockStudents[0] : null)
  );
}

export function getLocalCompanyProfile(userId: string) {
  if (typeof window !== "undefined") {
    try {
      const custom = JSON.parse(localStorage.getItem(CUSTOM_COMPANIES_KEY) || "[]");
      const found = custom.find(
        (c: { userId: string; id: string }) => c.userId === userId || c.id === userId
      );
      if (found) return found;
    } catch {
      // ignore storage errors
    }
  }
  return (
    mockCompanies.find((c) => c.userId === userId || c.id === userId) ??
    (userId === "u11_seed" ? mockCompanies[0] : null)
  );
}

function saveLocalEntityProfile<T extends { userId?: string; email?: string }>(
  storageKey: string,
  params: { userId: string; email?: string; name?: string },
  updates: Record<string, unknown>,
  createFallback: () => T
): Record<string, unknown> | null {
  if (typeof window === "undefined") return null;
  const emailLower = params.email?.toLowerCase();

  try {
    const custom = JSON.parse(localStorage.getItem(storageKey) || "[]") as Record<string, unknown>[];
    const idx = custom.findIndex(
      (item) =>
        item.userId === params.userId ||
        (emailLower && String(item.email || "").toLowerCase() === emailLower)
    );

    const now = new Date().toISOString();
    let updatedRecord: Record<string, unknown>;

    if (idx >= 0) {
      updatedRecord = { ...custom[idx], ...updates, updatedAt: now };
      custom[idx] = updatedRecord;
    } else {
      updatedRecord = { ...createFallback(), ...updates, updatedAt: now };
      custom.push(updatedRecord);
    }

    localStorage.setItem(storageKey, JSON.stringify(custom));

    const nextName =
      typeof updates.fullName === "string"
        ? updates.fullName
        : typeof updates.companyName === "string"
        ? updates.companyName
        : undefined;
    const nextAvatar =
      typeof updates.avatar === "string"
        ? updates.avatar
        : typeof updates.logo === "string"
        ? updates.logo
        : undefined;

    if (nextName !== undefined || nextAvatar !== undefined) {
      const users = getStoredUsers();
      const uIdx = users.findIndex(
        (u) => u.id === params.userId || (emailLower && u.email.toLowerCase() === emailLower)
      );
      if (uIdx >= 0) {
        if (nextName !== undefined) users[uIdx].name = nextName;
        if (nextAvatar !== undefined) {
          (users[uIdx] as StoredUser & { avatar?: string }).avatar = nextAvatar;
        }
        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
      }
    }

    return updatedRecord;
  } catch {
    return null;
  }
}

export function saveLocalStudentProfile(
  params: { userId: string; email?: string; name?: string },
  updates: Record<string, unknown>
): Record<string, unknown> | null {
  const emailLower = params.email?.toLowerCase();
  const isSeedAarav = emailLower === "aarav@student.com" || params.userId === "u1";
  return saveLocalEntityProfile(CUSTOM_STUDENTS_KEY, params, updates, () => {
    const matched = mockStudents.find(
      (s) =>
        s.userId === params.userId ||
        (emailLower && s.email.toLowerCase() === emailLower)
    );
    if (matched) {
      return {
        ...matched,
        id: `s_${params.userId}`,
        userId: params.userId,
        fullName: params.name || matched.fullName,
        email: emailLower || matched.email,
      };
    }
    if (isSeedAarav) {
      return {
        ...mockStudents[0],
        id: `s_${params.userId}`,
        userId: params.userId,
        fullName: params.name || mockStudents[0].fullName,
        email: emailLower || mockStudents[0].email,
      };
    }
    return {
      id: `s_${params.userId}`,
      userId: params.userId,
      fullName: params.name || "Student",
      email: emailLower || "",
      phone: "",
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  });
}

export function saveLocalStudentAvatar(
  params: { userId: string; email?: string; name?: string },
  avatar: string
): void {
  saveLocalStudentProfile(params, { avatar, profilePhoto: avatar });
}

export function saveLocalCompanyProfile(
  params: { userId: string; email?: string; name?: string },
  updates: Record<string, unknown>
): Record<string, unknown> | null {
  const emailLower = params.email?.toLowerCase();
  return saveLocalEntityProfile(CUSTOM_COMPANIES_KEY, params, updates, () => {
    const base =
      mockCompanies.find(
        (c) =>
          c.userId === params.userId ||
          (emailLower && c.email.toLowerCase() === emailLower)
      ) ?? mockCompanies[0];
    return {
      ...base,
      id: `c_${params.userId}`,
      userId: params.userId,
      companyName: params.name || base.companyName,
      email: emailLower || base.email,
    };
  });
}
