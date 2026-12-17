# CalmBoot website

The site of [CalmBoot](https://github.com/CalmBoot/calmboot), the free offline startup manager for Windows:
**[calmboot.com](https://calmboot.com)**. A static [Astro](https://astro.build) site, served by nginx.

## Work on it

```
npm ci
npm run dev       # http://localhost:4321
npm run build     # static files in dist/, plus a Markdown copy of every page
npm run kb        # copies the app's knowledge base into src/data/kb.json
npm run images    # remakes public/og.png, public/icon-180.png and public/favicon.ico
```

`npm run kb` reads every `*.toml` file in `../calmboot/crates/calmboot-kb/kb/`, so it expects the app repository
checked out next to this one (or pass the folder: `node scripts/sync-kb.mjs path/to/kb`). It checks each item and
writes nothing if one is invalid. `src/data/kb.json` is committed, so the site builds without the app repository.

## Where things are

- `src/site.ts`: the version, the download link with its SHA-256 and size, winget, the company.
- `src/data/`: features (with the release that brings each), questions, the changelog and the knowledge base
  (`kb.json`, and `kb.ts` with the category and safety labels).
- `src/views/` and `src/pages/`: the pages. `/library/<id>/` is one page per knowledge-base item
  (`src/pages/library/[id].astro`).
- `src/components/`: header, footer, `Screen.astro` (a screenshot of the app in a Windows 11 frame, light and dark,
  served as AVIF and WebP in several widths), icons.
- `src/assets/screens/`: screenshots of the real app (`<view>-light.png`, `<view>-dark.png`, 2560 x 1600), taken
  from the app's browser preview with its example data (`npm run dev` in `apps/calmboot-desktop`) at 1280 x 800
  and 2x, for example with headless Edge: `msedge --headless=new --force-device-scale-factor=2
  --window-size=1280,800 --screenshot=out.png <url>`.
- `src/styles/global.css`: the look ("dawn on the horizon": night sky at the top of each page warming into first
  light, warm paper below, deep night in dark mode), type and the shared pieces; each page keeps its own layout.
- `assets/`: the logo and the social image's source (`og.svg`, made by `scripts/og.mjs` with an app screenshot).

## At each release

1. Build and sign the installer in the app repository and publish it on GitHub.
2. In `src/site.ts`: `LATEST_VERSION`, `LATEST_DATE`, `DOWNLOAD`, `INSTALLER_SHA256`, `INSTALLER_SIZE` (and the
   `ARM64_*` values). The download buttons say "Coming soon" until `DOWNLOAD` and `INSTALLER_SHA256` are set.
   `WINGET_READY` once Microsoft has accepted the package.
3. A new entry on top of `src/data/changelog.ts`; in `src/data/features.ts`, the release labels of what shipped.
4. `npm run kb`, for the knowledge base of that release.
5. Push to `main`.

The app reads `/latest.json` once a day (if allowed) to say that a new version is out. It is built from the newest
entry of `src/data/changelog.ts`, so add that entry only once the installer is downloadable, and keep `/download/`
on the same version.

## Deploy

`deploy/Dockerfile` builds the site and serves it with nginx on port 3000. On every push to `main`,
`.github/workflows/build-and-deploy.yml` pushes `ghcr.io/calmboot/website` and calls the Coolify webhooks in the
`COOLIFY_WEBHOOKS` secret (with `COOLIFY_API_TOKEN` when set).

The site loads nothing from other domains, sets no cookies and keeps no statistics; the Content Security Policy in
`deploy/security-headers.conf` enforces the first. Change both together, and `/privacy/`, if that ever changes.

## License

The code is MIT ([LICENSE](LICENSE)). The CalmBoot name, the logo and the text of the pages belong to
Software Hive S.R.L. The knowledge base in `src/data/kb.json` is a copy of the app's, which is under the app's license
(GNU AGPL 3.0 or later).
