export type ApiTranslation = { title: string; description: string; body_markdown: string };
export type ApiPost = {
  id: number | string;
  slug: string;
  status: "draft" | "published";
  published_at: string | null;
  updated_at?: string | null;
  cover_image_url?: string | null;
  fact_checked?: boolean;
  translations: Record<string, ApiTranslation | undefined>;
};
export type ApiList<T> = { items: T[]; total: number };
