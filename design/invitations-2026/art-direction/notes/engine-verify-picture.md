# Engine fix: the picture, verification

## Round 1: picture verifier, 7 December 2026

This is an adversarial verify pass on the picture fixes staged in `films-next/`. It covers decisions P1–P8 and
`engine-fix-picture.md` round 1.

**What I touched.** Nothing in the project: no edits, renders or commits. This file is my only write. Every test ran
from my scratch folder and only read the project. Variants of film.json reached the page through a Playwright route and
were never written to disk.

**Method.**
- Lossless frames and per-frame hashes, straight from the staged engine (Chromium, `window.seek(t)`, the canvas read
  back). Sources:
  - the S01 main film and its one-card cut;
  - film.json variants;
  - the old-format `01-rajwada-dusk-sound`.
- The r1 renders: `films-next/01-rajwada-dusk/out/` (7 Dec 00:27) and `films-next/01-rajwada-dusk-wedding/out/` (00:29).
  Each was checked two ways:
  - with film-frames.cjs;
  - with film-frames' own measure (a 1/8 low-pass, mean and worst 10×10 tile) on every keyframe inside a hold.
- Encoder tests on two captured ranges of the film: frames 0–479 and 1680–1871. Each range was saved as JPEG q94, as
  render.cjs pipes it, then encoded with render.cjs's master and WhatsApp settings.
- The text plan (`planScene`, `readingOrder`) imported from the staged invite.js, to replay make-film's timing on all
  20 designs.
