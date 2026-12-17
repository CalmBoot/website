// What each version brought, newest first: /changelog/ shows them all and the
// download page the first. The newest entry is also /latest.json, the feed the
// app reads once a day (if allowed) to say that a new version is out: its
// summaries are the note's text, in English and Romanian.

export interface Release {
  version: string;
  /** yyyy-mm-dd, or empty while the version is in development. */
  date: string;
  summary: string;
  /** The summary in Romanian, for the app's new-version note. */
  summaryRo: string;
  items: string[];
}

export const RELEASES: Release[] = [
  {
    version: "0.1.0",
    date: "2026-12-17",
    summary: "The first release: everything that starts with Windows in one list, in plain words, with measured costs and an undo for every change.",
    summaryRo: "Prima versiune: tot ce pornește cu Windows într-o singură listă, pe înțeles, cu costuri măsurate și undo pentru fiecare schimbare.",
    items: [
      "One list across Run keys, Startup folders, Store apps, scheduled tasks and services, with filters",
      "Plain words for every item from the built-in knowledge base, with Safe, Caution and System critical labels",
      "Who signed each program, its file details, and entries whose program no longer exists",
      "Boot times from Windows' own measurements (one administrator prompt, once), before and after your changes",
      "Running now: live processor, memory and disk use grouped by app, linked to startup entries",
      "Pause, delay by a few minutes, and restore, each recorded with the exact previous state; undo any change or everything since a moment",
      "Items that came back after an update, items that started anyway, and new items, with a Keep it paused option",
      "Apps: each app's own uninstaller, batch uninstall, safe leftovers to a 30-day quarantine, apps not used for months, software that came with the PC, and games from their launchers",
      "The right-click menu's third-party handlers, with pause and restore",
      "Startup Guard (off unless you switch it on): a notification when something adds itself to start-up",
      "Reports as Markdown or JSON, and calmboot-cli for scripts",
      "A note when a new version is out (one small request a day, which you can turn off); CalmBoot never updates itself",
      "English and Romanian",
    ],
  },
];
