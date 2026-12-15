// Copies the Webflow CMS thumbnails you downloaded into the repo and points each project at them.
// Usage (Mac Terminal, inside the stockyard-site folder):
//   npm run import-thumbs -- ~/Website/webflow/assets
// That folder must contain url-map.csv (made by download_webflow_assets.py).
import { readFile, writeFile, copyFile, readdir, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const arg = process.argv[2];
if (!arg) { console.error('Give the folder that has url-map.csv, e.g. npm run import-thumbs -- ~/Website/webflow/assets'); process.exit(1); }
const assetsDir = path.resolve(arg.replace(/^~(?=$|\/)/, os.homedir()));
const mapFile = path.join(assetsDir, 'url-map.csv');
if (!existsSync(mapFile)) { console.error(`No url-map.csv in ${assetsDir}`); process.exit(1); }

const map = new Map();
for (const line of (await readFile(mapFile, 'utf8')).split(/\r?\n/).slice(1)) {
  const m = line.match(/^"?([^",]+)"?,"?(.+?)"?$/);
  if (m) map.set(decodeURI(m[1]), m[2]);
}
const norm = (u) => { try { return decodeURI(u); } catch { return u; } };

const contentDir = path.resolve('src/content/projects');
const outDir = path.resolve('src/assets/projects');
await mkdir(outDir, { recursive: true });
let done = 0, missing = [];
for (const f of await readdir(contentDir)) {
  if (!f.endsWith('.mdoc')) continue;
  const slug = f.replace(/\.mdoc$/, '');
  const file = path.join(contentDir, f);
  let src = await readFile(file, 'utf8');
  const m = src.match(/^legacyThumbnailUrl:\s*"?([^"\n]+)"?\s*$/m);
  if (!m || /^thumbnail:/m.test(src)) continue;
  const rel = map.get(norm(m[1])) ?? map.get(m[1]);
  if (!rel) { missing.push(slug); continue; }
  const ext = path.extname(rel).toLowerCase() || '.png';
  await copyFile(path.join(assetsDir, rel), path.join(outDir, `${slug}${ext}`));
  src = src.replace(/^legacyThumbnailUrl:.*\n/m, `thumbnail: ../../assets/projects/${slug}${ext}\n`);
  await writeFile(file, src);
  done++;
  console.log(`  ✓ ${slug}`);
}
console.log(`\n${done} thumbnails imported.`);
if (missing.length) console.log(`Not found in url-map.csv: ${missing.join(', ')}`);
