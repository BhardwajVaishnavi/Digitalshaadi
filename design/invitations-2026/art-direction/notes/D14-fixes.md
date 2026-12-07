# D14 Kalam & Madder: finisher's record

## Round 1 (7 December 2026)

Findings from `D14-review-craft.md` (C1–C11) and `D14-review-culture.md` (W1–W2). Files changed: `wedding.html`,
`engagement.html`, `assets/kalam.js`, `design.json`. No new assets: the wedding's foot reuses
`assets/palampore-mound.jpg`. The final render with PDFs (`out/`, 01:48 UTC) and the film contact sheet
(`films/14-kalam-and-madder/out/contact.png`, 01:49 UTC) both come after the last source edit (a comment in
`kalam.js`, 01:46 UTC). Both are pixel-identical to the renders the looks and measurements below were made on (compared
pixel by pixel, including every exported film layer). Scratch tests and crops are in the session scratchpad, under
`work/D14/fin/`.

### Findings

| ID | Severity | Outcome | What changed, or why not |
|---|---|---|---|
| C1 | should | **Fixed** | Wedding: a fourth layer `<svg class="layer" id="mound" data-depth="1">`, after the panel in the layer order, holds `K.crop({x0:108, x1:972, y0:1490.5, y1:null}, {prefix:'mo', href:'assets/palampore-mound.jpg', img:{x:117, y:1500, w:846, h:486.45}, dye:P.madder, poolTint:P.madderDeep, seed:5})`. The frame starts 35.5 px under the panel (1455 + 35.5), and about 840 × 417 of the mound and trunk show inside the rule, running off the foot. The image is 846 px wide at x 117, not 840 at x 120, so it runs about 3 px under the inner line on each side, as the other two crops now do: the inner line wanders up to 2.5 px (C4), and an image of the exact width would open hairlines of cotton beside it. `window.ready` waits for both images. A4: wedding 45.7% of pixels outside hue 20–60° (was 40.4%), Nischitartham 42.9% (was 40.8%), against the 25% needed. `wedding.art.png` shows the whole tree, crown and mound, with the calm madder panel between. This departs from the slate's crown-only wedding card (see the slate section). |
| C2 | should | **Fixed as written** | **Wedding:** the ink gap from శుభలేఖ to the hosts is 40 px (was 57) and from the parents to the date 36 px (was 16). The rule's inner edge is 48 px from the ink at the top and the bottom (was 22 and 23). Hosts to parents move 20 px up (names box 865–1103); the date stays (box 1232–1295). The panel is y 391–1455 (was 420–1430). The crown gives up the 29 px: 343 px show inside its rule (was 372), with the image set 28.5 px above the head. The 35.5 px gap between the frames stays, although C3 removed the knots. The crossed corners still run 6–9 px past each frame, so a 20 px gap would leave about 3 px between facing arms and read as one line. At 35.5 px, 18.7–20.6 px of cotton stays between them (measured on the pen outlines). The slate's tide mark stays, now at card y 0–44 (was 0–73; seen at 300%). **Nischitartham:** every line moves 26 px up (names box 775–1090, date box 1109–1172). The panel is y 408–1386, 48 px from the rule to the ink at both ends. **Both:** no type size or rule width changed. The site's textZones follow the panels: wedding {14, 23, 72, 50}, Nischitartham {14, 24, 72, 46}, 28–39 px inside the inner line. `make-site-pack.cjs` (run into scratch) takes them unchanged. |
| C3 | should | **Fixed as written** | `kalam.js`: the loop corner, `corner()`, the eye paths, `K.EYES` and the knot measures are gone. The outer line is ruled one side at a time, horizontals left to right and verticals top to bottom. Each side runs on 6–9 px past its corner (seeded) and lifts with a 1.5–2 px end blot. The next side starts 6–9 px before the corner with a 1.5–2.2 px fresh-ink blot and crosses it. Where each line crosses the other's wet line it swells 0.5–0.9 px, so the ink pools at the cross. The inner line keeps its 3.5 px turn (with a 0.35–0.6 px swell). The dye still gathers in the channel's corners. Blots are lopsided drops, heavier on one side of the nib and 1.5–3.5 px in from the tip: the first try read as ball terminals at 300% and was redrawn. Corners: 8 on the wedding (crown 2, panel 4, mound 2) and 6 on the Nischitartham. Every kind of corner was seen at 100%, 300% and 600%. |
| C4 | should | **Fixed** | **(a) Wobble.** A drift shared by both lines of a rule (±1.0 px over 260–430 px, ±0.25 px over 88–140 px), so the channel never pinches, plus each line's own unsteadiness (±0.5, ±0.3 and ±0.2 px over 260–430, 88–140 and 34–54 px). In spread (RMS) each band equals a single wave of ±1.1, ±0.4 and ±0.2 px, which is the reviewer's "about ±1.2 / ±0.4 / ±0.2". Measured band by band on all 22 pen lines, muting the other bands with the same seeded draws, the per-line peaks are: long 0.65–1.79 px (median 1.49), mid 0.41–0.55, short 0.20 (0.42 on one closed inner line, where its own wobble eases back to its start), and all together 1.2–2.5 px. The slate's ±0.5 px is reported below. **(b) Joints.** One per side longer than 60 px, at 30–70% along; the inner line gets one per straight run, except the closed line's top, which holds the join. The old stroke runs dry (a 0.2–0.4 px lift). The new one starts 1.5 px back with a fresh-ink drop 1.5–2.2 px wider over 5–8 px, and a 0.6–0.9 px jog (measured 0.60–0.88) that eases out over 40–60 px. **(c) Dye.** On every side, 2–3 runs of 20–60 px where the dye creeps 0.4–1.4 px past the far edge of a line (65% of them on the outer line), and one run where it stops about 1 px short of a line's near edge so the cotton shows. The runs sit in separate slots and never overlap. **Throughout:** lines are 3.35–4.15 px, thinning as the ink runs out, with edges ragged ±0.16 px and never under 3.0 px. There is no displacement filter (none in `kalam.js` or the cards). Checked at 100%, 300% and 600% on both cards: it reads as a steady hand ruling, with no stair-steps and no sketch effect. |
| C5 | should | **Fixed** | `engagement.html`: `window.ready` takes `{x0, wc, sp, wn}` from `K.pair` and gives చి॥ `right:auto`, `left = x0 + wc + sp + 3` and `width = wn`. The `.tx` centring then sets it over "Phanindra" alone. The 3 px is optical: with the name's box alone the inks centred at 630.0 against 633.0, because the P's left side bearing is wider than the a's right one. Now చి॥'s ink is x 612–654 (centre 633.0), over Phanindra's x 386–880 (centre 633.0). Its baseline is unchanged relative to the name: ink y 938–964, 20 px above Phanindra's ink (984). Its `top` is 923.2 px, the review's 949.2 moved up 26 px by C2. Size (44 px), `lang="te"` and data-group 3 are unchanged. The contact sheet was re-run (`T5-groom.png` moved with it). |
| C6 | should | **Fixed as written** | `design.json` film block: `"bars": {"open": 3, "wedding": 3}`. The timeline is open 3, Nischitartham 4, wedding 3, close 2: 12 bars at 92 bpm, 34.304 s (was 39.5 s). On the contact sheet (35 frames, no warnings), frame 0 is the poster with the names and date. Every line is in by about 4 s in the open (bar 2 ends at 5.2 s), by about 11 s in the Nischitartham (bar 2 ends at 13.05 s) and by about 21 s in the wedding scene (bar 2 ends at 23.5 s). The close holds the names and date from about 28 s to the end. |
| C7 | could | **Applied** | "with" is set at 88 px (`.conn`, on the slate's own ladder) on both cards. `K.pair` now measures both baselines with a zero-size inline probe and moves "with" onto Phanindra's. The line is 677 px (ink x 203–880; was about 717), centred at x 541.5 like "Bhavya". |
| C8 | could | **Applied** | `K.CLOTH` coarse 0.035 → 0.018 and mid 0.035 → 0.02. The thread grain (fd 0.05, fl 0.035) is unchanged. Nischitartham head (x 20–1060, y 20–380), L* after an 8 px blur: p1–p99 80.4–81.9 (min–max 80.1–82.2). The same card rendered in scratch with the old values gives 79.3–81.9 (78.6–82.2), which matches the review's 79.3–81.8. The dark clouds are gone and the threads remain (greyscale art looked at). |
| C9 | could | **Declined** | Neither cheap nor clearly better. **Not cheap:** it needs a new crop of the mound from source y about 2265. That is above the slate's window (500,2350)–(2410,3500), which the slate records as checked free of birds and animals, so it means a new asset, new levels and that check again. **Not clearly better:** after C2 and C8 the head is 408 px (21%) of quiet cotton. That is the card's deliberate variable, as the review itself puts it, and it no longer reads as "parchment clouds". The text block (ink 470–1324) is now centred at y 897, at the card's optical centre. Another 60 px would lift it to 837 just to shorten a head that now reads as intended. |
| C10 | could | **Declined for the finisher: central** | `make-film.cjs` sets `close_full` only for cuts, and the design's film block cannot set it. Nothing for the designer, as the review says. |
| C11 | could | **Declined for this step: Canva import** | The import is central. `design.json` lists the four families. చి॥ and చి॥ల॥సౌ॥ are live text, each its own `.tx` element with `lang="te"`, at 44 px. `canva-textcheck.cjs` needs the imported design's content, so it can only run at the import (see the note to the central team). |
| W1 | should | **Fixed** (same change as C5) | The culture review's code, with the 3 px optical correction described under C5. The stack now reads చి॥ల॥సౌ॥ / Bhavya / *with* + చి॥ Phanindra. |
| W2 | could | **Applied** | All three replacements (C1, C3 and C4 were made), word for word. Also: "a straight-edged crop" → "straight-edged crops" (the wedding has two now), and "the madder pools unevenly in the channel" + "and here and there runs past a line or stops short of it" (C4c). `credits[1].crop` ends "…Nischitartham card, the mound and trunk; wedding card, the same file at its foot, shown at 840 x 417." It uses "x", as the rest of this file's credits do. `credits[0].crop` gives the crown's new placement ("shown at 846 x 375 (0.44x), set 28.5 px above the card's head so that about 840 x 343 shows inside the kalam rule"). |

### Evidence (measured on the final render, and looked at)

Ink rows, full render against the art render:

| Wedding line | ink y | gap above |
|---|---|---|
| invocation | 453–499 | 48 to the rule's inner edge (405) |
| శుభలేఖ | 538–615 | 39 |
| hosts | 655–734 | **40** (was 57) |
| invitation | 760–845 | 26 |
| Bhavya | 887–986 | 42 |
| *with* Phanindra | 997–1076 | 11 |
| parents | 1119–1204 | 43 |
| date | 1240–1282 | **36** (was 16) |
| time | 1302–1339 | 20 |
| venue | 1355–1393 | 16; 48 to the rule's inner edge (1441) |

| Nischitartham line | ink y | gap above |
|---|---|---|
| invocation | 470–516 | 48 to the rule's inner edge (422) |
| hosts | 558–637 | 42 |
| invitation | 667–704 | 30 |
| చి॥ల॥సౌ॥ | 747–776 | 43 |
| Bhavya | 797–896 | 21 |
| చి॥ | 938–964 (x 612–654) | 42 |
| *with* Phanindra | 984–1063 (Phanindra x 386–880) | 20 |
| date | 1117–1159 | 54 |
| time | 1178–1215 | 19 |
| venue | 1232–1263 | 17 |
| address | 1286–1324 | 23; 48 to the rule's inner edge (1372) |

Looked at this round:
- The sheet, the phone sheet and both art.png files: the wedding is complete from crown to mound, both panels are calm, and every line reads at phone size.
- Zoomed crops at 100%, 300% and 600% of everything changed:
  - every corner type (open frame, closed panel, inner turn);
  - joints and dye runs on both cards;
  - the gaps between the frames;
  - the crop edges against the wobbling inner line, with no cotton hairline seen. Each image runs past its clip, which
    is the inner line's own centre, by at least 0.88 px on every edge (0.88–2.19 px measured on the pen geometry), and
    that edge always lies under the iron line;
  - the crown's top (tide mark) and bottom (the big flower clear of the rule);
  - the names on both cards and the honorific's centring.

### Checks

- `render-design.cjs` (with PDFs): **0 problems**, 1 warning, "text boxes overlap: "title" and "hosts" (236x21px)" on the
  wedding. The boxes are Ramaraja's content area, which reaches about 51 px under శుభలేఖ's glyphs. Any ink gap under about
  57 px trips this warning, and C2 asks for 40 px; the measured ink gap is 40 px and nothing touches. Accepted as a
  look-and-decide warning. No design problems or design warnings; the folder is clean.
- Film `--contact-only`: 34.304 s, 12 bars, no warnings; re-run after the last edit and pixel-identical to the sheet
  that was looked at.

### Slate facts that look wrong, and departures from the slate (slate text kept as written)

1. The wobble, "a low-frequency ±0.5 px displacement": below what the eye sees at 1080 px (C4a). The lines now wobble
   about ±1.1 px in spread at the long wavelengths (peaks up to 1.5 px).
2. "The corner knots turn as the pen turned, never as mitred joins", and "the corner knots" in the ornament vocabulary
   and the art-source notes: a kalamkari frame is not ruled with a loop at the corners (C3). The corners are now crossed,
   where the pen lifted and came down again. They are still not mitred.
3. The wedding card as the crown alone ("the flowering crown over a madder panel"): it now shows the whole tree, crown
   and mound (C1). The Nischitartham keeps the mound alone.
4. The wedding panel "from y 420 to about y 1415" with "about 22 px between the rule and the invocation's ink": the text
   was too tight against the rule (C2). The panel now runs y 391–1455 with 48 px, and the crown shows 343 px rather than
   382 (the slate allows a shorter crown). The tide mark the slate keeps is still there, shorter (card y 0–44).
5. "with" at the names' 110 px: it outweighed the bride's line (C7). It is now 88 px, a size on the slate's own ladder.
6. The deviations reported in round 0 (`D14-design.md` §4: the cotton colour, the margins, the crops at 0.44× rather
   than 0.42×) still stand. The crops are now shown 846 px wide, 3 px under the inner line on each side.

### For the art director and the central team

- C10: let the film block set `close_full` and turn it on for D14. The held last frame now carries only the names and
  date in the lower half of the madder panel.
- C11, at the Canva import:
  - Confirm IM Fell French Canon (and its SC) and Sorts Mill Goudy in Canva's font menu, or upload the OFL files to the
    Brand Kit.
  - Run `canva-textcheck.cjs` on both cards. చి॥ (42 px of ink, on its own line) is the shortest run that must arrive
    as text.
- Round 0's note still applies: the engine's ink wipe also wipes the Telugu title and honorifics. It is a soft wipe, but
  A25 asks for no progressive reveal of Indic text.
