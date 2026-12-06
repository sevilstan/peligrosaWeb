"use client";
import { useEffect, useRef } from "react";

/** Soft light that follows the mouse. Only on devices with a precise pointer and when motion is allowed. */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, x = 0, y = 0;
    const on = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = ref.current; if (!el) return;
        el.style.setProperty("--mx", `${x}px`); el.style.setProperty("--my", `${y}px`); el.style.opacity = "1";
      });
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => { window.removeEventListener("pointermove", on); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} aria-hidden className="cursor-glow" />;
}
