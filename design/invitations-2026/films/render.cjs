// Render an invitation film (films/<film>/) to MP4: frames from window.seek(t), the score mastered
// to -16 LUFS / -3 dBTP, a 1080x1920 master and a 720x1280 copy for WhatsApp (H.264 Main without
// B-frames, which every Android player takes; BT.709 colour, tagged, so reds and golds do not shift;
// a keyframe every 2 s; the WhatsApp copy kept at 16 MB or less, which WhatsApp sends without recompressing).
//
//   node design/invitations-2026/films/render.cjs <film-dir>                full render
//   node design/invitations-2026/films/render.cjs <film-dir> --contact      a sheet of stills (every 0.5 beat by default: --every s)
//   node design/invitations-2026/films/render.cjs <film-dir> --at 1.5,7.2  full-size stills
//   node design/invitations-2026/films/render.cjs <film-dir> --beds-only    remake only the music-free versions (below)
//   flags: --fps 30  --workers 4  --range a:b (seconds, video only)  --no-audio
//
// Writes <film>/out/: <slug>.mp4, <slug>-whatsapp.mp4, poster.jpg, contact.png, stills/
// and, when film.json lists "beds" (make-film sets them for a Muslim design: research brief 6.7), the same picture
// with the score replaced: <slug>-daf.mp4 (the daf alone, -17 LUFS) and <slug>-quiet.mp4 (a courtyard fountain,
// no music, -20 LUFS), each with its -whatsapp copy.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');
const sharp = require(path.resolve(__dirname, '../../../node_modules/sharp'));

const ROOT = path.resolve(__dirname, '..');            // design/invitations-2026: cards, studio/lib and films
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : d; };
const flag = (n) => args.includes(`--${n}`);
const FILM = path.resolve(args[0] || '');
if (!args[0] || !fs.existsSync(path.join(FILM, 'film.json'))) { console.error('usage: render.cjs <film-dir> [--contact|--at t,..|--range a:b] [--fps 30] [--workers 4]'); process.exit(1); }
if (!FILM.startsWith(ROOT)) { console.error(`the film must live under ${ROOT}`); process.exit(1); }
const FPS = Number(opt('fps', 30));
const WORKERS = Number(opt('workers', 4));
const OUT = path.join(FILM, 'out');
fs.mkdirSync(OUT, { recursive: true });
const cfg = JSON.parse(fs.readFileSync(path.join(FILM, 'film.json'), 'utf8'));
const slug = cfg.slug || path.basename(FILM);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.wav': 'audio/wav', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

