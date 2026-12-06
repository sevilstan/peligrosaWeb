import CTAButton from "./CTAButton";
import ScrollReveal from "./ScrollReveal";
import { PLANS } from "@/data/pricing";
import { loc, type Locale } from "@/lib/locales";

type T = { title: string; sub: string; soon: string; badge: string; cta: string; note: string };

export default function PricingSection({ t, locale, bot }: { t: T; locale: Locale; bot: string }) {
  return (
    <section id="pricing" className="relative mx-auto max-w-5xl px-6 py-24">
      <ScrollReveal className="text-center">
        <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-mist/70">{t.sub}</p>
      </ScrollReveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {PLANS.map((p, i) => {
          const price = loc(p.price, locale, "");
          return (
            <ScrollReveal key={p.id} delay={i * 120}>
              <div className={`relative h-full rounded-3xl p-px ${p.highlight ? "bg-brand shadow-[0_0_80px_-20px_rgba(236,72,153,.6)]" : "bg-white/10"}`}>
                <div className="flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-panel p-8">
                  {p.highlight && <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 text-xs font-semibold">{t.badge}</span>}
                  <h3 className="font-display text-2xl font-bold">{loc(p.name, locale, "")}</h3>
                  <p className="mt-3 font-display text-5xl font-extrabold">{price || t.soon}</p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {loc(p.features, locale, [] as string[]).map((f) => (
                      <li key={f} className="flex gap-3 text-mist/80"><span aria-hidden className="mt-1 text-pink">✓</span>{f}</li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    {p.highlight ? <span className="inline-block rounded-full border border-white/15 px-6 py-3 text-mist/50">{t.soon}</span> : <CTAButton href={bot}>{t.cta}</CTAButton>}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
      <p className="mt-6 text-center text-xs text-mist/40">{t.note}</p>
    </section>
  );
}
