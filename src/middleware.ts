import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (/^\/(en|tr)(\/|$)/.test(pathname)) return NextResponse.next();
  const lang = req.headers.get("accept-language")?.toLowerCase().startsWith("tr") ? "tr" : "en";
  const url = req.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|api|favicon.svg|.*\\..*).*)"] };
