import { demoCredentials } from "@/data/users";
import { useAuthStore } from "@/store/authStore";
import { getAuthToken } from "../api/apiClient";
import { authApiService } from "../api/authApiService";
import { getStoredUsers, persistAccessToken } from "./localAuthStorage";

export function clearPersistedTokens(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem("intern-ai-token");
    localStorage.removeItem("auth-storage");
  } catch {
    // ignore storage errors
  }
}

/**
 * Ensures the signed-in frontend user has a valid backend JWT token.
 * Automatically exchanges local/registered/demo/OAuth sessions for a live backend JWT
 * when the token is missing or expired.
 */
export async function ensureBackendAccessToken(forceRefresh = false): Promise<string | null> {
  if (!forceRefresh) {
    const existing = getAuthToken();
    if (existing) return existing;
  } else {
    clearPersistedTokens();
  }

  const currentUser = useAuthStore.getState().user;
  if (!currentUser?.email) return null;

  const emailLower = currentUser.email.trim().toLowerCase();
  const role = currentUser.role || "student";

  // 1. Check locally stored registered password
  const stored = getStoredUsers().find(
    (u) => u.email.toLowerCase() === emailLower && u.role === role
  );
  if (stored?.password) {
    try {
      const loginRes = await authApiService.login({
        email: emailLower,
        password: stored.password,
        role,
      });
      const token = (loginRes as { data?: { accessToken?: string } })?.data?.accessToken;
      if (token) {
        persistAccessToken(token);
        return token;
      }
    } catch {
      // Account might exist only in localStorage so far; register it on backend
      try {
        const regRes = await authApiService.register({
          name: stored.name || currentUser.name,
          email: emailLower,
          password: stored.password,
          role,
        });
        const token = (regRes as { data?: { accessToken?: string } })?.data?.accessToken;
        if (token) {
          persistAccessToken(token);
          return token;
        }
      } catch {
        // Ignore if already registered with a different password
      }
    }
  }

  // 2. Check demo credentials
  const demo = Object.values(demoCredentials).find(
    (c) => c.email.toLowerCase() === emailLower && c.role === role
  );
  if (demo) {
    try {
      const loginRes = await authApiService.login({
        email: demo.email,
        password: demo.password,
        role: demo.role,
      });
      const token = (loginRes as { data?: { accessToken?: string } })?.data?.accessToken;
      if (token) {
        persistAccessToken(token);
        return token;
      }
    } catch {
      // ignore
    }
  }

  // 3. Fallback for Google/OAuth or passwordless local sessions
  try {
    const googleRes = await authApiService.googleAuth({
      email: emailLower,
      name: currentUser.name || emailLower.split("@")[0],
      role,
      avatar: currentUser.avatar,
    });
    const token = (googleRes as { data?: { accessToken?: string } })?.data?.accessToken;
    if (token) {
      persistAccessToken(token);
      return token;
    }
  } catch {
    // Backend may be unreachable
  }

  return null;
}
