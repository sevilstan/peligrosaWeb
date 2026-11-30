import ScrollReveal from "./ScrollReveal";

type T = { title: string; text: string; cards: { title: string; text: string }[] };
const POS = ["left-0 top-0", "right-0 top-32", "left-6 top-64"];
const TONE = ["from-violet/30 to-panel", "from-pink/25 to-panel", "from-violet/20 to-pink/20"];

export default function WhyPeligrosa({ t }: { t: T }) {
  return (
    <section id="why" className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-2">
      <ScrollReveal>
        <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">{t.title}</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-mist/70">{t.text}</p>
      </ScrollReveal>
      <ScrollReveal delay={200}>
        <div className="relative mx-auto h-[400px] w-full max-w-md">
          {t.cards.map((c, i) => (
            <div key={c.title} className={`absolute w-[82%] ${POS[i]}`}>
              <div className={`float rounded-2xl border border-white/15 bg-gradient-to-br ${TONE[i]} p-6 backdrop-blur`} style={{ animationDelay: `${i * 1.2}s` }}>
                <h3 className="font-display text-lg font-bold">{c.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mist/75">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
