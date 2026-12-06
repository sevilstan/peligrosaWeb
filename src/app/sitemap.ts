import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE } from "@/lib/bot";
import { catalog } from "@/lib/characters";
import { asciiSlug } from "@/lib/slug";
import { DEFAULT_LOCALE, LOCALE_CONFIG, locales } from "@/lib/i18n";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const paths = ["", "/characters", ...catalog.filter((c) => c.isActive).map((c) => `/characters/${c.slug}`), ...Array.from(new Set(catalog.filter((c) => c.isActive).flatMap((c) => c.tags.map(asciiSlug)).filter(Boolean))).map((t) => `/characters/tag/${t}`), "/blog", ...posts.map((p) => `/blog/${p.slug}`)];
  return locales.flatMap((l) =>
    paths.map((p) => ({
      url: `${SITE}/${l}${p}`, lastModified: new Date(),
      alternates: { languages: Object.fromEntries([...locales.map((x) => [LOCALE_CONFIG[x].hreflang, `${SITE}/${x}${p}`]), ["x-default", `${SITE}/${DEFAULT_LOCALE}${p}`]]) },
    }))
  );
}
