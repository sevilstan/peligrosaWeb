import en from "@/messages/en.json";
import tr from "@/messages/tr.json";
import es from "@/messages/es.json";
import de from "@/messages/de.json";
import fr from "@/messages/fr.json";
import { LOCALE_CONFIG, type Locale } from "./locales";

export { LOCALE_CONFIG, DEFAULT_LOCALE, locales, isLocale, loc } from "./locales";
export type { Locale, Localized } from "./locales";

export type Messages = typeof en;

/** Deep merge: any key a translation lacks falls back to English. */
function merge<T>(base: T, over: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(over) && over.length ? over : base) as T;
  if (base && typeof base === "object") {
    const o = (over && typeof over === "object" ? over : {}) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, merge(v, o[k])])) as T;
  }
  return (typeof over === typeof base && over !== "" ? over : base) as T;
}

const raw: Record<Locale, unknown> = { en, tr, es, de, fr };
export const messages = Object.fromEntries(
  (Object.keys(LOCALE_CONFIG) as Locale[]).map((l) => [l, l === "en" ? en : merge(en, raw[l])])
) as Record<Locale, Messages>;
