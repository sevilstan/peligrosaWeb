"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { ApiPost } from "@/lib/api/types";
import { LOCALE_CONFIG, locales } from "@/lib/locales";
import { renderMarkdown } from "@/lib/markdown";
import { asciiSlug } from "@/lib/slug";

type Tr = { title: string; description: string; body: string };
const field = "mt-1 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 outline-none focus:border-pink";
const tool = "rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:border-pink";

export default function PostEditor({ initial }: { initial?: ApiPost }) {
  const router = useRouter();
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [status, setStatus] = useState<"draft" | "published">(initial?.status ?? "draft");
  const [cover, setCover] = useState(initial?.cover_image_url ?? "");
  const [checked, setChecked] = useState(!!initial?.fact_checked);
  const [tr, setTr] = useState<Record<string, Tr>>(() =>
    Object.fromEntries(locales.map((l) => { const t = initial?.translations?.[l]; return [l, { title: t?.title ?? "", description: t?.description ?? "", body: t?.body_markdown ?? "" }]; })));
  const [active, setActive] = useState<string>(locales[0]);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const cur = tr[active];
  const set = (patch: Partial<Tr>) => setTr((s) => ({ ...s, [active]: { ...s[active], ...patch } }));

  function onTitle(v: string) { set({ title: v }); if (!slugTouched && active === "en") setSlug(asciiSlug(v)); }
  function wrap(before: string, after = "", placeholder = "") {
    const el = area.current; if (!el) return;
    const { selectionStart: a, selectionEnd: b, value } = el;
    const sel = value.slice(a, b) || placeholder;
    set({ body: value.slice(0, a) + before + sel + after + value.slice(b) });
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + before.length, a + before.length + sel.length); });
  }
  async function call(method: string, url: string, body?: unknown) {
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    if (res.status === 401) { router.push("/admin/login"); return null; }
    if (!res.ok) {
      let msg = `Request failed (${res.status})`;
      try { const j = await res.json(); if (j?.detail) msg = typeof j.detail === "string" ? j.detail : JSON.stringify(j.detail); } catch {}
      throw new Error(msg);
    }
    return res;
  }
  async function save() {
    setError("");
    const s = asciiSlug(slug), en = tr.en;
    if (!s) return setError("Slug is required.");
    if (!en.title.trim() || !en.body.trim()) return setError("English title and body are required.");
    if (status === "published" && !checked) return setError("Confirm the post was fact-checked before publishing.");
    if (cover && !/^https:\/\//.test(cover)) return setError("Cover image must be an https URL.");
    const translations = Object.fromEntries(Object.entries(tr).filter(([, t]) => t.title.trim() || t.body.trim())
      .map(([l, t]) => [l, { title: t.title.trim(), description: t.description.trim(), body_markdown: t.body }]));
    setBusy(true);
    try {
      const r = await call(initial ? "PUT" : "POST", `/api/admin/blog/posts${initial ? `/${initial.id}` : ""}`, { slug: s, status, cover_image_url: cover || null, fact_checked: checked, translations });
      if (r) { router.push("/admin/posts"); router.refresh(); }
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }
  async function remove() {
    if (!initial) return;
    setBusy(true);
    try { const r = await call("DELETE", `/api/admin/blog/posts/${initial.id}`); if (r) { router.push("/admin/posts"); router.refresh(); } }
    catch (e) { setError((e as Error).message); setBusy(false); }
  }
  const count = (n: number, max: number) => <span className={n > max ? "text-pink" : "text-mist/40"}>{n}/{max}</span>;
  const s = asciiSlug(slug);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <div role="tablist" aria-label="Language" className="flex gap-2">
          {locales.map((l) => (
            <button key={l} role="tab" aria-selected={active === l} onClick={() => setActive(l)} className={`rounded-full border px-4 py-1.5 text-sm ${active === l ? "border-transparent bg-brand" : "border-white/15 text-mist/70"}`}>
              {LOCALE_CONFIG[l].label}{tr[l].title.trim() ? "" : " (empty)"}
            </button>
          ))}
        </div>
        <label className="block text-sm text-mist/70">Title {count(cur.title.length, 60)}
          <input value={cur.title} onChange={(e) => onTitle(e.target.value)} className={field} />
        </label>
        <label className="block text-sm text-mist/70">Meta description {count(cur.description.length, 160)}
          <textarea value={cur.description} onChange={(e) => set({ description: e.target.value })} rows={2} className={field} />
        </label>
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <button type="button" className={tool} onClick={() => wrap("## ", "", "Heading")}>H2</button>
            <button type="button" className={tool} onClick={() => wrap("### ", "", "Subheading")}>H3</button>
            <button type="button" className={tool} onClick={() => wrap("**", "**", "bold")}>Bold</button>
            <button type="button" className={tool} onClick={() => wrap("*", "*", "italic")}>Italic</button>
            <button type="button" className={tool} onClick={() => wrap("- ", "", "List item")}>List</button>
            <button type="button" className={tool} onClick={() => wrap("> ", "", "Quote")}>Quote</button>
            <button type="button" className={tool} onClick={() => wrap("[", "](https://)", "link text")}>Link</button>
            <button type="button" className={`${tool} ml-auto`} aria-pressed={preview} onClick={() => setPreview(!preview)}>{preview ? "Edit" : "Preview"}</button>
          </div>
          {preview
            ? <div className="min-h-[360px] space-y-5 rounded-xl border border-white/15 bg-ink p-5 text-lg leading-relaxed text-mist/80">{cur.body ? renderMarkdown(cur.body) : <p className="text-mist/40">Nothing to preview.</p>}</div>
            : <textarea ref={area} value={cur.body} onChange={(e) => set({ body: e.target.value })} rows={16} aria-label="Body (Markdown)" className={`${field} font-mono text-sm leading-relaxed`} />}
        </div>
        <div className="rounded-xl border border-white/10 bg-panel p-5" aria-label="Search preview">
          <p className="text-xs text-mist/40">peligrosa.app/{active}/blog/{s || "slug"}</p>
          <p className="mt-1 text-lg text-sky-300">{(cur.title || "Title") + " | Peligrosa"}</p>
          <p className="text-sm text-mist/60">{cur.description || "Meta description"}</p>
        </div>
      </div>

      <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
        <div className="space-y-4 rounded-2xl border border-white/10 bg-panel p-5">
          <label className="block text-sm text-mist/70">Slug (ASCII)
            <input value={slug} onChange={(e) => { setSlugTouched(true); setSlug(e.target.value); }} onBlur={() => setSlug(asciiSlug(slug))} className={field} />
          </label>
          <label className="block text-sm text-mist/70">Status
            <select value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")} className={field}>
              <option value="draft">Draft</option><option value="published">Published</option>
            </select>
          </label>
          <label className="block text-sm text-mist/70">Cover image URL (https)
            <input value={cover} onChange={(e) => setCover(e.target.value)} placeholder="https://" className={field} />
          </label>
          <label className="flex items-start gap-3 text-sm text-mist/80">
            <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-1 h-4 w-4 accent-pink" />
            I reviewed and fact-checked this post (required to publish).
          </label>
        </div>
        {error && <p role="alert" className="rounded-xl border border-pink/40 p-4 text-sm text-pink">{error}</p>}
        <button onClick={save} disabled={busy} className="w-full rounded-full bg-brand py-3 font-semibold disabled:opacity-60">{busy ? "Saving..." : status === "published" ? "Save and publish" : "Save draft"}</button>
        {initial && (confirmDelete
          ? <div className="flex gap-2"><button onClick={remove} disabled={busy} className="flex-1 rounded-full bg-pink/80 py-2.5 text-sm font-semibold">Confirm delete</button><button onClick={() => setConfirmDelete(false)} className="flex-1 rounded-full border border-white/20 py-2.5 text-sm">Cancel</button></div>
          : <button onClick={() => setConfirmDelete(true)} className="w-full rounded-full border border-white/20 py-2.5 text-sm text-mist/70 hover:border-pink">Delete post</button>)}
      </aside>
    </div>
  );
}
