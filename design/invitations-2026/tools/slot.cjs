// Limit how many browser renders run at once on this machine. Many design agents share a few CPUs; without a
// limit, a dozen Chromium renders at once starve each other (and the memory) and everything slows down or dies.
//   const release = await require('./slot.cjs').acquire();   // waits for a free slot
//   try { ...launch the browser, render... } finally { release(); }
// Slots are lock files in $IV_SLOT_DIR (default: <tmpdir>/iv-render-slots). $IV_SLOTS sets how many renders may run
// at once (default 3). A slot whose process has died, or that is older than 20 minutes, is taken over.
const fs = require('fs');
const os = require('os');
const path = require('path');

const DIR = process.env.IV_SLOT_DIR || path.join(os.tmpdir(), 'iv-render-slots');
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };

async function acquire(name = 'render', n = Number(process.env.IV_SLOTS) || 3, { pollMs = 1000, staleMs = 20 * 60e3 } = {}) {
  fs.mkdirSync(DIR, { recursive: true });
  const me = `${process.pid}`;
  let waited = 0;
  for (;;) {
    for (let i = 0; i < n; i++) {
      const f = path.join(DIR, `${name}-${i}.lock`);
      try {
        const fd = fs.openSync(f, 'wx');
        fs.writeSync(fd, me);
        fs.closeSync(fd);
        let done = false;
        const release = () => {
          if (done) return;
          done = true;
          try { if (fs.readFileSync(f, 'utf8') === me) fs.unlinkSync(f); } catch { /* already gone */ }
        };
        process.once('exit', release);
        for (const sig of ['SIGINT', 'SIGTERM']) process.once(sig, () => { release(); process.exit(130); });
        if (waited > 5000 && !process.env.IV_SLOT_QUIET) console.error(`(waited ${Math.round(waited / 1000)} s for a render slot)`);
        return release;
      } catch (e) {
        if (e.code !== 'EEXIST') throw e;
        try {
          const owner = fs.readFileSync(f, 'utf8');
          const age = Date.now() - fs.statSync(f).mtimeMs;
          if ((owner && !alive(Number(owner))) || age > staleMs) {
            // take it over only if it still names the same dead owner
            if (fs.readFileSync(f, 'utf8') === owner) fs.unlinkSync(f);
          }
        } catch { /* it changed hands while we looked */ }
      }
    }
    const pause = pollMs + Math.floor(Math.random() * 400);
    await new Promise((r) => setTimeout(r, pause));
    waited += pause;
  }
}

module.exports = { acquire };
