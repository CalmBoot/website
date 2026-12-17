// /llms.txt (llmstxt.org): what CalmBoot is and where to read more, for AI
// agents. Each page also exists as Markdown (scripts/markdown.mjs writes them
// after the build, with llms-full.txt, which joins them all).
import {
  APP_NAME, SITE, SOURCE, ISSUES, LATEST_VERSION, LATEST_DATE, DOWNLOAD, DOWNLOAD_READY, RELEASE_PAGE, ARM64_DOWNLOAD,
  ARM64_READY, COMPANY, WINGET_ID, WINGET_READY, TAGLINE,
} from "../site";
import { KB, TIERS, kbByCategory } from "../data/kb";

const md = (path: string) => `${SITE}${path}index.md`;

export function GET() {
  const lines = [
    `# ${APP_NAME}`,
    "",
    `> ${APP_NAME} is a free, open-source (GNU AGPL) startup manager for Windows 10 and 11. It shows everything that starts with Windows or runs in the background (Run keys, Startup folders, Store apps, scheduled tasks, services, right-click handlers) in one list, says in plain words what each item is and what pausing it changes, measures what it costs with Windows' own boot measurements, and keeps an undoable history of every change. It works offline: no telemetry, no account; its only request is an optional daily version check.`,
    "",
    `- Tagline: ${TAGLINE}`,
    DOWNLOAD_READY
      ? `- Latest version: ${LATEST_VERSION}, released ${LATEST_DATE}, for Windows 10 22H2 and Windows 11 on x64${ARM64_READY ? " and ARM64" : ""}.`
      : `- Status: version ${LATEST_VERSION} is in development and not released yet. The download page offers it on release day.`,
    `- Price: free. No paid version, no trial, no ads.`,
    `- Source code: ${SOURCE} (GNU Affero General Public License, version 3 or later).`,
    `- Publisher: ${COMPANY.name}, Romania (${COMPANY.site}), ${COMPANY.email}. Also the makers of DiskSlice.`,
    `- What it does not do: no registry cleaning, no RAM boosting, no driver updates, no scores or "issues found" counters.`,
    `- Updates: once a day (can be turned off) the app reads ${SITE}/latest.json, sending only its version, and shows a note linking to ${SITE}/download/. It never updates itself.`,
    `- Languages: English and Romanian.`,
    `- Privacy: no account, no telemetry, no tracking; nothing about the PC is sent anywhere. Changes are recorded locally with their exact previous state and can be undone.`,
    `- Safety: items that keep the PC secure or its hardware working are marked System critical and cannot be paused from the main list. Pausing never deletes anything.`,
    `- Latest version, as JSON: ${SITE}/latest.json`,
    "",
    "## Pages",
    "",
    `- [Home](${md("/")}): what ${APP_NAME} does, with an example of its startup list`,
    `- [Features](${md("/features/")}): everything it does, view by view`,
    `- [Startup library](${md("/library/")}): ${KB.length} startup and background items explained: what each is and whether it is safe to pause`,
    `- [Download](${md("/download/")}): installer, SHA-256, winget and system requirements`,
    `- [FAQ](${md("/faq/")}): safety, what Pause does, administrator rights, measurements, how it compares with Windows' own Startup apps list, expert startup tools, uninstallers and PC cleaners`,
    `- [Changelog](${md("/changelog/")})`,
    `- [Privacy](${md("/privacy/")}): what the app and the site keep (nothing)`,
    `- [Terms of use](${md("/terms/")})`,
    `- [Legal notice](${md("/legal/")}): the company's details and how to reach it`,
    "",
    "## Startup library",
    "",
    ...kbByCategory().flatMap((g) => [
      `### ${g.label}`,
      "",
      ...g.items.map((i) => `- [${i.name}](${md(`/library/${i.id}/`)}): by ${i.maker}. ${TIERS[i.tier].label}.`),
      "",
    ]),
    "## Download",
    "",
    ...(DOWNLOAD_READY
      ? [
          `- [Installer for Windows x64](${DOWNLOAD})`,
          ...(ARM64_READY ? [`- [Installer for Windows on ARM64](${ARM64_DOWNLOAD})`] : []),
          `- [Release ${LATEST_VERSION} on GitHub](${RELEASE_PAGE}): the signed files and their SHA-256`,
        ]
      : [`- Not released yet: see [the download page](${SITE}/download/).`]),
    ...(WINGET_READY ? [`- winget: \`winget install ${WINGET_ID}\``] : []),
    "",
    "## Optional",
    "",
    `- [Everything on this site, as one Markdown file](${SITE}/llms-full.txt)`,
    `- [Bug reports, ideas and knowledge-base corrections](${ISSUES})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