- My tools (scratch; may be cleared) are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/vp1/`:
  grab.cjs, kf.cjs, kfat.cjs, box.cjs, timing.cjs, order.cjs and enc/.

### Verdict

**Not yet.** The engine does what P1–P8 ask, and S01's source frames are right:
- frame 0 is the poster;
- every hold is one distinct frame;
- the camera never moves;
- the arch and the mandala open from a sliver.

Two things are broken, and one hold is short:
1. **The encoded films are not still where the source is.** x264 re-codes each still hold at its keyframes.
   - P5's limit (mean ≤ 0.1, worst tile ≤ 0.5) fails at 13 of the WhatsApp copy's 21 keyframes inside holds.
   - It also fails in film-frames' own sample of the cut's close hold.
   - P6's stated outcome (each keyframe matches the frames around it) does not hold.
   - The fixer calls this an encoder floor. It is not: a tested encoder setting removes it (VP1).
2. **The new pacing pushes five of the seven complete suites past brief 6.3's 65 s.** 05 and 09 are newly over
   (63 → 74.4 s). make-film does not warn (VP2).
3. **S01's own wedding holds 5.13 s against the 8 s the rule asks**, also with no warning (VP3).

### Decision by decision

| Decision | Verdict |
|---|---|
| P1 one ink reveal on the names | pass |
| P2 arrivals in seconds | pass; one reading to confirm (VP5) |
| P3 reading order by ink top | pass |
| P4 the open is the poster | pass |
| P5 the camera never moves | engine pass; **encode fail** (VP1) |
| P6 one grain tile per scene | engine pass; **encode fail** (VP1) |
| P7 the window opens from a sliver | pass |
| P8 headers and doc_updates | pass; small gaps (VP6) |

**P1, pass.**
- In `window.SCENES`, `reveal` is true only for the wedding (scene 4).
- In the plan, the ink reveal is on the bride (at 1.14 s) and the groom (at 1.92 s), 1.2 s each.
- These fade:
  - the function cards' names lines and titles;
  - "with";
  - the close's names.
- The variants (film.json served through the route):
  - `name_reveal: "close"` moves the reveal to the close. The close settles at 2.44 s (was 2.11 s); the wedding at
    3.66 s (was 3.99 s).
  - `"none"` has no reveal anywhere.
  - `"wedding"`, the open card's name, behaves as `"main"`.
  - `shimmer: 0.3` adds its 1.4 s to the wedding only (settled 3.99 → 4.52 s). The close is unchanged: its frames
    hash the same at 55.33 and 55.8 s.
- The one-card cut has no reveal. Its film.json still says `"main"` (VP8).

**P2, pass.**
- `PACE` matches the decision's constants.
- The ease is a true cubic-bezier(0.16, 1, 0.3, 1), solved by Newton then bisection, with a 16 px rise.
- make-film imports the plan from invite.js and writes `style.pace`.
- A film.json with neither `pace` nor `name_reveal` gives the same plans and the same frames.
- Each hold's first still frame comes 0–80 ms before the plan's `settled`; over that last stretch the ease moves no
  pixel by a level. The holds (bit-still frames):

| Scene | Still from–to (s) | Frames |
|---|---|---|
| open | 0–4.17 | 126 |
| Haldi | 7.33–14.07 | 203 |
| Mehendi | 17.30–23.97 | 201 |
| Sangeet | 27.33–33.83 | 196 |
| wedding | 38.57–43.73 | 156 |
| Reception | 47.10–53.63 | 197 |
| close | 56.47–62.37 | 178 |

- One deviation: after a names line, the 0.55 × duration step also crosses a group boundary. Haldi's names line
  starts at 0.20 s and its title at 0.695 s; read literally, the title would start at 0.55 s (VP5).

**P3, pass.**
- Every S01 card reads top to bottom. Hosts set in two columns read left to right.
- Across the 20 designs, each order that changed from the live engine is a correction:
  - 08: "with" now comes before the groom;
  - 09: the divider now comes before the date;
  - 15: the parents, in two columns, read left to right;
  - 19: JUNE 2027, SUNDAY, then 13.
- Where a later line sits above an earlier one (06, 13, 16, 17), that is the designer's own `data-group`.

**P4, pass.**
- Frame 0 (lossless) was compared with the blank wedding card at 34.739 s, which uses the same grain tile. They differ
  only in these bands:

| Line | y (px) | x (px) |
|---|---|---|
| invocation | 520–551 | 426–662 |
| Ananya with Vihaan | 757–1075 | 323–765 |
| date | 1251–1284 | 241–835 |
| venue | 1446–1486 | 326–753 |

- Hosts, invitation lines, parents, the divider and the time are absent.
- Everything is inside x 72–1008. The names and the date are inside y 600–1300.
- The open is bit-still for frames 0–125. It is 2 bars. poster.jpg is frame 0 (`cfg.poster ?? 0`).
- In the cut:
  - frame 0 is identical to the main film's (hash 9d36ba5f);
  - the first change is at frame 19 (0.63 s);
  - it is bit-still from frame 71 (2.37 s) to the end, with no transition between open and close.
- The old-format film.json (`01-rajwada-dusk-sound`: no pace, no name_reveal, parallax 0, open 3 bars):
  - it loads;
  - its plans equal the defaults (2.465 / 2.465 / 2.585 / 3.99 / 2.585 / 2.11 s);
  - its frame 0 is identical to the new film's, and is unchanged at 4.1 s.

**P5: engine pass, encode fail.**
- In the source:
  - zoom is 1.0 and there is no drift;
  - every hold is one distinct frame (the table above);
  - parallax is inert: a film.json with parallax loads unchanged.
- film-frames.cjs on the r1 renders:
  - The main film's sampled holds pass.
  - Its end steps measure 0.31 / 0.64 over the last 0.45 s. Its own "held" flag (worst < 2) is too loose to catch
    this.
  - The cut's close hold measures 0.26 / 0.55: a fail.
- Every keyframe inside a hold (the pair k−1 → k), WhatsApp copy:

| Scene | Keyframe at | Mean / worst tile |
|---|---|---|
| open | 2.0 s | 0.31 / 0.63 |
| open | 4.0 s | 0.29 / 0.59 |
| Haldi | 8.0 s | 0.23 / 0.51 |
| Haldi | 14.0 s | 0.31 / 0.60 |
| Mehendi | 18.0 s | 0.18 / 0.59 |
| Sangeet | 28.0 s | 0.22 / 0.53 |
| wedding | 42.0 s | 0.12 / 0.49 |
| Reception | 48.0 s | 0.16 / 0.59 |
| Reception | 52.0 s | 0.11 / 0.46 |
| close | 58.0 s | 0.12 / 0.50 |
| close | 62.0 s | 0.31 / 0.62 |

- That is 13 of 21 over the limit; the other keyframes measure 0.00–0.07.
- In raw pixels, the worst is about 2 levels on average, with 26–30% of pixels moving more than 2 levels (max 47).
- In the master, the keyframes at 2.0, 4.0, 14.0 and 62.0 s fail on the mean (0.23–0.25; worst tile 0.33–0.40).
- In the cut: WhatsApp 4.0 s 0.25 / 0.56 and 14.0 s 0.26 / 0.55; master 0.13 / 0.27 and 0.15 / 0.36.

**P6: engine pass, encode fail.**
- Each scene has one grain tile (its index mod 4); the cut's close keeps the open's tile. Each hold is one distinct
  frame.
- The outcome the decision names, each keyframe matching the frames around it, fails as listed under P5.

**P7, pass.**
- The arch: lossless frames of the wipe into the Reception (frames 1313–1319). The changed area includes the rim once
  it fades in:

| Frame | Changed box (px) | Model arch width (px) | Rim alpha |
|---|---|---|---|
| 1313 | 8×14 | 8.0 | 0.04 |
| 1314 | 16×27 | 8.3 | 0.37 |
| 1315 | 18×29 | 9.0 | 0.70 |
| 1316 | 18×31 | 10.3 | 1.0 |
| 1317 | 20×34 | 12.3 | 1.0 |
| 1318 | 24×41 | 15.4 | 1.0 |
| 1319 | 28×48 | 20.1 | 1.0 |

- The mandala (a film.json variant): boxes of 16, 18, 26, 44, 80, 138 and 224 px about the centre, a radius of about
  4 px plus the rim.
- The length (0.773 s) and the landing on the bar are unchanged.
- For one frame, the 8 px window shows without its rim (VP7).

**P8, pass.**
- The headers of invite.js and make-film.cjs match the code: pace, name_reveal, shimmer following the reveal, parallax
  no longer read, the poster.
- Each of the 17 doc_updates matches its old text exactly once.
- Each reads true against the code: the particle and vignette defaults, the poster's lines, name_reveal.
- Small gaps remain (VP6).

### The rest of the checklist

- **Frame 0:** pass (P4).
- **Lines arriving during a transition, after the hold, or never:** none.
  - A card scene's first line starts 0.2 s after the bar (0.3 s in the close), so nothing arrives inside a transition.
  - Each hold begins at the plan's `settled`.
  - Every line is on screen by its card's hold. The hosts, invitation lines, parents, divider and time arrive in the
    wedding's own scene, and in the cut.
- **Reading order:** pass (P3).
- **Holds long enough to read:** every S01 hold is at least 5.9 s, except the wedding: 5.13 s against 8 s (VP3).
- **Film length against brief 6.3:** S01 is 62.4 s. The table below replays make-film's new timing on every design,
  with the live engine's length beside it:

| Design | Film | New (s) | Live (s) | Brief 6.3 |
|---|---|---|---|---|
| 01 Rajwada Dusk | suite | 62.4 | 62.4 | inside (every bar set in design.json) |
| 04 Nani's Phulkari | suite | 69.3 | 69.3 | over |
| 05 Bidri Inlay | suite | 74.4 | 63.0 | **newly over** |
| 06 Kanchi Korvai | suite | 71.2 | 73.9 | over |
| 07 Panetar Gharchola | suite | 72.2 | 67.6 | over |
| 09 Kinkhab Swatchbook | suite | 74.4 | 63.0 | **newly over** |
| 10 Marine Drive Deco | suite | 64.6 | 67.6 | inside (function-card stills 5.76 s, within barsFor's tolerance) |
| 11 Shagun Thaal | with engagement | 33.0 | 33.0 | inside (bars set; wedding still 5.18 s) |
| 12, 13, 14 | with engagement | 39.5–39.9 | 39.5–43.0 | over (already over) |
| 15 Two Scripts | with engagement | 33.0 | 33.0 | inside (bars set; stills 3.9 and 3.8 s) |
| 16 Postmark | with save-the-date | 31.4 | 31.4 | over (already over) |
| 17, 18, 19, 20 | with save-the-date | 26.1–29.7 | 30.7–33.0 | inside |
| 02, 03, 08 | wedding only so far | 29.7–30.0 | 30.0–33.0 | to check once their function cards exist |

- **The one-card cut:** the picture passes (P4). It runs 15.4 s against brief 6.2's 10–15 s (VP9, pre-existing).
- **The end:** the source holds the close bit-still from 56.47 s to the last frame. In the encode, the last GOP shifts
  (VP1).
- **An older film.json still renders:** yes (P4).

### What remains

#### VP1 · must · render · the encoded holds pulse at every keyframe

**Where:** `films-next/render.cjs`, the master and WhatsApp encodes. This is the render owner's file; the picture fix
may touch only the poster line.

**Problem:** the source holds are bit-still, but CRF with mbtree re-codes a still picture differently at each keyframe
(-g 60).
- Measurements are under P5 above.
- Turning off mbtree, or setting qcomp to 1, did not help. The fixer also tried ipratio 1 and no maxrate.

**Fix:**
1. Encode at constant QP: the master at `-qp 18` and the WhatsApp copy at `-qp 23`, with no -crf and no maxrate.
2. Force keyframes, keeping `-g 60` after each one:
   - frame 0;
   - each scene's settle frame (`t0 + settled` from `window.SCENES`, minus half a frame, e.g. 7.3167 for frame 220; a
     time on the frame itself can land one frame late).

**Tested** on both ranges:
- every keyframe inside a hold: 0.00 / ≤ 0.05;
- the end's last GOP: 0.00 / 0.00 (it was 0.31 / 0.64);
- quality: WhatsApp mean PSNR 44.56 dB against 44.94 dB, with the worst frame better (43.76 against 42.05 dB);
- size for 16 s: master 6.13 MB against 6.68 MB; WhatsApp 0.93 MB against 1.40 MB.

**What remains after the fix:**
- One step at the settle frame itself, as the last line lands: WhatsApp 0.25 / 0.59 in Haldi and 0.16 / 0.46 in the
  close; master 0.12 / 0.28.
- Setting ipratio to 1 as well makes that step worse (0.29 / 0.64), and adds 0.01 / 0.19 at later keyframes.

**Also:**
- Keep the 16 MB check. A busy design at QP 23 can grow, so fall back to the brief's two-pass bitrate when it does.
- Then re-run film-frames on the main film and the cut, and measure every keyframe inside a hold (kf.cjs).

#### VP2 · must · make-film + art director · suites now run over 65 s

**Where:** `films-next/make-film.cjs`, the card bars (`barsFor(tin + hold + TRANS, 2)`). This needs a central decision.

**Problem:** at slow tempos, P2's arrivals in seconds plus the 6 s function-card hold cross a bar line, so whole bars
are added.
- At 84 bpm, a 2.35–2.47 s arrival plus 6 s plus the transition needs 3.2–3.3 bars, and gets 4.
- 05 and 09 go from 63 s to 74.4 s, with function-card stills of 7.8–8.2 s against the 6 s cap. 07 also grows
  (67.6 → 72.2 s).
- Only 01 and 10 of the seven complete suites are inside 45–65 s.
- make-film never checks the film's length.

**Fix:**
1. Decide before films-next replaces films/. 04, 06 and 07 were already over, so one rule may not fit every suite.
   For example, a suite's function card could take one bar fewer whenever its still stays at least 4.5 s. That
   replays as:
   - 05 and 09: back to 63.0 s;
   - 06: 60.3 s;
   - 07: 65.3 s;
   - 04: 66.2 s. At 76 bpm, every function card at 3 bars (stills 5.4–6.5 s) and the wedding at 4 still make 20 bars,
     66.2 s. So 04 also needs a faster tempo, half-bar scenes, or a shorter wedding hold.
   A 5 s floor is not enough: it leaves 05 at 65.9 s and 06 at 68.5 s.
2. Then make make-film warn when the film is outside brief 6.3's range for its kind:
   - single with an engagement card: 25–35 s;
   - single with a save-the-date: 20–30 s;
   - suite: 45–65 s.

#### VP3 · should · S01 + make-film · the pilot's wedding still is 5.13 s against 8 s, with no warning

**Where:** `designs/01-rajwada-dusk/design.json` (`film.bars.wedding`) and `films-next/make-film.cjs` (the warnings).

**Problem:**
- The four wedding bars now carry 3.99 s of arrivals, which leaves 5.13 s of still. That is the shortest hold in the
  film; it was 6.88 s on the live engine.
- make-film warns only below 4 s.
- Brief 6.1 says the main card holds up to 8 s, "measured on the pilot", which is untrue for the pilot until this is
  fixed.

**Fix:**
- Set `film.bars.wedding` to 5: the still becomes 7.61 s and the film 64.86 s, inside 45–65 s. Six bars would give
  67.35 s.
- Make make-film warn whenever a scene's still is shorter than its hold rule minus barsFor's 0.08-bar tolerance. Name
  the scene and the shortfall.

#### VP4 · should · designs 11 and 15 · bar overrides written for the old pacing

**Where:** `designs/11-shagun-thaal/design.json` and `designs/15-two-scripts/design.json` (`film.bars`). These are
designer files, outside the engine.

**Problem:**
- D15's engagement and wedding stills are 3.9 s and 3.8 s, under the brief's 4 s floor; its rule asks 6 s and 8 s.
- D11's wedding still is 5.18 s against 8 s.
- Both keep `"open": 3`, which now holds the still poster for 6.2 s (D11) and 7.3 s (D15).

**Fix:**
- D11: set open to 2 and the wedding to 5. The wedding still becomes 7.49 s; the film stays 33 s.
- D15: set open to 2, the engagement to 4 and the wedding to 4. The stills become 6.63 s and 6.53 s; the film becomes
  35.7 s, which is 0.7 s over 25–35 s. The art director decides.

#### VP5 · could · engine · the 0.55 step crosses group boundaries

**Where:** `films-next/_engine/invite.js`, `planScene` (`at = t + Math.max(step, P.group_gap)`).

**Problem:**
- Read literally, P2 gives 0.55 × duration after a names line, and 0.35 s between groups.
- The code also uses 0.55 × duration (0.495 s) at a group boundary. It adds 0.145 s at each such boundary.
- This is the fixer's open question 2.

**Fix:** the art director decides. If the literal reading stands, use `group_gap` at a group boundary, and
0.55 × duration only inside a group.

#### VP6 · could · documents · two small doc gaps

**Where:** `research/brief.md` 6.1, 6.2 and §5.

**Problem:**
- Brief 6.2's "Pilot S01 (measured)" cells still read 63.0 s, 34.5 MB, 4.4 Mbps and 9.1 MB, 1.15 Mbps. The r1 render
  measures 62.4 s, 25.1 MB, 3.22 Mbps and 6.29 MB, 0.81 Mbps. Those figures will move again with VP1.
- Brief 6.1's "frame 0 is the composed poster with names and date" leaves out the invocation and the venue.
- Five art-direction "Film:" lines in §5 still say "parallax 0" (lines 904, 920, 938, 965 and 991). This is harmless,
  since make-film ignores the setting, but stale.

**Fix:** add these as doc_updates once VP1's render has run.

#### VP7 · could · engine · the window's first frame has no rim

**Where:** `films-next/_engine/invite.js`, `transition()`.

**Problem:** on frame 1 of a wipe, the 8 px window's content shows at rim alpha 0.04 (an 8×14 px area). On the merlot
and navy cards it is a dark speck for one frame. This is the fixer's open question 4.

**Fix:** fade the incoming card inside the window by the same `clamp(p · transLen / 0.1)` as the rim.

#### VP8 · could · make-film · a cut's film.json says name_reveal "main"

**Where:** `films-next/make-film.cjs`, the cut branch.

**Problem:** the cut has no reveal, because it has no main scene, but its film.json reads `"main"`.

**Fix:** write `"none"` for a cut.

#### VP9 · could · make-film · cuts run up to 16.3 s

**Where:** `films-next/make-film.cjs`, the cut's close bars.

**Problem:**
- The close is timed as a fresh hold (`barsFor(hold, 2)`), but the open's still runs straight into it.
- S01's cut holds 13.0 s of still for an 8 s rule and runs 15.4 s. The cuts across the designs run 12.2–16.3 s,
  against 10–15 s.
- The formula is unchanged from the live make-film.

**Fix:**
- Count the open's remaining still and the 3 s tail toward the hold.
- Give the close only what is still missing, at least 2 bars. S01's cut becomes 12.9 s, with a 10.5 s still.

### The fixer's open questions

1. **The S01 wedding:** add the fifth bar (VP3).
2. **The 0.55 step across groups:** this is the art director's call (VP5).
3. **The gap between the date and the venue on the poster:** this is what P4 asks for. The divider and the time
   arrive in the wedding's own scene. I would accept it.
4. **The rimless first frame:** VP7.
5. **The keyframe pulse:** it is not an encoder floor. VP1 removes it inside every hold.
6. **The extensions:**
   - The cross-fade without its 1.04 push agrees with P5: I checked this in the code.
   - The ink-mapped wipe: I checked this in the plan.
   - The right-to-left reveal: I did not re-test it.

## Round 2: picture verifier, 7 December 2026

This is an adversarial verify pass on round 2 of the picture fixes staged in `films-next/`: decisions P1–P8, the
fixer's answers to round 1's VP1–VP9 (`engine-fix-picture.md`, round 2), and the whole-card open added for D18.

**What I touched.** Nothing in the project: no edits, renders or commits. This section is my only write.
- Every frame I read came straight from the staged engine, from my scratch folder. Variants of film.json were served
  to the page, never written. Live film folders were mounted read-only, so the staged engine played their old
  film.json.
- I measured the render step's files as they stand: `films-next/01-rajwada-dusk/out/` (7 Dec 03:37–03:40) and
  `films-next/01-rajwada-dusk-wedding/out/` (03:42).
- Each browser run took the render slot (`tools/slot.cjs`) and ran under `nice -n 15`, one at a time.

**Method.**
- Lossless frames and a hash of every frame of every hold, read back from the canvas after `window.seek(t)`, with
  `window.SCENES` and `window.keyframes(30)`.
- Both encodes of the main film and the cut, decoded in full. Every step was measured with film-frames' own measure
  (90×160 cubic low-pass in grey: the mean, and the worst 10×10 tile) and in raw RGB, against ffprobe's I-frames.
- Pixel arrivals: for each line, the share of its final difference from the blank card that is on screen inside its
  ink box, frame by frame, giving the 10%, 50% and 95% times.
- make-film's `planFilm` replayed on all 20 designs and the five save-the-date cuts, using the live card exports and
  each design.json as it stood at 04:20–04:30 UTC. 02, 08 and others were mid fix-round, so the replay is a snapshot.
- The reading order of all 70 exported cards, and frame 0 of all 25 films, from the staged `readCard` and
  `planScene`.
- My tools (scratch; may be cleared) are in
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/vp2/`: lib.cjs, holds.cjs,
  encscan.cjs, holdstats.py, grab.cjs, plan.cjs, arrive.cjs, order.cjs, poster.cjs, replay.cjs, replay-var.cjs,
  inkgap.cjs and wipe.py.

