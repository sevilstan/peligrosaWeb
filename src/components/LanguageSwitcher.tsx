"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type LangItem = { code: string; label: string; href: string };
type Props = { current: string; items: LangItem[]; label: string; inline?: boolean };

const remember = (code: string) => { document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; samesite=lax`; };

export default function LanguageSwitcher({ current, items, label, inline = false }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const click = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", click);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", click); document.removeEventListener("keydown", key); };
  }, []);
  if (items.length < 2) return null;

  if (inline)
    return (
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {items.map((i) => (
          <Link key={i.code} href={i.href} hrefLang={i.code} lang={i.code} data-lang-to={i.code} data-lang-from={current} onClick={() => remember(i.code)} aria-current={i.code === current}
            className={`rounded-full border px-3 py-1.5 text-sm ${i.code === current ? "border-transparent bg-brand" : "border-white/15 text-mist/80"}`}>{i.label}</Link>
        ))}
      </div>
    );

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-haspopup="true" aria-label={label} onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-sm uppercase text-mist/80 transition hover:border-pink/60 hover:text-mist">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></svg>
        {current}
      </button>
      {open && (
        <ul className="absolute right-0 z-50 mt-2 min-w-40 rounded-2xl border border-white/10 bg-panel p-1.5 shadow-xl">
          {items.map((i) => (
            <li key={i.code}>
              <Link href={i.href} hrefLang={i.code} lang={i.code} data-lang-to={i.code} data-lang-from={current} aria-current={i.code === current} onClick={() => { remember(i.code); setOpen(false); }}
                className={`block rounded-xl px-4 py-2 text-sm transition hover:bg-white/10 ${i.code === current ? "text-pink" : "text-mist/80"}`}>{i.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
