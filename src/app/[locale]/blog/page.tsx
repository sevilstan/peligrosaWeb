import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import SiteShell from "@/components/SiteShell";
import { getAllPosts } from "@/lib/blog";
import { LOCALE_CONFIG, isLocale, loc, messages } from "@/lib/i18n";
import { pageAlternates } from "@/lib/seo";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const b = messages[locale].blog;
  return { title: `${b.title} | Peligrosa`, description: b.metaDesc, alternates: pageAlternates(locale, "/blog") };
}

export default async function BlogIndex({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const b = messages[locale].blog;
  const posts = await getAllPosts();
  const fmt = new Intl.DateTimeFormat(LOCALE_CONFIG[locale].intl, { dateStyle: "long" });
  return (
    <SiteShell locale={locale} path="/blog">
      <section className="mx-auto max-w-3xl px-6 pb-24 pt-16">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">{b.title}</h1>
        <p className="mt-4 text-lg text-mist/70">{b.sub}</p>
        <div className="mt-12 space-y-5">
          {posts.map((p, i) => (
            <ScrollReveal key={p.slug} delay={i * 80}>
              <Link href={`/${locale}/blog/${p.slug}`} className="group block rounded-3xl border border-white/10 bg-panel p-7 transition hover:-translate-y-1 hover:border-pink/50 hover:shadow-[0_0_50px_-15px_rgba(236,72,153,.5)]">
                <time dateTime={p.date} className="text-sm text-mist/50">{fmt.format(new Date(p.date))}</time>
                <h2 className="mt-2 font-display text-2xl font-bold">{loc(p.title, locale, "")}</h2>
                <p className="mt-2 text-mist/70">{loc(p.description, locale, "")}</p>
                <span className="mt-4 inline-block text-pink">{b.read} →</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
