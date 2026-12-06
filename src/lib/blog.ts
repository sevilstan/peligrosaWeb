import { POSTS } from "@/data/posts";
import { ALL_LOCALES, type Locale, type Localized } from "@/lib/locales";
import type { Post } from "@/types/content";
import { apiConfigured, apiFetch } from "./api/server";
import type { ApiList, ApiPost, ApiTranslation } from "./api/types";
import { asciiSlug } from "./slug";

const staticPosts: Post[] = POSTS;

function pick(p: ApiPost, field: keyof ApiTranslation): Localized<string> {
  const found: Partial<Record<Locale, string>> = {};
  for (const l of ALL_LOCALES) {
    const v = p.translations[l]?.[field];
    if (v) found[l] = v;
  }
  return { ...found, en: found.en ?? Object.values(found)[0] ?? "" };
}

function fromApi(p: ApiPost): Post {
  return {
    slug: asciiSlug(p.slug), date: (p.published_at ?? p.updated_at ?? "").slice(0, 10) || "1970-01-01",
    title: pick(p, "title"), description: pick(p, "description"), markdown: pick(p, "body_markdown"),
    cover: p.cover_image_url?.startsWith("https://") ? p.cover_image_url : undefined,
  };
}

/** Published posts from the shared backend (cached, revalidated on publish). Falls back to the static starter posts if the API is not configured or unreachable. */
export async function getAllPosts(): Promise<Post[]> {
  if (apiConfigured()) {
    const res = await apiFetch<ApiList<ApiPost>>("/blog/posts?limit=100", { next: { tags: ["blog"], revalidate: 300 } });
    if (res.ok) return res.data.items.filter((p) => p.status === "published").map(fromApi).sort((a, b) => b.date.localeCompare(a.date));
  }
  return staticPosts;
}
export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getAllPosts()).find((p) => p.slug === slug);
}
