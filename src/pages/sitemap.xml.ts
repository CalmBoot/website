// The sitemap: every page, with the date it last changed.
import { SITE, LATEST_DATE, SITE_DATE } from "../site";
import { KB } from "../data/kb";

/** Pages that change with each release are dated by it; before the first release, by SITE_DATE. */
const RELEASE = LATEST_DATE || SITE_DATE;

/**
 * Each page and when its content last changed (yyyy-mm-dd). Date the others
 * by hand when their text changes. The library pages change with the
 * knowledge base, which changes with the releases.
 */
export const PAGES: [string, string][] = [
  ["/", RELEASE],
  ["/features/", RELEASE],
  ["/library/", RELEASE],
  ["/download/", RELEASE],
  ["/faq/", RELEASE],
  ["/changelog/", RELEASE],
  ["/privacy/", "2026-12-17"],
  ["/terms/", "2026-12-17"],
  ["/legal/", "2026-12-17"],
  ...KB.map((i): [string, string] => [`/library/${i.id}/`, RELEASE]),
];

export function GET() {
  const urls = PAGES.map(([loc, mod]) => `  <url><loc>${SITE}${loc}</loc><lastmod>${mod}</lastmod></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
