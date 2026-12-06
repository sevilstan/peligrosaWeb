"use client";
import { useState } from "react";
import HeroSlide, { type HeroSlideProps } from "./HeroSlide";

type Props = Omit<HeroSlideProps, "index" | "slide"> & { slides: { title: string; sub: string }[]; labels: { pause: string; play: string } };

export default function HeroCarousel({ slides, labels, ...rest }: Props) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false); // mouse over the controls only
  const [stopped, setStopped] = useState(false); // user pressed pause
  const paused = hover || stopped;
  const mouse = (fn: () => void) => (e: React.PointerEvent) => { if (e.pointerType === "mouse") fn(); };

  return (
    <section id="home" className="relative mx-auto max-w-6xl px-6 pb-16 pt-10 md:pt-16" data-paused={paused}>
      <HeroSlide key={i} index={i} slide={slides[i]} {...rest} />
      <div className="mt-6 flex items-center gap-1" onPointerEnter={mouse(() => setHover(true))} onPointerLeave={mouse(() => setHover(false))}>
        {slides.map((_, n) => (
          <button key={n} type="button" onClick={() => setI(n)} aria-label={`${n + 1} / ${slides.length}`} aria-current={n === i} className="px-1 py-3">
            <span className="block h-1 w-12 overflow-hidden rounded-full bg-white/15">
              {n === i ? (
                <span key={`bar-${i}`} onAnimationEnd={(e) => { if (e.animationName === "progress") setI((x) => (x + 1) % slides.length); }}
                  className="bar block h-full w-full bg-brand shadow-[0_0_12px_rgba(236,72,153,.8)]" />
              ) : (
                <span className={`block h-full w-full origin-left bg-brand ${n < i ? "scale-x-100" : "scale-x-0"}`} />
              )}
            </span>
          </button>
        ))}
        <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? labels.play : labels.pause} aria-pressed={stopped}
          className="ml-3 grid h-8 w-8 place-items-center rounded-full border border-white/15 text-mist/70 transition hover:border-pink hover:text-mist">
          {stopped
            ? <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M6 4l14 8-14 8z" /></svg>
            : <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>}
        </button>
      </div>
    </section>
  );
}
