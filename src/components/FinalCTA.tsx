import CTAButton from "./CTAButton";
import ScrollReveal from "./ScrollReveal";

export default function FinalCTA({ t, names, bot }: { t: { title: string; text: string; button: string }; names: string[]; bot: string }) {
  const POS = ["left-[6%] top-10", "right-[8%] top-16", "left-[14%] bottom-12", "right-[12%] bottom-8", "left-[44%] top-0", "right-[34%] bottom-0"];
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-violet/30 bg-gradient-to-br from-violet/25 via-panel to-pink/25 px-6 py-24 text-center">
          <div aria-hidden className="drift absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink/30 blur-[100px]" />
          {names.slice(0, 6).map((n, i) => (
            <span key={n} aria-hidden style={{ animationDelay: `${i * 0.7}s` }} className={`float absolute hidden rounded-full border border-white/15 bg-ink/60 px-4 py-1.5 text-sm text-mist/70 backdrop-blur md:block ${POS[i]}`}>{n}</span>
          ))}
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">{t.title}</h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-mist/75">{t.text}</p>
            <div className="mt-10"><CTAButton href={bot} large>{t.button}</CTAButton></div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
