export type CharacterBase = { id: string; name: string; role: { en: string; tr: string } };

// Edit roles here (e.g. the roleplay role). Leave empty to show a "coming soon" label.
// Photos: put public/characters/<id>.jpg (or .jpeg/.png/.webp). Missing photos show a placeholder.
export const CHARACTERS: CharacterBase[] = [
  { id: "defne", name: "Defne", role: { en: "", tr: "" } },
  { id: "elena", name: "Elena", role: { en: "", tr: "" } },
  { id: "gulbahar", name: "Gulbahar", role: { en: "", tr: "" } },
  { id: "lara", name: "Lara", role: { en: "", tr: "" } },
  { id: "melehat", name: "Melehat", role: { en: "", tr: "" } },
  { id: "zeynep", name: "Zeynep", role: { en: "", tr: "" } },
];
