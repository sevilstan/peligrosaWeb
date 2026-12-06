import { ImageResponse } from "next/og";
import { DEFAULT_LOCALE, isLocale, messages } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Peligrosa";

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tagline = messages[isLocale(locale) ? locale : DEFAULT_LOCALE].footer.tagline;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(135deg,#0B0712 0%,#2a1250 60%,#6b1d57 100%)", color: "#F5F0FA" }}>
        <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -4, display: "flex" }}>Peligrosa</div>
        <div style={{ fontSize: 48, marginTop: 10, color: "#EC4899", display: "flex" }}>{tagline}</div>
      </div>
    ),
    size
  );
}
