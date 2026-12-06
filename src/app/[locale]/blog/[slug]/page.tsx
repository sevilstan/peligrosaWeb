import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTAButton from "@/components/CTAButton";
import PostBody from "@/components/PostBody";
import SiteShell from "@/components/SiteShell";
import { BOT, SITE } from "@/lib/bot";
import { getAllPosts, getPost } from "@/lib/blog";
import { LOCALE_CONFIG, isLocale, loc, locales, messages } from "@/lib/i18n";
import { renderMarkdown } from "@/lib/markdown";
import { openGraphFor, pageAlternates } from "@/lib/seo";

type P = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = await getPost(slug);
  if (!isLocale(locale) || !p) return {};
  const title = loc(p.title, locale, ""), description = loc(p.description, locale, "");
  return {
    title: `${title} | Peligrosa`, description,
    alternates: pageAlternates(locale, `/blog/${slug}`),
    openGraph: openGraphFor(locale, `/blog/${slug}`, { title, description, type: "article", publishedTime: p.date }),
  };
}

export default async function Post({ params }: P) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const p = await getPost(slug);
  if (!p) notFound();
  const b = messages[locale].blog;
  const fmt = new Intl.DateTimeFormat(LOCALE_CONFIG[locale].intl, { dateStyle: "long" });
  const md = loc(p.markdown, locale, "");
  const ld = {
    "@context": "https://schema.org", "@type": "Article", headline: loc(p.title, locale, ""), description: loc(p.description, locale, ""),
    datePublished: p.date, inLanguage: locale, mainEntityOfPage: `${SITE}/${locale}/blog/${slug}`,
    author: { "@type": "Organization", name: "Peligrosa" }, publisher: { "@type": "Organization", name: "Peligrosa" },
  };
  return (
    <SiteShell locale={locale} path={`/blog/${slug}`}>
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Link href={`/${locale}/blog`} className="text-sm text-mist/60 hover:text-mist">← {b.back}</Link>
        <time dateTime={p.date} className="mt-6 block text-sm text-mist/50">{fmt.format(new Date(p.date))}</time>
        <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">{loc(p.title, locale, "")}</h1>
        {p.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.cover} alt="" className="mt-8 w-full rounded-3xl border border-white/10 object-cover" />
        )}
        <div className="mt-10">
          {md ? <div className="space-y-5 text-lg leading-relaxed text-mist/80">{renderMarkdown(md)}</div> : <PostBody blocks={loc(p.body, locale, [])} />}
        </div>
        <div className="mt-14 rounded-3xl border border-violet/30 bg-gradient-to-br from-violet/20 to-pink/10 p-8 text-center">
          <CTAButton href={BOT}>{b.cta}</CTAButton>
        </div>
      </article>
    </SiteShell>
  );
}
