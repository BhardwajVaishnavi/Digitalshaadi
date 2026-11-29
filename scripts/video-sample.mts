/**
 * Render a sample invitation video through the real pipeline, without a database or payment.
 *
 *   npm run dev                                  # in one terminal
 *   npm run video:sample -- [slug] [SIKH|MUSLIM|CHRISTIAN] [path/to/music.mp3]
 *
 * Needs CHROME_EXECUTABLE_PATH and FFMPEG_PATH. The file lands in ./tmp-render.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { TRADITIONS } from '../src/lib/schema';
import { SAMPLE_WEDDINGS } from '../src/lib/templates/content';
import { templateOrDefault } from '../src/lib/templates/registry';
import { renderInviteVideo, videoDuration } from '../src/lib/video';

const [slugArg, sampleArg, musicArg] = process.argv.slice(2);
const template = templateOrDefault(slugArg);
const tradition = TRADITIONS.find((t) => t === sampleArg?.toUpperCase()) ?? 'HINDU';
const wedding = SAMPLE_WEDDINGS[tradition];
const base = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '');
const outDir = path.resolve('tmp-render');

const started = Date.now();
const video = await renderInviteVideo(
  (i) => `${base}/preview/${template.slug}?sample=${tradition}&event=${i}`,
  wedding.events.length,
  musicArg ? await readFile(musicArg) : undefined,
);
await mkdir(outDir, { recursive: true });
const file = path.join(outDir, `${template.slug}-${tradition.toLowerCase()}.mp4`);
await writeFile(file, video);
console.log(
  `"${template.title}" · ${wedding.events.length} functions · ${videoDuration(wedding.events.length).toFixed(1)} s · ${(video.byteLength / 1024 / 1024).toFixed(2)} MB · rendered in ${((Date.now() - started) / 1000).toFixed(1)} s → ${file}`,
);