### Verdict

**Pass.** P1–P8 are met in the source and in both encodes. Round 1's two musts are fixed:
- **VP1:** inside every hold, every frame step now measures at most 0.005 / 0.13 on the WhatsApp copy and 0.004 / 0.05
  on the master. The limits are 0.1 / 0.5. Round 1 failed 13 of 21 keyframes.
- **VP2:** S01 runs 64.87 s, inside 45–65 s. make-film fits each film to its range and warns when it cannot.

VP3–VP9 are fixed, or declined with a reason and a make-film warning. Nothing broke:
- frame 0 is right on all 25 films;
- no line arrives during a wipe, after its hold has begun, or never;
- every film ends on a held frame;
- four older film.json files still play.

What remains:
- decisions on lengths and holds for the art director and the designers (VP2, VP3, VP4);
- a make-film change for slow cuts (VP9);
- one render.cjs hardening (VP10);
- three coulds (VP11–VP13).

The art director's calls:
- **VP3:** S01's wedding holds 7.61 s against 8 s. Whole bars at 97 bpm cannot give 8 s inside 65 s.
- **VP2:** 03 and 04 run 0.87 s over their range and 13 runs 1.87 s over. To stay in range, the length rule now
  holds 18 function cards under their 6 s rule (5.0–5.7 s). (08 was over too, until its finisher set the wedding to
  3 bars during this pass.)
