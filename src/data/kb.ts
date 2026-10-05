// The startup library: the app's knowledge base (crates/calmboot-kb/kb/*.toml
// in the app repository), copied to kb.json by `npm run kb`. One page per item
// under /library/<id>/.
import data from "./kb.json";

export type Tier = "safe" | "caution" | "critical";
export type Category =
  | "updater" | "sync" | "chat" | "media" | "launcher" | "peripheral" | "hardware" | "security"
  | "system" | "browser" | "vendor" | "remote" | "dev" | "office" | "other";
export type MatchKey = "exe" | "service" | "task" | "package" | "run_value" | "clsid" | "publisher" | "app";

export interface KbItem {
  id: string;
  name: string;
  maker: string;
  category: Category;
  tier: Tier;
  what: string;
  if_paused: string;
  own_setting?: string;
  comes_back?: boolean;
  /** Often comes preinstalled on new PCs. */
  bloat?: boolean;
  /** What you lose if you uninstall it. */
  if_removed?: string;
  match?: Partial<Record<MatchKey, string[]>>;
}

export const KB = data as KbItem[];

/** The categories in the order the library shows them, with their names on the site. */
export const CATEGORIES: [Category, string][] = [
  ["updater", "Updaters"],
  ["sync", "Cloud sync"],
  ["chat", "Chat and calls"],
  ["media", "Music and video"],
  ["launcher", "Game launchers"],
  ["browser", "Browsers"],
  ["office", "Office and productivity"],
  ["peripheral", "Mice, keyboards and gear"],
  ["hardware", "Drivers and hardware"],
  ["vendor", "PC maker tools"],
  ["security", "Security"],
  ["remote", "Remote access"],
  ["dev", "Developer tools"],
  ["system", "Windows"],
  ["other", "Other"],
];
export const CATEGORY_LABEL = Object.fromEntries(CATEGORIES) as Record<Category, string>;

/** How the app labels each tier, and what the label means (as the knowledge base's README defines it). */
export const TIERS: Record<Tier, { label: string; short: string; meaning: string }> = {
  safe: {
    label: "Safe to pause",
    short: "Safe",
    meaning: "Pausing it changes nothing you rely on, or only a convenience: the app opens a bit later, or a tray icon is missing.",
  },
  caution: {
    label: "Caution",
    short: "Caution",
    meaning: "Something you might notice stops, such as a sync, a security update or a hardware feature, until you restore it.",
  },
  critical: {
    label: "System critical",
    short: "System critical",
    meaning: "Windows, your security software or your hardware needs it. Leave it running: CalmBoot does not offer to pause it.",
  },
};

/** The technical identifiers an item is recognised by, with their names on the site. */
export const MATCH_LABELS: [MatchKey, string, string][] = [
  ["exe", "Programs", "program or DLL file names"],
  ["service", "Services", "Windows service names"],
  ["task", "Scheduled tasks", "task names in Task Scheduler (or full paths)"],
  ["package", "Store packages", "packaged app names, without version"],
  ["run_value", "Run entries", "Run value or Startup shortcut names"],
  ["clsid", "Right-click handlers", "the handler's class ID"],
  ["app", "Installed as", "names it has in the list of installed apps"],
  ["publisher", "Publisher", "the signer or company that must also match"],
];

export const kbByCategory = () =>
  CATEGORIES.map(([id, label]) => ({
    id,
    label,
    items: KB.filter((i) => i.category === id).sort((a, b) => a.name.localeCompare(b.name, "en")),
  })).filter((g) => g.items.length > 0);
