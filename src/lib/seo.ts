import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALE_CONFIG, locales, type Locale } from "./locales";

/** hreflang map for every enabled language plus x-default (English). `path` starts with "/" or is "". */
export const languageAlternates = (path: string) => ({
  ...Object.fromEntries(locales.map((l) => [LOCALE_CONFIG[l].hreflang, `/${l}${path}`])),
  "x-default": `/${DEFAULT_LOCALE}${path}`,
});
export const pageAlternates = (locale: Locale, path: string) => ({ canonical: `/${locale}${path}`, languages: languageAlternates(path) });

export const openGraphFor = (locale: Locale, path: string, o: { title: string; description: string; type?: "website" | "article" | "profile"; publishedTime?: string }) =>
  ({
    title: o.title, description: o.description, url: `/${locale}${path}`, siteName: "Peligrosa",
    locale: LOCALE_CONFIG[locale].og, alternateLocale: locales.filter((l) => l !== locale).map((l) => LOCALE_CONFIG[l].og),
    type: o.type ?? "website", ...(o.publishedTime ? { publishedTime: o.publishedTime } : {}),
  }) as Metadata["openGraph"];