- **VP9:** three save-the-date cuts run 15.6–16.3 s. make-film's 2 + 2 bar minimum sets that, and design.json has no
  lever for it.

### Decision by decision

| Decision | Verdict |
|---|---|
| P1 one ink reveal on the names | pass |
| P2 arrivals in seconds | pass (S01's wedding hold is 0.39 s short, warned: VP3) |
| P3 reading order by ink top | pass |
| P4 the open is the poster | pass |
| P5 the camera never moves | pass, in the source and both encodes |
| P6 one grain tile per scene | pass, in the source and both encodes |
| P7 the window opens from a sliver | pass |
| P8 headers and doc_updates | pass |

**P1, pass.**
- In `window.SCENES`, `reveal` is true only for the wedding (scene 4).
- The ink is on the bride and the groom, 1.2 s each. Pixels: Ananya reaches 10/50/95% at 1.525/1.765/2.041 s into the
  scene, and Vihaan at 2.276/2.477/2.797 s. "with", the function cards' names and the close's names fade.
- The variants, served as film.json:
  - `name_reveal: "close"` moves the reveal to the close (settled 2.44 s, keyframe 1778); the wedding settles at
    3.66 s.
  - `"none"` has no reveal.
- The cut's film.json says `"none"`, and its `SCENES` have no reveal.
- No design sets `shimmer`. In the code, the shimmer runs only inside `inkReveal`.
- Note: the names keep a 2.5% scale settle inside the reveal (`z = lerp(1.025, 1, outCubic(p))`). It belongs to the
  line's arrival and ends when the line lands. The card does not move.

**P2, pass.**
- `PACE` matches the decision.
- make-film's text-in equals `SCENES.settled` for all seven scenes: 0, 2.32, 2.32, 2.44, 3.99, 2.44 and 1.965 s.
- Pixel arrivals follow the plan. Times are 10/50/95%, in seconds into the scene:

| Line | Plan start | Arrives |
|---|---|---|
| Haldi names | 0.20 | 0.236 / 0.343 / 0.585 |
| Haldi title | 0.55 | 0.563 / 0.627 / 0.849 |
| Haldi dress (last line) | 1.62 | 1.634 / 1.693 / 1.917 |
| wedding venue (last line) | 3.29 | 3.303 / 3.364 / 3.585 |
| close Ananya | 0.30 | 0.312 / 0.392 / 0.680 |
| close date | 1.265 | 1.279 / 1.341 / 1.557 |

- Half the change is on screen at about a tenth of the duration. That is the cubic-bezier(0.16, 1, 0.3, 1)
  (ease(0.10) ≈ 0.5); a linear fade would reach it at half the duration.
- Haldi's last pixel change is at 2.252 s, and its keyframe falls at 2.2515 s.
- Group gaps:
  - Haldi's title now starts at 0.55 s (VP5).
  - The 0.66 s step after an ink reveal crosses into the next group only on designs 10 and 16 (names, then the date).
- Holds of still, complete text (make-film):
  - function cards 6.68–6.80 s, against a 6 s rule;
  - wedding 7.61 s, against 8 s, warned (VP3);
  - close 5.98 s.

  In frames, from each keyframe to the wipe: 207, 207, 203, 231 and 204.

**P3, pass.**
- On the 70 exported cards, 11 orders differ from the live engine's. Each one is a correction by ink:
  - 08: "with" (ink top 761) now comes before Keshav (829);
  - 09, five cards: the divider (1166) now comes before the date (1187);
  - 14, both cards: "with Phanindra" is one row, read left to right;
  - 15: the parents' two columns read left (x 90) then right (x 564);
  - 19, both films: JUNE 2027 (609), SUNDAY (693), then 13 (774).
- A later group sits above an earlier one only on 06, 13, 16 and 17, where the designer's `data-group` puts it, as
  in the live engine.

**P4, pass.**
- S01's frame 0, compared with the blank wedding card on the same grain tile, differs only in four bands:

  | Line | y (px) | x (px) |
  |---|---|---|
  | invocation | 520–551 | 425–662 |
  | Ananya with Vihaan | 757–1075 | 323–765 |
  | date | 1250–1284 | 240–835 |
  | venue | 1446–1486 | 326–753 |

  - So everything is inside x 72–1008, and the names and the date are inside y 600–1300.
  - Frames 0, 1 and 125 are identical. The open is 2 bars.
- poster.jpg is frame 0: it differs from the lossless frame by 2.7 levels on average, which is JPEG loss.
- The main film's and the cut's poster.jpg are byte-identical (same md5).
- The cut shows the same poster at frame 0. The rest arrives in reading order and is complete by 2.36 s:

  | Line | Starts (s) |
  |---|---|
  | hosts | 0.60 |
  | the two invitation lines | 0.72 and 0.84 |
  | parents | 1.19 |
  | divider | 1.54 |
  | time | 1.66 |

- Frame 0 of all 25 films (from the plan's ink boxes):
  - every poster has the names, the date and the venue;
  - every card that has an invocation shows it at frame 0;
  - everything is inside x 72–1008, and the names and the date are inside y 600–1300 on every film.

**P5, pass.**
- invite.js has no zoom, drift or parallax (`style.parallax` is no longer read). Every layer is drawn at 0, 0, W, H.
- Source: every hold is one image from its keyframe to the next wipe. The keyframes are 0, 216, 513, 813, 1157, 1481
  and 1764; the holds are 126, 207, 207, 203, 231, 204 and 182 frames. In the cut, one image runs from frame 69 to
  the end (318 frames).
- In the encodes (largest step and drift inside each hold; the limits are 0.1 / 0.5):

  | File | Main film | Cut |
  |---|---|---|
  | WhatsApp | ≤ 0.005 / 0.13 (Mehendi; the others ≤ 0.06) | ≤ 0.005 / 0.05 |
  | Master | ≤ 0.004 / 0.05 | ≤ 0.002 / 0.03 |

  Each forced keyframe is an I-frame in both files.

**P6, pass.**
- The grain is drawn inside `drawCard`, with tile = scene index mod 4. The cut's close keeps the open's tile.
- The bit-still holds above, and the cut's single image across the open and the close, show it.

**P7, pass.** I measured the first frames of the arch wipe into the Reception, lossless from the engine (the wipe
starts at 46.2373 s; frame 1387 is the last held frame):

| Frame | p | Changed area | Content opacity (max) | Largest change |
|---|---|---|---|---|
| 1388 | 0.038 | 18 × 28 px | 0.37 | 80 levels |
| 1389 | 0.081 | 18 × 29 px | 0.60 | 131 |
| 1390 | 0.124 | 18 × 31 px | 0.95 | 198 |
| 1391 | 0.167 | 20 × 34 px | 1.00 | 210 |
| 1394 | 0.297 | 34 × 58 px | 1.00 | 214 |
| 1400 | 0.555 | 234 × 409 px | 1.00 | 217 |

- The formula's window is 8.2 px wide at frame 1388; the 18 px mark is the window and its rim.
- The opacity follows `opening` = 0.29, 0.63, 0.96, 1. The first frame is a faint, rimmed sliver, no longer a dark
  speck.
- The window spans the screen's width by frame 1405 and covers the whole screen by 1409. The Reception is alone on
  screen at 1411 (47.033 s); its bar line is at 47.0103 s, so the length and the landing are kept.
- The mandala (film.json variant) opens as an 18 × 18 px mark (a 4 px radius and its rim), then 24, 38, 70 and
  122 px, with opacity 0.37, 0.63, 0.99 and 1.

**P8, pass.**
- The headers of invite.js, make-film.cjs and render.cjs describe the code as it is.
- `doc_updates2.py`: all 31 updates apply to today's files (brief 24, PRODUCTION 3, STUDIO 4). Each old text occurs
  once, and they also apply one after another.
- I checked their figures against the renders:
  - the master is 22,631,448 bytes at 2.79 Mbps, and the WhatsApp copy 4,630,365 bytes at 0.57 Mbps, both
    64.866667 s;
  - the cut is 4.92 MB and 0.95 MB;
  - the encodes are at QP 18 and 23.
- And against the code: particles default to none on every scene; vignette defaults to 0; parallax is unread; the
  reveal runs right to left on Arabic-script names.
- One wording gap (could, folded into VP12): STUDIO's new poster paragraph says the hosts, invitation lines, parents
  and time arrive "in the wedding card's own scene". For a single shown once (D18, `"order": []`), they arrive in
  the open.

### Round 1's items

| Item | Round 2 |
|---|---|
| VP1 · must · the encoded holds pulse | **fixed** (P5). One step remains where the last line lands, at the keyframe: WhatsApp 0.17–0.29 / 0.55–0.70, master 0.09–0.13 / 0.28–0.33. It is outside the hold and coincides with the line's last move. At 2× the two frames look the same (VP11). |
| VP2 · must · suites over 65 s | **fixed in make-film**. 03, 04 and 13 are still over (below), and make-film warns: VP2 stays as a should for the art director. |
| VP3 · should · S01's wedding hold | **improved, not met:** 5 bars, 5.13 s → 7.61 s, warned. 6 bars give 10.08 s but run the film to 67.33 s. Stays a should (art director). |
| VP4 · should · designers' bars | **declined** (designer files). The warnings now name every case; VP4 stays a should (designers). |
| VP5 · could · the 0.55 step across groups | **fixed:** 0.35 s at a group boundary. The 0.66 s exception after an ink reveal applies on 10 and 16 only; I accept it. |
| VP6 · could · documents | **fixed** as doc_updates (P8) |
| VP7 · could · rimless first frame | **fixed** (P7) |
| VP8 · could · the cut's name_reveal | **fixed:** "none" |
| VP9 · could · cut length | **fixed for S01** (12.9 s, 2 + 2 bars, 10.54 s still). 17, 18 and 20's cuts are still over 15 s: now a should. |

### The rest of the checklist

- **Frame 0:** pass on all 25 films (P4).
- **Lines arriving during a transition, after the hold has begun, or never:** none.
  - A scene's first line starts 0.2 s after its incoming wipe has finished (0.3 s in the close, 0.6 s into a
    whole-card open). During a wipe the incoming card shows only its art.
  - In every scene that ends in a wipe, on every film in the replay, the last line has arrived 3.14 s or more before
    the wipe starts. The shortest gap is 14's wedding, under its designer's bars. A cut's open runs into its close
    with no wipe.
  - No line lands after `still`.
  - Every line arrives somewhere: in the poster, in the main card's own scene, or in a whole-card open (the cuts,
    and D18).
