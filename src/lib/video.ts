import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { captureRevealFrames, REVEAL_STEPS } from './render';

/**
 * Invitation video, built without a video editor:
 * each function's card appears and its text fades in group by group (hosts, names,
 * details), then cross-fades to the next function, ending on a short closing card that
 * says where the invitation was made. ffmpeg assembles it from stills,
 * so it works for every design and takes seconds, not hours.
 */

export const VIDEO = {
  /** 720×1280 keeps a six-function video well under WhatsApp's 16 MB limit and quick to encode. */
  width: 720,
  height: 1280,
  fps: 24,
  /** Seconds each function stays on screen. */
  segment: 5,
  /** When each text group starts fading in, and for how long. */
  reveals: [
    { start: 0.4, duration: 0.7 },
    { start: 1.2, duration: 0.8 },
    { start: 2.2, duration: 0.7 },
  ],
  /** Cross-fade between functions. */
  crossfade: 0.6,
  /** Seconds the closing "Invitation created on …" card is shown. */
  credit: 2.5,
} as const;

/** Total running time for a video with this many functions, including the closing card. */
export function videoDuration(eventCount: number): number {
  return eventCount * VIDEO.segment - (eventCount - 1) * VIDEO.crossfade + (VIDEO.credit - VIDEO.crossfade);
}

/**
 * The ffmpeg command line for one video. Pure, so it can be checked without running ffmpeg.
 * @param framePaths per function, the REVEAL_STEPS stills in reveal order
 * @param creditPath the closing card still, shown after the last function
 */
export function buildFfmpegArgs(framePaths: string[][], creditPath: string, outPath: string, musicPath?: string): string[] {
  if (framePaths.length === 0 || framePaths.some((f) => f.length !== REVEAL_STEPS)) {
    throw new Error(`Each function needs exactly ${REVEAL_STEPS} stills`);
  }
  const { fps, segment, reveals, crossfade, credit } = VIDEO;
  const args: string[] = ['-y', '-hide_banner', '-loglevel', 'error'];

  // Each still is only needed from the moment it starts fading in until the next one has
  // fully replaced it, so that is all we ask ffmpeg to read. (Stills arrive already at
  // video size, and everything stays in the encoder's own pixel format: both matter for speed.)
  const starts = [0, ...reveals.map((r) => r.start)];
  const ends = [...reveals.map((r) => r.start + r.duration), segment];
  for (const stills of framePaths) {
    stills.forEach((still, step) => {
      args.push('-loop', '1', '-framerate', String(fps), '-t', (ends[step] - starts[step]).toFixed(3), '-i', still);
    });
  }
  const creditIndex = framePaths.length * REVEAL_STEPS;
  args.push('-loop', '1', '-framerate', String(fps), '-t', String(credit), '-i', creditPath);
  if (musicPath) args.push('-stream_loop', '-1', '-i', musicPath);

  const filters: string[] = [];
  framePaths.forEach((_, e) => {
    const input = (step: number) => e * REVEAL_STEPS + step;
    for (let step = 0; step < REVEAL_STEPS; step++) {
      filters.push(`[${input(step)}:v]format=yuv420p,fps=${fps},settb=AVTB,setsar=1[e${e}s${step}]`);
    }
    // xfade offsets are measured on the running output: reveal i begins at its start time.
    let previous = `e${e}s0`;
    reveals.forEach((r, i) => {
      const out = i === reveals.length - 1 ? `seg${e}` : `e${e}r${i + 1}`;
      filters.push(`[${previous}][e${e}s${i + 1}]xfade=transition=fade:duration=${r.duration}:offset=${r.start}[${out}]`);
      previous = out;
    });
  });

  let video = 'seg0';
  for (let e = 1; e < framePaths.length; e++) {
    const offset = (e * (segment - crossfade)).toFixed(3);
    filters.push(`[${video}][seg${e}]xfade=transition=fade:duration=${crossfade}:offset=${offset}[x${e}]`);
    video = `x${e}`;
  }

  // Closing card: fades in over the end of the last function.
  filters.push(`[${creditIndex}:v]format=yuv420p,fps=${fps},settb=AVTB,setsar=1[credit]`);
  const creditOffset = (framePaths.length * (segment - crossfade)).toFixed(3);
  filters.push(`[${video}][credit]xfade=transition=fade:duration=${crossfade}:offset=${creditOffset}[final]`);
  video = 'final';

  const total = videoDuration(framePaths.length);
  if (musicPath) {
    const audioIndex = creditIndex + 1;
    filters.push(`[${audioIndex}:a]atrim=0:${total.toFixed(3)},afade=t=in:st=0:d=0.5,afade=t=out:st=${(total - 1.5).toFixed(3)}:d=1.5[music]`);
  }

  args.push('-filter_complex', filters.join(';'), '-map', `[${video}]`);
  if (musicPath) args.push('-map', '[music]', '-c:a', 'aac', '-b:a', '128k');
  else args.push('-an');
  args.push('-t', total.toFixed(3), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22', '-pix_fmt', 'yuv420p', '-r', String(fps), '-movflags', '+faststart', outPath);
  return args;
}

async function ffmpegPath(): Promise<string> {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  // Bundled binary for serverless hosting; a system ffmpeg is used locally via FFMPEG_PATH.
  const bundled = (await import('ffmpeg-static')).default as unknown as string | null;
  if (!bundled) throw new Error('No ffmpeg binary available. Set FFMPEG_PATH.');
  return bundled;
}

function run(binary: string, args: string[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(binary, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', (d: Buffer) => {
      stderr = (stderr + d.toString()).slice(-2000);
    });
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited with ${code}: ${stderr.trim()}`))));
  });
}

/**
 * Render the invitation video for a set of card pages.
 * @param pageUrl URL of the full-size card for one function (same pages the image renderer uses)
 * @param music optional soundtrack (MP3/M4A bytes); it is looped or trimmed to fit and faded out
 * @returns the MP4 file
 */
export async function renderInviteVideo(pageUrl: (eventIndex: number) => string, eventCount: number, music?: Buffer): Promise<Buffer> {
  const startedAt = Date.now();
  const { functions: frames, credit } = await captureRevealFrames(pageUrl, eventCount, VIDEO.width);
  const capturedAt = Date.now();
  const dir = await mkdtemp(path.join(tmpdir(), 'dsc-video-'));
  try {
    const framePaths: string[][] = [];
    for (const [e, steps] of frames.entries()) {
      const paths: string[] = [];
      for (const [s, jpeg] of steps.entries()) {
        const file = path.join(dir, `e${e}-s${s}.jpg`);
        await writeFile(file, jpeg);
        paths.push(file);
      }
      framePaths.push(paths);
    }
    const creditPath = path.join(dir, 'credit.jpg');
    await writeFile(creditPath, credit);
    let musicPath: string | undefined;
    if (music) {
      musicPath = path.join(dir, 'music');
      await writeFile(musicPath, music);
    }
    const outPath = path.join(dir, 'invite.mp4');
    await run(await ffmpegPath(), buildFfmpegArgs(framePaths, creditPath, outPath, musicPath));
    // Timings in the server log make slow renders easy to diagnose.
    console.log(`[video] ${eventCount} function(s): stills ${((capturedAt - startedAt) / 1000).toFixed(1)} s, encode ${((Date.now() - capturedAt) / 1000).toFixed(1)} s`);
    return await readFile(outPath);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
