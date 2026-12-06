import { TAG_GROUPS, ageBands, type TagId } from "@/lib/characterConfig";

/**
 * Name search + tag filters + age ranges.
 * Selections in the SAME group are alternatives (OR); different groups combine (AND).
 * e.g. (redhead OR blonde) AND confident AND age 22-25.
 * A character without an age never matches a selected age range.
 */
export function filterCharacters<T extends { name: string; tags: string[]; age?: number }>(
  items: T[], query: string, selected: TagId[], locale: string, bands: string[] = []
): T[] {
  const q = query.trim().toLocaleLowerCase(locale);
  const groups = Object.values(TAG_GROUPS)
    .map((g) => selected.filter((t) => (g as readonly string[]).includes(t)))
    .filter((g) => g.length > 0);
  const wanted = ageBands().filter((b) => bands.includes(b.key));
  return items.filter((c) => {
    const age = c.age;
    const ageOk = wanted.length === 0 || (age !== undefined && wanted.some((b) => age >= b.min && (b.max === null || age <= b.max)));
    return (!q || c.name.toLocaleLowerCase(locale).includes(q)) && groups.every((g) => g.some((t) => c.tags.includes(t))) && ageOk;
  });
}

/** Label for a tag id; unknown ids fall back to a readable version of the id (never empty). */
export const tagLabel = (labels: Record<string, string>, id: string) =>
  labels[id] ?? id.replace(/[-_]+/g, " ").replace(/^./, (m) => m.toUpperCase());