function serve() {
  const server = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  return new Promise((r) => server.listen(0, '127.0.0.1', () => r(server)));
}
const BT709 = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
const LOUD = 'I=-16:TP=-3:LRA=11';   // -3 dBTP leaves room for the AAC encode (plucked strings gain up to 1.5 dB of inter-sample peak in it)
function ff(argv) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...argv], { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${r.stderr}`);
  return r;
}
// two-pass loudness normalisation of a wav to `loud`, written as a 48 kHz wav
function master(wav, loud, out) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', wav, '-af', `loudnorm=${loud}:print_format=json`, '-f', 'null', '-'], { encoding: 'utf8' });
  const m = JSON.parse(r.stderr.slice(r.stderr.lastIndexOf('{'), r.stderr.lastIndexOf('}') + 1));
  const ln = `loudnorm=${loud}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  ff(['-i', wav, '-af', `${ln},aresample=48000`, '-ar', '48000', out]);
}
const BEDS = { daf: { tag: 'daf', loud: 'I=-17:TP=-3:LRA=11' }, ambient: { tag: 'quiet', loud: 'I=-20:TP=-3:LRA=11' } };
// the music-free versions: the finished picture, stream-copied, with each bed in place of the score
function makeBeds(final, small) {
  for (const bed of cfg.beds || []) {
    const b = BEDS[bed];
    if (!b) throw new Error(`film.json beds: unknown bed "${bed}" (daf or ambient)`);
    const s = spawnSync('uv', ['run', '--quiet', path.join(__dirname, '_music', 'score.py'), FILM, '--bed', bed], { stdio: ['ignore', 'ignore', 'inherit'] });
    if (s.status !== 0) throw new Error(`score.py --bed ${bed} failed`);
    const mastered = path.join(OUT, `bed-${bed}-master.wav`);
    master(path.join(FILM, 'audio', `bed-${bed}.wav`), b.loud, mastered);
    for (const [src, name, kbps] of [[final, `${slug}-${b.tag}.mp4`, '192k'], [small, `${slug}-${b.tag}-whatsapp.mp4`, '128k']]) {
      ff(['-i', src, '-i', mastered, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', kbps, '-shortest', '-movflags', '+faststart', path.join(OUT, name)]);
    }
    fs.unlinkSync(mastered);
    console.log(`  ${b.tag} version: ${slug}-${b.tag}.mp4, ${slug}-${b.tag}-whatsapp.mp4`);
  }
}
if (flag('beds-only')) {
  const final = path.join(OUT, `${slug}.mp4`), small = path.join(OUT, `${slug}-whatsapp.mp4`);
  if (!fs.existsSync(final) || !fs.existsSync(small)) { console.error('--beds-only needs the rendered film in out/'); process.exit(1); }
  if (!(cfg.beds || []).length) { console.error('film.json lists no beds'); process.exit(1); }
  makeBeds(final, small);
  process.exit(0);
}

(async () => {
  const server = await serve();
  const url = `http://127.0.0.1:${server.address().port}/${path.relative(ROOT, FILM).split(path.sep).join('/')}/index.html?render=1&fps=${FPS}`;
  const release = await require('../tools/slot.cjs').acquire();   // shares the render slots with the card renders
  const browser = await chromium.launch();
  const open = async () => {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    page.on('pageerror', (e) => console.error('[page]', e.message));
    page.on('console', (m) => { if (m.type() === 'error') console.error('[console]', m.text()); });
    await page.goto(url);
    await page.waitForFunction(() => window.filmReady === true, null, { timeout: 120000 });
    return page;
  };
  const shot = async (page, t, type = 'jpeg') => {
    await page.evaluate((t) => window.seek(t), t);
    return page.screenshot({ type, ...(type === 'jpeg' ? { quality: 94 } : {}), clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  };
  try {
    const first = await open();
    const DUR = await first.evaluate(() => window.DURATION);
    const scenes = await first.evaluate(() => window.SCENES);

    if (flag('contact')) {
      const every = Number(opt('every', 0.5));
      const times = [];
      for (let t = 0; t < DUR; t += every) times.push(+t.toFixed(3));
      const cells = [];
      for (const t of times) {
        const buf = await shot(first, t);
        cells.push(await sharp(buf).resize(216, 384).composite([{ input: Buffer.from(`<svg width="216" height="22"><rect width="216" height="22" fill="black" fill-opacity="0.55"/><text x="6" y="16" font-family="monospace" font-size="14" fill="white">${t.toFixed(2)}s</text></svg>`), top: 0, left: 0 }]).png().toBuffer());
      }
      const cols = 10, rows = Math.ceil(cells.length / cols);
      await sharp({ create: { width: cols * 216, height: rows * 384, channels: 3, background: '#222' } })
        .composite(cells.map((input, i) => ({ input, left: (i % cols) * 216, top: Math.floor(i / cols) * 384 })))
        .png().toFile(path.join(OUT, 'contact.png'));
      console.log(JSON.stringify({ contact: path.join(OUT, 'contact.png'), frames: cells.length, duration: DUR, scenes }));
      return;
    }
    if (opt('at')) {
      fs.mkdirSync(path.join(OUT, 'stills'), { recursive: true });
      for (const t of opt('at').split(',').map(Number)) {
        const f = path.join(OUT, 'stills', `t${t.toFixed(2)}.png`);
        fs.writeFileSync(f, await shot(first, t, 'png'));
        console.log(f);
      }
      return;
    }

    // ---- full render: frames in order into ffmpeg
    const [a, b] = (opt('range') || `0:${DUR}`).split(':').map(Number);
    const f0 = Math.round(a * FPS), f1 = Math.round(b * FPS);
    const pages = [first, ...(await Promise.all(Array.from({ length: WORKERS - 1 }, open)))];
    const silent = path.join(OUT, `${slug}.video.mp4`);
    const enc = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', ...BT709,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-profile:v', 'main', '-bf', '0', '-g', String(2 * FPS), '-movflags', '+faststart', silent],
    { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res, rej) => enc.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`)))));
    const ready = new Map();
    let next = f0, write = f0;
    const t0 = Date.now();
    const LEAD = WORKERS * 3;
    const flush = async () => {
      while (ready.has(write)) {
        const buf = ready.get(write);
        ready.delete(write);
        if (!enc.stdin.write(buf)) await new Promise((r) => enc.stdin.once('drain', r));
        write++;
        if ((write - f0) % 60 === 0) process.stdout.write(`\r  ${write - f0}/${f1 - f0} frames  ${((write - f0) / ((Date.now() - t0) / 1000)).toFixed(1)} fps`);
      }
    };
    await Promise.all(pages.map(async (page) => {
      while (next < f1) {
        while (next - write > LEAD) await new Promise((r) => setTimeout(r, 5));
        const f = next++;
        ready.set(f, await shot(page, f / FPS));
        await flush();
      }
    }));
    await flush();
    enc.stdin.end();
    await done;
    process.stdout.write('\n');

    // ---- audio: master the score and mux
    const music = path.join(FILM, 'audio', 'music.wav');
    const final = path.join(OUT, `${slug}.mp4`);
    const small = path.join(OUT, `${slug}-whatsapp.mp4`);
    if (!flag('no-audio') && !opt('range') && fs.existsSync(music)) {
      const mastered = path.join(OUT, 'music-master.wav');
      master(music, LOUD, mastered);
      ff(['-i', silent, '-i', mastered, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', final]);
      const SMALL_V = ['-vf', 'scale=720:1280:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p', ...BT709,
        '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'main', '-bf', '0', '-g', String(2 * FPS)];
      const SMALL_A = ['-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', small];
      ff(['-i', silent, '-i', mastered, '-map', '0:v', '-map', '1:a', ...SMALL_V, '-crf', '24', '-maxrate', '3M', '-bufsize', '6M', ...SMALL_A]);
      // a busy design (dense pattern, grain) can pass 16 MB at CRF 24: then two passes at the bitrate that fits
      // (16 MB = 128,000 kbit; about 123,000 kbit after the container, less 128 kbit/s of audio)
      if (fs.statSync(small).size > 16e6) {
        const kbps = Math.max(500, Math.floor(123000 / (f1 - f0) * FPS - 128));
        const log = path.join(OUT, 'x264-2pass');
        ff(['-i', silent, '-map', '0:v', ...SMALL_V, '-b:v', `${kbps}k`, '-pass', '1', '-passlogfile', log, '-an', '-f', 'null', '-']);
        ff(['-i', silent, '-i', mastered, '-map', '0:v', '-map', '1:a', ...SMALL_V, '-b:v', `${kbps}k`, '-maxrate', `${Math.round(kbps * 1.5)}k`,
          '-bufsize', `${kbps * 2}k`, '-pass', '2', '-passlogfile', log, ...SMALL_A]);
        for (const f of fs.readdirSync(OUT)) if (f.startsWith('x264-2pass')) fs.unlinkSync(path.join(OUT, f));
        console.log(`  WhatsApp copy re-encoded in two passes at ${kbps} kbit/s to stay under 16 MB`);
      }
      fs.unlinkSync(silent);
      fs.unlinkSync(mastered);
      makeBeds(final, small);
    } else {
      fs.renameSync(silent, final);
    }
    // poster: the opening once the names are in (or film.json "poster")
    const pt = cfg.poster ?? (scenes[1] ? Math.max(0, scenes[1].t0 - 1.2) : DUR / 3);
    fs.writeFileSync(path.join(OUT, 'poster.jpg'), await sharp(await shot(first, pt, 'png')).jpeg({ quality: 88 }).toBuffer());
    const size = (f) => (fs.existsSync(f) ? `${(fs.statSync(f).size / 1e6).toFixed(1)} MB` : null);
    console.log(JSON.stringify({ film: slug, duration: DUR, frames: f1 - f0, seconds: Math.round((Date.now() - t0) / 1000), mp4: final, size: size(final), whatsapp: size(small) }));
  } finally {
    await browser.close();
    release();
    server.close();
  }
})().catch((e) => { console.error(e.stack || e.message); process.exit(1); });
