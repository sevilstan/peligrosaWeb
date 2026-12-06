import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/** The backend calls this after publishing/unpublishing: POST with header x-revalidate-secret. */
export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ detail: "Not configured" }, { status: 503 });
  if (req.headers.get("x-revalidate-secret") !== secret) return NextResponse.json({ detail: "Forbidden" }, { status: 403 });
  revalidateTag("blog");
  return NextResponse.json({ revalidated: true });
}
