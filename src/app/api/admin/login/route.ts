import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/api/constants";

export async function POST(req: NextRequest) {
  const api = (process.env.API_BASE_URL ?? "").replace(/\/$/, "");
  if (!api) return NextResponse.json({ detail: "API_BASE_URL is not configured" }, { status: 503 });
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const origin = req.headers.get("origin");
  if (!origin || new URL(origin).host !== host) return NextResponse.json({ detail: "Bad origin" }, { status: 403 });

  const { email, password } = (await req.json().catch(() => ({}))) as { email?: string; password?: string };
  if (!email || !password) return NextResponse.json({ detail: "Email and password are required" }, { status: 400 });

  const form = process.env.API_AUTH_MODE === "form";
  const res = await fetch(`${api}${process.env.API_LOGIN_PATH || "/auth/login"}`, {
    method: "POST", cache: "no-store",
    headers: { "Content-Type": form ? "application/x-www-form-urlencoded" : "application/json", Accept: "application/json" },
    body: form ? new URLSearchParams({ username: email, password }).toString() : JSON.stringify({ email, password }),
  }).catch(() => null);
  if (!res) return NextResponse.json({ detail: "Backend unreachable" }, { status: 502 });
  if (!res.ok) return NextResponse.json({ detail: "Invalid credentials" }, { status: res.status === 401 || res.status === 422 || res.status === 403 ? 401 : 502 });

  const data = (await res.json().catch(() => ({}))) as { access_token?: string; token?: string };
  const token = data.access_token ?? data.token;
  if (!token) return NextResponse.json({ detail: "Backend did not return a token" }, { status: 502 });
  const out = NextResponse.json({ ok: true });
  out.cookies.set(ADMIN_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 8 });
  return out;
}
