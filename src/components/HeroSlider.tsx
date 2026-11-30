"use client";
import { useState } from "react";

type Msg = { from: string; text: string };
type GMsg = { name: string; text: string; bot?: boolean };
type Props = {
  slides: { title: string; sub: string }[];
  chat: Msg[];
  groupTitle: string;
  group: GMsg[];
  chips: string[];
  cta: string;
  note: string;
  bot: string;
};

const NAME_COLORS = ["text-violet", "text-pink", "text-sky-300"];

function Phone({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="float mx-auto w-full max-w-sm rounded-[2.5rem] border border-violet/30 bg-panel p-3 shadow-[0_0_90px_-20px_rgba(168,85,247,.55)]">
      <div className="rounded-[2rem] bg-ink p-5">
        <div className="mb-5 flex items-center gap-3 border-b border-white/5 pb-4">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-display font-bold">P</span>
          <span className="font-semibold">{title}</span>
        </div>
        <div className="flex min-h-[270px] flex-col gap-3">{children}</div>
      </div>
    </div>
  );
}

export default function HeroSlider(p: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setI((x) => (x + 1) % p.slides.length);
  const s = p.slides[i];
  const Title = i === 0 ? "h1" : "h2";

  return (
    <section
      className="relative mx-auto max-w-6xl px-6 pb-16 pt-10 md:pt-16"
      data-paused={paused}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div key={i} className="slide grid min-h-[620px] items-center gap-12 md:min-h-[540px] md:grid-cols-2">
        <div>
          <Title className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">{s.title}</Title>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mist/75">{s.sub}</p>
          <a href={p.bot} target="_blank" rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-[0_8px_40px_-8px_rgba(236,72,153,.7)] transition hover:brightness-110">
            {p.cta}
          </a>
          <p className="mt-4 text-sm text-mist/50">{p.note}</p>
        </div>

        {i === 0 && (
          <Phone title="Peligrosa">
            {p.chat.map((m, n) => (
              <div key={n} style={{ animationDelay: `${0.5 + n * 0.9}s` }}
                className={`bubble max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
                  m.from === "user" ? "self-end rounded-br-md bg-brand text-white" : "self-start rounded-bl-md bg-panel text-mist"}`}>
                {m.text}
              </div>
            ))}
          </Phone>
        )}

        {i === 1 && (
          <Phone title={p.groupTitle}>
            {p.group.map((m, n) => {
              const d = 0.5 + n * 1.1;
              return m.bot ? (
                <div key={n} className="flex flex-col">
                  <div className="typing self-start" style={{ animationDelay: `${d}s` }}>
                    <div className="flex gap-1 rounded-2xl rounded-bl-md bg-panel px-4 py-3">
                      <span className="dot" /><span className="dot" /><span className="dot" />
                    </div>
                  </div>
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

        {i === 2 && (
          <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center">
            <div className="orb absolute inset-4 rounded-full opacity-80 blur-2xl" />
            <div className="orb absolute inset-12 rounded-full opacity-90" />
            <div className="float relative grid h-40 w-40 place-items-center rounded-[2.5rem] border border-white/15 bg-ink/80 font-display text-7xl font-extrabold backdrop-blur">P</div>
            {p.chips.map((c, n) => (
              <span key={c} style={{ animationDelay: `${n * 0.8}s` }}
                className={`float absolute rounded-full border border-violet/40 bg-panel/90 px-4 py-1.5 text-sm ${["left-0 top-8", "right-0 top-1/3", "bottom-10 left-6"][n % 3]}`}>
                {c}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3">
        {p.slides.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`${n + 1} / ${p.slides.length}`} aria-current={n === i}
            className="group py-3">
            <span className="block h-1 w-12 overflow-hidden rounded-full bg-white/15">
              {n === i && <span key={`bar-${i}`} onAnimationEnd={next} className="bar block h-full bg-brand" />}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
