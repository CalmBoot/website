// `npm run kb`: copies the app's knowledge base into the site. Reads every
// *.toml file in ../calmboot/crates/calmboot-kb/kb/ (the app repository,
// checked out next to this one), checks each [[item]] against the schema the
// site expects, and writes src/data/kb.json sorted by id. The JSON is
// committed, so the site builds on its own (in CI and in the Docker image)
// without the app repository.
//
//   node scripts/sync-kb.mjs [path/to/kb]
//
// Nothing is written when a file does not parse or an item is invalid: the
// errors are listed and the old kb.json stays.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "smol-toml";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const KB_DIR = resolve(process.argv[2] ?? join(ROOT, "../calmboot/crates/calmboot-kb/kb"));
const OUT = join(ROOT, "src/data/kb.json");

const TIERS = ["safe", "caution", "critical"];
const CATEGORIES = [
  "updater", "sync", "chat", "media", "launcher", "peripheral", "hardware", "security",
  "system", "browser", "vendor", "remote", "dev", "office", "other",
];
const MATCH_KEYS = ["exe", "service", "task", "package", "run_value", "clsid", "publisher", "app"];
const TEXT_KEYS = ["id", "name", "maker", "category", "tier", "what", "if_paused"];
const KNOWN_KEYS = new Set([...TEXT_KEYS, "own_setting", "comes_back", "bloat", "if_removed", "match"]);

let files;
try {
  files = (await readdir(KB_DIR)).filter((f) => f.endsWith(".toml")).sort();
} catch (e) {
  console.error(`kb: cannot read ${KB_DIR}: ${e.code ?? e.message}. src/data/kb.json is unchanged.`);
  process.exit(1);
}
if (files.length === 0) {
  console.error(`kb: no .toml files in ${KB_DIR}. src/data/kb.json is unchanged.`);
  process.exit(1);
}

const errors = [];
const items = [];
for (const file of files) {
  let doc;
  try {
    doc = parse(await readFile(join(KB_DIR, file), "utf8"));
  } catch (e) {
    errors.push(`${file}: ${e.message}`);
    continue;
  }
  const list = doc.item ?? [];
  if (!Array.isArray(list)) {
    errors.push(`${file}: "item" must be an array of tables ([[item]])`);
    continue;
  }
  list.forEach((raw, i) => {
    const where = `${file} item ${i + 1}${typeof raw.id === "string" ? ` (${raw.id})` : ""}`;
    for (const k of Object.keys(raw)) if (!KNOWN_KEYS.has(k)) errors.push(`${where}: unknown key "${k}"`);
    for (const k of TEXT_KEYS) {
      if (typeof raw[k] !== "string" || raw[k].trim() === "") errors.push(`${where}: "${k}" must be a non-empty string`);
    }
    if (typeof raw.id === "string" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(raw.id)) {
      errors.push(`${where}: "id" must be lowercase words joined by hyphens (it is the page's address)`);
    }
    if (raw.tier !== undefined && !TIERS.includes(raw.tier)) errors.push(`${where}: "tier" must be one of ${TIERS.join(", ")}`);
    if (raw.category !== undefined && !CATEGORIES.includes(raw.category)) {
      errors.push(`${where}: "category" must be one of ${CATEGORIES.join(", ")}`);
    }
    if (raw.own_setting !== undefined && typeof raw.own_setting !== "string") errors.push(`${where}: "own_setting" must be a string`);
    if (raw.comes_back !== undefined && typeof raw.comes_back !== "boolean") errors.push(`${where}: "comes_back" must be true or false`);
    if (raw.bloat !== undefined && typeof raw.bloat !== "boolean") errors.push(`${where}: "bloat" must be true or false`);
    if (raw.if_removed !== undefined && typeof raw.if_removed !== "string") errors.push(`${where}: "if_removed" must be a string`);
    if (raw.bloat === true && !raw.if_removed?.trim()) errors.push(`${where}: a preinstalled entry needs "if_removed"`);
    const match = {};
    if (raw.match !== undefined) {
      if (typeof raw.match !== "object" || Array.isArray(raw.match)) {
        errors.push(`${where}: "match" must be a table ([item.match])`);
      } else {
        for (const [k, v] of Object.entries(raw.match)) {
          if (!MATCH_KEYS.includes(k)) errors.push(`${where}: unknown match key "${k}"`);
          else if (!Array.isArray(v) || v.some((s) => typeof s !== "string")) errors.push(`${where}: match.${k} must be an array of strings`);
          else if (v.length) match[k] = v;
        }
      }
    }
    // The same key order as the schema, whatever the order in the TOML.
    const item = {};
    for (const k of TEXT_KEYS) item[k] = typeof raw[k] === "string" ? raw[k].trim() : raw[k];
    if (raw.own_setting) item.own_setting = raw.own_setting.trim();
    if (raw.comes_back === true) item.comes_back = true;
    if (raw.bloat === true) item.bloat = true;
    if (raw.if_removed) item.if_removed = raw.if_removed.trim();
    if (Object.keys(match).length) item.match = match;
    items.push({ item, where });
  });
}

const seen = new Map();
for (const { item, where } of items) {
  if (seen.has(item.id)) errors.push(`${where}: id "${item.id}" is also used by ${seen.get(item.id)}`);
  else seen.set(item.id, where);
}

if (errors.length) {
  console.error(`kb: ${errors.length} problem(s); src/data/kb.json is unchanged.\n  ${errors.join("\n  ")}`);
  process.exit(1);
}

const out = items.map((x) => x.item).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
await writeFile(OUT, JSON.stringify(out, null, 2) + "\n");
console.log(`kb: ${out.length} items from ${files.length} files in ${KB_DIR} -> src/data/kb.json`);