- **Reading order:** pass (P3).
- **Each card's details held long enough:**
  - On S01, every card except the wedding (VP3).
  - Across the slate, the shortened function cards (VP2) and the designers' bars (VP4).
- **Film length against brief 6.3:** S01 is 64.87 s, inside. The replay (bars "set" come from design.json; "made"
  means make-film shortened a card for the length):

| Film | bpm | Length (s) | Range | Holds short of their rule (still / rule, s) |
|---|---|---|---|---|
| 01 | 97 | 64.87 | 45–65 | wedding 7.61 / 8 (set) |
| 02 | 80 | 63.00 | 45–65 | wedding 4.35 / 8 (set) |
| 03 | 84 | **65.87** | 45–65 | Mehendi and Haldi 5.71, Sangeet 5.59 / 6 (made) |
| 04 | 84 | **65.87** | 45–65 | Haldi, Mehendi and Sangeet 5.60 / 6 (made) |
| 05 | 84 | 63.00 | 45–65 | four function cards 5.01–5.36 / 6 (made) |
| 06 | 88 | 57.57 | 45–65 | four function cards 4.75–5.10 / 6, wedding 6.61 / 8 (set) |
| 07 | 104 | 60.70 | 45–65 | wedding 4.52 / 8 (set) |
| 08 | 80 | 66.00, then 63.00 | 45–65 | first: four function cards 5.55–5.67 (made); after its finisher set the wedding to 3 bars: wedding 4.11 / 8 (set), three function cards 5.55–5.67 (made) |
| 09 | 84 | 63.00 | 45–65 | four function cards 5.36–5.48 / 6 (made) |
| 10 | 78 | 61.47 | 45–65 | wedding 5.35 / 8 (set) |
| 11 | 104 | 33.00 | 25–35 | wedding 5.30 / 8 (set); the poster holds 6.2 s on 3 bars (set) |
| 12 | 84 | 34.43 | 25–35 | engagement 5.13 / 6, wedding 4.23 / 8 (set); poster 7.68 s |
| 13 | 78 | **36.87** | 25–35 | engagement 4.91 / 6, wedding 4.77 / 8 (set); poster 8.33 s |
| 14 | 92 | 34.33 | 25–35 | wedding **3.14** / 8 (set), engagement 5.58 / 6 (made); poster 7.01 s |
| 15 | 88 | 33.00 | 25–35 | engagement 4.04 / 6, wedding 6.53 / 8 (set) |
| 16 | 84 | 28.73 | 20–30 | none |
| 16 cut | 84 | 14.43 | 10–15 | none |
| 17 | 72 | 26.33 | 20–30 | wedding 5.89 / 8 (set) |
| 17 cut | 72 | **16.33** | 10–15 | none (14.33 s still) |
| 18 | 76 | 25.13 | 20–30 | none (whole-card open, 12.18 s still) |
| 18 cut | 76 | **15.63** | 10–15 | none |
| 19 | 104 | 26.10 | 20–30 | none; poster 6.2 s on 3 bars (set) |
| 19 cut | 104 | 12.23 | 10–15 | none |
| 20 | 72 | 29.67 | 20–30 | wedding 5.11 / 8 (set); poster 9.1 s |
| 20 cut | 72 | **16.33** | 10–15 | none |

  The table differs from the fixer's 02:20 snapshot where design.json files have changed since (02, 03 and 08). The
  replay predicts the staged make-film's lengths and bars, and make-film prints each warning and note above.
