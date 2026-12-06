"use client";
import Image from "next/image";
import { useState } from "react";

/** Character photo with a shimmering placeholder that fades into the image once it has loaded. */
export default function Portrait({ name, image, sizes, soon, priority }: { name: string; image: string | null; sizes: string; soon?: string; priority?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  if (!image) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,#A855F7_0%,#3b1a5e_45%,#150E20_100%)]">
        <span className="font-display text-8xl font-extrabold text-white/25">{name[0]}</span>
        {soon && <span className="absolute bottom-28 text-xs text-white/40">{soon}</span>}
      </div>
    );
  }
  return (
    <>
      <div aria-hidden className={`shimmer absolute inset-0 transition-opacity duration-700 ${loaded ? "opacity-0" : "opacity-100"}`} />
      <Image
        ref={(el) => { if (el?.complete) setLoaded(true); }}
        src={image} alt={name} fill sizes={sizes} priority={priority} onLoad={() => setLoaded(true)}
        className={`object-cover transition-[opacity,transform] duration-700 group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
