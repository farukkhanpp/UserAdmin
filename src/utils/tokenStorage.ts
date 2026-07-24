import Cookies from "js-cookie";
import { decodeJwt } from "./jwt";

const ACCESS_TOKEN_KEY = "mc_access_token";
const REFRESH_TOKEN_KEY = "mc_refresh_token";
const ROLE_KEY = "mc_role";
const USER_ID_KEY = "mc_user_id";

function extractIdFromJwt(token: string): string | undefined {
  const payload = decodeJwt<Record<string, any>>(token);
  if (!payload) return undefined;
  return payload._id || payload.id || payload.userId || payload.sub || undefined;
}

export const tokenStorage = {
  getAccessToken(): string | undefined {
    return Cookies.get(ACCESS_TOKEN_KEY);
  },
  getRefreshToken(): string | undefined {
    return Cookies.get(REFRESH_TOKEN_KEY);
  },
  getRole(): string | undefined {
    return Cookies.get(ROLE_KEY);
  },
  getUserId(): string | undefined {
    return Cookies.get(USER_ID_KEY);
  },
  setUserId(userId?: string | null) {
    if (userId) {
      Cookies.set(USER_ID_KEY, userId, { expires: 7, sameSite: "lax" });
    }
  },
  /**
   * Always returns a usable userId if one exists anywhere: an explicitly
   * stored value, or (as a fallback) one decoded straight out of the
   * current access token. Call this instead of getUserId() from any code
   * that MUST have a userId (e.g. history/list endpoints) — it also caches
   * whatever it finds so future calls are instant.
   */
  resolveUserId(): string | undefined {
    const stored = Cookies.get(USER_ID_KEY);
    if (stored) return stored;

    const token = Cookies.get(ACCESS_TOKEN_KEY);
    if (!token) return undefined;

    const fromJwt = extractIdFromJwt(token);
    if (fromJwt) {
      Cookies.set(USER_ID_KEY, fromJwt, { expires: 7, sameSite: "lax" });
    }
    return fromJwt;
  },
  setTokens(accessToken: string, refreshToken?: string, role?: string, userId?: string | null) {
    Cookies.set(ACCESS_TOKEN_KEY, accessToken, { expires: 7, sameSite: "lax" });
    if (refreshToken) {
      Cookies.set(REFRESH_TOKEN_KEY, refreshToken, { expires: 30, sameSite: "lax" });
    }
    if (role) {
      Cookies.set(ROLE_KEY, role, { expires: 7, sameSite: "lax" });
    }
    if (userId) {
      Cookies.set(USER_ID_KEY, userId, { expires: 7, sameSite: "lax" });
    } else {
      // No explicit id from the login response — try to pull one out of the token itself.
      const fromJwt = extractIdFromJwt(accessToken);
      if (fromJwt) {
        Cookies.set(USER_ID_KEY, fromJwt, { expires: 7, sameSite: "lax" });
      }
    }
  },
  clear() {
    Cookies.remove(ACCESS_TOKEN_KEY);
    Cookies.remove(REFRESH_TOKEN_KEY);
    Cookies.remove(ROLE_KEY);
    Cookies.remove(USER_ID_KEY);
  },
};
