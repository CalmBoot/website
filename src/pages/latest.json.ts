// The feed of the app's new-version note (apps/calmboot-desktop/src-tauri/src/update.rs
// in the app repository), read at most once a day. Built from the newest entry of
// src/data/changelog.ts. The note's button opens `url`; the app accepts only pages
// of this site there.
import { RELEASES } from "../data/changelog";
import { SITE } from "../site";

export function GET() {
  const r = RELEASES[0];
  const feed = {
    version: r.version,
    url: `${SITE}/download/`,
    notes: { en: r.summary, ro: r.summaryRo },
  };
  return new Response(JSON.stringify(feed, null, 2) + "\n", { headers: { "Content-Type": "application/json" } });
}
