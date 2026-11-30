import Link from "next/link";

type T = { tagline: string; privacy: string; terms: string; soon: string; rights: string };

export default function Footer({ t, links, other, otherLabel }: { t: T; links: { href: string; label: string }[]; other: string; otherLabel: string }) {
  const muted = "cursor-not-allowed text-mist/30";
  return (
    <footer className="relative border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">Peligrosa</p>
          <p className="mt-2 text-mist/60">{t.tagline}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {links.map((l) => <li key={l.href}><a href={l.href} className="text-mist/70 hover:text-mist">{l.label}</a></li>)}
        </ul>
        <ul className="space-y-2 text-sm">
          {/* Placeholders: replace with real links once the pages exist. */}
          <li><span className={muted} title={t.soon}>{t.privacy} · {t.soon}</span></li>
          <li><span className={muted} title={t.soon}>{t.terms} · {t.soon}</span></li>
          <li><Link href={`/${other}`} hrefLang={other} className="text-mist/70 hover:text-mist">{otherLabel}</Link></li>
        </ul>
      </div>
      <div className="mx-auto max-w-6xl border-t border-white/5 px-6 py-6 text-sm text-mist/40">© {new Date().getFullYear()} Peligrosa. {t.rights}</div>
    </footer>
  );
}
