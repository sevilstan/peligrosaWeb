import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CharacterCard from "@/components/CharacterCard";
import ScrollReveal from "@/components/ScrollReveal";
import SiteShell from "@/components/SiteShell";
import { tagLabel } from "@/lib/characterFilters";
import { getCharacters, catalog } from "@/lib/characters";
import { isLocale, loc, locales, messages, type Locale } from "@/lib/i18n";
import { openGraphFor, pageAlternates } from "@/lib/seo";
import { asciiSlug } from "@/lib/slug";

type P = { params: Promise<{ locale: string; tag: string }> };
const tagSlugs = () => Array.from(new Set(catalog.filter((c) => c.isActive).flatMap((c) => c.tags.map(asciiSlug)).filter(Boolean)));

export function generateStaticParams() {
  return locales.flatMap((locale) => tagSlugs().map((tag) => ({ locale, tag })));
}

function labelFor(locale: Locale, slug: string) {
  const labels = messages[locale].characters.list.tags as Record<string, string>;
  const raw = catalog.flatMap((c) => c.tags).find((x) => asciiSlug(x) === slug) ?? slug;
  return tagLabel(labels, raw);
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, tag } = await params;
  if (!isLocale(locale) || !tagSlugs().includes(tag)) return {};
  const title = `${labelFor(locale, tag)} | Peligrosa`, description = messages[locale].characters.tagPage.sub;
  return { title, description, alternates: pageAlternates(locale, `/characters/tag/${tag}`), openGraph: openGraphFor(locale, `/characters/tag/${tag}`, { title, description }) };
}

export default async function TagPage({ params }: P) {
  const { locale, tag } = await params;
  if (!isLocale(locale) || !tagSlugs().includes(tag)) notFound();
  const c = messages[locale].characters;
  const labels = c.list.tags as Record<string, string>;
  const list = getCharacters().filter((x) => x.tags.some((raw) => asciiSlug(raw) === tag));
  return (
    <SiteShell locale={locale} path={`/characters/tag/${tag}`}>
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-14">
        <Link href={`/${locale}/characters`} className="text-sm text-mist/60 hover:text-mist">← {c.tagPage.all}</Link>
        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight md:text-7xl">{labelFor(locale, tag)}</h1>
        <p className="mt-4 text-lg text-mist/70">{c.tagPage.sub}</p>
        {list.length === 0 ? (
          <p className="mt-10 text-mist/60">{c.tagPage.empty}</p>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((x, i) => (
              <li key={x.id}>
                <ScrollReveal delay={i * 70}>
                  <CharacterCard c={x} locale={locale} meet={c.meet} rolePh={c.rolePh} soon={c.photoSoon} newLabel={c.new} desc={loc(x.description, locale, "")}
                    tags={[...(x.age ? [c.list.ageChip.replace("{n}", String(x.age))] : []), ...x.tags.map((raw) => tagLabel(labels, raw))]} />
                </ScrollReveal>
              </li>
            ))}
          </ul>
        )}
      </section>
    </SiteShell>
  );
}
