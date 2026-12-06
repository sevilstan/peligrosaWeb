import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import AgeGate from "@/components/AgeGate";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import CookieConsent from "@/components/CookieConsent";
import GoogleTagManager, { ConsentDefaults } from "@/components/GoogleTagManager";
import PageViewTracker from "@/components/PageViewTracker";
import { SITE } from "@/lib/bot";
import { openGraphFor, pageAlternates } from "@/lib/seo";
import { LOCALE_CONFIG, isLocale, locales, messages } from "@/lib/i18n";
import "../globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = messages[locale].meta;
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    icons: { icon: "/favicon.svg" },
    alternates: pageAlternates(locale, ""),
    openGraph: openGraphFor(locale, "", { title, description }),
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={LOCALE_CONFIG[locale].hreflang} dir={LOCALE_CONFIG[locale].dir} className={`${display.variable} ${body.variable}`}>
      <head>
        <ConsentDefaults />
      </head>
      <body>
        <GoogleTagManager />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "Peligrosa", url: SITE, inLanguage: locale }) }} />
        {children}
        <AgeGate t={messages[locale].ageGate} />
        <CookieConsent t={messages[locale].consent} />
        <PageViewTracker />
        <AnalyticsEvents />
      </body>
    </html>
  );
}
