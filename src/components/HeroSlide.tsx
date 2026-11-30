import CTAButton from "./CTAButton";
import Phone from "./Phone";
import Portrait from "./Portrait";
import TypingIndicator from "./TypingIndicator";
import type { Character } from "@/lib/characters";

type Msg = { from: string; text: string };
type GMsg = { name: string; text: string; bot?: boolean };
export type HeroSlideProps = {
  index: number; slide: { title: string; sub: string }; chat: Msg[]; groupTitle: string; group: GMsg[];
  chars: Character[]; cta: string; note: string; bot: string; soon: string;
};
const NAME_COLORS = ["text-violet", "text-pink", "text-sky-300"];
const FAN = [
  { cls: "left-0 top-10 w-[46%]", r: "-8deg", d: "0.1s" },
  { cls: "left-[25%] top-0 z-10 w-[50%]", r: "0deg", d: "0.3s" },
  { cls: "right-0 top-16 w-[46%]", r: "8deg", d: "0.5s" },
];

export default function HeroSlide({ index, slide, chat, groupTitle, group, chars, cta, note, bot, soon }: HeroSlideProps) {
  const Title = index === 0 ? "h1" : "h2";
  return (
    <div className="slide grid min-h-[640px] items-center gap-12 md:min-h-[560px] md:grid-cols-2">
      <div>
        <Title className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">{slide.title}</Title>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-mist/75">{slide.sub}</p>
        <div className="mt-9"><CTAButton href={bot}>{cta}</CTAButton></div>
        <p className="mt-4 text-sm text-mist/50">{note}</p>
      </div>

      {index === 0 && (
        <Phone title="Peligrosa">
          {chat.map((m, n) => (
            <div key={n} style={{ animationDelay: `${0.5 + n * 0.9}s` }}
              className={`bubble max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${m.from === "user" ? "self-end rounded-br-md bg-brand text-white" : "self-start rounded-bl-md bg-panel text-mist"}`}>{m.text}</div>
          ))}
        </Phone>
      )}

      {index === 1 && (
        <Phone title={groupTitle}>
          {group.map((m, n) => {
            const d = 0.5 + n * 1.1;
            return m.bot ? (
              <div key={n} className="flex flex-col">
                <div className="typing self-start" style={{ animationDelay: `${d}s` }}><TypingIndicator /></div>
                <div className="bubble max-w-[85%] self-start rounded-2xl rounded-bl-md bg-panel px-4 py-2.5 text-sm" style={{ animationDelay: `${d + 1.4}s` }}>
                  <span className="mb-0.5 block text-xs font-semibold text-pink">{m.name}</span>{m.text}
                </div>
              </div>
            ) : (
              <div key={n} className="bubble max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white/5 px-4 py-2.5 text-sm" style={{ animationDelay: `${d}s` }}>
                <span className={`mb-0.5 block text-xs font-semibold ${NAME_COLORS[n % 3]}`}>{m.name}</span>{m.text}
              </div>
            );
          })}
        </Phone>
      )}

      {index === 2 && (
        <div className="relative mx-auto h-[440px] w-full max-w-md">
          <div aria-hidden className="orb absolute inset-10 rounded-full opacity-40 blur-3xl" />
          {chars.slice(0, 3).map((c, n) => (
            <div key={c.id} className={`fan absolute ${FAN[n].cls}`} style={{ "--r": FAN[n].r, "--d": FAN[n].d } as React.CSSProperties}>
              <div className="float group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/15 bg-panel shadow-[0_0_60px_-15px_rgba(168,85,247,.7)]" style={{ animationDelay: `${n * 0.9}s` }}>
                <Portrait name={c.name} image={c.image} soon={soon} sizes="(max-width:768px) 40vw, 200px" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 font-display text-lg font-bold">{c.name}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
