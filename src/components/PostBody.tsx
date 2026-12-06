import type { Block } from "@/types/content";

export default function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-mist/80">
      {blocks.map((b, i) =>
        b.t === "h2" ? <h2 key={i} className="pt-6 font-display text-2xl font-bold text-mist">{b.text}</h2>
        : b.t === "ul" ? <ul key={i} className="list-disc space-y-2 pl-6 marker:text-pink">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>
        : <p key={i}>{b.text}</p>
      )}
    </div>
  );
}
