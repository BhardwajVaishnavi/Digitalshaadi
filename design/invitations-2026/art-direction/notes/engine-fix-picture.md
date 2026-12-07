# Engine fix: the picture

The shared film engine's picture, fixed once for all 20 designs in the staging copy
`design/invitations-2026/films-next/` (git-excluded; the live `films/` is replaced from it once the fixes are
verified). The sound is fixed separately, in `films-next/_music/` and the rest of `render.cjs`. The decisions
(P1–P8) answer `S01-engine-findings.md` (F1, F2, F4, F6, F7, F8, F10, FX1); round 2 answers
`engine-verify-picture.md` (VP1–VP9). The pilot, S01 Rajwada Dusk, is the test film: `films-next/01-rajwada-dusk/`,
written by make-film.

Files changed in this area:

- `films-next/_engine/invite.js`: the text plan (new, exported), the drawing, the transitions, the header; in round 2
  also each line's landing (`still`), `window.keyframes`, and the whole-card open when the main card has no scene of
  its own.
- `films-next/make-film.cjs`: timing from the engine's plan, film.json, warnings, the header and film-block docs; in
  round 2 also the length rule, the cut's timing, the hold warnings and the whole-card open for `"order": []`.
- `films-next/render.cjs`: the poster's time (round 1). In round 2 also its encode settings for VP1: the header's
  first six lines, the keyframe list and the x264 options of the master and the WhatsApp copy. That is outside the
  poster line this area owns; the render owner should review it (round 2, open question 7).
- `designs/01-rajwada-dusk/design.json`: the film block: `bars.open` 3 → 2 (round 1); `bars.wedding` 4 → 5 and
  `parallax` removed (round 2).

## Round 1 (6 December 2026)

All eight decisions are done; none declined. Measurements below come from the staged S01 film unless a test says
otherwise. "Probe" means every frame (1/30 s apart) seeked straight from the engine in Chromium and read losslessly
from the canvas: each line's 10%, 50% and 95% points (of its final difference from the blank card, inside its ink),
and a hash of every frame of every hold.

### P1 (F1): one special name treatment per film

Asked: the ink reveal only on the couple's names (names, bride, groom), in one scene: the main card's own scene by
default; `film.name_reveal` "close" or "none" moves it or drops it; everything else fades up (function cards' names
lines and titles, the close's names); a one-card cut has none; the reveal lasts 1.2 s; `shimmer` follows that reveal
only.

Done:
- invite.js `planScene()` gives a line the `ink` treatment only when its scene carries the reveal and its role is
  names, bride or groom. Every other line fades up: a names line in 0.9 s, a title or any other line in 0.7 s.
- `run()` picks the one scene (`revealAt`): the main card's own card scene (`film.open_card`) by default, the close
  with `style.name_reveal: "close"`, no scene with `"none"`. A one-card cut has no such scene (its open is the poster,
  its close the held card), so it has no reveal.
- `PACE.reveal` = 1.2 s. `style.shimmer` is drawn only inside `inkReveal()`, so it follows that one reveal. The plan
  counts the shimmer's 1.4 s in the scene's text-in, so the hold starts after it.
- make-film reads design.json `film.name_reveal` (`main` | `close` | `none`; the main card's own name, such as
  "wedding", also means `main`; anything else warns and falls back to `main`). It writes `style.name_reveal`, times
  the reveal's scene with the 1.2 s, and warns when `shimmer` is set but the film has no reveal. The make-film header
  documents the key.

Measured:
- S01 (default): the reveal runs only in the wedding scene (`window.SCENES[].reveal` is true there alone): Ananya
  1.14 + 1.2 s, Vihaan 1.92 + 1.2 s into the scene. Before, twelve lines in six scenes inked in.
- The function cards' names lines and titles fade (Haldi: names line 10/50/95% at 0.21/0.29/0.58 s, title at
  0.70/0.77/0.99 s). The close's names fade (Ananya 0.32/0.39/0.73 s).
- `name_reveal: "close"` (staged film.json patched, then restored): the wedding's names fade (scene settled 3.66 s);
  the close carries the reveal (Ananya 0.69/0.93/1.20 s, Vihaan 1.44/1.64/1.96 s; settled 2.44 s); both holds are
  bit-still.
- `"none"`: no reveal anywhere (wedding settled 3.66 s, close 2.11 s).
- `shimmer: 0.3`: one band over Ananya and Vihaan only, after their reveal ("with" untouched; stills at 37.6, 38.0,
  38.4 and 38.8 s). The wedding settles at 4.52 s and its hold is still bit-still (138 frames).
- One-card cut (`--cut wedding`): no reveal; make-film prints `name_reveal: "none"`.

### P2 (F2): arrivals in seconds

