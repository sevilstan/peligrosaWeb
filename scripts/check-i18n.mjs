// Lists translation keys missing from each language compared to English. Usage: npm run i18n:check
import fs from "node:fs";
const dir = new URL("../src/messages/", import.meta.url);
const read = (f) => JSON.parse(fs.readFileSync(new URL(f, dir), "utf8"));
const keys = (o, p = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
const base = keys(read("en.json"));
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json") && x !== "en.json")) {
  const have = new Set(keys(read(f)));
  const missing = base.filter((k) => !have.has(k));
  console.log(`${f}: ${missing.length === 0 ? "complete" : `${missing.length} missing (falls back to English)`}`);
  if (process.argv.includes("--verbose")) missing.forEach((k) => console.log("  -", k));
}
