// Writes assets/og.svg, the social image (1200 x 630) in the site's look: a
// light page, the logo and tagline on the left, and the real app
// (src/assets/screens/overview-light.png, title bar included) on the right.
// Run by `npm run images` (scripts/images.mjs), which turns it into public/og.png.
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const logo = readFileSync("assets/logo.svg", "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/<svg[^>]*>|<\/svg>/g, "");
const shot = await sharp("src/assets/screens/overview-light.png").resize(760).jpeg({ quality: 86 }).toBuffer();
const shotUri = `data:image/jpeg;base64,${shot.toString("base64")}`;
// 2560 x 1600 shrunk to 760 wide: 475 high.
const SW = 760;
const SH = 475;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 630" width="1200" height="630">
  <!-- Made by scripts/og.mjs; do not edit by hand. -->
  <defs>
    <radialGradient id="tint" cx="0.15" cy="0" r="0.9">
      <stop offset="0" stop-color="#1a6a5c" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#1a6a5c" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#0f1513" flood-opacity="0.18"/>
    </filter>
    <clipPath id="win"><rect x="610" y="150" width="${SW}" height="${SH}" rx="14"/></clipPath>
  </defs>
  <rect width="1200" height="630" fill="#fbfbf9"/>
  <rect width="1200" height="630" fill="url(#tint)"/>
  <g transform="translate(72 70) scale(0.8)">${logo}</g>
  <text x="132" y="110" font-family="Segoe UI, sans-serif" font-weight="700" font-size="30" letter-spacing="-0.8" fill="#0f1513">CalmBoot</text>
  <g font-family="Segoe UI, sans-serif" font-weight="700" letter-spacing="-3" fill="#0f1513">
    <text x="68" y="268" font-size="72">Make Windows</text>
    <text x="68" y="348" font-size="72">start calm.</text>
  </g>
  <text x="72" y="412" font-family="Segoe UI, sans-serif" font-size="23" fill="#4a5451">Everything that starts with Windows,</text>
  <text x="72" y="444" font-family="Segoe UI, sans-serif" font-size="23" fill="#4a5451">in plain words, with an undo.</text>
  <rect x="72" y="508" width="380" height="40" rx="10" fill="#1a6a5c"/>
  <text x="92" y="534" font-family="Segoe UI, sans-serif" font-weight="600" font-size="17" fill="#ffffff">Free · open source · calmboot.com</text>
  <g filter="url(#shadow)">
    <rect x="610" y="150" width="${SW}" height="${SH}" rx="14" fill="#ffffff"/>
  </g>
  <g clip-path="url(#win)">
    <image x="610" y="150" width="${SW}" height="${SH}" xlink:href="${shotUri}" href="${shotUri}"/>
  </g>
  <rect x="610" y="150" width="${SW}" height="${SH}" rx="14" fill="none" stroke="#d3d6d0"/>
</svg>
`;
writeFileSync("assets/og.svg", svg);
console.log("assets/og.svg written");
