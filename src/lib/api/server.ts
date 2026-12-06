import { cookies } from "next/headers";
import { ADMIN_COOKIE } from "./constants";

export const API = (process.env.API_BASE_URL ?? "").replace(/\/$/, "");
export const apiConfigured = () => API !== "";
export { ADMIN_COOKIE };

type Result<T> = { ok: true; data: T } | { ok: false; status: number };

/** Server-side call to the shared FastAPI backend. `auth: true` forwards the admin token from the httpOnly cookie. */
export async function apiFetch<T>(path: string, init: RequestInit & { auth?: boolean } = {}): Promise<Result<T>> {
  if (!API) return { ok: false, status: 0 };
  try {
    const headers = new Headers(init.headers);
    headers.set("Accept", "application/json");
    if (init.auth) {
      const token = (await cookies()).get(ADMIN_COOKIE)?.value;
      if (token) headers.set("Authorization", `Bearer ${token}`);
    }
    const res = await fetch(`${API}${path}`, { ...init, headers });
    if (!res.ok) return { ok: false, status: res.status };
    return { ok: true, data: (await res.json()) as T };
  } catch {
    return { ok: false, status: 0 };
  }
}
