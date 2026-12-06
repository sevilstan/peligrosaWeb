"use client";
import { useEffect, useRef, useState } from "react";

type T = { title: string; text: string; yes: string; no: string; note: string };

/** 18+ self-declaration gate (cookie). Rendered after hydration so crawlers still receive the page content. */
export default function AgeGate({ t }: { t: T }) {
  const [show, setShow] = useState(false);
  const yes = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (!document.cookie.split("; ").includes("peligrosa_age=1")) setShow(true); }, []);
  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    yes.current?.focus();
    return () => { document.body.style.overflow = ""; };
  }, [show]);
  if (!show) return null;
  const accept = () => { document.cookie = "peligrosa_age=1; path=/; max-age=31536000; samesite=lax"; setShow(false); window.dispatchEvent(new Event("peligrosa:age-ok")); };
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="age-title" className="fixed inset-0 z-[100] grid place-items-center bg-ink/90 px-6 backdrop-blur-xl">
      <div className="w-full max-w-md rounded-3xl border border-pink/40 bg-panel p-8 text-center shadow-[0_0_100px_-20px_rgba(236,72,153,.6)]">
        <p className="font-display text-6xl font-extrabold text-pink">18+</p>
        <h2 id="age-title" className="mt-3 font-display text-2xl font-bold">{t.title}</h2>
        <p className="mt-3 leading-relaxed text-mist/70">{t.text}</p>
        <div className="mt-8 flex flex-col gap-3">
          <button ref={yes} onClick={accept} className="rounded-full bg-brand py-3.5 font-semibold transition hover:brightness-110 active:scale-95">{t.yes}</button>
          <a href="https://www.google.com" className="rounded-full border border-white/20 py-3 text-mist/80 transition hover:border-pink">{t.no}</a>
        </div>
        <p className="mt-5 text-xs text-mist/40">{t.note}</p>
      </div>
    </div>
  );
}
