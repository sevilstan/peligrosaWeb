"use client";
import { useEffect, useRef, useState } from "react";
import TypingIndicator from "./TypingIndicator";

type Msg = { from: string; text: string };
type T = { title: string; sub: string; label: string; online: string; demo: string; msgs: Msg[]; final: string };

export default function ChatPreview({ t, name, image }: { t: T; name: string; image: string | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const d = (n: number) => `${0.4 + n * 1.0}s`;
  const last = t.msgs.length;
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.title}</h2>
        <p className="mt-4 text-lg text-mist/70">{t.sub}</p>
      </div>
      <div ref={ref} className="mx-auto mt-14 max-w-xl overflow-hidden rounded-3xl border border-violet/40 bg-ink shadow-[0_0_120px_-20px_rgba(168,85,247,.6)]">
        <div className="flex items-center gap-3 border-b border-white/10 bg-panel px-5 py-4">
          <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-brand font-display font-bold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {image ? <img src={image} alt="" className="h-full w-full object-cover" /> : name[0]}
          </span>
          <div className="leading-tight">
            <p className="font-semibold">{name}</p>
            <p className="flex items-center gap-1.5 text-xs text-emerald-400"><span className="relative flex h-2 w-2"><span className="ring absolute inset-0 rounded-full bg-emerald-400" /><span className="relative h-2 w-2 rounded-full bg-emerald-400" /></span>{t.online}</p>
          </div>
          <span className="ml-auto rounded-full border border-pink/40 px-3 py-1 text-xs text-pink">{t.label}</span>
        </div>
        <div className="flex min-h-[400px] flex-col gap-3 p-5" aria-label={t.demo}>
          {go && t.msgs.map((m, n) => (
            <div key={n} style={{ animationDelay: d(n) }} className={`bubble max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${m.from === "user" ? "self-end rounded-br-md bg-brand text-white" : "self-start rounded-bl-md bg-panel"}`}>{m.text}</div>
          ))}
          {go && (
            <div className="flex flex-col">
              <div className="typing self-start" style={{ animationDelay: d(last) }}><TypingIndicator /></div>
              <div style={{ animationDelay: `${0.4 + last * 1.0 + 1.4}s` }} className="bubble max-w-[80%] self-start rounded-2xl rounded-bl-md bg-panel px-4 py-2.5 text-sm">{t.final}</div>
            </div>
          )}
        </div>
        <div aria-hidden className="flex items-center gap-3 border-t border-white/10 px-5 py-4">
          <div className="h-10 flex-1 rounded-full bg-white/5" />
          <div className="h-10 w-10 rounded-full bg-brand opacity-60" />
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-mist/40">{t.demo}</p>
    </section>
  );
}