- **The one-card cut:** pass (P4, P5, VP9). It is 12.9 s and has no reveal; the poster is the main film's; it is held
  as one image from frame 69 to the end.
- **The end:** held.
  - In the main film, frames 1764–1945 (6.07 s, through the ring-out) are one image. Every step there in both encodes
    measures 0.00 / ≤ 0.04.
  - In the cut, frames 69–386 are one image.
- **An older film.json still renders:** yes, on four files the live make-film wrote (no `pace` or `name_reveal`).
  Each one loads with no page errors and holds each scene as one image from its keyframe:
  - `01-rajwada-dusk-sound`: keyframes 0, 290, 587, 888, 1231, 1481 and 1764. Its WhatsApp encode measures
    ≤ 0.005 / 0.13 inside its holds.
  - The live `films/05-bidri-inlay`, which has dark paper, `parallax` 0 and Urdu lines that fade: holds of 231, 163,
    163, 159, 222, 153 and 223 frames, with the reveal on the wedding.
  - The live `films/19-calendar-leaf-save-the-date`, a cut: one image from frame 40 to the end (327 frames).
  - The live `films/18-godhuli-bela`, with no `open_full`: it opens on the whole card by default (open question 8).
- **The render step's notes:**
  - The cut's close hold, at a worst tile of 0.05, is inside its limit.
  - The transitions sheet samples only 25% and 50% of each wipe, so I measured the first frames directly (P7).
  - The true-peak notes belong to the sound round.
  - The stale stills are VP12.

