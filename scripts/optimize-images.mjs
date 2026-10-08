// Regenerates the small site images from the full-size sources in scripts/assets.
//   npm run images:optimize
// Needs the `sharp` package (already in node_modules; `npm i -D sharp` if missing).
//
//   scripts/assets/logo-source.webp  ->  favicon.ico (16/32/48), favicon-32x32.png,
//                                         apple-touch-icon.png (180), screenshots/logo.webp (header logo)
//   scripts/assets/og-source.png     ->  og-image.jpg (1200x630, < 150 KB)
//   scripts/assets/app-screenshots/*.png -> public/app-screenshots/*.webp (max 720 px wide, never enlarged)
//     To sharpen them, replace the PNGs with full-size phone screenshots (e.g. 1170x2532)
//     keeping the same file names, then run this script again.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { ROOT } from "./seo-lib.mjs";

const src = (f) => path.join(ROOT, "scripts/assets", f);
const out = (f) => path.join(ROOT, "public", f);
const kb = (f) => `${(fs.statSync(out(f)).size / 1024).toFixed(1)} KB`;

// Brand purple used behind the (transparent) logo for the opaque Apple icon.
const BRAND_BG = { r: 109, g: 74, b: 232, alpha: 1 };

const logo = src("logo-source.webp");
const square = (size) => sharp(logo).resize(size, size, { fit: "cover", kernel: "lanczos3" });

// --- favicon.ico: three PNG-compressed frames in one ICO container ---
const sizes = [16, 32, 48];
const frames = await Promise.all(
  sizes.map((s) => square(s).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer()),
);
const header = Buffer.alloc(6 + 16 * frames.length);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(frames.length, 4);
let offset = header.length;
frames.forEach((buf, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(sizes[i], e); // width
  header.writeUInt8(sizes[i], e + 1); // height
  header.writeUInt8(0, e + 2); // palette
  header.writeUInt8(0, e + 3); // reserved
  header.writeUInt16LE(1, e + 4); // planes
  header.writeUInt16LE(32, e + 6); // bpp
  header.writeUInt32LE(buf.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += buf.length;
});
fs.writeFileSync(out("favicon.ico"), Buffer.concat([header, ...frames]));

// --- PNG icons ---
await square(32).png({ compressionLevel: 9 }).toFile(out("favicon-32x32.png"));
await square(180)
  .flatten({ background: BRAND_BG })
  .png({ compressionLevel: 9 })
  .toFile(out("apple-touch-icon.png"));

// --- header logo (displayed at ~36 px; 160 px keeps it sharp on 4x screens) ---
await square(160).webp({ quality: 88 }).toFile(out("screenshots/logo.webp"));

// --- social share image ---
await sharp(src("og-source.png"))
  .resize(1200, 630, { fit: "cover" })
  .flatten({ background: BRAND_BG })
  .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" })
  .toFile(out("og-image.jpg"));

// --- real app screenshots ---
const shots = {
  "Translate.png": "translate-screen.webp",
  "NewVoiceMessage.png": "record-screen.webp",
  "History.png": "history-screen.webp",
};
fs.mkdirSync(out("app-screenshots"), { recursive: true });
for (const [from, to] of Object.entries(shots)) {
  await sharp(src(`app-screenshots/${from}`))
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 85, effort: 6 })
    .toFile(out(`app-screenshots/${to}`));
}

for (const f of [
  "favicon.ico",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "screenshots/logo.webp",
  "og-image.jpg",
  ...Object.values(shots).map((n) => `app-screenshots/${n}`),
]) {
  console.log(f.padEnd(26), kb(f));
}
