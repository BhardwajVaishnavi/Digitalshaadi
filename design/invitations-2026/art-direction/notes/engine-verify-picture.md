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
