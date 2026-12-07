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
