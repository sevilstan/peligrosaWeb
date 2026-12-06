"use client";
import { useEffect, useState } from "react";
import LanguageSwitcher, { type LangItem } from "./LanguageSwitcher";

type Props = {
  links: { href: string; label: string }[]; cta: string; menu: string; close: string; bot: string; home: string;
  switcher: { current: string; items: LangItem[]; label: string };
};

export default function Navbar({ links, cta, menu, close, bot, home, switcher }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled || open ? "border-b border-white/10 bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href={home} className="font-display text-2xl font-bold tracking-tight">Peligrosa</a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => <li key={l.href}><a href={l.href} className="text-sm text-mist/70 transition hover:text-mist">{l.label}</a></li>)}
        </ul>
        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher {...switcher} />
          <a href={bot} target="_blank" rel="noopener noreferrer" data-cta="telegram" className="rounded-full bg-brand px-5 py-2 text-sm font-semibold transition hover:brightness-110 active:scale-95">{cta}</a>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-white/15 md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? close : menu} onClick={() => setOpen(!open)}>
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-mist transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-mist transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-mist transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>
      <div id="mobile-menu" className={`grid transition-all duration-300 md:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-6 pb-6">
            {links.map((l) => <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg">{l.label}</a></li>)}
            <li className="space-y-4 pt-3">
              <LanguageSwitcher {...switcher} inline />
              <a href={bot} target="_blank" rel="noopener noreferrer" data-cta="telegram" className="inline-block rounded-full bg-brand px-5 py-2 font-semibold">{cta}</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
