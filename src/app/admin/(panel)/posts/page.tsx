import Link from "next/link";
import { redirect } from "next/navigation";
import { apiConfigured, apiFetch } from "@/lib/api/server";
import type { ApiList, ApiPost } from "@/lib/api/types";

export const dynamic = "force-dynamic";

export default async function PostsPage() {
  if (!apiConfigured()) return <p className="rounded-2xl border border-pink/40 p-6">Backend not configured. Set <code>API_BASE_URL</code>.</p>;
  const res = await apiFetch<ApiList<ApiPost>>("/admin/blog/posts?limit=200", { auth: true, cache: "no-store" });
  if (!res.ok && (res.status === 401 || res.status === 403)) redirect("/admin/login");
  if (!res.ok) return <p className="rounded-2xl border border-pink/40 p-6">Could not load posts (status {res.status || "unreachable"}). Check the backend.</p>;
  const posts = res.data.items;
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Posts <span className="text-mist/40">({res.data.total})</span></h1>
        <Link href="/admin/posts/new" className="rounded-full bg-brand px-5 py-2 font-semibold">New post</Link>
      </div>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-panel text-mist/60"><tr><th className="p-4">Title</th><th className="p-4">Status</th><th className="p-4">Languages</th><th className="p-4">Updated</th><th className="p-4" /></tr></thead>
          <tbody>
            {posts.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-mist/50">No posts yet.</td></tr>}
            {posts.map((p) => {
              const langs = Object.entries(p.translations).filter(([, t]) => t?.title).map(([l]) => l.toUpperCase());
              const title = p.translations.en?.title || Object.values(p.translations)[0]?.title || p.slug;
              return (
                <tr key={p.id} className="border-t border-white/10">
                  <td className="p-4"><p className="font-semibold">{title}</p><p className="text-xs text-mist/40">/{p.slug}</p></td>
                  <td className="p-4"><span className={`rounded-full px-3 py-1 text-xs ${p.status === "published" ? "bg-emerald-500/20 text-emerald-300" : "bg-white/10 text-mist/70"}`}>{p.status}</span></td>
                  <td className="p-4 text-mist/70">{langs.join(", ")}</td>
                  <td className="p-4 text-mist/50">{(p.updated_at ?? p.published_at ?? "").slice(0, 10)}</td>
                  <td className="space-x-4 p-4 text-right">
                    {p.status === "published" && <a href={`/en/blog/${p.slug}`} target="_blank" rel="noopener noreferrer" className="text-mist/60 hover:text-mist">View</a>}
                    <Link href={`/admin/posts/${p.id}`} className="text-pink hover:underline">Edit</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
