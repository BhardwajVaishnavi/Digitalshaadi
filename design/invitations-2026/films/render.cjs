// Render an invitation film (films/<film>/) to MP4: frames from window.seek(t), the score mastered
// to -16 LUFS, a 1080x1920 master and a 720x1280 copy for WhatsApp (H.264 Main without
// B-frames, which every Android player takes; BT.709 colour, tagged, so reds and golds do not shift;
// constant QP, 18 on the master and 23 on the WhatsApp copy, with keyframes at frame 0, on the frame each scene's
// text has landed, and every 2 s after each, so a still hold stays still in the encode; the WhatsApp copy kept at
// 16 MB or less, which WhatsApp sends without recompressing: re-encoded at QP 26, then 29, with the same keyframes,
// while it is over, and only then by two passes at a fitting bitrate).
// The film is exactly round(duration x fps) frames (score.py sets film.json "duration" to whole frames), and every
// sound track is padded or trimmed to exactly that length before the mux, so picture, sound and container agree.
// Each delivered file's sound (AAC 192k on the master, 128k on the WhatsApp copy) is aimed at -2.5 dBTP and never
// peaks over -2 dBTP, measured on the encode as film-check.cjs measures it (ebur128 true peak): a static gain to the
// loudness, a true-peak limiter, the encode measured and redone with the limiter lower while it is over -2.5 (0.5 dB
// of room for another decoder's or a platform's meter); the render stops with an error if one is over -2, or if a
// file's loudness, length or opening (its first 200 ms at least 6 dB under its loudest 50 ms) is off. The AAC
// encoder runs without perceptual noise substitution (-aac_pns 0): on the score the review measured, it put the 128k
// copy of a -3 dBTP master at -1.2 dBTP (-2.5 without it), with sample errors up to 0.35 of full scale.
//
//   node design/invitations-2026/films/render.cjs <film-dir>                full render
//   node design/invitations-2026/films/render.cjs <film-dir> --contact      a sheet of stills (every 0.5 s by default: --every s),
//                                                                          each tile's time in a band under it
//   node design/invitations-2026/films/render.cjs <film-dir> --at 1.5,7.2 [--stills <dir>]   full-size stills, into
//       <dir> (made if missing, nothing in it removed) or by default into out/stills/, emptied first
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
function ff(argv) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...argv], { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${r.stderr}`);
  return r;
}
// ---- sound: loudness and true peak (brief 6.1, 6.7), and the length of the picture
const TP_MAX = -2.0;                   // dBTP, on every delivered file, measured on the encode: the render throws over it
const TP_AIM = TP_MAX - 0.5;           // dBTP: what the encodes are aimed at (V3, engine round 3)
const AUDIO_SR = 48000;
const BEDS = { daf: { tag: 'daf', lufs: -17 }, ambient: { tag: 'quiet', lufs: -20 } };
// the film's length in frames: film.json "duration" (whole frames at 30 fps, from score.py), else the picture's
const frameCount = (dur) => Math.round(dur * FPS);
const samplesFor = (frames) => Math.round((frames * AUDIO_SR) / FPS);
// integrated loudness (LUFS) and true peak (dBTP) of a file's sound, measured as film-check.cjs measures them
function measure(file) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 26 });
  const s = r.stderr.slice(r.stderr.lastIndexOf('Summary:'));
  const I = /I:\s+(-?[\d.]+) LUFS/.exec(s), P = /Peak:\s+(-?[\d.]+) dBFS/.exec(s);
  if (!I || !P) throw new Error(`could not measure the sound of ${file}`);
  return { lufs: +I[1], tp: +P[1] };
}
// S1: the first 200 ms at least 6 dB under the loudest 50 ms (mono, 50 ms windows, as film-frames.cjs measures it)
const OPEN_MIN = 6.0;
function openingMargin(file) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-vn', '-ac', '1', '-ar', String(AUDIO_SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  const ab = new ArrayBuffer(r.stdout.length - (r.stdout.length % 4));
  new Uint8Array(ab).set(r.stdout.subarray(0, ab.byteLength));
  const x = new Float32Array(ab), w = AUDIO_SR / 20;
  let loud = -Infinity, first = -Infinity;
  for (let i = 0, j = 0; i + w <= x.length; i += w, j++) {
    let e = 0;
    for (let k = i; k < i + w; k++) e += x[k] * x[k];
    const db = 10 * Math.log10(e / w + 1e-20);
    loud = Math.max(loud, db);
    if (j < 4) first = Math.max(first, db);
  }
  return loud - first;
}
// a wav mastered for one encode: a static gain to `lufs`, then a true-peak limiter with its ceiling at `ceil` dBFS
// (alimiter run at four times the rate, so it sees the peaks between samples), padded with silence or trimmed to
// exactly nS samples, as 32-bit float. The gain is re-measured after the limiter until the loudness is within 0.05 LU.
// The limiter takes the loudest moments down (they are its peaks) and the opening not at all: where that leaves the
// opening less than OPEN_MIN + 0.5 dB under the loudest 50 ms, the first 1.5 s come down by the shortfall, easing
// back along a raised cosine, as score.py's own guard does.
function master(wav, lufs, ceil, nS, out) {
  let gain = lufs - measure(wav).lufs, dip = 0;
  for (let k = 0; k < 6; k++) {
    const chain = [`volume=${gain.toFixed(3)}dB`];
    if (dip > 0) chain.push(`volume='if(lt(t,1.5),pow(10,-${dip.toFixed(2)}*(0.5+0.5*cos(PI*t/1.5))/20),1)':eval=frame`);
    chain.push('aresample=192000', `alimiter=limit=${(10 ** (ceil / 20)).toFixed(5)}:attack=1:release=60:level=0:latency=1`,
      `aresample=${AUDIO_SR}`, `apad=whole_len=${nS}`, `atrim=end_sample=${nS}`);
    ff(['-i', wav, '-af', chain.join(','), '-ar', String(AUDIO_SR), '-c:a', 'pcm_f32le', out]);
    const m = measure(out), om = openingMargin(out);
    const okLoud = Math.abs(m.lufs - lufs) <= 0.05, okOpen = om >= OPEN_MIN + 0.5;
    if (okLoud && okOpen) break;
    if (!okLoud) gain += lufs - m.lufs;
    if (!okOpen) dip += OPEN_MIN + 0.5 - om;
  }
}
// the AAC sound of one delivered file, as an .m4a to mux by stream copy: mastered, encoded, measured; while its true
// peak is over TP_AIM, the limiter's ceiling comes down by the excess and the encode is redone. The ceiling starts at
// -3.3 dBFS: the AAC encodes have read 0.7-0.8 dB over it. Throws if the encode is still over TP_MAX, or more than
// 0.5 LU from `lufs`.
function encodeSound(wav, lufs, kbps, nS, out) {
  const tmp = `${out}.wav`;
  let ceil = -3.3, m = null;
  for (let k = 0; k < 6; k++) {
    master(wav, lufs, ceil, nS, tmp);
    ff(['-i', tmp, '-c:a', 'aac', '-b:a', kbps, '-aac_pns', '0', '-movflags', '+faststart', out]);
    m = measure(out);
    if (m.tp <= TP_AIM) break;
    ceil -= m.tp - TP_AIM + 0.05;
  }
  fs.unlinkSync(tmp);
  if (m.tp > TP_MAX || Math.abs(m.lufs - lufs) > 0.5) throw new Error(`${path.basename(out)}: ${m.lufs} LUFS, ${m.tp} dBTP after the encode (wanted ${lufs} LUFS +-0.5, ${TP_MAX} dBTP or under)`);
  return { ...m, ceiling: +ceil.toFixed(2) };
}
// a delivered file checked as film-check.cjs checks it: its sound's loudness and true peak, and the picture's and the
// sound's lengths within a frame and 25 ms of each other and of the film's; and its opening (S1)
function checkFile(file, lufs, dur) {
  const m = measure(file);
  const p = JSON.parse(spawnSync('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', file], { encoding: 'utf8' }).stdout || '{}');
  const v = (p.streams || []).find((x) => x.codec_type === 'video') || {}, a = (p.streams || []).find((x) => x.codec_type === 'audio') || {};
  const vd = +v.duration, ad = +a.duration, tol = 1 / FPS + 0.025, om = openingMargin(file);
  const bad = [];
  if (m.tp > TP_MAX) bad.push(`true peak ${m.tp} dBTP`);
  if (om < OPEN_MIN) bad.push(`the first 200 ms only ${om.toFixed(1)} dB under the loudest 50 ms`);
  if (Math.abs(m.lufs - lufs) > 0.5) bad.push(`loudness ${m.lufs} LUFS (target ${lufs})`);
  if (!(Math.abs(vd - ad) <= tol && Math.abs(vd - dur) <= tol && Math.abs(ad - dur) <= tol)) bad.push(`picture ${vd} s, sound ${ad} s, film ${dur} s`);
  if (bad.length) throw new Error(`${path.basename(file)}: ${bad.join('; ')}`);
  return { lufs: m.lufs, tp: m.tp, opening_margin_db: +om.toFixed(1), video_s: vd, audio_s: ad };
}
// the music-free versions: the finished picture, stream-copied, with each bed in place of the score
function makeBeds(final, small, dur) {
  const nS = samplesFor(frameCount(dur)), res = {};
  for (const bed of cfg.beds || []) {
    const b = BEDS[bed];
    if (!b) throw new Error(`film.json beds: unknown bed "${bed}" (daf or ambient)`);
    const s = spawnSync('uv', ['run', '--quiet', path.join(__dirname, '_music', 'score.py'), FILM, '--bed', bed], { stdio: ['ignore', 'ignore', 'inherit'] });
    if (s.status !== 0) throw new Error(`score.py --bed ${bed} failed`);
    for (const [src, name, kbps] of [[final, `${slug}-${b.tag}.mp4`, '192k'], [small, `${slug}-${b.tag}-whatsapp.mp4`, '128k']]) {
      const aud = path.join(OUT, `${name}.m4a`);
      encodeSound(path.join(FILM, 'audio', `bed-${bed}.wav`), b.lufs, kbps, nS, aud);
      ff(['-i', src, '-i', aud, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-movflags', '+faststart', path.join(OUT, name)]);
      fs.unlinkSync(aud);
      res[name] = checkFile(path.join(OUT, name), b.lufs, dur);
    }
    console.log(`  ${b.tag} version: ${slug}-${b.tag}.mp4, ${slug}-${b.tag}-whatsapp.mp4`);
  }
  return res;
}
if (flag('beds-only')) {
  const final = path.join(OUT, `${slug}.mp4`), small = path.join(OUT, `${slug}-whatsapp.mp4`);
  if (!fs.existsSync(final) || !fs.existsSync(small)) { console.error('--beds-only needs the rendered film in out/'); process.exit(1); }
  if (!(cfg.beds || []).length) { console.error('film.json lists no beds'); process.exit(1); }
  if (!cfg.duration) { console.error('film.json has no duration: run score.py first'); process.exit(1); }
  console.log(JSON.stringify(makeBeds(final, small, frameCount(cfg.duration) / FPS)));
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
    // the film's length: film.json's (whole frames, from score.py), which the sound is made to
    const FILM_DUR = frameCount(cfg.duration ?? DUR) / FPS;
    if (Math.abs(FILM_DUR - DUR) > 0.5 / FPS) console.warn(`  the picture says ${DUR} s, film.json ${cfg.duration} s: rendering ${frameCount(FILM_DUR)} frames`);

    if (flag('contact')) {
      // each tile is the frame alone, its time in a band under it (E16: a label over the tile hid its top edge)
      const every = Number(opt('every', 0.5));
      const times = [];
      for (let t = 0; t < DUR; t += every) times.push(+t.toFixed(3));
      const TW = 216, TH = 384, LH = 22, CH = TH + LH;
      const cells = [];
      for (const t of times) {
        const tile = await sharp(await shot(first, t)).resize(TW, TH).png().toBuffer();
        const label = Buffer.from(`<svg width="${TW}" height="${LH}"><rect width="${TW}" height="${LH}" fill="#111"/><text x="6" y="16" font-family="monospace" font-size="14" fill="white">${t.toFixed(2)}s</text></svg>`);
        cells.push(await sharp({ create: { width: TW, height: CH, channels: 3, background: '#111' } })
          .composite([{ input: tile, top: 0, left: 0 }, { input: label, top: TH, left: 0 }]).png().toBuffer());
      }
      const cols = 10, rows = Math.ceil(cells.length / cols);
      await sharp({ create: { width: cols * TW, height: rows * CH, channels: 3, background: '#222' } })
        .composite(cells.map((input, i) => ({ input, left: (i % cols) * TW, top: Math.floor(i / cols) * CH })))
        .png().toFile(path.join(OUT, 'contact.png'));
      console.log(JSON.stringify({ contact: path.join(OUT, 'contact.png'), frames: cells.length, duration: DUR, scenes }));
      return;
    }
    if (opt('at')) {
      // into --stills <dir> when given (E6), else into out/stills/, emptied first so no earlier stage's stills stay (E6+)
      const dir = opt('stills') ? path.resolve(opt('stills')) : path.join(OUT, 'stills');
      if (!opt('stills')) fs.rmSync(dir, { recursive: true, force: true });
      fs.mkdirSync(dir, { recursive: true });
      for (const t of opt('at').split(',').map(Number)) {
        const f = path.join(dir, `t${t.toFixed(2)}.png`);
        fs.writeFileSync(f, await shot(first, t, 'png'));
        console.log(f);
      }
      return;
    }

    // ---- full render: frames in order into ffmpeg
    const [a, b] = (opt('range') || `0:${FILM_DUR}`).split(':').map(Number);
    const f0 = Math.round(a * FPS), f1 = Math.round(b * FPS);
    const pages = [first, ...(await Promise.all(Array.from({ length: WORKERS - 1 }, open)))];
    const silent = path.join(OUT, `${slug}.video.mp4`);
    // Keyframes at frame 0 and on the frame each scene's text has landed (the engine's window.keyframes), then every
    // 2 s after each: a still hold then starts on a keyframe, and at constant QP every later keyframe in it codes the
    // same picture, so the hold stays still in the encode as it is in the source (CRF re-coded it at each keyframe).
    const keyFrames = await first.evaluate((fps) => (window.keyframes ? window.keyframes(fps) : [0]), FPS);
    const KEYS = ['-force_key_frames', [0, ...keyFrames.filter((n) => n > f0 && n < f1).map((n) => (n - f0 - 0.5) / FPS)].map((t) => t.toFixed(4)).join(',')];
    const enc = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', ...BT709,
      '-c:v', 'libx264', '-preset', 'slow', '-qp', '18', '-profile:v', 'main', '-bf', '0', '-g', String(2 * FPS), ...KEYS, '-movflags', '+faststart', silent],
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

    // ---- audio: master the score for each encode, check it, and mux it by stream copy
    const music = path.join(FILM, 'audio', 'music.wav');
    const final = path.join(OUT, `${slug}.mp4`);
    const small = path.join(OUT, `${slug}-whatsapp.mp4`);
    const sound = {};
    let whatsappQp = null;   // the WhatsApp copy's constant QP (23, 26 or 29), or 'two-pass'; null when none is made
    if (!flag('no-audio') && !opt('range') && fs.existsSync(music)) {
      const nS = samplesFor(f1 - f0);
      const a192 = path.join(OUT, `${slug}.m4a`), a128 = path.join(OUT, `${slug}-whatsapp.m4a`);
      sound.encodes = { '192k': encodeSound(music, -16, '192k', nS, a192), '128k': encodeSound(music, -16, '128k', nS, a128) };
      ff(['-i', silent, '-i', a192, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-movflags', '+faststart', final]);
      const SMALL_V = ['-vf', 'scale=720:1280:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p', ...BT709,
        '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'main', '-bf', '0', '-g', String(2 * FPS), ...KEYS];
      const SMALL_A = ['-c:a', 'copy', '-movflags', '+faststart', small];
      whatsappQp = 23;
      ff(['-i', silent, '-i', a128, '-map', '0:v', '-map', '1:a', ...SMALL_V, '-qp', String(whatsappQp), ...SMALL_A]);
      // a busy design (dense pattern, grain) can pass 16 MB at QP 23: then QP 26, then 29, still a constant QP with the
      // same keyframes, so every keyframe inside a hold codes the same picture and the hold stays still (VQ2)
      for (const qp of [26, 29]) {
        if (fs.statSync(small).size <= 16e6) break;
        const was = (fs.statSync(small).size / 1e6).toFixed(1);
        whatsappQp = qp;
        ff(['-i', silent, '-i', a128, '-map', '0:v', '-map', '1:a', ...SMALL_V, '-qp', String(qp), ...SMALL_A]);
        console.log(`  WhatsApp copy was ${was} MB: re-encoded at QP ${qp}`);
      }
      // only if QP 29 is still over: two passes at the bitrate that fits (16 MB = 128,000 kbit; about 123,000 kbit after
      // the container, less 128 kbit/s of audio), where a keyframe inside a hold can be coded at another quality
      if (fs.statSync(small).size > 16e6) {
        whatsappQp = 'two-pass';
        const kbps = Math.max(500, Math.floor(123000 / (f1 - f0) * FPS - 128));
        const log = path.join(OUT, 'x264-2pass');
        ff(['-i', silent, '-map', '0:v', ...SMALL_V, '-b:v', `${kbps}k`, '-pass', '1', '-passlogfile', log, '-an', '-f', 'null', '-']);
        ff(['-i', silent, '-i', a128, '-map', '0:v', '-map', '1:a', ...SMALL_V, '-b:v', `${kbps}k`, '-maxrate', `${Math.round(kbps * 1.5)}k`,
          '-bufsize', `${kbps * 2}k`, '-pass', '2', '-passlogfile', log, ...SMALL_A]);
        for (const f of fs.readdirSync(OUT)) if (f.startsWith('x264-2pass')) fs.unlinkSync(path.join(OUT, f));
        console.log(`  WhatsApp copy re-encoded in two passes at ${kbps} kbit/s to stay under 16 MB`);
      }
      fs.unlinkSync(silent);
      fs.unlinkSync(a192);
      fs.unlinkSync(a128);
      sound.files = { [path.basename(final)]: checkFile(final, -16, FILM_DUR), [path.basename(small)]: checkFile(small, -16, FILM_DUR),
        ...makeBeds(final, small, FILM_DUR) };
    } else {
      fs.renameSync(silent, final);
    }
    // poster: frame 0 (or film.json "poster")
    const pt = cfg.poster ?? 0;   // frame 0: the composed poster, the frame WhatsApp shows in the chat
    fs.writeFileSync(path.join(OUT, 'poster.jpg'), await sharp(await shot(first, pt, 'png')).jpeg({ quality: 88 }).toBuffer());
    const size = (f) => (fs.existsSync(f) ? `${(fs.statSync(f).size / 1e6).toFixed(1)} MB` : null);
    console.log(JSON.stringify({ film: slug, duration: FILM_DUR, frames: f1 - f0, seconds: Math.round((Date.now() - t0) / 1000), mp4: final, size: size(final), whatsapp: size(small), whatsapp_qp: whatsappQp, sound }));
  } finally {
    await browser.close();
    release();
    server.close();
  }
})().catch((e) => { console.error(e.stack || e.message); process.exit(1); });
