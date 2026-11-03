// Writes assets/og.svg, the social image (1200 x 630) in the site's "dawn on
// the horizon" look: the night sky, the first light at the horizon, the
// tagline, and the real app (src/assets/screens/overview-light.png) rising
// from the horizon on the right.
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
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#040d0c"/>
      <stop offset="0.45" stop-color="#0d2723"/>
      <stop offset="0.8" stop-color="#164139"/>
      <stop offset="1" stop-color="#5d7766"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.72" cy="0.86" r="0.55">
      <stop offset="0" stop-color="#ffecca" stop-opacity="0.95"/>
      <stop offset="0.3" stop-color="#f7d9ad" stop-opacity="0.55"/>
      <stop offset="0.6" stop-color="#f2ae86" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#f2ae86" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="calm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff3dd"/>
      <stop offset="0.55" stop-color="#f7d9ad"/>
      <stop offset="1" stop-color="#f2ae86"/>
    </linearGradient>
    <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffecd0" stop-opacity="0"/>
      <stop offset="0.6" stop-color="#ffecd0" stop-opacity="0.95"/>
      <stop offset="1" stop-color="#ffecd0" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="win"><rect x="640" y="250" width="${SW}" height="${SH + 30}" rx="14"/></clipPath>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <rect width="1200" height="630" fill="url(#sun)"/>
  <g fill="#fff" opacity="0.7">
    <circle cx="90" cy="60" r="1"/><circle cx="260" cy="38" r="1.3"/><circle cx="420" cy="90" r="0.9"/>
    <circle cx="610" cy="50" r="1.2"/><circle cx="780" cy="110" r="0.9"/><circle cx="940" cy="40" r="1.3"/>
    <circle cx="1100" cy="86" r="1"/><circle cx="1160" cy="200" r="0.8"/><circle cx="520" cy="170" r="0.8"/>
  </g>
  <g transform="translate(72 66) scale(0.8)">${logo}</g>
  <text x="132" y="106" font-family="Georgia, serif" font-weight="600" font-size="31" fill="#f6f1e4">CalmBoot</text>
  <g font-family="Georgia, serif" font-weight="500" letter-spacing="-1.5">
    <text x="70" y="262" font-size="80" fill="#f6f1e4">Make Windows</text>
    <text x="70" y="352" font-size="80" fill="#f6f1e4">start <tspan fill="url(#calm)" font-style="italic">calm.</tspan></text>
  </g>
  <text x="72" y="418" font-family="Segoe UI, sans-serif" font-size="23" fill="#c9d4cf">Everything that starts with Windows,</text>
  <text x="72" y="450" font-family="Segoe UI, sans-serif" font-size="23" fill="#c9d4cf">in plain words, with a way back.</text>
  <text x="72" y="540" font-family="Consolas, monospace" font-size="18" fill="#f7d9ad">Free · open source · offline · calmboot.com</text>
  <g clip-path="url(#win)">
    <rect x="640" y="250" width="${SW}" height="30" fill="#f2eee4"/>
    <image x="640" y="280" width="${SW}" height="${SH}" xlink:href="${shotUri}" href="${shotUri}"/>
  </g>
  <rect x="640" y="250" width="${SW}" height="${SH + 30}" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.25"/>
  <rect x="0" y="600" width="1200" height="1.5" fill="url(#line)"/>
</svg>
`;
writeFileSync("assets/og.svg", svg);
console.log("assets/og.svg written");
