import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CharacterDiscovery from "@/components/CharacterDiscovery";
import SiteShell from "@/components/SiteShell";
import { getCharacters } from "@/lib/characters";
import { isLocale, messages } from "@/lib/i18n";
import { openGraphFor, pageAlternates } from "@/lib/seo";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const l = messages[locale].characters.list;
  return {
    title: `${l.title} | Peligrosa`, description: l.metaDesc,
    alternates: pageAlternates(locale, "/characters"),
    openGraph: openGraphFor(locale, "/characters", { title: `${l.title} | Peligrosa`, description: l.metaDesc }),
  };
}

export default async function CharactersPage({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = messages[locale].characters;
  return (
    <SiteShell locale={locale} path="/characters">
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-14">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">{c.list.title}</h1>
        <p className="mt-4 max-w-xl text-lg text-mist/70">{c.list.sub}</p>
        <p className="mt-2 text-sm text-mist/50">{c.list.adultNote}</p>
        <div className="mt-10">
          <CharacterDiscovery chars={getCharacters()} locale={locale} t={{ ...c.list, meet: c.meet, rolePh: c.rolePh, photoSoon: c.photoSoon, newLabel: c.new }} />
        </div>
      </section>
    </SiteShell>
  );
}
