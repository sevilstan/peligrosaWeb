import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { isLocale, locales, messages } from "@/lib/i18n";
import "../globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://peligrosa.app";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = messages[locale].meta;
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    icons: { icon: "/favicon.svg" },
    alternates: { canonical: `/${locale}`, languages: { en: "/en", tr: "/tr" } },
    openGraph: { title, description, url: `/${locale}`, siteName: "Peligrosa", type: "website" },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
