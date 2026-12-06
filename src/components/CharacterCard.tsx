import Link from "next/link";
import Portrait from "./Portrait";
import TiltCard from "./TiltCard";
import type { Character } from "@/lib/characters";
import { loc, type Locale } from "@/lib/locales";

type Props = {
  c: Character; locale: Locale; meet: string; rolePh: string; soon: string;
  bot?: string; desc?: string; tags?: string[]; newLabel?: string;
};

export default function CharacterCard({ c, locale, meet, rolePh, soon, desc, tags, newLabel }: Props) {
  const role = loc(c.role, locale, "");
  const href = `/${locale}/characters/${c.slug}`;
  return (
    <TiltCard>
      <article className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 bg-panel transition duration-500 hover:-translate-y-2 hover:border-pink/60 hover:shadow-[0_0_60px_-10px_rgba(236,72,153,.55)] focus-within:border-pink/60">
        <Portrait name={c.name} image={c.image} soon={soon} sizes="(max-width:640px) 78vw, (max-width:1024px) 46vw, 380px" />
        {c.isNew && newLabel && <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-full bg-brand px-3 py-1 text-xs font-bold shadow-[0_0_24px_rgba(236,72,153,.7)]">{newLabel}</span>}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-violet/20 to-pink/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {/* The whole card is a link (the visible "Meet" link below is the accessible one). */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6">
          <h3 className="font-display text-3xl font-bold">{c.name}</h3>
          <p className={`mt-1 text-sm ${role ? "text-mist/80" : "text-mist/40"}`}>{role || rolePh}</p>
          {desc && <p className="mt-2 line-clamp-2 text-sm text-mist/70">{desc}</p>}
          {!!tags?.length && (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {tags.map((x, n) => <li key={`${n}-${x}`} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-mist/80">{x}</li>)}
            </ul>
          )}
          <Link href={href} aria-label={`${meet} ${c.name}`}
            className="pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur transition hover:border-transparent hover:bg-brand">
            {meet} <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </article>
    </TiltCard>
  );
}
