import fs from "node:fs";
import path from "node:path";
import { CHARACTERS, type CharacterBase } from "@/data/characters";

export type Character = CharacterBase & { image: string | null };
const EXT = ["jpg", "jpeg", "png", "webp"];

function findImage(id: string) {
  for (const e of EXT) {
    if (fs.existsSync(path.join(process.cwd(), "public", "characters", `${id}.${e}`))) return `/characters/${id}.${e}`;
  }
  return null;
}
export const getCharacters = (): Character[] => CHARACTERS.map((c) => ({ ...c, image: findImage(c.id) }));
