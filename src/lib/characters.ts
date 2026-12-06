import fs from "node:fs";
import path from "node:path";
import { CHARACTERS } from "@/data/characters";
import type { CharacterBase } from "@/types/content";

export type Character = CharacterBase & { image: string | null };
const EXT = ["jpg", "jpeg", "png", "webp"];

/** The full catalog, typed with the canonical model. */
export const catalog: CharacterBase[] = CHARACTERS;

function findImage(id: string) {
  for (const e of EXT) {
    if (fs.existsSync(path.join(process.cwd(), "public", "characters", `${id}.${e}`))) return `/characters/${id}.${e}`;
  }
  return null;
}
/** Only adults: ages below 18 (or invalid) are dropped. */
const validAge = (a: number | undefined) => (a !== undefined && Number.isInteger(a) && a >= 18 ? a : undefined);

export const getCharacters = (): Character[] =>
  catalog.filter((c) => c.isActive).map((c) => ({ ...c, age: validAge(c.age), image: findImage(c.id) }));
