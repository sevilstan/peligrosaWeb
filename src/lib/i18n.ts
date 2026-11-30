import en from "@/messages/en.json";
import tr from "@/messages/tr.json";

export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);
export const messages = { en, tr };
