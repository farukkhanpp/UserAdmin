/**
 * Decodes a JWT's payload WITHOUT verifying the signature — fine for
 * reading non-sensitive claims (like a user id) on the client for UI
 * convenience. Never use this for anything security-sensitive.
 */
export function decodeJwt<T = Record<string, any>>(token: string): T | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    const json = typeof window !== "undefined" ? window.atob(padded) : Buffer.from(padded, "base64").toString("utf-8");
    return JSON.parse(json);
  } catch {
    return null;
  }
}
