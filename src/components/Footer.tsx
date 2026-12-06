import Link from "next/link";
import CookieSettingsButton from "./CookieSettingsButton";
import type { LangItem } from "./LanguageSwitcher";

type T = { cookies: string; adult: string; tagline: string; privacy: string; terms: string; soon: string; rights: string };

export default function Footer({ t, links, langs, current, langLabel }: { t: T; links: { href: string; label: string }[]; langs: LangItem[]; current: string; langLabel: string }) {
  const muted = "cursor-not-allowed text-mist/30";
  return (
    <footer className="relative border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">Peligrosa</p>
          <p className="mt-2 text-mist/60">{t.tagline}</p>
          <p className="mt-3 max-w-xs text-xs text-mist/40">{t.adult}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {links.map((l) => <li key={l.href}><a href={l.href} className="text-mist/70 hover:text-mist">{l.label}</a></li>)}
        </ul>
        <ul className="space-y-2 text-sm">
          {/* Placeholders: replace with real links once the pages exist. */}
          <li><span className={muted} title={t.soon}>{t.privacy} · {t.soon}</span></li>
          <li><span className={muted} title={t.soon}>{t.terms} · {t.soon}</span></li>
          <li><CookieSettingsButton label={t.cookies} /></li>
          {langs.length > 1 && (
            <li className="flex flex-wrap gap-x-4 gap-y-1 pt-2" aria-label={langLabel}>
              {langs.map((l) => (
                <Link key={l.code} href={l.href} hrefLang={l.code} lang={l.code} data-lang-to={l.code} data-lang-from={current} aria-current={l.code === current} className={l.code === current ? "text-pink" : "text-mist/70 hover:text-mist"}>{l.label}</Link>
              ))}
            </li>
          )}
        </ul>
      </div>
      <div className="mx-auto max-w-6xl border-t border-white/5 px-6 py-6 text-sm text-mist/40">© {new Date().getFullYear()} Peligrosa. {t.rights}</div>
    </footer>
  );
}