### What remains

#### VP2 · should · art director (designs 03, 04, 13) · three films over their range; the length rule's trade

**Where:** `films-next/make-film.cjs` (the length rule, `FLOOR` 4.5 s); `designs/03-lal-mejhe`, `04-nanis-phulkari`
and `13-paithani-shot-silk` design.json.

**Problem:** the rule works as written, but it trades one brief rule against another.
- To fit the range, it holds 18 function cards at 5.01–5.71 s against their 6 s rule: three each in 03, 04 and 08,
  four each in 05 and 09, and 14's engagement. make-film prints these as notes, not warnings.
- 03 and 04 still run 65.87 s.
  - Every function card is at the floor: one bar fewer would leave 03's Reception 4.39 s.
  - The wedding is never shortened, and it holds 9.52 s.
- 13 runs 36.87 s against 35 s, because its designer's bars are set.
- 08 ran 66.0 s until its finisher set the wedding to 3 bars during this pass. It is now 63.0 s, but the wedding holds
  4.11 s against 8 s (VP4).

**Fix:** the art director rules on two things.
1. Whether a function card may hold 4.5–6 s so that a suite fits 65 s. If yes, record it in brief 6.3. If no, make
   the shortenings warnings, and let the film run over.
2. For 03 and 04, either accept 0.87 s over or set bpm 88 in their design.json.
   - Replayed at 88 bpm, both run 63.0 s.
   - Their function cards then hold 5.24–5.36 s, and the wedding 8.91 s.
   - The music round must agree to the tempo.
   - For 13, open 3 → 2 bars (make-film already says 2 are enough) gives 33.8 s.

#### VP3 · should · art director (S01 design.json) · the pilot's wedding holds 7.61 s against 8 s

**Where:** `designs/01-rajwada-dusk/design.json`, `film.bars.wedding` 5.

**Problem:**
- 5 bars leave 7.61 s of still, complete text, warned (0.39 s short).
- 6 bars give 10.08 s, but the film runs 67.33 s.
- No bpm gives both 8 s and 65 s with these bars:
  - 25 bars and the ring-out fit 65 s only at 96.8 bpm or faster;
  - the wedding's 5 bars reach 8 s only at 93.8 bpm or slower.

**Fix:** the art director accepts 7.61 s for the pilot or picks the trade.
- The brief 6.1 doc_update already records the 7.6 s and the warning, so accepting needs no change.
- The trade: 6 bars and 67.3 s, or a slower bpm with 3-bar function cards. At 82 bpm with only the wedding's bars
  set, make-film gives 64.47 s, a 9.74 s wedding and function cards of 5.44–5.56 s. That is VP2's question again.

#### VP4 · should · designers · bars set in design.json leave short holds

**Where:** the `film.bars` of designs 02, 06, 07, 08, 10, 11, 12, 13, 14, 15, 17 and 20.

