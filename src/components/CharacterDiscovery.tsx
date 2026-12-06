"use client";
import { useEffect, useMemo, useState } from "react";
import CharacterCard from "./CharacterCard";
import { TAG_GROUPS, ageBands, type TagGroup, type TagId } from "@/lib/characterConfig";
import { filterCharacters, tagLabel } from "@/lib/characterFilters";
import { track } from "@/lib/track";
import type { Character } from "@/lib/characters";
import { loc, type Locale } from "@/lib/locales";

type T = {
  searchLabel: string; searchPh: string; reset: string; results: string; one: string; noneTitle: string; noneText: string; filters: string;
  groups: Record<string, string>; tags: Record<string, string>; ageChip: string; newLabel: string; meet: string; rolePh: string; photoSoon: string;
};

const chipCls = (on: boolean) =>
  `rounded-full border px-4 py-1.5 text-sm transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 ${on ? "border-transparent bg-brand text-white" : "border-white/15 text-mist/80 hover:border-pink/60"}`;

export default function CharacterDiscovery({ chars, locale, t }: { chars: Character[]; locale: Locale; t: T }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<TagId[]>([]);
  const [bands, setBands] = useState<string[]>([]);
  const list = useMemo(() => filterCharacters(chars, q, sel, locale, bands), [chars, q, sel, locale, bands]);
  const counts = useMemo(() => ageBands().map((b) => ({ ...b, n: chars.filter((c) => c.age !== undefined && c.age >= b.min && (b.max === null || c.age <= b.max)).length })), [chars]);
  const toggle = (id: TagId) => {
    const on = sel.includes(id), next = on ? sel.filter((x) => x !== id) : [...sel, id];
    setSel(next);
    const group = (Object.keys(TAG_GROUPS) as TagGroup[]).find((g) => (TAG_GROUPS[g] as readonly string[]).includes(id));
    track("character_filter", { filter_group: group, filter_value: id, action: on ? "remove" : "add", active_filters: next.length + bands.length, results_count: filterCharacters(chars, q, next, locale, bands).length });
  };
  const toggleBand = (k: string) => {
    const on = bands.includes(k), next = on ? bands.filter((x) => x !== k) : [...bands, k];
    setBands(next);
    track("character_filter", { filter_group: "age", filter_value: k, action: on ? "remove" : "add", active_filters: sel.length + next.length, results_count: filterCharacters(chars, q, sel, locale, next).length });
  };
  // Search tracking: no free text is sent. The term is reported only when it matches a character name.
  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) return;
    const id = setTimeout(() => {
      const n = filterCharacters(chars, term, [], locale).length;
      track("character_search", { search_term: n > 0 ? term.toLowerCase() : "(no match)", results_count: n, search_length: term.length });
    }, 900);
    return () => clearTimeout(id);
  }, [q, chars, locale]);
  const dirty = q !== "" || sel.length > 0 || bands.length > 0;
  const reset = () => { setQ(""); setSel([]); setBands([]); };
  const groupOrder: (TagGroup | "age")[] = ["appearance", "category", "age", "personality"];

  return (
    <div>
      <div className="space-y-6 rounded-3xl border border-white/10 bg-panel/70 p-5 backdrop-blur md:p-7">
        <div>
          <label htmlFor="char-search" className="sr-only">{t.searchLabel}</label>
          <input id="char-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchPh}
            className="w-full rounded-full border border-white/15 bg-ink px-6 py-3.5 text-lg outline-none placeholder:text-mist/40 focus:border-pink" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {groupOrder.map((g) => (
            <fieldset key={g}>
              <legend className="mb-3 text-sm font-semibold text-mist/60">{t.groups[g]}</legend>
              <div className="flex flex-wrap gap-2">
                {g === "age"
                  ? counts.map((b) => (
                      <button key={b.key} type="button" aria-pressed={bands.includes(b.key)} disabled={b.n === 0} onClick={() => toggleBand(b.key)} className={chipCls(bands.includes(b.key))}>
                        {b.label}
                      </button>
                    ))
                  : TAG_GROUPS[g].map((tag) => (
                      <button key={tag} type="button" aria-pressed={sel.includes(tag)} onClick={() => toggle(tag)} className={chipCls(sel.includes(tag))}>
                        {t.tags[tag]}
                      </button>
                    ))}
              </div>
            </fieldset>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between" aria-live="polite">
        <p className="text-mist/60">{list.length === 1 ? t.one : t.results.replace("{n}", String(list.length))}</p>
        {dirty && <button type="button" onClick={reset} className="text-sm text-pink hover:underline">{t.reset}</button>}
      </div>

      {list.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <li key={c.id}>
              <CharacterCard c={c} locale={locale} meet={t.meet} rolePh={t.rolePh} soon={t.photoSoon} newLabel={t.newLabel} desc={loc(c.description, locale, "")}
                tags={[...(c.age ? [t.ageChip.replace("{n}", String(c.age))] : []), ...c.tags.map((x) => tagLabel(t.tags, x))]} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-white/15 p-12 text-center">
          <h2 className="font-display text-2xl font-bold">{t.noneTitle}</h2>
          <p className="mt-2 text-mist/60">{t.noneText}</p>
          {dirty && <button type="button" onClick={reset} className="mt-6 rounded-full bg-brand px-6 py-2.5 font-semibold">{t.reset}</button>}
        </div>
      )}
    </div>
  );
}
