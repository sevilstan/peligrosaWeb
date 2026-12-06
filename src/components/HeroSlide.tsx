import Avatar from "./Avatar";
import CTAButton from "./CTAButton";
import Phone from "./Phone";
import Portrait from "./Portrait";
import type { Character } from "@/lib/characters";

type Msg = { from: string; text: string };
export type HeroSlideProps = {
  index: number; slide: { title: string; sub: string }; chat: Msg[]; notifs: { text: string }[];
  chars: Character[]; cta: string; note: string; bot: string; soon: string; online: string; badge: string; chips: string[];
};
const FAN = [
  { cls: "left-0 top-10 w-[46%]", r: "-8deg", d: "0.1s" },
  { cls: "left-[25%] top-0 z-10 w-[50%]", r: "0deg", d: "0.3s" },
  { cls: "right-0 top-16 w-[46%]", r: "8deg", d: "0.5s" },
];
const NOTIF_POS = ["left-0 top-0 w-[88%]", "right-0 top-[140px] w-[88%]", "left-[6%] top-[280px] w-[88%]"];

function WallCard({ c, soon }: { c: Character; soon: string }) {
  return (
    <div className="group relative aspect-[3/4] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-panel">
      <Portrait name={c.name} image={c.image} soon={soon} sizes="200px" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
      <span className="absolute bottom-3 left-3 font-display font-bold">{c.name}</span>
    </div>
  );
}

export default function HeroSlide({ index, slide, chat, notifs, chars, cta, note, bot, soon, online, badge, chips }: HeroSlideProps) {
  const Title = index === 0 ? "h1" : "h2";
  const first = chars[0];
  const colA = [...chars, ...chars];
  const colB = [...chars.slice(3), ...chars.slice(0, 3), ...chars.slice(3), ...chars.slice(0, 3)];
  return (
    <div className="slide grid min-h-[640px] items-center gap-12 md:min-h-[560px] md:grid-cols-2">
      <div>
        <span className="mb-5 inline-flex rounded-full border border-pink/40 bg-pink/10 px-4 py-1.5 text-sm font-semibold text-pink">{badge}</span>
        <Title className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">{slide.title}</Title>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-mist/75">{slide.sub}</p>
        <div className="mt-9"><CTAButton href={bot}>{cta}</CTAButton></div>
        <p className="mt-4 text-sm text-mist/50">{note}</p>
      </div>

      {index === 0 && (
        <Phone name={first.name} image={first.image} online={online}>
          {chat.map((m, n) => (
            <div key={n} style={{ animationDelay: `${0.5 + n * 0.9}s` }}
              className={`bubble max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${m.from === "user" ? "self-end rounded-br-md bg-brand text-white" : "self-start rounded-bl-md bg-panel text-mist"}`}>{m.text}</div>
          ))}
        </Phone>
      )}

      {index === 1 && (
        <div className="relative mx-auto h-[420px] w-full max-w-md">
          {notifs.slice(0, 3).map((n, i) => {
            const c = chars[(i + 1) % chars.length];
            return (
              <div key={i} className={`notif absolute ${NOTIF_POS[i]}`} style={{ animationDelay: `${0.4 + i * 1.0}s` }}>
                <div className="float flex items-center gap-3 rounded-2xl border border-white/15 bg-panel/90 p-4 shadow-[0_10px_50px_-15px_rgba(168,85,247,.6)] backdrop-blur" style={{ animationDelay: `${i * 0.8}s` }}>
                  <Avatar name={c.name} image={c.image} className="h-12 w-12" />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center justify-between text-sm font-semibold">{c.name}<span className="text-xs font-normal text-mist/40">{online}</span></p>
                    <p className="truncate text-sm text-mist/80">{n.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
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

      {index === 4 && (
        <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center">
          <span aria-hidden className="ring absolute h-60 w-60 rounded-full bg-pink/30" />
          <span aria-hidden className="orb absolute h-64 w-64 rounded-full opacity-60 blur-2xl" />
          <div className="float relative grid h-56 w-56 place-items-center rounded-full border border-white/20 bg-ink/80 backdrop-blur">
            <span className="bg-brand bg-clip-text font-display text-7xl font-extrabold text-transparent">18+</span>
          </div>
          {chips.map((c, n) => (
            <span key={c} style={{ animationDelay: `${n * 0.8}s` }}
              className={`float absolute rounded-full border border-pink/40 bg-panel/90 px-4 py-1.5 text-sm font-semibold ${["left-0 top-8", "right-0 top-1/3", "bottom-8 left-6"][n % 3]}`}>{c}</span>
          ))}
        </div>
      )}

      {index === 3 && (
        <div aria-hidden className="mx-auto flex h-[460px] w-full max-w-md gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]">
          <div className="w-1/2"><div className="marquee-up flex flex-col gap-4">{colA.map((c, n) => <WallCard key={n} c={c} soon={soon} />)}</div></div>
          <div className="mt-10 w-1/2"><div className="marquee-down flex flex-col gap-4">{colB.map((c, n) => <WallCard key={n} c={c} soon={soon} />)}</div></div>
        </div>
      )}
    </div>
  );
}
