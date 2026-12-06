import CTAButton from "./CTAButton";
import ScrollReveal from "./ScrollReveal";

type T = { eyebrow: string; title: string; text: string; points: { title: string; text: string }[]; lock: string; cta: string; adult: string };

const Lock = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
);

export default function UncensoredSection({ t, bot }: { t: T; bot: string }) {
  const bars = [["w-3/4", "self-start"], ["w-2/3", "self-end"], ["w-4/5", "self-start"], ["w-1/2", "self-end"]];
  return (
    <section id="uncensored" className="relative mx-auto max-w-6xl px-6 py-24">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-pink/30 bg-gradient-to-br from-panel via-ink to-pink/15 p-8 md:p-14">
          <div aria-hidden className="drift absolute -right-24 -top-24 h-72 w-72 rounded-full bg-pink/25 blur-[100px]" />
          <div className="relative grid items-center gap-12 md:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full border border-pink/40 bg-pink/10 px-4 py-1.5 text-sm font-semibold text-pink">{t.eyebrow}</span>
              <h2 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">{t.title}</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-mist/75">{t.text}</p>
              <ul className="mt-8 space-y-4">
                {t.points.map((p) => (
                  <li key={p.title} className="flex gap-3">
                    <span aria-hidden className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold">✓</span>
                    <span><strong className="block">{p.title}</strong><span className="text-mist/65">{p.text}</span></span>
                  </li>
                ))}
              </ul>
              <div className="mt-9"><CTAButton href={bot}>{t.cta}</CTAButton></div>
              <p className="mt-4 text-xs text-mist/40">{t.adult}</p>
            </div>

            <div aria-hidden className="relative mx-auto w-full max-w-sm rounded-3xl border border-white/10 bg-ink/70 p-6">
              <div className="flex min-h-[300px] flex-col gap-4">
                {bars.map(([w, side], i) => <div key={i} className={`${w} ${side} h-11 rounded-2xl ${side === "self-end" ? "bg-brand/50" : "bg-white/15"} blur-[3px]`} />)}
              </div>
              <div className="absolute inset-0 grid place-items-center rounded-3xl bg-ink/40 backdrop-blur-[2px]">
                <div className="float flex flex-col items-center gap-3 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-brand shadow-[0_0_40px_rgba(236,72,153,.7)]"><Lock /></span>
                  <span className="px-6 text-sm font-semibold">{t.lock}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