Asked: a line or title 0.7 s, a names line 0.9 s, a divider's draw 0.7 s; 0.12 s between starts in a group (after a
names line, 0.55 of its duration); 0.35 s from the last start of a group to the next group's first; scenes start
0.2 s (card), 0.3 s (close), 0.6 s (a cut's open) in; one ease, a real cubic-bezier(0.16, 1, 0.3, 1), for rise and
opacity, never linear; a 16 px rise; make-film times every scene from the same plan (no more cardBars' fixed 1.6 s or
cutBars' beat formula), with the constants in one place and handed to the engine in film.json; the hold
(max(4 s, detail characters ÷ 17 + 0.5 s), 6 s at most, 8 s for the main card) starts once the last line has fully
arrived.

Done:
- invite.js exports `PACE` (every constant above, in seconds, each commented), `planScene()` (each line's start,
  duration and treatment, and the moment the scene has settled), `readingOrder()`, `inkBox()`, `groupOf()` and
  `cubicBezier()`.
- The engine draws from the plan. make-film imports the same module (as a `data:` URL, so Node loads it as an ES
  module whatever the repository's package.json says) and times every bar from it, computing the ink with sharp
  from the same alpha the engine scans on a canvas.
- make-film writes `PACE` into film.json as `style.pace`; the engine uses `{...PACE, ...style.pace}`, so a film.json
  from the old make-film gets these defaults.
- `cubicBezier()` solves x(s) = p for the curve parameter (Newton, then bisection), then returns y(s): ease(0.1) =
  0.494, ease(0.3) = 0.877, ease(0.5) = 0.972. `fadeUp()` uses it for both opacity and the 16 px rise.
  `ruleReveal()` uses it for the divider's opacity and draws the divider's width outwards at a hand's even pace
  (inOutSine). The ink reveal's opacity uses it too.
- make-film's bar counts:
  - a card scene: barsFor(text-in + hold + transition), where text-in is `planScene(...).settled`;
  - a cut's open: barsFor(text-in + 1);
  - the close: barsFor(max(5, text-in + 2.5)).
  Its timing log prints text_in_s and still_s (the still, complete text each card really gets) per card, and it still
  warns when bars leave less than 4 s of still text.
- One reading of "after a names line": the 0.55 × duration step also applies when the next line is in the next group
  (the next start waits max(0.55 × duration, 0.35 s)), so "son of…" never starts before the groom's name is mostly in.
  On a function card this puts the title 0.495 s after the names line instead of 0.35 s.

Measured, Haldi (probe; seconds into the scene; plan start + duration → 10% / 50% / 95%):

| Line | Plan | 10% | 50% | 95% |
|---|---|---|---|---|
| names line | 0.200 + 0.9 | 0.211 | 0.291 | 0.581 |
| title | 0.695 + 0.7 | 0.702 | 0.767 | 0.993 |
| note | 1.045 + 0.7 | 1.056 | 1.116 | 1.340 |
| divider | 1.165 + 0.7 | 1.252 | 1.477 | 1.680 |
| date | 1.285 + 0.7 | 1.297 | 1.356 | 1.578 |
| time | 1.405 + 0.7 | 1.412 | 1.476 | 1.701 |
| venue | 1.525 + 0.7 | 1.533 | 1.600 | 1.857 |
| address | 1.645 + 0.7 | 1.656 | 1.716 | 1.940 |
| dress | 1.765 + 0.7 | 1.770 | 1.836 | 2.058 |

Before (F2): every detail line reached full ink in about 0.2 s on a linear ramp, about 70 ms after the line above.

Measured, wedding:

| Line | Plan | 10% | 50% | 95% |
|---|---|---|---|---|
| invocation | 0.200 + 0.7 | 0.208 | 0.272 | 0.493 |
| hosts | 0.550 + 0.7 | 0.561 | 0.623 | 0.861 |
| invite (2 lines) | 0.670, 0.790 + 0.7 | 0.679, 0.800 | 0.755, 0.860 | 1.044, 1.084 |
| Ananya (ink) | 1.140 + 1.2 | 1.526 | 1.770 | 2.045 |
| with | 1.800 + 0.7 | 1.808 | 1.871 | 2.093 |
| Vihaan (ink) | 1.920 + 1.2 | 2.275 | 2.476 | 2.797 |
| parents | 2.580 + 0.7 | 2.587 | 2.651 | 2.876 |
| date | 2.930 + 0.7 | 2.940 | 3.001 | 3.225 |
| divider | 3.050 + 0.7 | 3.129 | 3.339 | 3.559 |
| time | 3.170 + 0.7 | 3.177 | 3.241 | 3.466 |
| venue | 3.290 + 0.7 | 3.301 | 3.361 | 3.585 |

S01's timeline from make-film (97 BPM, bar 2.474 s, transition 0.773 s):

| Scene | Bars | Starts at (s) | Text in (s) | Still, complete text (s) |
|---|---|---|---|---|
| open | 2 | 0 | (poster) | 4.18 |
| haldi | 4 | 4.95 | 2.47 | 6.66 |
| mehendi | 4 | 14.85 | 2.47 | 6.66 |
| sangeet | 4 | 24.74 | 2.59 | 6.54 |
| wedding | 4 | 34.64 | 3.99 | 5.13 |
| reception | 4 | 44.54 | 2.59 | 6.54 |
| close | 2 | 54.43 | 2.11 | 5.84 to the end |

That is 24 bars, 62.38 s (64.86 s before), with no warnings. The settled times the browser computes
(`window.SCENES`) equal make-film's for every scene. I also rendered every frame of Haldi's arrival (76 stills,
4.97–7.47 s) and looked at them as a grid and in full-size crops. The card is blank for the first 0.2 s after the
wipe lands. Then the lines come in top to bottom, each rising as it fades, with no jumps. The divider's lotus shows
first and its rules draw outwards.

### P3 (F4): reading order by the ink

Asked: find the ink's top (the first row with alpha over about 10%) when a card loads, on an offscreen canvas; sort
by group, ink top, left; do not edit tools/export-layers.cjs; leave S01's "with" 8 px move as it is.

Done:
- `inkBox()` returns a text image's ink box (top, bottom, left, right) in card px, from every pixel with alpha 26
  (about 10%) or more. In the browser, `loadCard()` scans each text image once, on a `willReadFrequently` canvas
  (`inkOf()`); make-film scans the same alpha with sharp.
- `readingOrder()` sorts group by group, then by ink top, then left. A line whose ink starts above the middle of a
  row's first line joins that row (two columns of hosts), and a row reads left to right.
- tools/export-layers.cjs and the cards are untouched.

Measured: Haldi's names line (box 587, ink 615) now comes before the title (box 582, ink 692). The wedding reads
Ananya (ink 757), with (box 888, ink 908), Vihaan (box 891, ink 964), parents (ink 1124), date (ink 1251). Before,
"with" came after Vihaan, and the title came before the names line on the function cards.

### P4 (F6, F7, P25): the open is the poster, held still

Asked: frame 0 shows the main card's art, the invocation and blessing, the couple (names, bride, groom, connector; a
card with no names shows its title), the date (date, day) and the venue; nothing else arrives in the open; the open
defaults to barsFor(4.5, 2); S01 `film.bars.open` 3 → 2, and no bar added anywhere else; a one-card cut has the same
poster lines from frame 0, with the others arriving per P2; poster.jpg is frame 0 (film.json "poster" can override).

Done:
- `planScene()` for the open returns the poster's lines as still, from frame 0. The other lines are not drawn in the
  open; they arrive in the main card's own scene. In a cut (`open_full`), the rest arrive from 0.6 s.
- make-film's open is `B.open || barsFor(4.5, 2)`, and S01's design.json now says `"open": 2`.
- render.cjs line 201: `const pt = cfg.poster ?? 0;`. That was the only line of render.cjs I edited (re-read first;
  the file was otherwise identical to the live one).

Measured:
- S01's frame 0 now shows श्री गणेशाय नमः, Ananya with Vihaan, the date and the Kesar Bagh venue line, at zoom 1.0.
- The open holds bit-still from 0 to 4.18 s (125 frames, one distinct frame).
- The cut (`make-film --cut wedding --contact-only`, folder deleted after the test): frame 0 is pixel-identical to
  the main film's frame 0. Hosts, the invitation lines, the parents, the divider and the time arrive at 0.60, 0.72,
  0.84, 1.19, 1.54 and 1.66 s, settled at 2.36 s. The open and the close are one held frame (stills at 2.5, 4.9, 4.95
  and 15.3 s are pixel-identical). Open 2 bars, close 3, 15.37 s.
- poster.jpg from a range render is a JPEG of frame 0 (mean difference 2.7 levels from the PNG, the JPEG's loss).

### P5 (F8, drift): the camera never moves

Asked: zoom 1.0 in every scene, the open and close included; remove the Math.sin(t·0.31)/Math.cos(t·0.27) drift;
parallax inert (an old film.json must still load; make-film stops warning about it); holds must measure still in
film-frames.cjs (mean ≤0.1, worst tile ≤0.5).

Done:
- `drawCard()` draws every layer at 0,0, W×H. There is no zoom, no drift and no per-layer depth offset. `style.parallax`
  and a layer's `depth` are no longer read, so a film.json that has them loads unchanged.
- make-film no longer passes `parallax` into film.json and no longer warns about it; its header says so.
- Also: the `fade` transition no longer scales the incoming card from 1.04 to 1. That push was the camera moving at
  every cut (the frame's edges travel 22–44 px in 0.77 s, about 50 px/s) in every design that uses fade (T2–T8). It
  is now a plain cross-fade.

Measured (probe), every hold bit-still: open 0–4.18 s (125 frames), Haldi 7.41–14.07 s (200), Mehendi 17.31–23.97 s
(200), Sangeet 27.33–33.87 s (196), wedding 38.63–43.76 s (154), Reception 47.12–53.66 s (196), close 56.54–62.38 s
(175). Each hold is one distinct frame.

Encoded: a range render (4–15 s), then a WhatsApp copy with render.cjs's settings, tested with film-frames' own
measure on every pair 1 s apart in Haldi's hold:
- Mean 0.00 and worst tile 0.00–0.03, except across the first two keyframes after the card settles (8 s and 10 s):
  there, mean 0.25 and worst tile 0.57 in the WhatsApp copy, 0.11 and 0.32 in the master.
- The rendered frames are identical, so this is x264 re-coding a still picture at a keyframe. Turning off mbtree,
  setting ipratio to 1, setting qcomp to 1 or dropping the maxrate did not remove it.
- film-frames samples one pair per scene, late in the hold; on S01 none of those pairs crosses a keyframe, so it will
  report every hold as still.
- Before (F10), every keyframe in every hold measured 0.33–0.50.

### P6 (F10): one grain tile per scene

Done: `sc.grain` = the scene's index mod 4, applied inside `drawCard()`, so each card keeps its own tile through a
transition as well. A one-card cut's close keeps the open's tile, so the cut runs straight on without a change.
Measured: the bit-still holds above, and the cut's open → close frames are pixel-identical.

### P7 (FX1): the window opens from a sliver

Asked: the arch window starts at about 8 px (w = 8·(W·2.2/8)^e), the mandala at about 4 px; the window's gold and
paper edge fade in over the first 3 frames (0.1 s); keep the length and the landing on the bar line.

Done: in `transition()`:
- the arch is w = 8·(2376/8)^inOutSine(p), the same curve as before but from 8 px instead of 120;
- the mandala's radius runs from 4 px instead of 30;
- the double rule's alpha is clamp(p × 0.773 / 0.1) × (1 − inCubic(p));
- the length (0.773 s) and the landing are unchanged.

Measured, the first six frames of the wipe into the Reception (43.77–43.93 s, full size):
- arch width 8.0, 8.3, 9.0, 10.2, 12.3 and 15.4 px;
- edge alpha 0.04, 0.37, 0.70, then 1;
- the same frames with the transition patched to `mandala`: radius about 4, 4.6, 8, 17, 34 and 62 px, with the same
  edge fade.

Frame 1 shows the 8 px window's content (dark merlot) without its rim, for one frame.

### P8: comments and documents

- The headers of invite.js and make-film.cjs are rewritten, including make-film's film-block docs (`bars.open` 2,
  `name_reveal`, `shimmer` following the reveal, `parallax` no longer used, the timing paragraph).
- The documents are not edited. This round's return lists 17 doc_updates: research/brief.md section 6 (6.1 camera;
  6.2 poster row and keyframes; 6.3 the pilot's length; 6.5 engine settings; 6.6 the parallax cells of T1–T6),
  PRODUCTION.md "The film" (parallax; shimmer and name_reveal) and STUDIO.md ("Art in layers", the film paragraph,
  "Texture of motion", the film block). Each one's old text was checked to occur exactly once in its file.

### Also changed, in the same spirit

- The ink reveal's wipe runs across the ink itself, not the image's padded box. With the padded box, the wipe spent
  its first 0.5 s crossing the padding and its soft edge: Ananya went from 10% to 95% written in 0.37 s, starting 0.5 s
  into the 1.2 s. Now 10% comes at 0.39 s and 95% at 0.91 s, with the first ink at about 0.3 s.
- A name written in Arabic script (Urdu, Arabic, Persian; also Hebrew) is revealed right to left (brief 6.5.2). This
  is detected from the line's `text` in layers.json. Tested by setting the groom's text to Urdu for two stills: the
  wipe mirrors (36.9 s: "n" shows, against "Vi" in the left-to-right run).
- Particles, where a design asks for them, are there from frame 0 of their scene. They no longer fade in during the
  open, because nothing arrives in the poster. make-film now warns when the open or the close has particles: they keep
  the poster or the last frame from holding still.
- The RTL test is written with \u escapes (the source had a literal U+FEFF in it).
- The module has no DOM code at its top level, so Node can import the plan.

### Tests

- `nice -n 15 node films-next/make-film.cjs designs/01-rajwada-dusk --contact-only`: run during the round and again
  on the final code (no warnings; its film.json and beats.json are identical to the earlier run's). I checked the
  contact sheet each time.
- `render.cjs --at`:
  - frame 0, compared with the old engine's frame 0;
  - every frame of Haldi's arrival;
  - the reveal (36.9 and 37.2 s, left to right and right to left);
  - the shimmer (37.6–38.8 s);
  - the first six frames of an arch wipe and of a mandala wipe, at full size.
- The probe on the final code, and on variants of the staged film.json (`name_reveal` close and none, shimmer 0.3, the
  mandala), each restored afterwards from the copy make-film wrote.
- An old-format film.json (the old make-film's, with no pace or name_reveal, parallax 0, open 3 bars) with its
  beats.json: it loads. The plans equal the defaults (settled 2.465/2.465/2.585/3.99/2.585/2.11 s), every hold is
  bit-still (open 0–6.65 s, 199 frames) and frame 0 is pixel-identical to the new film's.
- A one-card cut: `make-film --cut wedding --contact-only`, probed, then its folder deleted.
- A 330-frame range render (`render.cjs --range 4:15`, 20 s) and a WhatsApp copy with render.cjs's settings, for the
  encoded hold test. The partial mp4 and poster were deleted afterwards.
- No full render: the step after this one renders everything.
- Scratch tools, which may be cleared, are in
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/picture/`:
  - `probe.cjs` (arrivals and holds straight from the engine);
  - `holdcheck.cjs` (film-frames' hold measure on every pair of an encoded file);
  - `patch-film.py`;
  - `pixdiff.cjs`.

### Left for others

- render.cjs line 200's comment still says "the opening once the names are in". It is the render.cjs owner's line;
  it should read "frame 0 (or film.json "poster")".
- Brief 6.2's "Pilot S01 (measured)" cells (63.0 s, 34.5 MB, 4.4 Mbps; 9.1 MB, 1.15 Mbps) need the next full render's
  numbers. The film is now 62.4 s, and its still holds should compress better.

### Open questions for the art director

1. S01's wedding gets 5.13 s of still, complete text. Its 226 detail characters ask for 8 s, but its four bars now
   also carry 3.99 s of arrivals. A fifth wedding bar gives 7.61 s and a 64.86 s film (inside 45–65 s). The decision
   added no bar. Keep four? And should make-film warn when bars leave less than the hold rule asks, not only less
   than 4 s?
2. After a names line, the 0.55 × duration step also crosses into the next group (it adds 0.145 s per function card).
   Keep that, or apply 0.55 only inside a group and 0.35 s at a group boundary?
3. The poster has the date and the venue but not the divider and the time between them, so about 160 px of empty
   paper sits between them until the wedding scene. Accept, or add the divider and the time to the poster?
4. A wipe's first frame shows the 8 px window's content with no rim (edge alpha 0.04): on the navy and merlot cards, a
   dark speck for one frame. Fade the window's content in with its edge as well?
5. The keyframe pulse in an encoded hold (mean 0.25, worst tile 0.57 at the first two keyframes after a card
   settles, WhatsApp copy) is an encoder floor, a quarter of a grey level. Accept it, or ask the render owner to look
   further?
6. Please confirm the extensions: the cross-fade without its push, particles from frame 0 (with the new warnings),
   the ink-mapped wipe and the right-to-left reveal for Arabic script.

## Round 2 (7 December 2026)

Answers `engine-verify-picture.md` (VP1–VP9). Done: VP1, VP2, VP3, VP5, VP7, VP8 and VP9, and VP6 as doc_updates.
Declined: VP4 (designer files). Also fixed: D18's single, which round 1's poster open had left without most of its
card ("A single shown once", below). The measurements come from the staged S01 film, made by make-film and rendered
in full with this round's code (`nice -n 15`, 2 min 26 s), unless a test says otherwise.

### VP1 (must): constant QP, and a keyframe where each hold starts

- `render.cjs`, the encode lines only. I re-read the file before each edit, and the sound fixer's lines are untouched.
  - The master is at `-qp 18` (was `-crf 20`). The WhatsApp copy is at `-qp 23` (was `-crf 24 -maxrate 3M -bufsize 6M`).
  - `-force_key_frames` is at frame 0 and at every frame `window.keyframes(30)` lists, written as (n − 0.5) / 30 s. It
    applies to both encodes and to the two-pass fallback.
  - `-g 60` stays, and x264 counts its 2 s again from each forced keyframe.
  - The 16 MB check and its two-pass fallback are unchanged. The header's first six lines say all this.
- The engine names the frames. The verifier's formula (t0 + `settled` − half a frame) does not give the first still
  frame: an ease only approaches its end, so the last visible change comes 80–90 ms before `settled`, and a frame in
  that window can still change. So the plan now also gives `still`:
  - Each line is drawn as its final image once what is left of its arrival is under 1/256 px of rise and a quarter
    of a grey level (`stillAt` and `drawText`). That is the last 13% of a fade-up, 3% of a divider and 1% of an ink
    reveal.
  - `window.SCENES` reports `still`.
  - `window.keyframes(fps)` lists frame 0 and, for each scene that can hold still, the first frame drawn still, if it
    comes before the scene's outgoing wipe. A scene with particles never holds still. A cut's close continues the
    open's hold. Neither adds a keyframe.
- Engine probe on S01 (every frame read losslessly from the canvas):
  - The keyframes are 0, 216, 513, 813, 1157, 1481 and 1764.
  - Every frame from each keyframe to the next wipe (or the end) is the same image: 126, 207, 207, 203, 231, 204 and
    182 frames.
  - The frame before each keyframe differs from it in 2,325–2,836 px, by at most 10–14 levels, on the last line's
    edges. Before Haldi and the wedding, that frame draws the line 0.005–0.006 px below its place, and Chromium
    draws an image at a fractional position through its smoothing filter. On a plain canvas the Haldi dress line
    drawn 0.006 px low differs from its final image in 2,339 px, by up to 12 levels; drawn 0.0001 px low, or at
    99.96% opacity, it is identical. So the step is the switch to the exact image, not the 0.006 px.
  - Each line makes that switch as it lands, and the last line's switch is the keyframe. The frame just before the
    keyframe repeats the one before it. The arrival's last moves come 4–8 frames before the keyframe (13–23 levels in
    Haldi).
- The encodes have the same I-frames in both files (ffprobe): 0 60 120 180 **216** 276 336 396 456 **513** 573 633 693
  753 **813** 873 933 993 1053 1113 **1157** 1217 1277 1337 1397 1457 **1481** 1541 1601 1661 1721 **1764** 1824 1884
  1944. Each forced keyframe (bold) is on its frame.
- The table gives film-frames' measure on every keyframe inside a hold, against the frame before it. The measure is
  a 1/8 low-pass in grey, as the mean / the worst 10×10 tile; its hold limits are 0.1 / 0.5.

  | Hold | Frames | Keyframes inside | WhatsApp | Master |
  |---|---|---|---|---|
  | Open | 0–125 | 60, 120 | 0.00 / 0.05 | 0.00 / 0.03 |
  | Haldi | 216–422 | 276, 336, 396 | 0.00 / 0.05 | 0.00 / 0.02 |
  | Mehendi | 513–719 | 573, 633, 693 | 0.00 / 0.13 | 0.00 / 0.02 |
  | Sangeet | 813–1015 | 873, 933, 993 | 0.00 / 0.04 | 0.00 / 0.02 |
  | Wedding | 1157–1387 | 1217, 1277, 1337 | 0.00 / 0.05 | 0.00 / 0.03 |
  | Reception | 1481–1684 | 1541, 1601, 1661 | 0.00 / 0.06 | 0.00 / 0.05 |
  | Close | 1764–1945 | 1824, 1884, 1944 | 0.00 / 0.04 | 0.00 / 0.02 |

  - Within a hold every keyframe gives the same figure: each one codes the same picture again, and only the P-frames'
    small refinements between them are reset.
  - In raw RGB the mean difference is 0.003–0.011 levels on the WhatsApp copy and 0.004–0.022 on the master.
- One step remains, on each forced keyframe itself, where the last line lands. It measures 0.17–0.29 / 0.55–0.70 on
  the WhatsApp copy and 0.09–0.13 / 0.28–0.33 on the master; the step from the frame before is 0.00 / 0.00. It is the
  fresh picture replacing the arrival's P-frames, on the frame where the text makes its last move. The verifier
  predicted 0.25 / 0.59 (Haldi) and 0.16 / 0.46 (the close).
- film-frames on the main film: every hold measures 0.00 / 0.00, and the end holds (0.00 / 0.00 at every step).
- film-check finds no problems. Both files are −16 LUFS, at −2.6 and −2.5 dBTP, with 64.866667 s of picture.
- Sizes for 64.87 s:
  - master 22.6 MB (22,634,012 bytes, 2.79 Mbps);
  - WhatsApp copy 4.6 MB (4,628,007 bytes, 0.57 Mbps);
  - round 1's CRF render, for comparison, was 25.1 MB and 6.29 MB for 62.4 s.
- The cut (VP9, 12.9 s):
  - keyframes 0 and 69, and frames 69–386 are one image;
  - I-frames 0, 60, 69, 129, 189, 249, 309 and 369;
  - every keyframe inside the hold measures 0.00 / 0.03 (master) and 0.00 / 0.05 (WhatsApp);
  - the landing step measures 0.05 / 0.29 and 0.11 / 0.54;
  - film-frames' holds measure 0.00 / 0.00 and 0.00 / 0.05, and the end holds;
  - 4.9 MB (3.05 Mbps) and 0.95 MB (0.59 Mbps).
- The two-pass fallback brings the pulse back.
  - I ran it by hand on the S01 master (a render deletes its silent video) at the brief's 1,768 kbps, with the same
    keyframes. Every keyframe inside a hold measured 0.11–0.21 / 0.27–0.57.
  - QP 23 from the same input measured 0.00 / ≤ 0.13.
  - S01's copy is 4.6 MB, far from 16 MB, but a design that trips the fallback would pulse again (open question 2).

### VP2 (must): the length rule

- The decision is to fit the film to its range.
  - A film is first timed as before: each card gets the fewest whole bars for its arrivals, its hold and the
    transition.
  - Then, while the film is over brief 6.3's range for its kind, a function card that make-film timed gives up a bar.
    The card with the most still beyond its own hold goes first (then fewer characters, then later in the film). A
    card gives up a bar only if it keeps at least 4.5 s of still, complete text.
  - The main card, and any scene whose bars design.json sets, are never shortened.
- The verifier's example was one bar fewer whenever the still stays at least 4.5 s. It gives the same films on today's
  slate (below), but it would also shorten films already inside their range, below their hold rule, for nothing.
- The ranges (`RANGES`) follow brief 6.2 and 6.3: one card 20–30 s, two cards 25–35 s, three or more 45–65 s, and a
  one-card cut 10–15 s.
- make-film warns when a film is outside its range and says what would bring it in. It prints a card shortened for the
  length as a note, and it warns about seven or more functions (brief 6.3 splits them).
- The close now counts its 3 s ring-out toward its 5 s. Before, it held the last frame for 5 s of bars and then 3 s
  more while the score rang out. At 104 bpm that is one bar fewer (19's close goes from 3 bars to 2; 07 and 11 set
  theirs at 2).
- The table replays make-film's timing on every design (planFilm on the existing card exports). It was replayed at
  02:20 on 7 December, while other designs were still being finished, so it is a snapshot. 02 and 08 had just had
  their function cards exported, and 18 had just set `"order": []`.
  - "Short" means a still, complete text under its hold rule less 0.08 of a bar. The hold rule is 6 s for every
    function card here and 8 s for the wedding.
  - "set" means the bars are set in design.json, and an asterisk marks a card shortened for the length.

  | Design | bpm | Length (s) | Range (s) | Bars: open; cards; close | Still, complete text (s) | make-film says |
  |---|---|---|---|---|---|---|
  | 01 | 97 | 64.87 | 45–65 | 2; 4 4 4 5 4; 2 | cards 6.68–6.80; wedding 7.61 | wedding 0.39 s short (set) |
  | 02 | 80 | 66.00 | 45–65 | 2; 3 3 3 5 3*; 2 | cards 5.17–6.02; wedding 10.35 | over by 1.0 s; reception shortened |
  | 03 | 72 | 69.67 | 45–65 | 2; 3 3 3 4 3; 2 | cards 5.81–7.13; wedding 8.56 | over: no card can give a bar |
  | 04 | 76 | 66.17 | 45–65 | 2; 3 3 3 4 3*; 2 | cards 5.53–6.49; wedding 7.86 | over by 1.2 s; reception shortened |
  | 05 | 84 | 63.00 | 45–65 | 2; 3* 3* 3* 5 3*; 2 | cards 5.01–5.36; wedding 10.18 | four cards shortened |
  | 06 | 88 | 57.57 | 45–65 | 2; 3 3 3 3 4; 2 | cards 4.75–5.10; wedding 6.61 | all five short (set) |
  | 07 | 104 | 60.70 | 45–65 | 2; 4 4 4 4 5; 2 | cards 5.84–8.03; wedding 4.52 | wedding 3.48 s short (set) |
  | 08 | 80 | 66.00 | 45–65 | 2; 3* 3* 3* 5 3*; 2 | cards 5.55–5.67; wedding 10.11 | over by 1.0 s; four cards shortened |
  | 09 | 84 | 63.00 | 45–65 | 2; 3* 3* 3* 5 3*; 2 | cards 5.36–5.48; wedding 10.06 | four cards shortened |
  | 10 | 78 | 61.47 | 45–65 | 2; 3 3 3 3 3; 2 | cards 5.78–6.02; wedding 5.35 | wedding 2.65 s short (set) |
  | 11 | 104 | 33.00 | 25–35 | 3; 4 4; 2 | engagement 5.96; wedding 5.30 | wedding 2.7 s short (set); open 3 bars |
  | 12 | 84 | 34.43 | 25–35 | 3; 3 3; 2 | engagement 5.13; wedding 4.23 | both short (set); open 3 bars |
  | 13 | 78 | 36.87 | 25–35 | 3; 3 3; 2 | engagement 4.91; wedding 4.77 | over; both short (set); open 3 bars |
  | 14 | 92 | 34.33 | 25–35 | 3; 4* 3; 2 | engagement 5.58; wedding 3.14 | wedding 4.86 s short (set); open 3 bars |
  | 15 | 88 | 33.00 | 25–35 | 2; 3 4; 2 | engagement 4.04; wedding 6.53 | both short (set) |
  | 16 | 76 | 31.43 | 20–30 | 2; 5; 2 | wedding 10.83 | over (the main card is never shortened) |
  | 17 | 72 | 26.33 | 20–30 | 2; 3; 2 | wedding 5.89 | wedding 2.11 s short (set) |
  | 18 | 76 | 25.13 | 20–30 | 5 (the whole card, set); –; 2 | wedding 12.18 | – (`order: []`; see below) |
  | 19 | 104 | 26.10 | 20–30 | 3; 5; 2 | wedding 8.30 | open 3 bars |
  | 20 | 72 | 29.67 | 20–30 | 3; 3; 2 | wedding 5.11 | wedding 2.89 s short (set); open 3 bars |

  The verifier's replay gave 05 and 09 63.0 s and 04 66.2 s, as here. 06 and 07 set bars in design.json: 06 sets
  `card` 3 and wedding 4, and 07 sets wedding 4 and close 2.

### VP3 (should): the pilot's wedding, and a warning for every short hold

- In `designs/01-rajwada-dusk/design.json`, `film.bars.wedding` goes from 4 to 5. The wedding now holds 7.61 s of
  still, complete text (it was 5.13 s), and the film runs 64.87 s, inside 45–65 s. Six bars would make it 67.33 s.
- make-film now warns whenever a scene's still is shorter than its hold rule less barsFor's 0.08-bar tolerance. The
  warning names the scene, its bars, its still and the shortfall, and says whether design.json set the bars.
- The open and the close have their own warnings: the open when it holds the poster longer than 2 bars need, the
  close when it is shorter than its 5 s with the ring-out. A cut, and an open that is the whole card (below), warn
  the same way as a card.
- On the pilot this leaves one warning: "wedding: 5 bars leave 7.61 s of still, complete text, 0.39 s short of its
  8.0 s hold (bars set in design.json)" (open question 3).
- I also removed `"parallax": 0` from the film block, because nothing reads it.

### VP4 (should): declined

D11's and D15's film blocks are designer files, outside this area. make-film now names both.

- D11 (open 3, engagement 4, wedding 4; 104 bpm):
  - Today the wedding's still is 5.30 s, 2.7 s short of 8 s, and the open holds the poster 6.2 s.
  - The verifier's bars (open 2, wedding 5) replay as 33.0 s, with a 7.61 s wedding. That is still 0.39 s short, as
    on S01.
- D15 (88 bpm). Its finisher has since set open 2, engagement 3, wedding 4.
  - Today the film is 33.0 s. The engagement's still is 4.04 s (1.96 s short of 6 s), and the wedding's 6.53 s
    (1.47 s short).
  - The verifier's bars (open 2, engagement 4, wedding 4) replay as 35.73 s, over 25–35 s, with stills of 6.77 s
    and 6.53 s.
  - A fifth wedding bar on top makes 38.47 s.

### VP5 (could): the step at a group boundary

- In `planScene`, after a names line the next line of the same group starts 0.55 of the names line's duration later.
  The next group starts 0.35 s (`group_gap`) after its group's last start, as P2 reads literally.
- One exception: after an ink reveal, the next group waits 0.55 of the reveal (0.66 s).
  - At 0.35 s the reveal is 19.6% written, and at 0.66 s it is 57.8% written.
  - A faded names line is 93.5% in at 0.35 s, so it needs no exception.
- The effect on S01's arrivals (text in): Haldi and Mehendi go from 2.465 s to 2.32 s, Sangeet and Reception from
  2.585 s to 2.44 s, and the close from 2.11 s to 1.965 s. The wedding stays at 3.99 s.

### VP6 (could): documents

This round's return carries the doc_updates (none applied here):

- brief 6.2's pilot cells, with this render's figures;
- brief 6.1's frame 0: the invocation, the couple, the date and the venue;
- the five §5 "Film:" lines' "parallax 0" (lines 904, 920, 938, 965 and 991).

"Documents" below lists the rest.

### VP7 (could): the window's content fades in with its edge

- In `transition()` (arch and mandala), the next card inside the window and the window's gold edge now fade in
  together over the first 0.1 s (`opening = clamp(p × transLen / 0.1)`). So the window's first frame is no longer a
  dark speck with no rim.
- I took stills of the first six frames of the arch wipe into the Reception, at full size (46.27–46.43 s). The window
  is at 29%, 63% and 96%, then full, and its edge comes in with it.

### VP8 (could): no reveal in a cut

A cut's film.json now has `style.name_reveal` "none": the names are in its poster, so no reveal runs. The cut's
film.json from this round says so.

### VP9 (could): the cut's length

- The open lasts its arrivals and 1 s, at least 2 bars.
- The close then only adds what the card's hold still needs after the open's still and the 3 s ring-out, at least 2
  bars. The ring-out plays on the same held frame.
- A design's `bars` belong to its main film, so a cut ignores them.
- S01's wedding cut is 2 + 2 bars: 12.9 s, with 10.54 s of still, complete text against its 8 s rule. make-film gives
  no warnings.
- At 72–76 bpm, the 2 + 2 bars and the ring-out already pass 15 s, and make-film warns (open question 4). The
  save-the-date cuts of 16 and 18 run 15.63 s, and those of 17 and 20 run 16.33 s. 19's runs 12.23 s.

### A single shown once (D18): the open is the whole card

This was not in the verifier's list. I found it replaying the slate.

- D18's finisher set `"order": []` and `bars` open 5, close 2 (`D18-fixes.md`, C4), so that the film shows the
  wedding card once. Under the live engine its open brought in every line, because the open kept groups up to 3 and
  the when and where, and that is all of D18's card.
- Under round 1's poster open (P4), nothing arrives in the open: the rest waits for the main card's own scene, and
  this film has none. The hosts, the request, the groom's parents, the times, the city and the rule would never
  appear.
- make-film: when `order` leaves out the main card, the open is the whole card, as in a cut.
  - The poster is there at frame 0, and the other lines arrive from 0.6 s.
  - The open is held for the main card's hold (8 s): the fewest whole bars that give it, or the open's bars in
    design.json.
  - film.json gets `open_full: true`, and a `name_reveal` of "main" becomes "none", since there is no main scene.
  - The timing reports the open's text-in, hold and still. It warns as for a card when the still is short, and
    the poster warning does not apply.
- The engine does the same for a film.json without the key: `open_full` defaults to true when the timeline has no
  `card` scene for the main card. So the film.json the live make-film wrote for D18 plays the whole card too.
- D18 replays as 25.13 s: open 5 bars, the card complete by 2.71 s, 12.18 s of still, complete text against its 8 s
  hold, and the close 2 bars (7.97 s). There are no warnings. Without its bars, make-film would give the open 4 bars
  (21.97 s).
- I probed the staged engine on the live `films/18-godhuli-bela/film.json`, which has no `open_full`, read-only:
  - keyframes 0, 81 and 512;
  - the open holds frames 81–446 as one image (366 frames), and the close holds frames 512–752 (241 frames);
  - stills at 0, 0.5, 1, 1.6, 2.4, 3.5 and 8 s show the poster at 0 s, शुभ विवाह by 1 s with the hosts' line arriving,
    the request and the groom's parents by 1.6 s, and the times, the city and the rule by 2.4 s, then the card held;
  - the film.json the staged make-film writes (with `open_full`) gives the same frames.
- The finisher's first engine note (the fade scaling the incoming card from 1.04) was already fixed by round 1's
  P5: the fade is a plain cross-fade at zoom 1.0.
- The second note asks whether the close could carry the names and the date through the fade. Today the close still
  fades and brings them back from 0.3 s. That changes the film's design, so it is open question 8.

### Comments and documents (P8)

- Headers:
  - invite.js: the hold is bit-still; the landing rule; `window.keyframes`; 0.35 s between groups, or 0.55 of the
    reveal after an ink reveal; the window's content and edge fading in together; the whole-card open
    (`open_full`, and its default).
  - make-film.cjs: the length rule, the close's ring-out, the cut, the warnings and notes, `bars` set in
    design.json never being shortened, and an `order` without the main card (the whole-card open).
  - render.cjs: the first six lines (QP and keyframes).
- The documents are not edited. This round's return lists 31 doc_updates, which replace round 1's 17.
  - Round 1's three updates to brief 6.1's camera clause, 6.2's keyframe sentence and 6.3's pilot length are merged
    into round 2's updates of the same sentences.
  - The new ones cover:
    - brief 6.1 (the poster, the holds, the encode);
    - brief 6.2 (QP and keyframes in the table, the pilot's cells, the status cuts and the 16 MB paragraph);
    - brief 6.3 (the cut, the pilot's 64.9 s and the length rule);
    - brief 6.5 (rule 4's step after a names line and after the ink reveal, and the cut's `name_reveal`);
    - §5's five parallax lines;
    - PRODUCTION.md "What the film holds" (the length rule and `bars`);
    - STUDIO.md's film block (`bars`).
  - Each old text occurs exactly once in its file, and the updates also apply one after another.
  - Brief 6.1's update stops before "the film ends on a held frame; audio is …", which the sound round updates.
- The checker is `doc_updates2.py`, in the scratch folder below.

### Tests

- `node --check` passes on make-film.cjs and render.cjs, and the engine imports in Node (make-film's planFilm).
- `nice -n 15 node films-next/make-film.cjs designs/01-rajwada-dusk --contact-only`, then a full render. I checked
  the contact sheet.
- `make-film --cut wedding`, made and rendered in full. I checked its contact sheet: the poster at 0 s, the hosts by
  1 s, the parents and the time by 2 s, then held to the end.
- `probe2.cjs` reads straight from the engine: the keyframes, a hash of every frame of every hold, and the step into
  each keyframe. I ran it on three films:
  - the main film;
  - the cut;
  - the main film with the old make-film's film.json (the live `films/01-rajwada-dusk/film.json`: no `style.pace` or
    `name_reveal`, parallax 0, open 3 bars). It loads, falls back to the defaults, and gives the same keyframes and
    still holds. The scene times come from beats.json.
- `tail.cjs` measures the last 24 frame steps before the Haldi and wedding keyframes.
- `render.cjs --at 46.2667,…,46.4333` gives the first six frames of the arch wipe into the Reception.
- film-check.cjs and film-frames.cjs (the review's tools) ran on the main film and the cut.
- `kf2.cjs` takes film-frames' measure on every I-frame inside a hold (the I-frames come from ffprobe), on both
  files of the main film and the cut. The verifier's `kfat.cjs` measured the landing steps.
- I ran the two-pass fallback by hand on the master (`twopass/run.sh`), with a QP 23 control from the same input.
- `replay.cjs` and `replay-one.cjs` replay make-film's timing on every design, and on D11, D15, S01 and D18 with
  other bars.
- `resid.cjs` gives the last line's position and opacity on the frames before two S01 keyframes. `snapcause.cjs`
  draws the Haldi dress line on a plain canvas at those positions and opacities, against its final image.
- D18 (read-only, nothing written to `films/` or `films-next/`): `probe18.cjs` serves the live film folder to the
  staged engine and saves stills. `film18-new.cjs` writes the film.json the staged make-film would write, and the
  probe runs on that too.
- After the D18 change, `node --check` still passes on make-film.cjs, the engine imports in Node, and the replay of
  every other design is unchanged.
- The scratch folder, which may be cleared, is
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/picture2/`.

### Open questions for the art director (round 2)

1. Which length rule do you want: fit to the range (as built), or always one bar fewer while 4.5 s remains? They are
   identical on today's slate. Please also confirm that the close's 5 s now includes its 3 s ring-out.
2. The two-pass fallback pulses (0.11–0.21 / 0.27–0.57 on S01's holds). The render owner could step the QP up instead
   (24, 25, … until the copy fits) and keep two passes as the last resort. I have not done it: VP1 asked to keep the
   fallback, and render.cjs is not mine.
3. S01's wedding has 7.61 s against 8 s, so make-film warns on the pilot itself, and 6 bars make 67.33 s. Accept the
   warning, cut detail text, or lower the main card's hold rule?
4. These films are still over their range:
   - 03 (69.7 s at 72 bpm);
   - 02 and 08 (66.0 s at 80 bpm). Their weddings hold 10.35 s and 10.11 s against 8 s. One wedding bar fewer would
     make 63.0 s, with 7.35 s and 7.11 s, but the rule never shortens the main card;
   - 04 (66.2 s);
   - 13 (36.9 s, bars set);
   - 16 (31.4 s; its only card is the main card, which the rule never shortens);
   - the save-the-date cuts at 72–76 bpm (15.6–16.3 s at the 2 + 2-bar minimum).
   Faster tempi, or 1-bar scenes in a cut, if the score can phrase them?
5. Designers' `bars` were set for the old pacing. 06, 07, 10, 11, 12, 13, 14, 15, 17, 19 and 20 now warn, and 14's
   wedding is 3.14 s, under the 4 s floor. Who updates these designer files? VP4 is the same question for 11 and 15.
6. VP5's exception: after an ink reveal the next group waits 0.66 s, not 0.35 s. Confirm.
7. render.cjs: VP1 needed its encode lines, outside the poster line this area owns. The render owner should review
   them.
8. D18 shows its one card once (`"order": []`), and the open is now the whole card. Brief 6.3 writes a single as
   `order: ["wedding"]`. Which should the documents give? And should such a film's close hold the card through to
   the end, as a cut's does (`close_full`, no fade), instead of fading and bringing the names and date back? Its
   finisher asks for the second. make-film sets `close_full` only for a cut.

## Round 3 (engine round 3, 7 December 2026)

This round builds the art director's decisions in `engine-decisions.md` for this area: VQ8 and E12, P-Q1, VP2 (1),
VP9, VQ2 and VP10, VP11, VP12, E2, E4, E6 and E6+, E16, E23, E24, E26, E27, E32, E34, E35, make-film's halves of E38
and E30, and E19 (a doc update). All are done; none is declined. The measurements come from the staged engine in
`films-next/`, run with `nice -n 15` and at most one full render at a time, unless a test says otherwise. "Probe" is
round 1's lossless probe: every frame seeked straight from the engine in Chromium and hashed.

Files changed in this round:

- `films-next/_engine/invite.js`:
  - scenes on the same card (`continues`, `planScenes`, and each scene's `leaving` lines);
  - `data-poster` and "Save the date" lines on the poster;
  - the ink reveal on Latin script only;
  - groups in numeric order;
  - the mandala's first ring at 120 px;
  - an outgoing invocation or blessing fading out before a window's edge reaches it;
  - the last half pixel of a line's rise drawn in whole pixels;
  - no keyframe for a continuing scene whose picture does not change;
  - `open_full` and `close_full` read from film.json, with the old defaults when they are missing;
  - the header.
- `films-next/make-film.cjs`:
  - the single, and `close_full`;
  - the cut's 3-bar floor;
  - notes beside the warnings (P-Q1, VP2);
  - the checks for E4, E26, E38 and E30;
  - `arch` written as design.json gives it;
  - each card's `data-poster` lines, read in a browser;
  - the `TOOLS` constant;
  - the header and the film-block docs.
- `films-next/render.cjs`, outside `encodeSound()` and the audio code (I re-read the file before each edit):
  - the QP 26 and QP 29 steps, and `whatsapp_qp` in the result;
  - `--at` with `--stills <dir>`, and `out/stills/` emptied before a plain `--at`;
  - the contact sheet's label band;
  - the header lines that describe these.
- `designs/14-kalam-and-madder/design.json`: `"close_full": true` in the film block (E24).
- `data-poster` attributes, with no other change (E2):
  - `designs/15-two-scripts/wedding.html`, lines 30–31;
  - `designs/16-postmark-edition/wedding.html`, lines 31–32.
- A central commit (532bacb, 06:39) has already taken these three design edits into git. The live make-film reads
  neither `close_full` from design.json nor `data-poster`, so design runs on the live engine do not change.
- Deleted (VP12), both made by round 2's engine:
  - `films-next/01-rajwada-dusk-beds/out/stills/` (29 PNGs);
  - `films-next/01-rajwada-dusk-sound/out/contact.png`.

Two things hold for every film this round:

- `TOOLS` is `films-next/tools/` when `films-next/tools/export-layers.cjs` exists, and `design/invitations-2026/tools/`
  otherwise. `films-next/tools/` does not exist yet, so the live export-layers exported every film this round.
- The engine still loads a film.json written by the old make-film: every new key has a default ("Old film.json files",
  below).

### VQ8 and E12: a card shown once, and a scene that continues the one before

A single:

- make-film plans a single when the film is not a cut and every name in `order` is the main card. So `order: []`,
  `order: ["wedding"]`, and no `order` on a design whose only other card is the save-the-date, all give the same plan.
- A single has two scenes, the open and the close, and nothing between them.
  - The open is the whole card (`open_full`): the poster at frame 0, the other lines arriving from 0.6 s, then the card
    held.
  - The close holds the whole card, still, to the end (`close_full`). Nothing fades, and nothing arrives a second time.
- The close counts toward the card's hold, so the open needs only what the hold still asks for after the close and
  its 3 s ring-out.
- While the film is under brief 6.3's 20 s, the open gets more bars, reported as a note, unless design.json sets the
  open's bars. A `bars` key other than `open` and `close` is reported as not used.
- `planFilm` decides a single's scenes in one place (`scenesOf`). A comment there marks where a later film-block key
  for D17's disc slide ("moves") would keep the main card's own scene. No film move is built.

Scenes on the same card (E12): `continues(prev, next)` is true when the two scenes are on the same card.

- The engine draws no transition between them.
- Every line both scenes show stays still from the later scene's first frame (`kept`).
- Lines that only the later scene shows arrive, as in any scene.
- Lines that only the earlier scene shows are that scene's `leaving` lines. They fade out in the slot the transition
  would have taken.
- make-film times the bars with the same plans. A card's still, complete text runs to one of three ends:
  - the next transition;
  - the fade of its leaving lines;
  - or, through a continuing scene that shows all of its text, on to that scene's first arrival or the film's end.
- `window.keyframes` adds no keyframe for a continuing scene in which nothing leaves, nothing arrives and the particles
  stay the same, because its picture does not change.

Where this changes films:

- Every film whose `order` ends on the main card now continues the main card's scene into the close: the two-card
  films (11–15) and S06.
  - On D15 the close keeps still the titles, the couple, the invite line (group 3) and the date. Five lines leave: the
    time, the venue, the address and the two parents' lines.
  - On S06 the names and the date stay still, and 10 lines leave.
  - With `close_full` (D14), nothing leaves: the wedding's hold runs on through the close.
- An old film.json whose open and next scene are on the same card now plays as one card. The live D16 film.json, which
  round 2's make-film wrote from `order: ["wedding"]`, plays the open, then a wedding scene in which the rest of the
  card arrives with no rebuild, then the close, as 11 lines fade out.

Measured (probe; keyframes from `window.keyframes(30)`):

| Film | Plan | Keyframes (frames) | Holds |
|---|---|---|---|
| D16 single, 84 bpm | open 4 + close 2 bars: 20.17 s; text in by 3.43 s; hold 8 s; still 16.71 s | 0, 101 | frames 98–604 are one image |
| D14 (`close_full`), 92 bpm | open 3, engagement 4, wedding 3, close 2: 34.33 s | 0, 354, 662 | the wedding's hold, frames 662–1029 (368 frames), runs on through the close |
| D15, 88 bpm | open 2, engagement 3, wedding 4, close 2: 33.0 s | 0, 260, 513, 737 | the close continues the wedding with 5 lines leaving; 737 is its first still frame |
| D16 cut, 84 bpm | open 1 + close 2 bars: 11.6 s | 0, 51 | the hold, from frame 51, runs on through the close |

- D16's last arrivals change frames 91–93 by up to 113 levels, and frames 94–98 by at most 3 levels (the tail of the
  opacity). From frame 98 to the last frame (604) the picture is one image. The engine's landing, and its keyframe, is
  frame 101.
- D18 (`order: []`, 76 bpm): open 5 bars (set in design.json) and close 2, 25.13 s; text in by 2.71 s; still 22.4 s.
- `check3.cjs`: D16 and D18 plan identically with `order: []` and with `order: ["wedding"]`.

### E24: `close_full` in the film block

- make-film passes the film block's `close_full` into film.json. A single and a cut always have it.
- It is on in D14's design.json. D14 now runs 34.33 s at 92 bpm: open 3, engagement 4, wedding 3 and close 2 bars.
  - Round 2's warning on its wedding (3.14 s of still text) is gone: the wedding's still now runs on through the close
    (12.17 s).
  - New note: the engagement gave up a bar to keep the film inside 35 s, and holds 5.58 s (VP2).
  - New warning: "open: 3 bars hold the still poster 7.01 s; 2 bars (4.4 s) are enough". The 3 bars are D14's own.

### E2: `data-poster`

- A line is on the poster (frame 0) when any of these holds:
  - its role is a poster role (invocation, blessing, names, bride, groom, connector, date, day, venue);
  - its card marks it `data-poster`, whatever its role;
  - it reads "Save the date", whatever its role;
  - it is a title on a card with no names.
- export-layers does not record `data-poster`, so make-film reads each card in a browser and writes `"poster": true`
  into that line's entry in layers.json.
- The marked lines:
  - D15: the two titles, சுப முகூர்த்தம் and ശുഭമുഹൂർത്തം (lines 30–31);
  - D16: JAISALMER and 2028 in the cancel ring (class `tx cancel`, role `note`; lines 31–32). The stamp labels are not
    marked.
- What the posters now show:
  - D15: both titles, the bride, the connector "and", the groom, the date and the venue;
  - D16: the cancel ring's two words, with the couple, the date and the venue (make-film reports the marked lines as
    `{"wedding": ["JAISALMER", "2028"]}`);
  - D20's cut: its "Save the date" title.
- The attribute changes nothing on the card:
  - D16's wedding card has the same md5 (28021373e237) in every render, before the edit and after it.
  - D15's wedding card gave 9d6b24901952 twice before the edit. After it, two renders gave 90769a4ebd59 (53,267 px
    changed, by up to 211 levels, in the box 89,243–982,1680), and a third gave 9d6b24901952 exactly.
  - Four renders of scratch mirrors, with and without the attribute, all gave 9d6b24901952. So the difference comes
    from loading the live web fonts (E39), not from the attribute.
- Backups of the three design files are in the scratch folder (`picture3/same/`).

### P-Q1: a hold within 0.5 s of its rule is a note

- `short()` in `planFilm` sorts a still, complete text that falls short of its hold:
  - short by 0.08 of a bar or less (what whole bars round to): nothing;
  - short by up to 0.5 s (`NEAR`): a note;
  - short by more: a warning, unless the length rule shortened the card (VP2, a note).
- S01's only remark is now a note: "wedding: 5 bars leave 7.61 s of still, complete text, 0.39 s short of its 8.0 s
  hold: within 0.5 s of it (P-Q1) (bars set in design.json)". There are no warnings.

### VP2 (1): a function card may hold down to 4.5 s to fit the range

- The length rule is round 2's. A card that it shortens below its rule is now a note that names the range and VP2,
  for example "one bar fewer keeps the film near the 65 s brief 6.3 allows a suite (VP2: a function card may hold down
  to 4.5 s)". The main card, and bars set in design.json, are never shortened.
- Replayed with the designers' bars: 04 has 4 such notes (its reception holds 4.63 s), 05 has 4 (5.01–5.36 s), 09 has
  4, 03 and 08 have 3 each, and 14 has 1. With the designers' bars deleted, the replay gives 26.

### VP9: a cut of 3 bars

- `CUT_MIN` is now `{ open: 1, close: 1, total: 3 }`.
  - The open lasts the arrivals and 1 s: 1 bar when they fit, otherwise 2.
  - The close adds what the card's hold still needs after the open's still and the ring-out, at least 1 bar.
  - A cut has at least 3 bars, and gets more close bars while it is under 10 s.
- The five save-the-date cuts:

| Cut | bpm | Open + close bars | Length | Text in | Hold | Still | Round 2 (2 + 2 bars) |
|---|---|---|---|---|---|---|---|
| D16 | 84 | 1 + 2 | 11.6 s | 1.77 s | 5 s | 9.8 s | 14.43 s |
| D17 | 72 | 1 + 2 | 13.0 s | 1.65 s | 5.7 s | 11.35 s | 16.33 s |
| D18 | 76 | 1 + 2 | 12.5 s | 1.65 s | 4.5 s | 10.82 s | 15.63 s |
| D19 | 104 | 1 + 3 | 12.23 s | 1.3 s | 4.4 s | 10.93 s | 12.23 s |
| D20 | 72 | 1 + 2 | 13.0 s | 1.3 s | 4 s | 11.7 s | 16.33 s |

- A 1-bar close comes only with a 2-bar open: D16 at 94–103 bpm (10.67–10.00 s), D17 and D18 at 98–103 bpm, and never
  D19 or D20 from 72 to 104 bpm.
- So no current cut has a 1-bar close at its own tempo, and no cut shipped today plays score.py's 1-bar cadence.
  score.py has it (lines 21–22 and 298–303: a 1-bar close cadences into Sa from the bar before it); the sound side
  and the render step check it. Open question 1.
- S01's wedding cut is still 2 + 2 bars by the plan (12.9 s at 97 bpm). It was not rendered again.
- D16's cut gives the E26 warning (below).
- D16's cut poster shows SAVE THE DATE, the names, the date and the venue, but the cancel ring on the save-the-date card
  is empty at frame 0. That card's JAISALMER and 2028 are not marked `data-poster` (E2 named the wedding card's), so
  they arrive by 1.0 s. Open question 3.

### VQ2 and VP10: QP 26 and QP 29 before two passes

- While the WhatsApp copy is over 16 MB, render.cjs re-encodes it at QP 26, then at QP 29, with the same forced
  keyframes. Only after that does it use two passes.
  - Each step logs "WhatsApp copy was N MB: re-encoded at QP 26" (or 29).
  - The result's JSON has `whatsapp_qp`: 23, 26, 29 or "two-pass".
- S01 has 7 holds and 20 keyframes inside them. Every copy has the same 35 I-frames, and every hold starts on a
  keyframe. film-frames' measure at each keyframe inside a hold:

| S01 copy | Worst tile | Largest pixel step | Video size |
|---|---|---|---|
| master, QP 18 | 0.05 | 6 | – |
| WhatsApp, QP 23 | 0.13 | 36 | about 3.54 MB |
| QP 26, from the same frames | 0.07 | 39 | 2,606,041 B |
| QP 29, from the same frames | 0.08 | 47 | 2,012,125 B (0.57 of QP 23) |

- So every hold stays as still at QP 26 and 29 as at QP 23: the mean is 0.00 at every keyframe and the worst tile at
  most 0.13, against film-frames' hold limits of 0.1 (mean) and 0.5 (worst tile). Round 2's two-pass copy measured
  0.11–0.21 / 0.27–0.57 on the same holds.
- At 0.57 of the size, QP 29 fits a 65 s film whose QP 23 copy is up to about 27 MB.
- The ladder itself ran on a scratch copy of render.cjs whose 16 MB limit an environment variable lowers (`WA_LIMIT`),
  on D16's cut (11.6 s):
  - With the limit under every step: QP 23 (612,313 B) → QP 26 (505,935 B) → QP 29 (436,594 B) → two passes at
    10,475 kbit/s (3.1 MB), and `whatsapp_qp` "two-pass".
  - With the limit just under the QP 23 copy: it stopped at QP 26 (0.5 MB), and `whatsapp_qp` 26. In that copy the
    I-frames are 0, 51, 111, 171, 231 and 291. The hold (frames 51–347) starts on a keyframe and has 4 keyframes
    inside it: worst tile 0.44, largest step 38.

### VP11: whole pixels at the end of a rise

- In a fade-up, once less than 0.5 px of the 16 px rise is left, the line is drawn at its own place in whole pixels,
  and only its opacity finishes.
- In the probes the frames just before a landing change by at most 2–3 levels (the opacity's tail: D16, frames 94–98),
  and every hold is bit-still from its keyframe (S01, D14, D15, D16, the D16 cut, and the live 01 and 16 film.json
  files).

### VP12, E6 and E6+: stills

- Round 2's stale stills and sheet are deleted (above).
- `render.cjs <film> --at t,…` empties `out/stills/` before it writes. `--stills <dir>` writes into that directory
  instead: it makes the directory when it is missing and removes nothing in it.
- On S01:
  - `--at 0,0.6,40` wrote three stills, and a following `--at 1.5` left only `t1.50.png` in `out/stills/`;
  - `--at 2 --stills keep` and `--at 3 --stills keep` (in the scratch folder) added `t2.00.png` and `t3.00.png` beside
    a marker file already in `keep/`, and `out/stills/` was untouched.
  - I then removed that test's `t1.50.png`, so `films-next/01-rajwada-dusk/out/` holds no stills.
- The sound round has since rendered `01-rajwada-dusk-sound` again on the staged engine (06:16), so a fresh
  `contact.png` (06:56) is in its `out/` now; the one deleted above was round 2's.
- VP12's STUDIO wording is in the doc_updates.

### E16: each tile's time under it

- The contact sheet has a 22 px band under each tile with the tile's time in it, so the whole frame shows in the tile.
  Seen on S01's sheet and on the E4 test's sheet (below).

### E23: no window slices the invocation

- `windowTouch` finds the first moment a window's edge reaches a line's ink: 32 steps through the transition, then
  bisection, on the line's alpha, with a 12 px margin. The engine's `ends` map fades an outgoing invocation or blessing
  out before that moment.
- Measured by rendering the same frames with the invocation's image blanked, and comparing:

| Film | Transition | The window first reaches the ink | The invocation is gone from |
|---|---|---|---|
| S05 (pointed arch; Bismillah box 377, 132, 326 × 120) | open → sangeet | frame 166 | 165 |
| | wedding → reception | 1366 | 1365 |
| | reception → close | 1623 (93.6% inside: round 2's slice frame) | 1622 |
| S07 (mandala; invocation box 379, 289, 322 × 74) | open → mehendi | 127 (48% inside) | 127 (a trace of 4 levels at 126) |
| | wedding → reception | 1235 | 1235 (a trace of 2 levels at 1234) |

### E34: the mandala's first ring at 120 px

- `MANDALA_R0` is 120 px. It was 4 px in round 2's staged engine, and it is 30 px in the live engine.
- On S07, 120 px does not clear the outgoing names, because they sit near the frame's centre:
  - The ink of "& Maulik" (alpha 26 or more) spans x 276–711 and y 829–909, 52.0–279.1 px from the ring's centre
    (540, 960). The ink of "Nirali" lies 173.0–276.7 px from it.
  - The ring's radius by frame: 117 → 120 px, 118 → 120.8, 119 → 125, 120 → 135.7, 121 → 155.7, 122 → 188,
    123 → 235.6, 124 → 301.4.
  - So the ring lies across "& Maulik" from its first frame (117, fading in over 0.1 s), and has passed both names by
    frame 124.
- A montage is in the scratch folder (`win/s07-ring.png`). Open question 4.

### E27: the ink reveal on Latin script only

- In `planScene`, a names line gets the ink reveal only when its text is in Latin script (`latinOnly`: the line has
  letters, and every letter is Latin). A names line in any other script, or in two scripts, fades in like every other
  line. `inkReveal` keeps its right-to-left path, but no line reaches it.
- make-film adds a note when a film asks for a reveal and gets none, and says why.
- No current film changes. No main card has names in a script other than Latin. D13's and D14's engagement names are
  not Latin, but the reveal never runs on an engagement card.

### E32: groups in numeric order

- `planScene` sorts groups as numbers, so groups 1, 2, 9 and 10 go in that order (the live engine gives 1, 10, 2, 9).
- The designs use groups 1–5 only (69, 117, 169, 322 and 1 lines), so no film changes.

### E35: `arch` as given

- make-film writes design.json's `arch` into film.json as given: `null` stays `null` (15 designs). A missing key still
  becomes "pointed", and the engine draws "pointed" when a film with a null arch asks for an arch.

### E4: an `order` name with no card

- make-film skips the name, with a warning.
- Tested in a scratch mirror on a copy of D19 whose `order` is `["wedding", "haldi"]` (D19 has no Haldi card).
  make-film warned "order names "haldi", but the design has no haldi card (haldi.html): skipped", and planned the
  single (14.57 s, with D19's own open bars).

### E26: the film's paper

- make-film warns in two cases:
  - the film block sets no `paper`, and the paper the film would use (the palette's, or the default) differs from the
    main card's own ground;
  - a card's own ground (a colour, or a background image) differs from the film's paper, and its art leaves part of the
    frame open (under 250 of 255 alpha). The warning gives the pixels and their share of the frame.
- A sweep of every card in the 20 designs:
  - every card whose ground differs from the film's paper leaves 0 px open;
  - the only warning is D16's cut. It sets no `paper`, so the film paints the palette's #2e2440 under the art, but the
    save-the-date card's own ground is #efe9dd. Nothing shows, because that card's art covers the frame, and setting
    `film.paper` clears it (film production sets it for every design, as E26 says);
  - design 09 and D16's main film have no `film.paper` either, but their palette's paper equals the wedding card's
    ground, so they do not warn.

### E38 and E30: make-film's checks of the exported images

- make-film warns:
  - when a text image is not transparent at its four corners (a veil, or a background painted in its box);
  - when the export has a `rest.png` (part of the card that is neither a layer nor a text line);
  - when ink (alpha 26 of 255 or more) touches a text image's edge (the export's padding cut the line).
- make-film made 10 films this round (S01, S05, S06, S07, D14, D15, D16 and its cut, D18, and D20's cut), with none of
  these warnings.
- A scan of every live export (75 card folders, 697 text images) found no `rest.png`, and no corner or edge hit.
- export-layers' halves (hiding with `display:none`; padding by the measured overhang) belong to the tools area, and
  `films-next/tools/` is not there yet. Open question 2.

### E19: the connective "and" between parents' lines

- A doc update to PRODUCTION.md: a connective "and" between the parents' lines is role `hosts`, never `connector`,
  because the engine treats `connector` as part of the couple's names and puts it on the poster.
- D10's and D16's "and" lines are already `hosts`.

### Old film.json files

- The engine reads `open_full` and `close_full` from film.json. When they are missing it uses the old defaults: the
  open is whole when the main card has no scene of its own, and the close is whole only in a cut.
- The probe ran the staged engine on the live `films/01-rajwada-dusk` and `films/16-postmark-edition` film.json files,
  which the old make-film wrote. Both load with no page error, and every hold is bit-still.
  - Live 01: keyframes at frames 0, 290, 587, 888, 1231, 1481 and 1764.
  - Live 16: the open, then a wedding scene that continues it (11 lines leave at its end), then a continued close.
    Keyframes at frames 0, 353 and 600.

### Tests

- `node --check` passes on make-film.cjs and render.cjs, and the engine imports in Node.
- S01, made by make-film and rendered in full (172 s): 64.87 s at 97 bpm.
  - Bars: open 2, haldi 4, mehendi 4, sangeet 4, wedding 5, reception 4, close 2.
  - Still, complete text: haldi 6.8 s, mehendi 6.8, sangeet 6.68, wedding 7.61, reception 6.68. The poster holds
    4.18 s and the close 5.98 s.
  - The only remark is the P-Q1 note.
  - The master is 22,334,227 B (22.3 MB, 2.75 Mbps). The WhatsApp copy is 4,579,389 B (4.6 MB, 0.56 Mbps), at QP 23.
  - film-check gives no problems. Both files are Main profile, yuv420p, 30 fps and BT.709, with no B-frames, and AAC at
    48 kHz at −16 LUFS. Their true peaks are −2.9 dBTP (master) and −2.8 dBTP (WhatsApp). Video and audio both run
    64.866 s.
  - film-frames: all 7 holds have mean 0 and worst tile 0. There are no dark transitions, and the poster's luma is
    194.7.
- make-film also made S05, S06, S07, D14, D15, D16 and its cut, D18 and D20's cut. I looked at contact sheets or
  `--at` stills of each.
- `hows.cjs` prints each scene's lines as the engine plans them. On S06's wedding scene, the invocation "உ" and the
  subtitle "சுப முகூர்த்தம்" fade in, "Janani & Aravind" gets the ink reveal, and the dividers draw as rules.
- `probe4.cjs` (holds) ran on S01, D14, D15, D16, the D16 cut, and the live 01 and 16. The results are above.
- `replay.cjs` (with and without the designers' bars) and `tempo.cjs` replay make-film's plan on all 20 designs. The
  table is below.
- `cuts.cjs` plans every save-the-date cut from 72 to 104 bpm. `e26sweep.cjs` sweeps the paper. `edges.cjs` scans the
  exports for E38 and E30.
- The QP ladder and the E4 test ran in scratch mirrors (above).
- The scratch folder, which may be cleared, is
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/picture3/`.

### Every film's plan

With the designers' bars, as design.json stands today:

| Design | Length | What make-film reports |
|---|---|---|
| 01 | 64.87 s | the P-Q1 note |
| 02 | 63.00 s | warning: wedding 4.35 s, 3.65 s short (bars set) |
| 03 | 65.87 s | 3 VP2 notes; warning: 0.87 s over the range |
| 04 | 63.00 s | 4 VP2 notes (reception 4.63 s) |
| 05 | 63.00 s | 4 VP2 notes |
| 06 | 57.57 s | 5 warnings (bars set): mehendi 4.75 s, sangeet 4.86, reception 4.75, haldi 5.1 (against 6); wedding 6.61 (against 8) |
| 07 | 60.70 s | warning: wedding 4.52 s, 3.48 s short (bars set) |
| 08 | 63.00 s | 3 VP2 notes; warning: wedding 4.11 s (bars set) |
| 09 | 63.00 s | 4 VP2 notes |
| 10 | 61.47 s | warning: wedding 5.35 s (bars set) |
| 11 | 33.00 s | warnings: wedding 5.3 s (bars set); open 3 bars (6.2 s) |
| 12 | 34.43 s | warnings: engagement 5.13 s and wedding 4.23 s (bars set); open 3 bars (7.68 s) |
| 13 | 36.87 s | warnings: engagement 4.91 s and wedding 4.77 s (bars set); open 3 bars (8.33 s); 1.87 s over the range |
| 14 | 34.33 s | VP2 note: engagement 5.58 s; warning: open 3 bars (7.01 s) |
| 15 | 33.00 s | warnings: engagement 4.04 s and wedding 6.53 s (bars set) |
| 16 | 20.17 s | note: 2 bars added to reach 20 s |
| 17 | 23.00 s | notes: 2 bars added; bars "wedding" not used (VQ8) |
| 18 | 25.13 s | – |
| 19 | 14.57 s | warning: under 20 s (its open's 3 bars are set) |
| 20 | 19.67 s | note: bars "wedding" not used; warning: under 20 s (its open's 3 bars are set) |

With the designers' bars deleted (VQ5; S01 keeps its wedding 5), at each design's tempo:

- 02 and 08: 66.00 s at 80 bpm; each fits at 82 bpm (64.47 s).
- 03: 65.87 s at 84 bpm (63.00 s at 88 bpm, as VQ4 proposes).
- 04, 05, 06, 07 and 09: 63.00 s. 10: 64.57 s.
- 11: 35.33 s at 104 bpm; it fits at 105 bpm (35.00 s).
- 12: 37.30 s at 84 bpm. VQ5 allows 8 bpm over the preset's written 72 (bilawal-chimes), so 80 at most, and the design
  is at 84 already: no tempo fits.
- 13: 36.87 s at 78 bpm; no tempo up to 86 bpm fits.
- 14: 31.70 s (open 2, engagement 5, wedding 2, close 2, with `close_full`).
- 15: 38.47 s at 88 bpm; no tempo up to 96 bpm fits.
- The singles: 16 20.17 s, 17 23.00 s, 18 21.97 s (open 4), 19 21.47 s (open 6), 20 23.00 s.
- VQ4's 33.8 s for D13 (its open from 3 bars to 2) keeps the designer's wedding 3 bars. With VQ5's deletion D13 runs
  36.87 s (open 2, engagement 3, wedding 4). Open question 5.

Against round 2, the singles' main films are shorter: D16 28.73 → 20.17 s, D17 26.33 → 23.00 s, D19 26.10 → 14.57 s
(bars set) or 21.47 s (bars deleted), and D20 29.67 → 19.67 s or 23.00 s.

### Documents

- The headers of invite.js, make-film.cjs (with its film-block docs) and render.cjs describe the engine as it now is.
- The documents themselves are not edited. This round's return lists 34 doc_updates, which replace round 2's 31:
  - 16 of round 2's carry on unchanged.
  - 12 of round 2's are revised:
    - brief 6.1's poster and holds;
    - the pilot's master and WhatsApp cells in 6.2 (this round's figures), the WhatsApp settings, the status cuts row
      and the 16 MB paragraph;
    - 6.3's length rule, with VP2 (1)'s floor and P-Q1's note;
    - 6.5's engine settings;
    - T6's cell in 6.6;
    - PRODUCTION.md's `parallax` sentence (only re-wrapped) and its `shimmer` sentence;
    - STUDIO.md's poster paragraph, with VP12's words "(or, when the film shows the card once, in the open)".
  - 3 of round 2's are replaced by an update of the whole row, bullet or sentence around them:
    - brief 6.3's "Single with a save-the-date" row, which now gives VQ8's two spellings;
    - PRODUCTION.md's "What the film holds" bullet;
    - STUDIO.md's film block, which now starts at `particles`.
  - 3 are new:
    - brief 6.1's sentence on a single's main film and on scenes on the same card;
    - PRODUCTION.md's sentence on make-film's warnings;
    - E19 (with `data-poster`), in PRODUCTION.md's "The film reads the cards".
- Each old text occurs exactly once in its file, and no two overlap. Each replaced update's old text lies inside the old
  text that replaces it. The updates also apply one after another.
- Brief 6.1's update stops before "the film ends on a held frame; audio is …", which the sound round updates.
- Brief 6.5's rule 2 ("a wipe on Urdu or Arabic runs right to left") stays true: under E27 no Urdu or Arabic line is
  wiped, and the right-to-left path is still there. So it has no update.
- The checker is `doc_updates3.py`, in the scratch folder. It checks the set and can write the three documents as they
  would read (`--apply <dir>`), for a diff.

### Open questions for the art director (round 3)

1. VP9: no current save-the-date cut has a 1-bar close at its own tempo. A 1-bar close needs a 2-bar open: D16 at
   94–103 bpm, D17 and D18 at 98–103 bpm. So the shipped cuts never play score.py's 1-bar cadence. If the render step
   finds that the cadence does not land, `CUT_MIN` goes back to `{ open: 2, close: 2, total: 4 }`, and brief 6.3 records
   a slow cut's floor as 2 + 2 bars: 16.33 s at 72 bpm, 15.63 at 76, 15.31 at 78 and 15.0 at 80.
2. `films-next/tools/` does not exist yet, so this round's films were exported by the live export-layers. Once the
   staged exporter (E38, E30, E28) is in place, the E38 and E30 checks should run again on its exports.
3. D16's cut poster has an empty cancel ring: the save-the-date card's JAISALMER and 2028 are not marked `data-poster`.
   E2 named the wedding card's lines, and the save-the-date card is outside what I may edit. Mark them too?
4. E34: at 120 px, S07's ring still lies across "& Maulik" for 7 frames (117–123, fading in over the first 3), because
   S07's names sit near the frame's centre. Accept this, or fade the outgoing names out before the ring reaches them
   (the ruling's other branch, "or after the outgoing text has left")?
5. D13: VQ4's 33.8 s (open 2 bars, the designer's wedding 3 bars) and VQ5's deletion of the designers' bars (36.87 s,
   wedding 4 bars) give different films. Which governs? With VQ5, no tempo up to 86 bpm brings D13 inside 35 s.
6. P-Q2 keeps the 0.55 × duration wait after a names line "across a group boundary too". As built since round 2's VP5
   (whose exception VQ6 confirms), that wait applies inside a group; at a group boundary the next group waits 0.35 s,
   or 0.66 s after the ink reveal. So after a faded names line that ends its group, the next group waits 0.35 s, not
   0.495 s. P-Q2 was not among this area's items, so nothing changed. If it means the longer wait, it is a one-line
   change in `planScene`, which adds 0.145 s to the arrivals of each of S01's function cards.
7. D17 plans as a single until the moves key exists: 23.00 s, with 2 bars added to the open. The designer's
   `bars.wedding` is reported as not used.
8. The pilot's cells in brief 6.2 come from my staged S01 render (06:06): 22,334,227 B and 4,579,389 B over
   64.866 s, so 22.3 MB at 2.8 Mbps and 4.6 MB at 0.56 Mbps. The sound round's own render at 06:16
   (`films-next/01-rajwada-dusk-sound/out/`) measures 22,333,356 B and 4,583,159 B over 64.867 s: the same cells,
   except that its WhatsApp copy rounds to 0.57 Mbps. SQ-rerender refreshes them after the final S01 render; until
   then, take whichever render is the later one.
