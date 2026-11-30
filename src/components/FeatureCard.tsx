import ScrollReveal from "./ScrollReveal";

export default function FeatureCard({ title, text, visual, className, delay, badge }: { title: string; text: string; visual: React.ReactNode; className: string; delay: number; badge?: string }) {
  return (
    <ScrollReveal delay={delay} className={className}>
      <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 p-7 transition duration-500 hover:-translate-y-1.5 hover:border-violet/50 hover:shadow-[0_0_50px_-15px_rgba(168,85,247,.6)]">
        {badge && <span className="absolute right-5 top-5 rounded-full bg-brand px-3 py-1 text-xs font-semibold">{badge}</span>}
        <div className="mb-6 min-h-[64px] transition-transform duration-500 group-hover:scale-105">{visual}</div>
        <h3 className="font-display text-xl font-bold">{title}</h3>
        <p className="mt-2 leading-relaxed text-mist/70">{text}</p>
      </div>
    </ScrollReveal>
  );
}
