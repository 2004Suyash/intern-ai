import { mockUsers } from "@/data/users";
import type { AuthUser, GoogleAuthPayload, LoginPayload, RegisterPayload } from "@/types/auth";
import type { UserRole } from "@/types/user";
import { authApiService } from "./api/authApiService";
import { matchDemoOrMockLogin } from "./auth/demoAuthMatcher";
import {
  ensureLocalRoleProfile,
  getLocalCompanyProfile,
  getLocalStudentProfile,
  getStoredUsers,
  persistAccessToken,
  saveStoredUser,
} from "./auth/localAuthStorage";

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function registerService(payload: RegisterPayload): Promise<AuthUser> {
  const emailLower = payload.email.trim().toLowerCase();

  const existingMock = mockUsers.find((u) => u.email.toLowerCase() === emailLower);
  const existingStored = getStoredUsers().find((u) => u.email.toLowerCase() === emailLower);
  if (existingMock || existingStored) {
    throw new Error("An account with this email already exists.");
  }

  let finalUserId = `u_${Date.now()}`;

  try {
    const res = await authApiService.register({
      name: payload.name,
      email: emailLower,
      password: payload.password,
      role: payload.role,
      phone: payload.phone,
    });
    const data = (res as { data?: { id?: string; _id?: string; accessToken?: string } })?.data;
    if (data?.accessToken) {
      persistAccessToken(data.accessToken);
    }
    if (data?.id || data?._id) {
      finalUserId = String(data.id || data._id);
    }
    if (!data?.accessToken) {
      try {
        const loginRes = await authApiService.login({
          email: emailLower,
          password: payload.password,
          role: payload.role,
        });
        const loginData = (loginRes as { data?: { accessToken?: string } })?.data;
        if (loginData?.accessToken) persistAccessToken(loginData.accessToken);
      } catch {
        // ignore if auto-login fallback is unavailable
      }
    }
  } catch (err: unknown) {
    const apiErr = err as { statusCode?: number; message?: string };
    if (
      apiErr?.statusCode === 409 ||
      apiErr?.message?.includes("already registered") ||
      apiErr?.message?.includes("already exists")
    ) {
      throw new Error("An account with this email already exists.");
    }
    if (apiErr?.statusCode && apiErr.statusCode >= 400) {
      throw new Error(apiErr.message || "Registration failed. Please check your inputs.");
    }
  }

  const authUser: AuthUser = {
    id: finalUserId,
    name: payload.name,
    email: emailLower,
    role: payload.role,
    isVerified: true,
  };

  saveStoredUser({
    id: finalUserId,
    name: payload.name,
    email: emailLower,
    password: payload.password,
    role: payload.role,
    phone: payload.phone || "",
    isVerified: true,
    createdAt: new Date().toISOString(),
  });

  ensureLocalRoleProfile({
    userId: finalUserId,
    name: payload.name,
    email: emailLower,
    role: payload.role,
    phone: payload.phone,
  });

  await delay(300);
  return authUser;
}

export async function loginService(payload: LoginPayload): Promise<AuthUser> {
  const emailLower = payload.email.trim().toLowerCase();

  try {
    const res = await authApiService.login({
      email: emailLower,
      password: payload.password,
      role: payload.role,
    });
    const data = (
      res as {
        data?: {
          accessToken?: string;
          user?: { id?: string; _id?: string; name?: string; role?: UserRole };
        };
      }
    )?.data;

    if (data) {
      persistAccessToken(data.accessToken);
      const u = data.user || {};
      const loggedUser: AuthUser = {
        id: String(u.id || u._id || `u_${Date.now()}`),
        name: u.name || payload.email.split("@")[0],
        email: emailLower,
        role: (u.role || payload.role) as UserRole,
        isVerified: true,
      };
      saveStoredUser({
        id: loggedUser.id,
        name: loggedUser.name,
        email: emailLower,
        password: payload.password,
        role: loggedUser.role,
        isVerified: true,
        createdAt: new Date().toISOString(),
      });
      return loggedUser;
    }
  } catch {
    // Fallback to local / demo accounts when backend is unreachable
  }

  const stored = getStoredUsers().find(
    (u) => u.email.toLowerCase() === emailLower && u.role === payload.role
  );
  if (stored) {
    if (stored.password && stored.password !== payload.password) {
      throw new Error("Invalid email or password.");
    }
    await delay(300);
    return {
      id: stored.id,
      name: stored.name,
      email: stored.email,
      role: stored.role,
      isVerified: stored.isVerified,
    };
  }

  const fallbackUser = matchDemoOrMockLogin(payload);
  if (fallbackUser) {
    await delay(300);
    return fallbackUser;
  }

  await delay(300);
  throw new Error("Invalid email or password.");
}

export async function googleAuthService(payload: GoogleAuthPayload): Promise<AuthUser> {
  const emailLower = payload.email.trim().toLowerCase();
  let finalUserId = `google_${Date.now()}`;
  let finalRole = payload.role;

  try {
    const res = await authApiService.googleAuth({
      email: emailLower,
      name: payload.name,
      role: payload.role,
      avatar: payload.avatar,
      googleId: payload.googleId,
    });
    const data = (
      res as {
        data?: {
          accessToken?: string;
          user?: { id?: string; _id?: string; role?: UserRole };
        };
      }
    )?.data;
    if (data) {
      persistAccessToken(data.accessToken);
      if (data.user?.id || data.user?._id) finalUserId = String(data.user.id || data.user._id);
      if (data.user?.role) finalRole = data.user.role;
    }
  } catch (err) {
    console.warn("Backend Google auth call:", err);
  }

  const existingStored = getStoredUsers().find((u) => u.email.toLowerCase() === emailLower);
  if (existingStored) {
    finalUserId = existingStored.id;
    finalRole = existingStored.role;
  } else {
    saveStoredUser({
      id: finalUserId,
      name: payload.name,
      email: emailLower,
      role: finalRole,
      isVerified: true,
      createdAt: new Date().toISOString(),
    });
  }

  ensureLocalRoleProfile({
    userId: finalUserId,
    name: payload.name,
    email: emailLower,
    role: finalRole,
    isGoogle: true,
  });

  await delay(300);
  return {
    id: finalUserId,
    name: payload.name,
    email: emailLower,
    role: finalRole,
    avatar:
      payload.avatar ||
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(payload.name)}`,
    isVerified: true,
  };
}

export async function forgotPasswordService(email: string): Promise<void> {
  const emailLower = email.trim().toLowerCase();
  try {
    await authApiService.forgotPassword(emailLower);
    return;
  } catch {
    // fallback check below
  }

  const existsStored = getStoredUsers().find((u) => u.email.toLowerCase() === emailLower);
  const existsMock = mockUsers.find((u) => u.email.toLowerCase() === emailLower);
  if (!existsStored && !existsMock) {
    throw new Error("No account found with this email.");
  }
}

export async function resetPasswordService(token: string, password: string): Promise<void> {
  try {
    await authApiService.resetPassword(token, password);
  } catch {
    await delay(400);
  }
}

export async function verifyEmailService(token: string): Promise<void> {
  try {
    await authApiService.verifyEmail(token);
  } catch {
    await delay(400);
  }
}

export const getStudentProfile = getLocalStudentProfile;
export const getCompanyProfile = getLocalCompanyProfile;
