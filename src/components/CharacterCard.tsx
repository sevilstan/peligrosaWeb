import Portrait from "./Portrait";
import type { Character } from "@/lib/characters";
import type { Locale } from "@/lib/i18n";

export default function CharacterCard({ c, locale, bot, meet, rolePh, soon }: { c: Character; locale: Locale; bot: string; meet: string; rolePh: string; soon: string }) {
  const role = c.role[locale];
  return (
    <article className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 bg-panel transition duration-500 hover:-translate-y-2 hover:border-pink/60 hover:shadow-[0_0_60px_-10px_rgba(236,72,153,.55)] focus-within:border-pink/60">
      <Portrait name={c.name} image={c.image} soon={soon} sizes="(max-width:640px) 78vw, (max-width:1024px) 46vw, 380px" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-violet/20 to-pink/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-display text-3xl font-bold">{c.name}</h3>
        <p className={`mt-1 text-sm ${role ? "text-mist/80" : "text-mist/40"}`}>{role || rolePh}</p>
        <a href={bot} target="_blank" rel="noopener noreferrer" aria-label={`${meet} ${c.name}`}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur transition hover:bg-brand hover:border-transparent">
          {meet} <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>
    </article>
  );
}
