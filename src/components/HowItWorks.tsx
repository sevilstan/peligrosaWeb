import ScrollReveal from "./ScrollReveal";

type T = { title: string; items: { title: string; text: string }[] };
const icons = [
  <path key="a" d="M21.5 3.2 2.8 10.4c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6L22.9 4.4c.2-.8-.6-1.5-1.4-1.2z" />,
  <path key="b" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z" />,
  <path key="c" d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />,
];

export default function HowItWorks({ t }: { t: T }) {
  return (
    <section id="how" className="relative mx-auto max-w-6xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.title}</h2>
        <div className="relative mt-16">
          <div aria-hidden className="absolute left-[8%] right-[8%] top-8 hidden h-0.5 bg-white/10 md:block"><div className="how-line h-full bg-brand" /></div>
          <ol className="grid gap-12 md:grid-cols-3">
            {t.items.map((s, i) => (
              <li key={s.title} className="relative border-l border-white/10 pl-6 md:border-0 md:pl-0 md:text-center">
                <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-violet/50 bg-ink md:mb-6">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="url(#g)" aria-hidden><defs><linearGradient id="g"><stop offset="0" stopColor="#A855F7" /><stop offset="1" stopColor="#EC4899" /></linearGradient></defs>{icons[i]}</svg>
                </span>
                <span className="font-display text-7xl font-extrabold text-white/10">0{i + 1}</span>
                <h3 className="-mt-6 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-mist/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </ScrollReveal>
    </section>
  );
}
