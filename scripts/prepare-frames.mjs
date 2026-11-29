#!/usr/bin/env node
/**
 * prepare-frames
 * ---------------------------------------------------------------------------
 * 1. Finds the raw burger frames (jpg/png/webp) in /public/frames/burger/
 *    (or, on a re-run, in /source-frames/burger/) and sorts them in natural
 *    numeric order (frame-2 before frame-10).
 * 2. Checks the bottom-right corner of every frame for the small sparkle
 *    watermark and reports any frame that still has one. Frames are never
 *    cropped, zoomed or retouched.
 * 3. Samples the background colour from the first frame.
 * 4. Writes WebP frames:
 *      desktop: source resolution, quality 90 -> /public/frames/burger/desktop/frame-0001.webp
 *      mobile:  960px wide,        quality 86 -> /public/frames/burger/mobile/frame-0001.webp
 * 5. Converts /public/finished.jpg the same way (finished.webp + finished-mobile.webp).
 * 6. Moves the originals out of /public into /source-frames/ (gitignored).
 * 7. Writes /lib/frames-manifest.json (frame count, sizes, background colour).
 *
 * Usage: npm run prepare-frames
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_FRAMES = path.join(ROOT, "public/frames/burger");
const SOURCE_DIR = path.join(ROOT, "source-frames");
const SOURCE_FRAMES = path.join(SOURCE_DIR, "burger");
const OUT_DESKTOP = path.join(PUBLIC_FRAMES, "desktop");
const OUT_MOBILE = path.join(PUBLIC_FRAMES, "mobile");
const MANIFEST = path.join(ROOT, "lib/frames-manifest.json");

const DESKTOP = { quality: 90 };
const MOBILE = { width: 960, quality: 86 };
const IMAGE_RE = /\.(jpe?g|png|webp)$/i;

const exists = (p) => fs.access(p).then(() => true, () => false);
const natural = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
const pad = (n) => String(n).padStart(4, "0");
const hex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

async function listImages(dir) {
  if (!(await exists(dir))) return [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && IMAGE_RE.test(e.name))
    .map((e) => e.name)
    .sort(natural.compare)
    .map((name) => path.join(dir, name));
}

/**
 * Sparkle watermark detector.
 * Looks at a small box in the bottom-right corner (where the sparkle sits, in
 * relative coordinates so it works at any resolution) and compares it with a
 * ring of background around it. A sparkle shows up as a cluster of pixels that
 * are clearly brighter than the local background.
 */
async function hasSparkle(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const lum = (x, y) => {
    const i = (y * W + x) * C;
    return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
  };
  const box = {
    x0: Math.round(W * 0.876), x1: Math.round(W * 0.934),
    y0: Math.round(H * 0.785), y1: Math.round(H * 0.88),
  };
  const m = Math.round(W * 0.02);
  const ring = [];
  for (let y = Math.max(0, box.y0 - m); y < Math.min(H, box.y1 + m); y++) {
    for (let x = Math.max(0, box.x0 - m); x < Math.min(W, box.x1 + m); x++) {
      const inside = x >= box.x0 && x < box.x1 && y >= box.y0 && y < box.y1;
      if (!inside) ring.push(lum(x, y));
    }
  }
  ring.sort((a, b) => a - b);
  const bg = ring[Math.floor(ring.length / 2)];
  let bright = 0;
  for (let y = box.y0; y < box.y1; y++) for (let x = box.x0; x < box.x1; x++) if (lum(x, y) > bg + 28) bright++;
  const area = (box.x1 - box.x0) * (box.y1 - box.y0);
  return { detected: bright / area > 0.08, ratio: bright / area };
}

/** Median colour of the outer 3% border of an image = the studio backdrop. */
async function sampleBackground(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const b = Math.max(4, Math.round(Math.min(W, H) * 0.03));
  const rs = [], gs = [], bs = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (x >= b && x < W - b && y >= b && y < H - b) continue;
      const i = (y * W + x) * C;
      rs.push(data[i]); gs.push(data[i + 1]); bs.push(data[i + 2]);
    }
  }
  const med = (a) => a.sort((p, q) => p - q)[Math.floor(a.length / 2)];
  return hex(med(rs), med(gs), med(bs));
}

async function convert(src, destDesktop, destMobile) {
  await sharp(src).webp({ quality: DESKTOP.quality }).toFile(destDesktop);
  await sharp(src).resize({ width: MOBILE.width, withoutEnlargement: true }).webp({ quality: MOBILE.quality }).toFile(destMobile);
}

async function moveFile(src, dest) {
  await fs.mkdir(path.dirname(dest), { recursive: true });
  try {
    await fs.rename(src, dest);
  } catch {
    await fs.copyFile(src, dest);
    await fs.unlink(src);
  }
}

