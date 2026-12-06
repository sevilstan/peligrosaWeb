import type { ReactNode } from "react";

const safeUrl = (u: string) => (/^(https?:\/\/|\/|#|mailto:)/i.test(u) ? u : "#");

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0, i = 0, m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0], k = `${key}-${i++}`;
    if (tok.startsWith("**")) out.push(<strong key={k} className="text-mist">{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith("`")) out.push(<code key={k} className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em]">{tok.slice(1, -1)}</code>);
    else if (tok.startsWith("[")) {
      const mm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok)!;
      const href = safeUrl(mm[2]);
      out.push(<a key={k} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-pink underline">{mm[1]}</a>);
    } else out.push(<em key={k}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Minimal Markdown: ##/### headings, paragraphs, - lists, 1. lists, > quotes, **bold**, *italic*, `code`, [links](url). Raw HTML is never rendered. */
export function renderMarkdown(md: string): ReactNode[] {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const nodes: ReactNode[] = [];
  const ul = /^\s*[-*]\s+/, ol = /^\s*\d+\.\s+/, special = /^(#{2,3}\s|>\s?|\s*[-*]\s+|\s*\d+\.\s+)/;
  let i = 0, k = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const h = /^(#{2,3})\s+(.*)$/.exec(line);
    if (h) {
      const key = k++;
      nodes.push(h[1].length === 2
        ? <h2 key={key} className="pt-6 font-display text-2xl font-bold text-mist">{inline(h[2], `h${key}`)}</h2>
        : <h3 key={key} className="pt-4 font-display text-xl font-bold text-mist">{inline(h[2], `h${key}`)}</h3>);
      i++; continue;
    }
    if (ul.test(line) || ol.test(line)) {
      const re = ul.test(line) ? ul : ol, items: string[] = [];
      while (i < lines.length && re.test(lines[i])) items.push(lines[i++].replace(re, ""));
      const key = k++, li = items.map((t, n) => <li key={n}>{inline(t, `l${key}-${n}`)}</li>);
      nodes.push(re === ul
        ? <ul key={key} className="list-disc space-y-2 pl-6 marker:text-pink">{li}</ul>
        : <ol key={key} className="list-decimal space-y-2 pl-6 marker:text-pink">{li}</ol>);
      continue;
    }
    if (/^>\s?/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
      const key = k++;
      nodes.push(<blockquote key={key} className="border-l-2 border-pink pl-4 italic text-mist/70">{inline(buf.join(" "), `q${key}`)}</blockquote>);
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !special.test(lines[i])) buf.push(lines[i++]);
    if (!buf.length) { buf.push(lines[i++]); }
    const key = k++;
    nodes.push(<p key={key}>{inline(buf.join(" "), `p${key}`)}</p>);
  }
  return nodes;
}
