const DEPLOYED_BACKEND = "https://reloop-backend-bice.vercel.app";
function resolveBase(): string {
  const env = (process.env.NEXT_PUBLIC_SERVER_URL || process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
  // In production builds NEXT_PUBLIC_* is baked at build time; if it was
  // missing/localhost then, browser calls would hit the visitor's own
  // machine ("Network error"). Fall back to the deployed backend whenever
  // we're served from a non-localhost host. Env still wins when correct.
  if (typeof window !== "undefined" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
    if (!env || env.includes("localhost") || env.includes("127.0.0.1")) return DEPLOYED_BACKEND;
  }
  return env || "http://localhost:8000";
}
const BASE = resolveBase();

let cachedToken: { token: string; at: number } | null = null;

// Fetch a BetterAuth JWT (GET /api/auth/token, cookie session). Cached ~4 min.
// Never cleared on errors/timeouts — only replaced when it expires.
export async function getJwt(force = false): Promise<string | null> {
  if (!force && cachedToken && Date.now() - cachedToken.at < 4 * 60 * 1000) return cachedToken.token;
  try {
    const r = await fetch("/api/auth/token", { credentials: "include" });
    if (!r.ok) return null;
    const j = await r.json();
    if (j?.token) { cachedToken = { token: j.token, at: Date.now() }; return j.token; }
  } catch { /* network error: keep session, caller shows retry */ }
  return null;
}
export function clearJwtCache() { cachedToken = null; }

export async function api<T = any>(path: string, opts: RequestInit = {}, retry401 = true): Promise<T> {
  const token = await getJwt();
  const headers: Record<string, string> = { "Content-Type": "application/json", ...(opts.headers as any) };
  if (token) headers.Authorization = `Bearer ${token}`;
  let res: Response;
  try { res = await fetch(`${BASE}${path}`, { ...opts, headers, credentials: "include" }); }
  catch { throw new Error("Network error — is the ReLoop server running? Your session is still saved, please retry."); }
  if (res.status === 401 && retry401) { clearJwtCache(); return api(path, opts, false); }
  const j = await res.json().catch(() => ({}));
  if (!res.ok || j.success === false) throw new Error(j.message || `Request failed (${res.status})`);
  return j.data as T;
}
export const fmtPrice = (n: any) => `৳${Number(n || 0).toLocaleString("en-IN")}`;
export const CONDITION_LABEL: Record<string, string> = { new: "New", "like-new": "Like New", used: "Used", refurbished: "Refurbished" };
export function cartChanged() { window.dispatchEvent(new Event("cart-changed")); }
