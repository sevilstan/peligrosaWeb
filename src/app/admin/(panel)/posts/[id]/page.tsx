import { notFound, redirect } from "next/navigation";
import PostEditor from "@/components/admin/PostEditor";
import { apiFetch } from "@/lib/api/server";
import type { ApiPost } from "@/lib/api/types";

export const dynamic = "force-dynamic";

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[\w-]+$/.test(id)) notFound();
  const res = await apiFetch<ApiPost>(`/admin/blog/posts/${id}`, { auth: true, cache: "no-store" });
  if (!res.ok && (res.status === 401 || res.status === 403)) redirect("/admin/login");
  if (!res.ok && res.status === 404) notFound();
  if (!res.ok) return <p className="rounded-2xl border border-pink/40 p-6">Could not load the post (status {res.status || "unreachable"}).</p>;
  return (<><h1 className="mb-8 font-display text-3xl font-bold">Edit post</h1><PostEditor initial={res.data} /></>);
}
