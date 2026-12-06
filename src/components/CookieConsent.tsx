"use client";
import { useEffect, useState } from "react";
import { getConsent, setConsent } from "@/lib/consent";

type T = { title: string; text: string; accept: string; reject: string };

/** Analytics consent banner. Shown after the 18+ gate is passed; "Cookie settings" in the footer reopens it. */
export default function CookieConsent({ t }: { t: T }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const ageOk = () => document.cookie.split("; ").includes("peligrosa_age=1");
    const show = () => setOpen(true);
    const onAge = () => { if (getConsent() === null) setOpen(true); };
    if (getConsent() === null) { if (ageOk()) setOpen(true); else window.addEventListener("peligrosa:age-ok", onAge); }
    window.addEventListener("peligrosa:consent-open", show);
    return () => { window.removeEventListener("peligrosa:age-ok", onAge); window.removeEventListener("peligrosa:consent-open", show); };
  }, []);
  if (!open) return null;
  const choose = (c: "granted" | "denied") => { setConsent(c); setOpen(false); };
  return (
    <div role="dialog" aria-labelledby="consent-title" className="fixed inset-x-4 bottom-4 z-[90] max-w-md rounded-3xl border border-white/15 bg-panel/95 p-6 shadow-[0_0_60px_-15px_rgba(168,85,247,.6)] backdrop-blur-xl sm:left-6">
      <h2 id="consent-title" className="font-display text-lg font-bold">{t.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-mist/70">{t.text}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button onClick={() => choose("denied")} className="rounded-full border border-white/25 py-2.5 text-sm font-semibold transition hover:border-pink">{t.reject}</button>
        <button onClick={() => choose("granted")} className="rounded-full bg-brand py-2.5 text-sm font-semibold transition hover:brightness-110">{t.accept}</button>
      </div>
    </div>
  );
}
