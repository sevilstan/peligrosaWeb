import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/api/constants";
import { AUTO_DETECT_LANGUAGE, DEFAULT_LOCALE, locales, type Locale } from "@/lib/locales";

const hasLocale = new RegExp(`^/(${locales.join("|")})(/|$)`);

function pick(req: NextRequest): Locale {
  const saved = req.cookies.get("NEXT_LOCALE")?.value;
  if (saved && (locales as string[]).includes(saved)) return saved as Locale;
  if (AUTO_DETECT_LANGUAGE) {
    for (const part of (req.headers.get("accept-language") ?? "").split(",")) {
      const code = part.split(";")[0].trim().toLowerCase().split("-")[0];
      if ((locales as string[]).includes(code)) return code as Locale;
    }
  }
  return DEFAULT_LOCALE;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    // UX guard only: the backend verifies the token on every request.
    if (!req.cookies.get(ADMIN_COOKIE) && pathname !== "/admin/login") return NextResponse.redirect(new URL("/admin/login", req.url));
    return NextResponse.next();
  }
  if (hasLocale.test(pathname)) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `/${pick(req)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|api|favicon.svg|.*\\..*).*)"] };
