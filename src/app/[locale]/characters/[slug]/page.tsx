import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTAButton from "@/components/CTAButton";
import TrackEvent from "@/components/TrackEvent";
import Portrait from "@/components/Portrait";
import ScrollReveal from "@/components/ScrollReveal";
import SiteShell from "@/components/SiteShell";
import { botStart } from "@/lib/bot";
import { getCharacters, catalog } from "@/lib/characters";
import { tagLabel } from "@/lib/characterFilters";
import { isLocale, loc, locales, messages } from "@/lib/i18n";
import { asciiSlug } from "@/lib/slug";
import { openGraphFor, pageAlternates } from "@/lib/seo";

type P = { params: Promise<{ locale: string; slug: string }> };
const active = () => catalog.filter((c) => c.isActive);

export function generateStaticParams() {
  return locales.flatMap((locale) => active().map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = active().find((x) => x.slug === slug);
  if (!isLocale(locale) || !c) return {};
  const title = `${c.name} | Peligrosa`;
  const description = loc(c.description, locale, "") || messages[locale].characters.detail.meta.replace("{name}", c.name);
  return {
    title, description,
    alternates: pageAlternates(locale, `/characters/${slug}`),
    openGraph: openGraphFor(locale, `/characters/${slug}`, { title, description, type: "profile" }),
  };
}

export default async function CharacterPage({ params }: P) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const all = getCharacters();
  const c = all.find((x) => x.slug === slug);
  if (!c) notFound();
  const t = messages[locale].characters;
  const role = loc(c.role, locale, "");
  const desc = loc(c.description, locale, ""), pers = loc(c.personality, locale, "");
  const labels = t.list.tags as Record<string, string>;
  const seen = new Set<string>();
  const tagChips = c.tags.map((raw) => ({ slug: asciiSlug(raw), label: tagLabel(labels, raw) })).filter((x) => x.slug && !seen.has(x.slug) && seen.add(x.slug));
  const ageChip = c.age ? t.list.ageChip.replace("{n}", String(c.age)) : null;
  return (
    <SiteShell locale={locale} path={`/characters/${slug}`}>
      <TrackEvent event="view_character" params={{ character_id: c.slug, character_name: c.name }} />
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-16 pt-12 md:grid-cols-2 md:pt-20">
        <ScrollReveal>
          <div className="group relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-3xl border border-violet/40 bg-panel shadow-[0_0_100px_-20px_rgba(168,85,247,.6)]">
            <Portrait name={c.name} image={c.image} soon={t.photoSoon} sizes="(max-width:768px) 90vw, 448px" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={150}>
          <Link href={`/${locale}/characters`} className="text-sm text-mist/60 hover:text-mist">← {t.detail.all}</Link>
          {c.isNew && <span className="mt-4 inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold shadow-[0_0_24px_rgba(236,72,153,.7)]">{t.new}</span>}
          <h1 className="mt-4 font-display text-6xl font-extrabold tracking-tight md:text-8xl">{c.name}</h1>
          <p className={`mt-4 text-lg ${role ? "text-mist/80" : "text-mist/40"}`}>{role || t.rolePh}</p>
          {(ageChip || tagChips.length > 0) && (
            <ul aria-label={t.detail.tagsLabel} className="mt-5 flex flex-wrap gap-2">
              {ageChip && <li className="rounded-full border border-white/15 px-3 py-1 text-sm text-mist/80">{ageChip}</li>}
              {tagChips.map((x) => (
                <li key={x.slug}>
                  <Link href={`/${locale}/characters/tag/${x.slug}`} data-track-tag={x.slug} className="block rounded-full border border-white/15 px-3 py-1 text-sm text-mist/80 transition hover:border-pink hover:bg-pink/10 hover:text-mist">{x.label}</Link>
                </li>
              ))}
            </ul>
          )}
          <h2 className="mt-8 font-display text-xl font-bold">{t.detail.intro}</h2>
          <p className={`mt-2 max-w-md leading-relaxed ${desc ? "text-mist/75" : "text-mist/40"}`}>{desc || t.detail.ph}</p>
          <h2 className="mt-6 font-display text-xl font-bold">{t.detail.personality}</h2>
          <p className={`mt-2 max-w-md leading-relaxed ${pers ? "text-mist/75" : "text-mist/40"}`}>{pers || t.detail.ph}</p>
          <div className="mt-10"><CTAButton href={botStart(c.id)} characterId={c.slug} large>{t.detail.start.replace("{name}", c.name)}</CTAButton></div>
          <p className="mt-4 text-xs text-mist/40">{t.list.adultNote}</p>
        </ScrollReveal>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="font-display text-2xl font-bold">{t.detail.others}</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {all.filter((x) => x.slug !== c.slug).map((x) => (
            <Link key={x.id} href={`/${locale}/characters/${x.slug}`} className="rounded-full border border-white/15 px-5 py-2 transition hover:border-pink hover:bg-pink/10">{x.name}</Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
