"use client";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function FAQAccordion({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h2>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {items.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium transition hover:text-pink" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? null : i)}>
                    {f.q}
                    <span aria-hidden className="relative h-5 w-5 shrink-0">
                      <span className="absolute left-0 top-[9px] h-0.5 w-5 bg-pink" />
                      <span className={`absolute left-[9px] top-0 h-5 w-0.5 bg-pink transition-transform duration-300 ${on ? "scale-y-0 rotate-90" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" className="faq-body" data-open={on}>
                  <div className="overflow-hidden"><p className="max-w-xl pb-6 leading-relaxed text-mist/70">{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
