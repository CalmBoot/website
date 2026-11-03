// Makes the site's raster images from their sources, with sharp (which Astro
// already installs):
//   assets/og.svg    -> public/og.png        (1200 x 630, the social image)
//   assets/logo.svg  -> public/icon-180.png  (apple-touch-icon)
//   assets/logo.svg  -> public/favicon.ico   (16, 32 and 48 px, PNG inside ICO)
// Run `npm run images` after changing a source, and commit the results. The
// text of og.svg is drawn with the fonts of the PC that runs it (on Windows:
// Georgia and Segoe UI).
import { writeFileSync } from "node:fs";
import sharp from "sharp";
import "./og.mjs";

await sharp("assets/og.svg", { density: 144 }).resize(1200, 630).png({ compressionLevel: 9 }).toFile("public/og.png");
await sharp("assets/logo.svg", { density: 1200 }).resize(180, 180).png({ compressionLevel: 9 }).toFile("public/icon-180.png");

// An .ico file is a small directory followed by the images; PNG images are
// allowed inside since Windows Vista, and every browser reads them.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp("assets/logo.svg", { density: 600 }).resize(s, s).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(s, e);
  head.writeUInt8(s, e + 1);
  head.writeUInt8(0, e + 2);
  head.writeUInt8(0, e + 3);
  head.writeUInt16LE(1, e + 4);
  head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(pngs[i].length, e + 8);
  head.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
writeFileSync("public/favicon.ico", Buffer.concat([head, ...pngs]));
console.log("public/og.png, public/icon-180.png and public/favicon.ico written");
