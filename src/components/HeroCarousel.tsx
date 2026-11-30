"use client";
import { useState } from "react";
import HeroSlide, { type HeroSlideProps } from "./HeroSlide";

type Props = Omit<HeroSlideProps, "index" | "slide"> & { slides: { title: string; sub: string }[] };

export default function HeroCarousel({ slides, ...rest }: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  return (
    <section id="home" className="relative mx-auto max-w-6xl px-6 pb-16 pt-10 md:pt-16" data-paused={paused}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <HeroSlide key={i} index={i} slide={slides[i]} {...rest} />
      <div className="mt-6 flex items-center gap-3">
        {slides.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`${n + 1} / ${slides.length}`} aria-current={n === i} className="py-3">
            <span className="block h-1 w-12 overflow-hidden rounded-full bg-white/15">
              {n === i && <span key={`bar-${i}`} onAnimationEnd={() => setI((x) => (x + 1) % slides.length)} className="bar block h-full bg-brand" />}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
