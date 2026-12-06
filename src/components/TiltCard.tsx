"use client";
import { useRef } from "react";

/** Subtle 3D tilt + moving highlight for mouse users. Disabled for touch and reduced-motion. */
export default function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current; if (!el) return;
    const { clientX: x, clientY: y } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (x - r.left) / r.width, py = (y - r.top) / r.height;
      el.style.setProperty("--rx", `${((0.5 - py) * 8).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((px - 0.5) * 10).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      el.dataset.tilt = "on";
    });
  };
  const leave = () => {
    cancelAnimationFrame(raf.current);
    const el = ref.current; if (!el) return;
    el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg");
    delete el.dataset.tilt;
  };
  return (
    <div className="[perspective:1000px]">
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="tilt">
        {children}
        <span aria-hidden className="tilt-glare" />
      </div>
    </div>
  );
}
