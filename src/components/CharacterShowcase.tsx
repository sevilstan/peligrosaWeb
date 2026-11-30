import CharacterCard from "./CharacterCard";
import CharacterCarousel from "./CharacterCarousel";
import ScrollReveal from "./ScrollReveal";
import type { Character } from "@/lib/characters";
import type { Locale } from "@/lib/i18n";

type T = { title: string; sub: string; meet: string; rolePh: string; photoSoon: string; prev: string; next: string; goTo: string };

export default function CharacterShowcase({ t, chars, locale, bot }: { t: T; chars: Character[]; locale: Locale; bot: string }) {
  return (
    <section id="characters" className="relative mx-auto max-w-6xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.title}</h2>
        <p className="mt-4 max-w-xl text-lg text-mist/70">{t.sub}</p>
      </ScrollReveal>
      <ScrollReveal delay={150} className="mt-12">
        <CharacterCarousel prev={t.prev} next={t.next} goTo={t.goTo}>
          {chars.map((c) => <CharacterCard key={c.id} c={c} locale={locale} bot={bot} meet={t.meet} rolePh={t.rolePh} soon={t.photoSoon} />)}
        </CharacterCarousel>
      </ScrollReveal>
    </section>
  );
}
