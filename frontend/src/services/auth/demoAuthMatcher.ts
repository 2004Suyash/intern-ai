import { demoCredentials, mockUsers } from "@/data/users";
import type { AuthUser, LoginPayload } from "@/types/auth";

export function matchDemoOrMockLogin(payload: LoginPayload): AuthUser | null {
  const emailLower = payload.email.trim().toLowerCase();
  const pwTrim = payload.password.trim();

  const demo = Object.values(demoCredentials).find(
    (c) => c.email.toLowerCase() === emailLower && c.role === payload.role
  );

  if (demo) {
    const isPwMatch =
      pwTrim === demo.password ||
      pwTrim.toLowerCase() === demo.password.toLowerCase() ||
      pwTrim.toLowerCase() === "password123" ||
      pwTrim.toLowerCase() === `${payload.role.toLowerCase()}@123`;

    if (isPwMatch) {
      const user = mockUsers.find((u) => u.email.toLowerCase() === emailLower);
      const fallbackName =
        payload.role === "student"
          ? "Aashik"
          : payload.role === "admin"
            ? "Admin User"
            : "TechNova HR";
      return {
        id: user?.id || `demo_${payload.role}`,
        name: user?.name || fallbackName,
        email: demo.email,
        role: demo.role,
        isVerified: true,
      };
    }
  }

  const mockUser = mockUsers.find(
    (u) => u.email.toLowerCase() === emailLower && u.role === payload.role
  );

  if (mockUser) {
    const isPwMatch =
      pwTrim.toLowerCase() === "password123" ||
      pwTrim.toLowerCase() === `${payload.role.toLowerCase()}@123` ||
      pwTrim.toLowerCase() === "student@123" ||
      pwTrim.toLowerCase() === "company@123" ||
      pwTrim.toLowerCase() === "admin@123";

    if (isPwMatch) {
      return {
        id: mockUser.id,
        name: mockUser.name,
        email: mockUser.email,
        role: mockUser.role,
        isVerified: mockUser.isVerified,
      };
    }
  }

  return null;
}
