#!/usr/bin/env node
/**
 * make-placeholders
 * ---------------------------------------------------------------------------
 * Generates PLACEHOLDER images so the site looks complete before the real
 * photography arrives. Run once after `npm run prepare-frames`:
 *
 *   npm run make-placeholders
 *
 * - /public/ingredients/*.webp : crops of the hero's first frame (one per ingredient)
 * - /public/food/*.jpg         : burger crops from the sequence + labelled
 *                                stand-ins for photos we don't have yet.
 *
 * To use real photos, simply overwrite the files in /public/food/ with the same
 * names (or change the paths in /data/menu.ts and /lib/site-config.ts).
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "source-frames/burger");
const natural = new Intl.Collator(undefined, { numeric: true });

const files = (await fs.readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort(natural.compare);
if (!files.length) {
  console.error("✖ No frames in source-frames/burger/. Run `npm run prepare-frames` first.");
  process.exit(1);
}
const first = path.join(SRC, files[0]);
const mid = path.join(SRC, files[Math.floor(files.length * 0.55)]);
const last = path.join(SRC, files[files.length - 1]);
const { width: W, height: H } = await sharp(first).metadata();

// Boxes are relative (x, y, w, h as fractions of the frame), measured on frame 1.
const INGREDIENTS = {
  bun: [0.035, 0.22, 0.2, 0.46],
  lettuce: [0.19, 0.18, 0.13, 0.56],
  tomato: [0.28, 0.27, 0.135, 0.44],
  onion: [0.385, 0.25, 0.105, 0.46],
  pickles: [0.468, 0.22, 0.082, 0.54],
  cheese: [0.505, 0.28, 0.14, 0.5],
  patty: [0.582, 0.29, 0.162, 0.42],
  bacon: [0.71, 0.23, 0.125, 0.54],
};

await fs.mkdir(path.join(ROOT, "public/ingredients"), { recursive: true });
for (const [name, [x, y, w, h]] of Object.entries(INGREDIENTS)) {
  await sharp(first)
    .extract({ left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W), height: Math.round(h * H) })
    .webp({ quality: 88 })
    .toFile(path.join(ROOT, `public/ingredients/${name}.webp`));
}
console.log("• Wrote public/ingredients/*.webp");

await fs.mkdir(path.join(ROOT, "public/food"), { recursive: true });

// Real burger crops (watermark-free areas of the frames).
const crop = (src, x, y, w, h, out) =>
  sharp(src)
    .extract({ left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W), height: Math.round(h * H) })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(ROOT, "public/food", out));

await crop(last, 0.19, 0.0, 0.62, 1.0, "signature-burger.jpg");
await crop(last, 0.25, 0.25, 0.5, 0.5, "burger-detail.jpg");
await crop(mid, 0.12, 0.0, 0.76, 1.0, "burger-assembling.jpg");
await crop(first, 0.02, 0.12, 0.6, 0.66, "ingredients-flatlay.jpg");

// Labelled placeholders — warm gradient with a clear "PLACEHOLDER" label.
const PLACEHOLDERS = [
  ["shake.jpg", "Thick shake", 1200, 1200, ["#3d1f24", "#120a0b"]],
  ["dessert.jpg", "Dessert", 1200, 1200, ["#3a2717", "#110c08"]],
  ["interior-1.jpg", "Café interior", 1600, 1100, ["#2e2218", "#0f0c09"]],
  ["interior-2.jpg", "Counter / kitchen", 1100, 1500, ["#33241a", "#100c09"]],
  ["team.jpg", "Our team / founders", 1200, 1500, ["#34261b", "#0f0c09"]],
];
for (const [file, label, w, h, [c1, c2]] of PLACEHOLDERS) {
  // never overwrite a real photo that has been dropped in with the same name
  try {
    await fs.access(path.join(ROOT, "public/food", file));
    continue;
  } catch {}
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="75%">
        <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect x="${w * 0.06}" y="${h * 0.06}" width="${w * 0.88}" height="${h * 0.88}" fill="none" stroke="#FFF6E9" stroke-opacity="0.14" stroke-width="2" stroke-dasharray="10 12"/>
    <text x="50%" y="47%" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(w * 0.022)}" letter-spacing="${Math.round(w * 0.006)}" fill="#F5A623" fill-opacity="0.85">PLACEHOLDER PHOTO</text>
    <text x="50%" y="55%" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="${Math.round(w * 0.05)}" fill="#FFF6E9" fill-opacity="0.85">${label}</text>
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(ROOT, "public/food", file));
}
console.log("• Wrote public/food/*.jpg");