async function main() {
  // 1. Locate originals
  let frames = await listImages(PUBLIC_FRAMES);
  let fromPublic = true;
  if (frames.length === 0) {
    frames = await listImages(SOURCE_FRAMES);
    fromPublic = false;
  }
  if (frames.length === 0) {
    console.error("✖ No source frames found in public/frames/burger/ or source-frames/burger/.");
    process.exit(1);
  }
  console.log(`• Found ${frames.length} frames in ${path.relative(ROOT, path.dirname(frames[0]))}/`);

  // 2. Watermark check (report only; frames are not altered)
  console.log("• Checking bottom-right corner of every frame for a sparkle watermark…");
  const flagged = [];
  for (const f of frames) {
    const r = await hasSparkle(f);
    if (r.detected) flagged.push(path.basename(f));
  }
  if (flagged.length) {
    console.warn(`\n⚠ Sparkle watermark detected in ${flagged.length} of ${frames.length} frames:`);
    console.warn(compactRanges(flagged));
    console.warn("  (Frames were converted as-is. Replace them with clean exports and re-run.)\n");
  } else {
    console.log("  ✓ No watermark found.");
  }

  // 3. Background colour
  const background = await sampleBackground(frames[0]);
  console.log(`• Sampled background colour from first frame: ${background}`);

  // 4. Convert frames
  await fs.rm(OUT_DESKTOP, { recursive: true, force: true });
  await fs.rm(OUT_MOBILE, { recursive: true, force: true });
  await fs.mkdir(OUT_DESKTOP, { recursive: true });
  await fs.mkdir(OUT_MOBILE, { recursive: true });
  console.log("• Converting to WebP…");
  const CONCURRENCY = 6;
  for (let i = 0; i < frames.length; i += CONCURRENCY) {
    await Promise.all(
      frames.slice(i, i + CONCURRENCY).map((src, j) => {
        const name = `frame-${pad(i + j + 1)}.webp`;
        return convert(src, path.join(OUT_DESKTOP, name), path.join(OUT_MOBILE, name));
      }),
    );
    process.stdout.write(`\r  ${Math.min(i + CONCURRENCY, frames.length)}/${frames.length}`);
  }
  process.stdout.write("\n");

  const meta = await sharp(frames[0]).metadata();
  const mobileMeta = await sharp(path.join(OUT_MOBILE, "frame-0001.webp")).metadata();

  // 5. Finished burger still
  const finishedCandidates = ["finished.jpg", "finished.jpeg", "finished.png"];
  let finishedSrc = null;
  for (const n of finishedCandidates) {
    if (await exists(path.join(ROOT, "public", n))) finishedSrc = path.join(ROOT, "public", n);
    else if (await exists(path.join(SOURCE_DIR, n))) finishedSrc = path.join(SOURCE_DIR, n);
    if (finishedSrc) break;
  }
  let finishedFallback = false;
  if (!finishedSrc) {
    finishedSrc = frames[frames.length - 1];
    finishedFallback = true;
    console.warn("⚠ public/finished.jpg not found — using the last frame as finished.webp. Add the clean still and re-run.");
  } else {
    const r = await hasSparkle(finishedSrc);
    if (r.detected) console.warn(`⚠ Sparkle watermark detected in ${path.basename(finishedSrc)}.`);
  }
  await convert(finishedSrc, path.join(ROOT, "public/finished.webp"), path.join(ROOT, "public/finished-mobile.webp"));
  console.log("• Wrote public/finished.webp and public/finished-mobile.webp");

  // Content-hashed copies for the hero. A plain /finished.webp URL can collide with
  // a stale browser-cached file from another project served on the same localhost
  // port (or an old deploy); a hashed name can't.
  const HERO_DIR = path.join(ROOT, "public/hero");
  await fs.rm(HERO_DIR, { recursive: true, force: true });
  await fs.mkdir(HERO_DIR, { recursive: true });
  const hashed = {};
  for (const [key, file] of [["desktop", "finished.webp"], ["mobile", "finished-mobile.webp"]]) {
    const buf = await fs.readFile(path.join(ROOT, "public", file));
    const hash = createHash("sha1").update(buf).digest("hex").slice(0, 10);
    const name = file.replace(".webp", `.${hash}.webp`);
    await fs.writeFile(path.join(HERO_DIR, name), buf);
    hashed[key] = `/hero/${name}`;
  }
  console.log(`• Wrote hashed hero copies: ${hashed.desktop}, ${hashed.mobile}`);

  // 6. Move originals out of /public
  if (fromPublic) {
    for (const f of frames) await moveFile(f, path.join(SOURCE_FRAMES, path.basename(f)));
    console.log(`• Moved ${frames.length} originals to source-frames/burger/`);
  }
  if (!finishedFallback && finishedSrc.startsWith(path.join(ROOT, "public"))) {
    await moveFile(finishedSrc, path.join(SOURCE_DIR, path.basename(finishedSrc)));
    console.log(`• Moved ${path.basename(finishedSrc)} to source-frames/`);
  }

  // 7. Manifest
  const manifest = {
    count: frames.length,
    pattern: "frame-{index}.webp",
    pad: 4,
    desktop: { path: "/frames/burger/desktop", width: meta.width, height: meta.height },
    mobile: { path: "/frames/burger/mobile", width: mobileMeta.width, height: mobileMeta.height },
    finished: { desktop: hashed.desktop, mobile: hashed.mobile, og: "/finished.webp", isFallback: finishedFallback },
    background,
    watermarkedFrames: flagged,
    generatedAt: new Date().toISOString(),
  };
  await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`✓ Wrote lib/frames-manifest.json (count: ${manifest.count}, background: ${background})`);
}

function compactRanges(names) {
  const nums = names.map((n) => parseInt(n.match(/(\d+)(?!.*\d)/)?.[1] ?? "NaN", 10));
  if (nums.some(Number.isNaN)) return "  " + names.join(", ");
  const out = [];
  let start = nums[0], prev = nums[0];
  for (const n of [...nums.slice(1), Infinity]) {
    if (n === prev + 1) { prev = n; continue; }
    out.push(start === prev ? `${start}` : `${start}–${prev}`);
    start = prev = n;
  }
  return "  frames " + out.join(", ");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
