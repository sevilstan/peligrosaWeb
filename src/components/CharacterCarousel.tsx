"use client";
import { Children, useRef, useState } from "react";

export default function CharacterCarousel({ children, prev, next, goTo }: { children: React.ReactNode; prev: string; next: string; goTo: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const items = Children.toArray(children);
  const step = () => ((ref.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 300) + 20;
  const go = (d: number) => ref.current?.scrollBy({ left: d * step(), behavior: "smooth" });
  const onScroll = () => ref.current && setIdx(Math.round(ref.current.scrollLeft / step()));
  const arrow = "grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-panel/80 text-lg backdrop-blur transition hover:border-pink hover:bg-brand active:scale-95";
  return (
    <div>
      <div ref={ref} onScroll={onScroll} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it, n) => (
          <div key={n} className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">{it}</div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          {items.map((_, n) => (
            <button key={n} aria-label={`${goTo} ${n + 1}`} aria-current={n === idx}
              onClick={() => ref.current?.scrollTo({ left: n * step(), behavior: "smooth" })}
              className={`h-2 rounded-full transition-all ${n === idx ? "w-8 bg-brand" : "w-2 bg-white/25"}`} />
          ))}
        </div>
        <div className="flex gap-3">
          <button className={arrow} aria-label={prev} onClick={() => go(-1)}>←</button>
          <button className={arrow} aria-label={next} onClick={() => go(1)}>→</button>
        </div>
      </div>
    </div>
  );
}