**Problem:** make-film keeps bars a designer sets and warns.
- The main card's still, against its 8 s rule:

  | Design | Wedding still (s) |
  |---|---|
  | 14 | **3.14** |
  | 08 | 4.11 (set during this pass) |
  | 12 | 4.23 |
  | 02 | 4.35 |
  | 07 | 4.52 |
  | 13 | 4.77 |
  | 20 | 5.11 |
  | 11 | 5.30 |
  | 10 | 5.35 |
  | 17 | 5.89 |
  | 15 | 6.53 |
  | 06 | 6.61 |

- Function cards held 4.04–5.13 s by the designer's bars: 15's engagement, 06's four cards, 13's and 12's
  engagements.
- 11, 12, 13, 14, 19 and 20 set the open to 3 bars. That holds the still poster 6.2–9.1 s, where make-film's 2 bars
  give 3.9–5.8 s.
- 02 and 08 now set the wedding to 3 bars. Each suite then runs 63.0 s, but the card the length rule protects holds
  only 4.1–4.4 s.

**Fix:**
- Each designer deletes `bars` (or the entries the warnings name) and re-runs `make-film.cjs <design> --contact-only`.
- Where the film then runs over its range (14 replays 36.9 s with its wedding bars removed and the open at 2), the
  art director decides between the wedding's 8 s and the range, together with VP2.

#### VP9 · should · make-film · three save-the-date cuts run over 15 s

**Where:** `films-next/make-film.cjs`, the cut branch of `planFilm`.

**Problem:**
- The cut's open and close are each at least 2 bars, and the 3 s ring-out follows. At 72–76 bpm that alone is
  15.6–16.3 s, against brief 6.2's 10–15 s:
  - 17's cut runs 16.33 s with 14.33 s of still, against a hold of 8 s at most;
  - 18's runs 15.63 s;
  - 20's runs 16.33 s.
- A cut ignores design.json's bars, so a designer's only lever is the bpm, which is also the main film's.

**Fix:**
- Let a cut be 3 bars in all when the hold is already met: the close at least 1 bar, or the open 1 bar when its
  arrivals and 1 s fit. That gives 13.0, 12.5 and 13.0 s, with 11.0, 10.7 and 11.3 s of still.
- First confirm with the sound owner that score.py cadences in a 1-bar close. If it cannot, record the over-run in
  brief 6.3 as the floor of a slow cut.

#### VP10 · should · render · the two-pass fallback brings the hold pulse back

**Where:** `films-next/render.cjs`, the 16 MB check (the render owner's file).

**Problem:** a WhatsApp copy over 16 MB is re-encoded two-pass at a bitrate. The fixer measured every keyframe inside
a hold on that path at 0.11–0.21 / 0.27–0.57, over P5's 0.1 / 0.5. S01's copy is 4.6 MB, so this happens only on a
design busy enough to pass 16 MB.

**Fix:** before falling back to two-pass, re-encode at a higher constant QP: 26, then 29, with the same forced
keyframes. Keep two-pass only as the last step. Then measure every keyframe inside a hold on that path.

#### VP11 · could · engine · the last line's switch to its final image

**Where:** `films-next/_engine/invite.js`, `fadeUp` and `stillAt`.

**Problem:** where each scene's last line lands (the keyframe), the frame changes by up to 12–14 levels on 2.3–2.8k px
of that line's edges, two frames after its visible motion ends.
- Haldi: frame 215 → 216 changes 2,332 px by up to 12 levels; frame 215 repeats frame 214.
- The fixer traced it to Chromium's smoothing at a 0.006 px offset. The landing rule allows 1/256 px.
- At 2× the two frames look the same. The encodes' step at that keyframe (VP1) is mostly the I-frame re-coding the
  card.

**Fix (optional):** in `fadeUp`, round the rise to whole pixels once less than 0.5 px is left. The last frames before
the landing are then drawn through the same path as the final image, and the switch changes under one level.

#### VP12 · could · films-next and docs · stale stills, and one wording gap

**Where:** `films-next/01-rajwada-dusk/out/stills/` and `films-next/01-rajwada-dusk-sound/out/contact.png`; and the
STUDIO.md doc_update.

**Problem:**
- `out/stills/` (00:36–01:47) still holds round 1's frames, t0.00–t43.73, beside round 2's films (03:40). The sound
  folder's contact.png is from 6 Dec 21:01, but its films are from 03:02. A reviewer can mistake them for this
  round's.
- STUDIO's poster paragraph says the rest of the card arrives "in the wedding card's own scene", which is not so for a
  single shown once (D18).

**Fix:**
- Delete the stale stills, or regenerate them with the next render.
- Add to the STUDIO update: "(or, when the film shows the card once, in the open)".

#### VP13 · could · process · render.cjs encode lines changed by the picture fix

**Where:** `films-next/render.cjs`, its first six header lines and the two encodes plus the two-pass fallback. The
picture area owns only the poster line there; the fixer flagged this as open question 7.

**Problem:** the changes are right, but the render owner has not reviewed them.

**Fix:** the render owner reviews and signs off the encode lines (QP, `-force_key_frames` from `window.keyframes`)
before films-next is promoted.

### The fixer's open questions (round 2)

1. **The length rule:** the mechanism is sound and predictable. Whether 4.5 s may stand in for a 6 s hold is VP2.
2. **The two-pass pulse:** VP10.
3. **S01's wedding at 7.61 s:** VP3.
4. **Films and cuts over range:** VP2 and VP9.
5. **Designers' bars:** VP4.
6. **The 0.66 s after an ink reveal across a group:** it applies on 10 and 16 only (names, then the date), and keeps
   the date from starting while the names are still being written. I accept it.
7. **render.cjs:** VP13.
8. **D18's whole-card open:** the replay gives 25.13 s, an open of 5 bars with 12.18 s still, and no reveal (its
   names are in the poster). The engine defaults `open_full` when the timeline has no scene for the main card.
   - I played the live `films/18-godhuli-bela/film.json`, which has no `open_full`, on the staged engine:
     - the whole card arrives by 2.71 s;
     - the keyframes are 0, 81 and 512;
     - frames 81–446 are one image (12.2 s), and so are frames 512–752;
     - there is no reveal and no page error.

     These match the fixer's figures.
   - Whether the close should carry the names and the date through the fade is a design choice for the art
     director. Nothing is broken today.
