"use client";
import { Children, useCallback, useEffect, useRef, useState } from "react";

export default function CharacterCarousel({ children, prev, next, goTo }: { children: React.ReactNode; prev: string; next: string; goTo: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [max, setMax] = useState(0); // last reachable stop (depends on how many cards fit on screen)
  const items = Children.toArray(children);
  const step = useCallback(() => ((ref.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 300) + 20, []);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const m = Math.max(0, Math.round((el.scrollWidth - el.clientWidth) / step()));
    setMax(m);
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setIdx(atEnd && m > 0 ? m : Math.min(m, Math.round(el.scrollLeft / step())));
  }, [step]);

  useEffect(() => {
    measure();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, items.length]);

  const to = (n: number) => ref.current?.scrollTo({ left: Math.max(0, Math.min(max, n)) * step(), behavior: "smooth" });
  const arrow = "grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-panel/80 text-lg backdrop-blur transition hover:border-pink hover:bg-brand active:scale-95 disabled:pointer-events-none disabled:opacity-30";
  return (
    <div>
      <div ref={ref} onScroll={measure} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it, n) => (
          <div key={n} className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">{it}</div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          {Array.from({ length: max + 1 }, (_, n) => (
            <button key={n} aria-label={`${goTo} ${n + 1}`} aria-current={n === idx} onClick={() => to(n)}
              className={`h-2 rounded-full transition-all ${n === idx ? "w-8 bg-brand" : "w-2 bg-white/25"}`} />
          ))}
        </div>
        <div className="flex gap-3">
          <button className={arrow} aria-label={prev} disabled={idx <= 0} onClick={() => to(idx - 1)}>←</button>
          <button className={arrow} aria-label={next} disabled={idx >= max} onClick={() => to(idx + 1)}>→</button>
        </div>
      </div>
    </div>
  );
}
