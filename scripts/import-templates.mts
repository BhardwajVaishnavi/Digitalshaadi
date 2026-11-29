/**
 * Import a template pack into the catalogue.
 *
 *   npm run templates:import -- <pack-folder> [--dry-run]
 *
 * The pack folder holds manifest.json (an array of entries, see docs/template-packs.md)
 * plus the background and video files it names. For every design, and each of its scenes:
 *   1. validates the entry,
 *   2. checks the artwork (size, shape, stray text in SVGs, a calm and readable text zone),
 *   3. writes site-ready files to public/artwork (1080×1920 image + small thumbnail),
 *   4. adds the design to src/lib/templates/artwork-manifest.json.
 *
 * Entries with errors are skipped and listed; warnings are imported but should be looked at.
 */
import { copyFile, mkdir, readdir, readFile, stat, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { CARD_HEIGHT, CARD_WIDTH } from '../src/lib/card-size';
import {
  backdropColor,
  contrastRatio,
  hexToRgb,
  mixRgb,
  packEntrySchema,
  resolveScenes,
  SOFT_GLOW_STRENGTH,
  type ArtworkTemplate,
  type ManifestScene,
  type PackEntry,
  type ResolvedScene,
} from '../src/lib/templates/artwork';

const THUMB_WIDTH = 432;
const MAX_SVG_BYTES = 600 * 1024;
const MAX_VIDEO_BYTES = 12 * 1024 * 1024;
const RASTER = ['.png', '.jpg', '.jpeg', '.webp'];

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const packDir = args.find((a) => !a.startsWith('--'));
if (!packDir) {
  console.error('Usage: npm run templates:import -- <pack-folder> [--dry-run]');
  process.exit(1);
}

const root = process.cwd();
const outDir = path.join(root, 'public', 'artwork');
const manifestPath = path.join(root, 'src', 'lib', 'templates', 'artwork-manifest.json');

type Report = { slug: string; errors: string[]; warnings: string[] };

const exists = (p: string) => stat(p).then(() => true, () => false);

/** Reject anything in an SVG that is not plain drawing: scripts, embedded pages, remote files. */
function svgProblems(svg: string): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (/<script|<foreignObject|\son\w+\s*=|javascript:/i.test(svg)) errors.push('SVG contains scripts or embedded HTML');
  if (/(href|src)\s*=\s*["']\s*(https?:)?\/\//i.test(svg) || /url\(\s*["']?\s*(https?:)?\/\//i.test(svg)) errors.push('SVG loads external files; it must be self-contained');
  if (/<text[\s>]|<tspan[\s>]/i.test(svg)) warnings.push('SVG contains text elements; artwork must be text-free');
  const viewBox = /viewBox\s*=\s*["']\s*([\d.\-\s,]+)["']/i.exec(svg)?.[1].trim().split(/[\s,]+/).map(Number);
  if (!viewBox || viewBox.length !== 4) errors.push('SVG has no viewBox');
  else if (Math.abs(viewBox[2] / viewBox[3] - CARD_WIDTH / CARD_HEIGHT) > 0.01) warnings.push(`SVG viewBox is ${viewBox[2]}×${viewBox[3]}, not 9:16; it will be cropped`);
  return { errors, warnings };
}

/**
 * Is the text zone calm enough to read on, and do the text colours stand out from it?
 * A glow or panel behind the text changes what the text actually sits on, so it is
 * taken into account: a panel covers the art completely, a glow mostly.
 */
async function checkTextZone(full: Buffer, scene: ResolvedScene, note: (msg: string) => string, report: Report) {
  const zone = scene.textZone;
  const region = {
    left: Math.round((zone.x / 100) * CARD_WIDTH),
    top: Math.round((zone.y / 100) * CARD_HEIGHT),
    width: Math.max(1, Math.min(CARD_WIDTH, Math.round((zone.w / 100) * CARD_WIDTH))),
    height: Math.max(1, Math.min(CARD_HEIGHT, Math.round((zone.h / 100) * CARD_HEIGHT))),
  };
  region.width = Math.min(region.width, CARD_WIDTH - region.left);
  region.height = Math.min(region.height, CARD_HEIGHT - region.top);
  // stats() always measures the input image, so cut the zone out first and measure that.
  const zonePixels = await sharp(full).extract(region).removeAlpha().png().toBuffer();
  const stats = await sharp(zonePixels).stats();
  const mean: [number, number, number] = [stats.channels[0].mean, stats.channels[1].mean, stats.channels[2].mean];
  const busyness = Math.max(...stats.channels.slice(0, 3).map((ch) => ch.stdev));

  const glow = hexToRgb(backdropColor(scene.palette));
  const behindText = scene.backdrop === 'panel' ? glow : scene.backdrop === 'soft' ? mixRgb(mean, glow, SOFT_GLOW_STRENGTH) : mean;
  const busyLimit = scene.backdrop === 'panel' ? Infinity : scene.backdrop === 'soft' ? 60 : 38;
  if (busyness > busyLimit) {
    report.warnings.push(note(`text zone looks busy (variation ${busyness.toFixed(0)}); text may be hard to read${scene.backdrop === 'none' ? ' (try "backdrop": "soft" or "panel")' : ''}`));
  }
  for (const key of ['ink', 'accent'] as const) {
    const ratio = contrastRatio(hexToRgb(scene.palette[key]), behindText);
    const needed = key === 'ink' ? 4.5 : 3;
    if (ratio < needed) report.warnings.push(note(`${key} colour ${scene.palette[key]} has low contrast on the text zone (${ratio.toFixed(1)}:1, want ${needed}:1)`));
  }
}

/** Check and convert one scene's artwork. `name` is the file name stem used in public/artwork. */
async function importScene(scene: ResolvedScene, name: string, note: (msg: string) => string, report: Report): Promise<ManifestScene | null> {
  const bgPath = path.join(packDir!, scene.background);
  if (!(await exists(bgPath))) {
    report.errors.push(note(`background file "${scene.background}" not found in the pack`));
    return null;
  }
  const ext = path.extname(scene.background).toLowerCase();
  let fullName: string;
  let fullBuffer: Buffer; // 1080×1920 raster, used for the checks and the thumbnail
  let svgSource: Buffer | null = null;

  if (ext === '.svg') {
    svgSource = await readFile(bgPath);
    if (svgSource.byteLength > MAX_SVG_BYTES) report.warnings.push(note(`SVG is ${(svgSource.byteLength / 1024).toFixed(0)} KB; large SVGs load slowly on phones`));
    const problems = svgProblems(svgSource.toString('utf8'));
    report.errors.push(...problems.errors.map(note));
    report.warnings.push(...problems.warnings.map(note));
    if (problems.errors.length) return null;
    fullName = `${name}.svg`;
    fullBuffer = await sharp(svgSource, { density: 150 }).resize(CARD_WIDTH, CARD_HEIGHT, { fit: 'cover' }).png().toBuffer();
  } else if (RASTER.includes(ext)) {
    const meta = await sharp(bgPath).metadata();
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    if (w < 900 || h < 1500) report.warnings.push(note(`image is only ${w}×${h}; it will look soft at full size (want 1080×1920 or larger)`));
    if (Math.abs(w / h - CARD_WIDTH / CARD_HEIGHT) > 0.01) report.warnings.push(note(`image is ${w}×${h}, not 9:16; the sides or top and bottom were cropped to fit`));
    fullName = `${name}.webp`;
    fullBuffer = await sharp(bgPath).resize(CARD_WIDTH, CARD_HEIGHT, { fit: 'cover' }).webp({ quality: 86 }).toBuffer();
  } else {
    report.errors.push(note(`unsupported background type "${ext}" (use PNG, JPG, WebP or SVG)`));
    return null;
  }

  await checkTextZone(fullBuffer, scene, note, report);

  let loop: string | undefined;
  if (scene.video) {
    const videoPath = path.join(packDir!, scene.video);
    if (path.extname(scene.video).toLowerCase() !== '.mp4') report.warnings.push(note(`video "${scene.video}" is not an .mp4 and was skipped`));
    else if (!(await exists(videoPath))) report.warnings.push(note(`video "${scene.video}" not found and was skipped`));
    else {
      const size = (await stat(videoPath)).size;
      if (size > MAX_VIDEO_BYTES) report.warnings.push(note(`video is ${(size / 1024 / 1024).toFixed(1)} MB; compress it below 12 MB for mobile data`));
      loop = `/artwork/${name}.mp4`;
      if (!dryRun) await copyFile(videoPath, path.join(outDir, `${name}.mp4`));
    }
  }

  if (!dryRun) {
    await writeFile(path.join(outDir, fullName), svgSource ?? fullBuffer);
    await sharp(fullBuffer).resize(THUMB_WIDTH).webp({ quality: 72 }).toFile(path.join(outDir, `${name}.thumb.webp`));
  }

  const { background: _background, video: _video, ...look } = scene;
  return { ...look, src: `/artwork/${fullName}`, thumb: `/artwork/${name}.thumb.webp`, ...(loop ? { loop } : {}) };
}

/**
 * Import one design: its main scene and any extra scenes. Files are named <slug> for the
 * main scene and <slug>--2, <slug>--3… for the others. Any scene with an error skips the design.
 */
async function importEntry(entry: PackEntry, report: Report): Promise<ArtworkTemplate | null> {
  const scenes = resolveScenes(entry);
  const out: ManifestScene[] = [];
  for (const [i, scene] of scenes.entries()) {
    // Only name the scene in messages when the design has more than one.
    const label = i === 0 ? 'main scene' : `scene for ${scene.functions.join(', ')}`;
    const note = (msg: string) => (scenes.length > 1 ? `${label}: ${msg}` : msg);
    const imported = await importScene(scene, i === 0 ? entry.slug : `${entry.slug}--${i + 1}`, note, report);
    if (!imported) return null;
    out.push(imported);
  }
  // Re-importing a design with fewer scenes than before: remove the scene files it no longer has.
  if (!dryRun) {
    const stale = new RegExp(`^${entry.slug}--(\\d+)\\.`);
    for (const file of await readdir(outDir)) {
      const m = stale.exec(file);
      if (m && Number(m[1]) > scenes.length) await unlink(path.join(outDir, file));
    }
  }
  return { slug: entry.slug, title: entry.title, style: entry.style, traditions: entry.traditions, scenes: out };
}

/* ------------------------------- run ------------------------------- */

let raw: unknown;
try {
  raw = JSON.parse(await readFile(path.join(packDir, 'manifest.json'), 'utf8'));
} catch (err) {
  console.error(`Could not read ${path.join(packDir, 'manifest.json')}: ${(err as Error).message}`);
  process.exit(1);
}
if (!Array.isArray(raw)) {
  console.error('manifest.json must be an array of template entries.');
  process.exit(1);
}

if (!dryRun) await mkdir(outDir, { recursive: true });
const existing = JSON.parse(await readFile(manifestPath, 'utf8')) as ArtworkTemplate[];
const bySlug = new Map(existing.map((t) => [t.slug, t]));
const reports: Report[] = [];
const seen = new Set<string>();
let added = 0;
let updated = 0;

for (const [i, item] of raw.entries()) {
  const label = typeof (item as { slug?: unknown })?.slug === 'string' ? (item as { slug: string }).slug : `entry #${i + 1}`;
  const report: Report = { slug: label, errors: [], warnings: [] };
  reports.push(report);

  const parsed = packEntrySchema.safeParse(item);
  if (!parsed.success) {
    report.errors.push(...parsed.error.issues.map((issue) => `${issue.path.join('.') || 'entry'}: ${issue.message}`));
    continue;
  }
  if (seen.has(parsed.data.slug)) {
    report.errors.push('slug appears more than once in this pack');
    continue;
  }
  seen.add(parsed.data.slug);

  try {
    const template = await importEntry(parsed.data, report);
    if (!template) continue;
    if (bySlug.has(template.slug)) updated++;
    else added++;
    bySlug.set(template.slug, template);
  } catch (err) {
    report.errors.push(`could not process artwork: ${(err as Error).message}`);
  }
}

if (!dryRun) {
  const merged = [...bySlug.values()].sort((a, b) => a.slug.localeCompare(b.slug));
  await writeFile(manifestPath, JSON.stringify(merged, null, 2) + '\n');
}

const failed = reports.filter((r) => r.errors.length);
const warned = reports.filter((r) => !r.errors.length && r.warnings.length);
for (const r of reports) {
  if (!r.errors.length && !r.warnings.length) continue;
  console.log(`\n${r.errors.length ? '✗' : '!'} ${r.slug}`);
  for (const e of r.errors) console.log(`    error:   ${e}`);
  for (const w of r.warnings) console.log(`    warning: ${w}`);
}
console.log(
  `\n${dryRun ? '[dry run] ' : ''}${raw.length} entries: ${added} added, ${updated} updated, ${failed.length} skipped with errors, ${warned.length} imported with warnings.` +
    (dryRun ? '' : ` Catalogue now has ${bySlug.size} pack designs.`),
);
process.exit(failed.length ? 2 : 0);
