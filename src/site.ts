// Every address and fact the site gives out, in one place, edited by hand at
// each release. The app's only network request is an optional daily read of
// `${SITE}/latest.json` (src/pages/latest.json.ts), built from the newest
// entry of the changelog: that entry and the download page must name the same
// version.

/** The site's address. */
export const SITE = "https://calmboot.com";
export const APP_NAME = "CalmBoot";
export const TAGLINE = "Make Windows start calm.";

/** The `[workspace.package] version` in the app's Cargo.toml. */
export const LATEST_VERSION = "0.1.0";
/** Release date of LATEST_VERSION (yyyy-mm-dd); empty while it is in development. */
export const LATEST_DATE = "2026-12-17";
/** When the site's text last changed (yyyy-mm-dd): the sitemap's date for pages without a release date. */
export const SITE_DATE = "2026-12-17";
export const INSTALLER_NAME = `CalmBoot-setup-${LATEST_VERSION}.exe`;
/** The app's source code (GNU AGPL), where each release's files are published. */
export const SOURCE = "https://github.com/CalmBoot/calmboot";
/** This site's source code (MIT). */
export const WEBSITE_SOURCE = "https://github.com/CalmBoot/website";
/** The GitHub release of LATEST_VERSION: the signed files and their SHA-256. */
export const RELEASE_PAGE = `${SOURCE}/releases/tag/v${LATEST_VERSION}`;
/**
 * The installer's download address (the exact file the SHA-256 is for).
 * While it or INSTALLER_SHA256 is empty, the buttons say "Coming soon".
 */
export const DOWNLOAD = `${SOURCE}/releases/download/v${LATEST_VERSION}/${INSTALLER_NAME}`;
/** From the app's release script (also in the GitHub release notes). */
export const INSTALLER_SHA256 = "37A6DEB8990C42179BCBDD480483D1162EFCEBD0D69D34A2D9FEA10F34488B3E";
/** Shown on the download page. */
export const INSTALLER_SIZE = "3.4 MB";
/** The same release for Windows on ARM (ARM64); an empty SHA-256 hides it. */
export const ARM64_INSTALLER_NAME = `CalmBoot-setup-${LATEST_VERSION}-arm64.exe`;
export const ARM64_DOWNLOAD = `${SOURCE}/releases/download/v${LATEST_VERSION}/${ARM64_INSTALLER_NAME}`;
export const ARM64_SHA256 = "239B48D8FDE03C0DFB86A31927D02660C4D83487A02480E3517B6C6D18067946";
export const ARM64_SIZE = "2.7 MB";
export const ARM64_READY = ARM64_SHA256 !== "";
/** Until the installer is published, the download buttons say "Coming soon". */
export const DOWNLOAD_READY = INSTALLER_SHA256 !== "" && DOWNLOAD !== "";
export const WINGET_ID = "SoftwareHive.CalmBoot";
/** Shown as a command on the download page once Microsoft has accepted the package into winget. */
export const WINGET_READY = false;

/** The GitHub organization that holds the code: the project's public profile. */
export const GITHUB_ORG = "https://github.com/CalmBoot";
/** Where bugs, ideas and knowledge-base corrections are reported in public. */
export const ISSUES = `${SOURCE}/issues`;
/** The knowledge base's TOML files, where corrections are proposed. */
export const KB_SOURCE = `${SOURCE}/tree/main/crates/calmboot-kb/kb`;

/** The registered office, in parts for the structured data; `address` joins them. */
const OFFICE = { street: "Str. Zorilor 23", village: "Sat Voicești", postalCode: "247745", county: "Vâlcea", country: "Romania", countryCode: "RO" };

export const COMPANY = {
  name: "SOFTWARE HIVE S.R.L.",
  site: "https://softwarehive.ro",
  logo: "https://softwarehive.ro/logo.svg",
  office: OFFICE,
  address: `${OFFICE.street}, ${OFFICE.village}, ${OFFICE.postalCode}, Județul ${OFFICE.county}, ${OFFICE.country}`,
  register: "J2026020677006",
  euid: "ROONRC.J2026020677006",
  vat: "RO54366095",
  email: "contact@softwarehive.ro",
};
