import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/api/constants";

/** Same-origin proxy to the backend's /admin/blog/* endpoints. The token stays in an httpOnly cookie. */
async function handle(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const api = (process.env.API_BASE_URL ?? "").replace(/\/$/, "");
  if (!api) return NextResponse.json({ detail: "API_BASE_URL is not configured" }, { status: 503 });
  if (req.method !== "GET") {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    const origin = req.headers.get("origin");
    if (!origin || new URL(origin).host !== host) return NextResponse.json({ detail: "Bad origin" }, { status: 403 });
  }
  const token = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!token) return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  const { path } = await ctx.params;
  if (!path.every((s) => /^[\w-]+$/.test(s))) return NextResponse.json({ detail: "Bad path" }, { status: 400 });

  const res = await fetch(`${api}/admin/blog/${path.join("/")}${req.nextUrl.search}`, {
    method: req.method, cache: "no-store",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", Accept: "application/json" },
    body: req.method === "GET" || req.method === "DELETE" ? undefined : await req.text(),
  }).catch(() => null);
  if (!res) return NextResponse.json({ detail: "Backend unreachable" }, { status: 502 });
  if (req.method !== "GET" && res.ok) revalidateTag("blog");
  return new NextResponse(res.status === 204 ? null : await res.text(), { status: res.status, headers: { "Content-Type": res.headers.get("content-type") ?? "application/json" } });
}
export { handle as GET, handle as POST, handle as PUT, handle as DELETE };
