import FeatureCard from "./FeatureCard";
import ScrollReveal from "./ScrollReveal";

type T = { title: string; sub: string; soon: string; items: { title: string; text: string }[] };

const Plane = () => (
  <span className="relative grid h-14 w-14 place-items-center">
    <span className="ring absolute inset-0 rounded-full bg-pink/40" />
    <span className="relative grid h-14 w-14 place-items-center rounded-full bg-brand">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden><path d="M21.5 3.2 2.8 10.4c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6L22.9 4.4c.2-.8-.6-1.5-1.4-1.2z"/></svg>
    </span>
  </span>
);

const visuals = [
  <div key="0" className="flex -space-x-4">{["from-violet to-pink", "from-pink to-orange-400", "from-sky-400 to-violet"].map((g) => <span key={g} className={`h-14 w-14 rounded-full border-2 border-ink bg-gradient-to-br ${g}`} />)}</div>,
  <div key="1" className="space-y-2.5">{[80, 55, 68].map((w, i) => <div key={i} className={`h-2.5 rounded-full ${i === 1 ? "bg-brand" : "bg-white/10"}`} style={{ width: `${w}%` }} />)}</div>,
  <div key="2" className="relative h-16"><span className="absolute left-0 top-0 h-7 w-28 rounded-2xl rounded-bl-sm bg-white/10" /><span className="absolute left-14 top-8 h-7 w-28 rounded-2xl rounded-br-sm bg-brand" /><span className="absolute left-32 top-0 h-7 w-16 rounded-2xl bg-violet/60" /></div>,
  <Plane key="3" />,
  <div key="4" className="flex gap-2">{["EN", "TR"].map((l) => <span key={l} className="rounded-full border border-violet/50 bg-violet/10 px-4 py-2 font-display font-bold">{l}</span>)}</div>,
  <div key="5" className="flex h-16 items-end gap-2">{[30, 46, 62, 80, 100].map((h, i) => <span key={i} className="w-6 rounded-t-lg bg-gradient-to-t from-violet/30 to-pink" style={{ height: `${h}%` }} />)}</div>,
];
const layout = [
  "md:col-span-4 [&>div]:bg-gradient-to-br [&>div]:from-violet/20 [&>div]:to-pink/10",
  "md:col-span-2 [&>div]:bg-panel",
  "md:col-span-2 [&>div]:bg-panel",
  "md:col-span-2 [&>div]:bg-gradient-to-b [&>div]:from-pink/15 [&>div]:to-panel",
  "md:col-span-2 [&>div]:bg-panel",
  "md:col-span-6 [&>div]:bg-gradient-to-r [&>div]:from-panel [&>div]:to-violet/20",
];

export default function FeatureGrid({ t }: { t: T }) {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.title}</h2>
        <p className="mt-4 max-w-xl text-lg text-mist/70">{t.sub}</p>
      </ScrollReveal>
      <div className="mt-12 grid gap-5 md:grid-cols-6">
        {t.items.map((f, i) => (
          <FeatureCard key={f.title} title={f.title} text={f.text} visual={visuals[i]} className={`${layout[i]}`} delay={i * 90} badge={i === 5 ? t.soon : undefined} />
        ))}
      </div>
    </section>
  );
}
