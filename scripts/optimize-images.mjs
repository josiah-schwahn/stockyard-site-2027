// One-time: convert the Webflow PNG/JPG exports in public/images to WebP (same names, .webp).
// Usage: node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
const dir = path.resolve('public/images');
let before = 0, after = 0;
for (const f of await readdir(dir)) {
  if (!/\.(png|jpe?g)$/i.test(f)) continue;
  if (/^(favicon|webclip|STOCKYARD_LOGO_SY_white)/.test(f)) continue; // keep for icons/compat
  const src = path.join(dir, f);
  const out = src.replace(/\.(png|jpe?g)$/i, '.webp');
  await sharp(src).webp({ quality: 80, effort: 5 }).toFile(out);
  before += (await stat(src)).size; after += (await stat(out)).size;
}
console.log(`images: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
