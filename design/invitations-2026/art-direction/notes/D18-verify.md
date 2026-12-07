# D18 Godhuli Bela: verification

## Round 1 (run of 6 December 2026; machine clock 7 December, 02:1x UTC)

Verifier, adversarial, independent of the designer, both reviewers and the finisher.

### Verdict

**Does not ship yet: two musts (V1, V2).** Both are in the same place, the herd's right-hand bay, and both come from
one cause: the masks that removed cows 10 and 23 were drawn wrong. These are pixel fixes to one asset,
`assets/herd-met-65576.webp`, which both cards share. No change to any HTML, any word or design.json is needed.

Everything else holds:
- every review finding is fixed and verified, or declined for a sound reason;
- every fact and all three Devanagari lines match the slate code point for code point;
- the type is correctly shaped and drawn from the web fonts alone;
- the check is clean, both films print no warnings, and design.json is complete.

Once V1 and V2 are fixed and re-checked as described, the pair can ship.

### What I ran and looked at

- `render-design.cjs` on the whole design: **0 problems**, 6 warnings (overlapping text boxes from Vesper Libre's
  tall content box). Measured ink (full minus art) shows no line touching another; the tightest gap is 15 px, inside a
  block. Renders 02:14 UTC, newer than every source file (wedding.html 02:08, the rest by 02:06); contact sheets
  02:16 UTC.
- `make-film.cjs --contact-only`: main film 25.105 s, `"warnings": []`. With `--cut save-the-date`: 15.632 s,
  `"warnings": []`.
- Looked at:
  - `out/sheet.png` and `out/sheet-phone.png`;
  - both `.art.png`, side by side;
  - the herd at 1:1;
  - six small animals at 3×;
  - the right bay at 2× on the card;
  - the vine band at 2× in two halves;
  - every Devanagari line, the date and the time lines at 2–3×;
  - both contact sheets, with frames 15, 16, 17 and 25 of the main film at 2×.
- Compared master against asset at every edge where a removed cow met a kept one:
  - right side, top and bottom;
  - left side;
  - the whole top contour;
  - close-ups of cow 23 and calf 31, cow 41's rump, the star-flowers below it, cow 20's rump, cow 32's edge and the
    top-left calf.
- Chromium's platform fonts per node (`CSS.getPlatformFontsForNode`, read-only, in a render slot). Every glyph on both
  cards comes from a web font:
  - Vesper Libre;
  - Vesper Libre Medium (the wedding's शुभ विवाह only);
  - Gilda Display.
  No system fallback and no console errors.

### The review findings, one by one

| Finding | Status | Checked in source and render |
|---|---|---|
| C1 should: save-the-date herd as an island | **fixed, right** | `GB.plate(... top: 1505)`. Rows 1400–1919 of the two `.art.png` are byte-identical (0 differing bytes). The text block moved +50 px: ink 349–1167. `textZone` is {7, 13, 86, 60}. The text-free art is a calm, complete piece. |
| C2 should: the date not the second level | **fixed, right** | `.s56` date: ink 978–1032, x 280–799 (520 px). Times and invocation at 40 px. Four sizes: 120 / 88 / 56 / 40. Gaps 78 px above the date, 21 px below. On the phone the date is the line after the names. The `.dd` margin stays −6 px, and the visarga's two dots read at 3×. |
| C3 should: "Save the Date" too faint | **fixed, right** | `--ochre:#cfa871`, `.s44`. QA contrast 6.44:1, 6.19:1 at worst. The colour is changed in all five places: the HTML, `GB.P.ochre`, design.json's per_function accent, `others` and `site.palette.accent`. |
| C4 should: same card built twice, two ghosting fades | **fixed, right** | `"order": []`, `"bars": {"open": 5, "close": 2}`. The timeline is open:5, close:2, 25.105 s. The card builds once (complete by 5 s) and holds to 15.8 s, then one fade. At 16 s the herd shows single, not ghosted. शुभ विवाह arrives as a whole line. |
| C5 could: STD heading too heavy | fixed | `.title{font-weight:400}`. The font link loads `wght@400` only, and CDP reports "Vesper Libre", not Medium. The heading's ink is 602 px wide. |
| C6 could: "23 May 2027" in Gilda Display | **declined, sound** | The slate gives Gilda to the names alone, and risk (5) says "never switch to another face for the figures alone". The reviewer's own fallback was to accept the bounce. At 1.5× the date reads cleanly. |
| C7 could: gold sliver on the top edge | fixed | Rows 0–7 of `wedding.art.png` carry gold in 26–58% of columns, in runs of 27 px at most: leaves cut by the trim, no rule. The lower rule closes the band at y 84–86, and the band ends at y 87. |
| C8 could: time and venue groups ran together | fixed | The gap is 62 px (1137 → 1200). The rule is at 1352, and the herd starts 152 px below it. |
| C9 could: stepped flanks | **declined, sound** | The finisher's window table shows that every 20 px window from x 880 to x 1120 cuts a kept cow on one side or the other. The reviewer's fallback was to accept the flanks. Note: the flank shape is acceptable, but the way cows 10 and 23 were removed from that flank is not (V1, V2). |
| W1 could: gallery lead | fixed | The first two sentences of `concept` are the reviewer's text, verbatim. Its later claim "every cow is a painter’s, whole" becomes true only after V1 and V2. |

### New findings

#### V1 · must · both cards (shared asset) · cow 41, the large gold cow at the top right of the herd

**Where.** On the card, x 940–1010, y 1540–1645, the same on both cards. In source pixels (master), x 2640–2722,
y 2125–2315. Asset pixels are source pixels minus (1000, 2079). Cow numbers are those in `work/D18/cows.json`.

**Problem.** The mask that removed cow 10 took part of cow 41 with it. Cow 10 is the silver cow cut by the crop's
right edge.
- **The rump is sliced flat.** For 56 source rows (y 2172–2228), cow 41's gold stops along a straight vertical line
  at x 2651–2658. In the master the same rows run on to x 2683–2685. This is the herd mask's own edge: alpha falls
  from 255 to 0 at about x 2655–2660, and everything to its right is the transparent bay.
- **The tail is gone.** Cow 41's upturned tail loop (master x 2660–2716, y 2140–2262) is missing.
- **Two star-flowers are halved.** The same straight edge (about source x 2687) cuts two star-flowers below the hind
  leg: source x 2665–2688, y 2265–2308; card x 977–991, y 1614–1639.

At 1:1, and in print, the one big gold cow on that flank ends in a ruled vertical cut, beside two half flowers.

**Why it is a must.**
- It is a fill and cut artefact on a painted animal (brief §2.1, A21; §2.1 makes any A-item a must: "looks … broken").
- It breaks the slate's craft rule: "any cow cut by the crop is masked out whole … so no half animal appears; … star-flowers are traced round".
- It falsifies the design's own claim, in the slate's "why not AI" and in design.json, that every animal is whole.

Both reviewers looked at this flank (craft C9's "notch at x ≈ 880–1080") without seeing that the kept cow had been cut.

**Fix.** Give cow 41 back its own leaf, in the asset:
1. In the source box x 2640–2722, y 2125–2315:
   - take the master's pixels through the one levels move (R ×1.032 −8, G ×0.968 +8, B ×0.763 +40.5);
   - paste them where the master is gold leaf (r − b ≥ 40, luminance ≥ 75) belonging to cow 41's rump and tail loop or
     to the two star-flowers (master x 2655–2716, y 2140–2310);
   - add a 3 px margin of the master's own levelled ground round them;
   - set alpha to 255 there, with the same 1–2 px feather as the rest of the herd's edge;
   - paste no silver (r − b < 40): cow 10 stays removed.
2. Equivalent through the designer's pipeline: a `give` of cow 10's gold pixels in that box to cow 41 in
   `frieze-cfg.json`, then re-run `frieze.py`. Its `give` filters silver only, so add a gold filter. Note that
   `frieze.py` needs scipy, which no Python on this machine has at present.
3. Check at 300% against the master:
   - the rump's curve and the tail loop as the painter drew them;
   - both star-flowers whole, or both dropped whole, never halved;
   - no straight edge through any leaf;
   - no step in tone or grain at the new edge.

#### V2 · must · both cards (shared asset) · a leftover foreleg above the small silver calf in the right bay

**Where.** On the card, x 925–935, y 1742–1760. In the source, x 2578–2593, y 2484–2514, above calf 31
(source x 2488–2647, y 2482–2605).

**Problem.** A 9 × 18 px (card) piece of silver leaf with a painted hoof stands alone above the calf's back, with about
4 source px of ground between them. In the master it is the foreleg of cow 23. Cow 23 was removed, but the
segmentation had given this leg to the calf, so it stayed. The label map gives it to cow 31, so the designer's
segment-based checks could not see it.

**Why it is a must.**
- It is a leg hanging from nothing (A9, structural nonsense).
- It is the "wrong number of legs" tell that the slate's "why not AI" says this design avoids.
- It breaks the slate's "no half animal appears".

**Fix.**
1. In the asset, set source x 2574–2593, y 2476–2515 transparent (alpha 0), like the bay immediately to its left
   (already alpha 0 at x ≤ 2573). This removes the leg and the spur of mask that carries it.
2. Keep the mask from y 2516 down (at least 3 px above the calf's back at y ≈ 2518).
3. Keep the star-flower at x 2594–2611 with its own 3 px margin.
4. Pipeline equivalent: in `frieze-cfg.json`, add `{"cow": 31, "x": [2570, 2600], "y": [2476, 2520]}` to `cuts`, or add
   a `give` from 31 to 23 with `"silver": true` over the box (2574, 2478)–(2597, 2517).
5. Check at 300% that no silver remains above the calf and that the calf (with its collar, legs and tail) is untouched.

**After V1 and V2.**
- Re-encode the asset at the same settings: 1840 × 745, WebP quality 90, alpha quality 100.
- Run `render-design.cjs` (0 problems).
- Check the right bay at 1:1 and 300% on both cards.
- Re-run both contact sheets.
- Record it in `D18-fixes.md`.

No HTML, design.json or credit changes.

### The independent hunt: what passed

**Facts and script lines.** Every line was compared with `slate.json` D18, using `work/D18/verify/cp.cjs`:
- Names, both parents' lines with their honorifics, "Sunday, 23 May 2027", "Pheras at godhuli, 7:15 pm / Dinner to
  follow", "Ratan Bagh Haveli, Jaipur Road", "Bikaner, Rajasthan", and the save-the-date's seven lines: all verbatim.
- 23 May 2027 is a Sunday (computed).
- Code points:
  - ॥ श्री गणेशाय नमः ॥: 0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965,
    `lang="sa"`;
  - शुभ विवाह: 0936 0941 092D 0020 0935 093F 0935 093E 0939, `lang="hi"`;
  - शुभ विवाह की तिथि: … 0020 0915 0940 0020 0924 093F 0925 093F, `lang="hi"`.
  All three are identical to `script_lines`, with no ZWJ, ZWNJ or NBSP and no tracking.

**Shaping, at 2–3×.**
- श्री forms its conjunct, the e-matra sits over ण, and नमः ends in the real two-dot visarga.
- ॥ comes from the same face.
- ि stands before व, त and थ; ु hangs under श; की is whole.
- The headline bar is unbroken.
- On the phone render the invocation still reads.

**Legibility.**
- The smallest type is 40 px, about 14 px on the phone. Every line reads on `sheet-phone.png`.
- Contrast: worst 5.4:1 (the gold invocation); the creams are 10.5:1 or more.

**Art.**
- No figure, hand, hoof or garment of a herder enters either crop.
- The vine band is crisp painted leaf, cut deliberately by the top edge.
- The herd is below native size, with one levels move, and has no glow, sparkle or foil.
- Every other removal seam I compared (left bay, top contour, cows 20, 24, 32 and 35) matches the master. Their
  flagged "removed-cow" pixels are kept star-flowers and the top-left calf's own tail.

**The pair.**
- One hand: one ground, one herd, one type system.
- The save-the-date is lighter: no border, no invocation, the date large.
- Both `.art.png` are complete and calm, with clear ground where the text was.
- Culturally, nothing to add to the culture review: one Ganesh invocation, right register, no deity or figure drawn.

### Film

- **Main film.** Frame 0 is the poster (names, date, herd, border).
  - The invocation and heading arrive at 1 s, the hosts at 2 s, the parents at 3 s, the details and the rule by 5 s.
  - The card holds, then one fade into the close (names and date).
  - Nothing is cut off; the settle trims only the bleeds.
  - No particles, parallax 0, vignette 0, shimmer 0, transition fade.
- **Save-the-date cut.** Frame 0 shows the names and "23 May 2027" over the herd. The rest arrive by 3 s, then a still
  hold.
- **Brief 6.4 on both cards** (measured ink):
  - Latin date, time and venue at 40 px or more: 56 / 40 / 40 / 40 on the wedding, 88 / 44 / 40 on the
    save-the-date.
  - Names 120 px. The rule is 3 px of flat ink (not foil).
  - All text inside x 135–948 and y 189–1354 (wedding) and y 349–1167 (save-the-date).
  - Names and date inside y 600–1300: wedding 679–801 and 978–1032; save-the-date 673–795 and 886–1038.
- **Central, not a design finding, already reported by the finisher.** The close drops every line for about a second
  (16 s) before the names and date return; the save-the-date cut's 15.6 s comes from the engine.

### design.json

- **Site blocks.** Both cards have lettering serif, emphasis names, align center, backdrop none, and a complete
  palette (ink, soft, accent, accent2).
  - Text zones: wedding {7, 8, 86, 64}, which is y 154–1382; save-the-date {7, 13, 86, 60}, which is y 250–1402.
  - Both are on clear flat ground, above the importer's 55 × 45 minimum, and clear of the band (ends y 87) and the
    herd (starts y 1507).
  - The site colours are 5.6:1 or more on the flat ground.
- **Film block.** Complete: preset, tonic, seed, order, bars, transition, particles for all four scenes, parallax,
  vignette, shimmer, grain, paper, gold. It matches both engine-written `film.json` files.
- **Credits.** Both crops are credited, with museum, id, accession, title, date, culture, medium, licence field and
  value, URL and credit line, as in `catalog.json` met:65576.

### Scratch

`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/verify/`:
- `cp.cjs`: lines, code points and weekday;
- `fonts-cdp.cjs`: platform fonts;
- `inkrows.cjs`: ink rows;
- `remnants.py`, `rump.py`, `stub.py`, `alpha.py`: the remnant search, the rump edge per row, the fragment map and
  the alpha maps;
- `cmp.cjs`: master | asset in source coordinates;
- evidence images:
  - `cow23-master-vs-asset.png` (V2);
  - `z-tail.png` and `z-stars.png` (V1);
  - `card-rightbay-2x.png` (both on the card);
  - `cmp-left.png`, `cmp-right.png` and `cmp-top.png` (the sweep);
  - `type-crops.png`, `vine-2x.png`, `art-pair.png`;
  - `film-15-16-17-25.png`.

## Round 2 (run of 6 December 2026; machine clock 7 December, 03:0x–03:1x UTC)

Verifier, adversarial, after the finisher's round 2 (`D18-fixes.md`, "Round 2").

### Verdict

**Does not ship yet: one should (V3).** No must remains.

The round-1 musts are fixed, and fixed right:
- V1: cow 41's rump, tail loop and hoof, and the star-flowers round them;
- V2: the leftover foreleg above calf 31;
- the finisher's own F2–F5.

But the same kind of fault survives in one place that no scan covered, the herd's top contour. The large silver cow at the
top centre (cow 42) has lost the tip of its tail and its tuft, which went out with a removed neighbour (V3). Two leftover
flecks of removed leaf (V4, V5) are coulds.

All three are pixel fixes to the one shared asset, `assets/herd-met-65576.webp`, with the tool the finisher already has
(`patch_r2.py`). No HTML, word, design.json field or credit changes.

Everything else holds:
- every round-1 review finding still stands fixed, or declined for a sound reason (only the herd asset has changed since
  my round 1);
- every fact and all three Devanagari lines match the slate code point for code point;
- every glyph comes from the web fonts, correctly shaped;
- the check is clean, both films print no warnings, and design.json is complete.

### What I ran and looked at

- `render-design.cjs` on the whole design, with PDFs: **0 problems**, and the same 6 warnings (overlapping text boxes from
  Vesper Libre's tall content box; every measured ink gap is 15 px or more). Renders 03:04 UTC, newer than every source
  (herd asset 02:54, wedding.html 02:08, the rest by 02:06).
- `make-film.cjs --contact-only`: 25.105 s, `"warnings": []`. With `--cut save-the-date`: 15.632 s, `"warnings": []`.
  Contact sheets 03:11 UTC.
- Looked at, once each: `out/sheet.png`, `out/sheet-phone.png`, both `.art.png` side by side, the herd at 1:1 on the card,
  and both contact sheets.
- Zoomed crops: every Devanagari line and the date and time lines. Master | asset at 3–8× for V1, V2, the tail and every
  place the scans flagged.
- Measured, independently of the designer's and finisher's label maps:
  - **Partial-leaf scan.** A whole-asset scan against the master through the one levels move (`verify2/scan.py`). It lists
    every piece of the master's leaf the asset shows only in part, and every place where shown leaf meets hidden leaf. It
    ran at luminance 75, then at 55 to catch tarnished silver.
  - **Dropped-part scan.** Every hidden piece of leaf within 3 px of shown leaf (`detached.py`), to catch parts of kept
    animals dropped whole.
  - **Cards and data.** Ink rows per card, design.json fields and site contrast, the platform fonts per node (CDP,
    read-only, in a render slot), and the facts and code points (`verify/cp.cjs`).
- Git, read-only: the central snapshot `14daa1d` holds the final herd asset (491,358 bytes, identical in size to the
  working file). It supersedes the intermediate version in `e47dc80` that the finisher's record warns about.

### The round-2 fixes, one by one

| Finding | Status | Checked in the asset and the render |
|---|---|---|
| V1 must: cow 41's rump, tail loop, two star-flowers | **fixed, right** | At 3× against the master: the rump ends in its own curve; the tail loop and its descending stroke with the tuft are back; the hoof is whole; all three star-flowers (including the one inside the loop) are whole. No straight edge runs through any leaf. The scan finds no piece of cow 41 or of those star-flowers shown in part, and none of cow 10's silver. |
| V2 must: the leftover foreleg above calf 31 | **fixed, right** | Nothing stands above the calf. Its collar, legs and tail are untouched. The star-flower at x 2592–2622, y 2482–2511 is whole. It touches cow 23's removed leg in the master (the scan's only partial piece there: 431 px of a 24,050 px piece, the rest of which is cow 23), so keeping it whole inside my box was right. |
| F2: cow 20's tail tuft | **fixed, right** | The tail runs on to its tuft at 4×. |
| F3: a star-flower 29 % cut by cow 23's bay | **fixed, right** | Whole. The scan shows it as 361 px of a 725 px piece only because it touches cow 23's silver leg, which stays out. |
| F4: the light line over calf 13's back | **fixed, right** | No leaf of cow 3 is left above the calf's back. |
| F5: a petal tip in cow 32's bay | **fixed, right** | Whole. |
| Round 1 (C1–C9, W1) | **still holds** | Unchanged since my round 1 (02:06–02:08): wedding.html, save-the-date.html, design.json, godhuli.js and the vine strip. The renders measure the same: every ink row is as in round 1's table, and both feet are byte-identical (rows 1400–1919 of the two `.art.png` differ by 0 bytes). C6 and C9 stay declined, for the reasons I accepted in round 1. |

One claim in the finisher's record does not hold:

> No kept animal or star-flower is now cut by a bay, so the concept's "every cow is a painter's, whole" (W1) holds.

It is true of the bays. It is not true of the herd's top contour (V3).

### New findings

#### V3 · should · both cards (shared asset) · cow 42's tail tip and tuft, at the herd's top centre

**Where.**
- Cow 42 is the large silver cow with the bead collar at the top centre of the herd (`work/D18/cows.json` box x 2093–2425,
  y 2079–2287, source pixels).
- In the master its tail rises from the rump to the upper right and ends in a spoon-shaped tuft with a mauve core, at
  x 2436–2454, y 2084–2099.
- The asset shows the tail only to x ≈ 2425, y ≈ 2110.
- The missing tip and tuft are x 2424–2454, y 2084–2111: 218 px of leaf (luminance ≥ 75), 202 of them transparent.
- On the card: x ≈ 836–853, y ≈ 1508–1524, the same on both cards.

**Problem.**
- The tail stops in open ground, about 30 source px (about 18 card px) short, without its tuft. Every other tail in the herd
  ends in its tuft; cow 41's and cow 20's were restored in round 2 for exactly this.
- The crop did not cut the tuft. It lies wholly inside the crop: its top is at y 2084, five rows below the crop's top line
  at 2079.
- The segmentation gave the tuft to a removed cow whose box covers it, and the tuft went out with that cow. That cow is
  cow 40 (x 2169–2454, y 1886–2116) or cow 5 (x 2433–2720, y 1871–2130).
- This is V2's fault in reverse, and the same kind as F2.
- Both reviewers missed it, and so did the finisher's scans, which looked at the bays and the label lines. This cut sits on
  the top contour.

**Why a should, not a must.**
- At phone size it is invisible. At 1:1 the stub reads as a short tail with no ruled edge, so a client would not reject the
  card for it.
- But it shows a kept animal incomplete. That breaks the slate's craft rule (a cow cut by the crop is removed whole "so no
  half animal appears") and the gallery text in `design.json` ("every cow is a painter’s, whole").
- A professional would restore it before release.

**Fix.** The same procedure as V1, in the asset, through `frieze-src-r2.png` and `frieze-debug-r2.npz` with
`patch_r2.py`'s rules:
1. Restore the master's tail from x 2420 to the tuft's end at x 2454, y 2084–2112:
   - the connected piece of leaf at luminance ≥ 75 that contains the shown tail (279 px, box x 2408–2453, y 2084–2125),
     with its own painted rim (luminance ≥ 45 within 2 px of it);
   - through the one levels move (R ×1.032 −8, G ×0.968 +8, B ×0.763 +40.5);
   - with 3 px of the master's own levelled ground round it.
2. Keep out the gold star-flower just above-left of the tuft (x 2420–2448, y 2060–2088). The crop's top line cuts it, so it
   was rightly dropped. Fill with ground (ring median plus the matched grain) the few of its pixels that fall inside the new
   3 px margin (4 in my simulation).
3. Recompute alpha over the whole crop with the mask's 0.8 px feather, as `patch_r2.py` does, so that the old end at
   x ≈ 2425 leaves no break or tone step in the stroke.
4. Check at 300% against the master:
   - one continuous tail from the rump to the tuft, the tuft whole with its mauve core;
   - no straight edge and no speck of the star-flower;
   - the herd's highest point on the card still at about y 1507 (the new mask's top is source y 2081, inside the crop).
5. Re-encode with the same settings (1840 × 745, WebP quality 90, alphaQuality 100, effort 6), render (0 problems), re-run
   both contact sheets, and record the fix in `D18-fixes.md`.

My scratch simulation of steps 1–2 (`verify2/simfix.py`, `herd-simfix.png`, `simfix-4x.png`, outside the repository) shows
the tail running on to its tuft as painted. The small break at the old edge in that copy comes from my crude feather, which
step 3 avoids.

#### V4 · could · both cards (shared asset) · a fleck of removed cow 7's hoof

**Where.** Source x 1715–1724, y 2129–2136 (37 px at luminance ≥ 55, 24 px at ≥ 75). On the card: x 420–425, y 1534–1539,
on the herd's top contour, left of centre.

**Problem.**
- The rest of that silver leg (x 1699–1720, y 2110–2134) is removed, but its hoof tip survives: a pale loop of about
  2 × 4 card px, 1–2 px left of a kept star-flower's left petal (x ≥ 1725).
- At 1:1 it is a speck, but it is still a piece of a removed animal.
- The finisher's cut scan lists the cut edge beside it (x 1691–1718, cow 7), but not the tip that still shows.

**Fix.**
- Fill with ground (ring median plus the matched grain) the shown pixels of that leg's piece (box x 1699–1724,
  y 2110–2136) that lie in x 1713–1724, y 2127–2138. Touch nothing else.
- Keep the star-flower whole, with its own margin.
- Check at 600%.

#### V5 · could · both cards (shared asset) · the dim rim of a removed star-flower in the right bay

**Where.** Source x 2798–2808, y 2707–2714 (43 px, master luminance 55–75). On the card: x 1055–1061, y 1874–1878.

**Problem.** The rest of the star-flower (box x 2798–2829, y 2706–2723) lies in the transparent bay. The dim left tips of
its petals remain as a faint gold smudge, 2–3 px right of a kept star-flower (x ≤ 2796). It is barely visible at 1:1.

**Fix.** Fill those 43 px with ground (ring median plus grain), keeping the kept star-flower and its 3 px margin intact.

V4 and V5 take seconds in the same patch as V3: do them there.

### The independent hunt: what passed

**The herd.** Besides V3–V5, the scans flag only what is meant to be there:
- the V2 and F3 star-flowers touching cow 23's removed leg;
- the top-left calf's hand-traced cut from the removed cows behind it (craft review, round 1 and F4);
- the stubs above cow 42's head (x 2118–2127 and 2158–2172, y 2079–2098):
  - the segmentation gives them to removed cow 2, and they run out through the crop's top line;
  - the designer's hand-traced line cuts them off;
  - the craft review looked at this head at 4× and passed it, and nothing above y 2079 could be restored;
- at luminance 55 only, the edge of the mauve pond band at the foot, below the card's trim (card y 1912 and lower).

Every hidden piece of leaf within 3 px of shown leaf is a whole star-flower, or part of a removed cow, dropped whole as the
slate allows. At 1:1 the herd reads as the painting: no ruled cut, no orphan part and no seam.

**Facts and script lines** (`verify/cp.cjs`, run again).
- Every English line is verbatim from the slate, and 23 May 2027 is a Sunday.
- ॥ श्री गणेशाय नमः ॥, शुभ विवाह and शुभ विवाह की तिथि are identical to `script_lines`, code point by code point:
  - `lang` is sa, hi and hi;
  - there are no hidden characters and no tracking.

**Type.**
- Every glyph comes from the web fonts: Vesper Libre, Vesper Libre Medium (the wedding's शुभ विवाह) and Gilda Display.
  There is no system fallback and there are no console errors.
- Shaping, at 1.3–2.2×:
  - श्री forms its conjunct, and the e-matra sits over ण;
  - नमः ends in the two-dot visarga, and ॥ comes from the same face;
  - ि stands before व, त and थ, and ु hangs under श;
  - की is whole, and the headline bar is unbroken.
- The smallest type is 40 px (about 14 px on the phone), and every line reads on `sheet-phone.png`.
- Contrast is 5.62:1 at worst (the gold invocation); "Save the Date" is at 6.44:1.

**The text-free art.**
- Both `.art.png` are calm, complete pieces.
- The ground is clean from below the band to y 1490: the brightest pixel is 51.7 luminance, which is grain, and no rule or
  text residue remains.
- The herd starts at y 1507.

**The pair.**
- One ground, one herd and one type system; the save-the-date is the lighter, quicker card.
- Culturally there is nothing to add: one Ganesh invocation, in the right register, and no deity or figure drawn.

### Film

- **Main film.** 25.105 s: open 5 bars and close 2, with 3 layers, 11 text images, no rest layer and `"warnings": []`.
  - Frame 0 is the poster: names, date, herd and border.
  - The invocation and heading arrive at 1 s, the hosts at 2 s, the parents at 3 s, and the details and the rule by 5 s.
  - The card holds to 15.8 s, then one fade leads into the close, which holds the names and date to the end.
  - The herd layer is re-cut from the current asset.
  - No particles; parallax 0, vignette 0, shimmer 0; transition fade.
- **Save-the-date cut.** 15.632 s, `"warnings": []`.
  - Frame 0 shows the names and "23 May 2027" over the herd.
  - The card is complete by 3 s, then holds still.
- **Central, already reported by the finisher.**
  - The close drops every line for about a second at 16 s before the names and date return.
  - The fade scales the incoming frame even when it is the same card.
- **Brief 6.4 on both cards** (measured ink):
  - Latin date, time and venue at 40 px or more: 56 / 40 / 40 / 40 px on the wedding; 88 px (Sunday at 44) and 40 px on
    the save-the-date.
  - Names at 120 px; the rule is 3 px of flat ink.
  - All text inside x 135–948, and inside y 189–1354 on the wedding and y 349–1167 on the save-the-date.
  - Names and date inside y 600–1300: 679–801 and 978–1032 on the wedding; 673–795 and 886–1038 on the save-the-date.

### design.json

- **Site blocks.**
  - Both cards: lettering serif, emphasis names, align center, backdrop none, and a full palette (ink, soft, accent,
    accent2).
  - The site colours are 11.29, 10.94 and 5.62:1 on the ground (6.44:1 for the save-the-date's accent).
  - The text zones are {7, 8, 86, 64} and {7, 13, 86, 60}. Both sit on clear ground, between the band (to y 87) and the
    herd (from y 1507).
- **Film block.** Complete (preset, tonic, seed, order, bars, transition, arch, particles for all four scenes, parallax,
  vignette, shimmer, grain, paper, gold). It is identical to both engine-written `film.json` files.
- **Credits.** Both crops are credited with every field, and both asset files are present.
- The concept's "every cow is a painter’s, whole" becomes true once V3 is fixed; no text change is needed.

### Scratch

`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/verify2/`:
- scripts:
  - `scan.py`, `scanT.py` (the luminance-55 variant), `detached.py`, `boxes.py`, `simfix.py`;
  - `cmpstack.cjs` (master | asset in source coordinates), `cardcrop.cjs`;
- evidence:
  - V1 and V2: `v1v2-3x.png`;
  - V3 and V4: `spots-6x.png`, `spots-ab-3x.png`, `card-ab.png`, `tail-2x.png`, `tuft-8x.png`,
    `tuft-master-above-5x.png`;
  - V5: `spots-cd-5x.png`;
  - the rest of the sweep and the type: `detached-4x.png`, `simfix-4x.png`, `herd-1x.png`, `type-crops.png`, `art-pair.png`;
- logs: `render.log`, `film-main.log`, `film-std.log`;
- results: `scan.json`, `scan-55.json`, `detached.json`.

## Round 3 (run of 6 December 2026; machine clock 7 December, 03:4x–04:0x UTC)

Verifier, adversarial, after the finisher's round 3 (`D18-fixes.md`, "Round 3").

### Verdict

**Does not ship yet: one must (V6).**

V3, V4 and V5 are fixed, and fixed right.

But the fault behind round 1's musts survives in one more place, again in the right bay. Calf 18, the small gold calf
at the right end of the herd's middle row, has lost both hind legs to removed cow 23's transparent bay (V6). A kept animal
with the wrong number of legs is the exact tell the slate's `why_not_ai` names. It also makes the concept's "every cow is
a painter’s, whole" untrue.

No earlier scan found it, whether mine, the reviewers' or the finisher's. The legs are thin and dim, the segmentation never
labelled their lower parts, and they join the calf only at luminance 45.

The fix is one more pixel patch to the one shared asset, `assets/herd-met-65576.webp`, with the finisher's own rules
(`patch_r3.py`). No HTML, word, design.json field or credit changes.

Everything else holds:
- every round-1 and round-2 finding still stands fixed, or declined for a sound reason (only the herd asset has changed
  since round 1);
- every fact and all three Devanagari lines match the slate code point for code point;
- every glyph comes from the web fonts, correctly shaped;
- the check is clean, both films print no warnings, and design.json is complete.

Once V6 is fixed and re-checked as described below, including the re-sweep, I know of nothing else that stops the pair.

### What I ran and looked at

- `render-design.cjs` on the whole design, with PDFs: **0 problems**, and the same 6 warnings (overlapping text boxes from
  Vesper Libre's tall content box). Renders 03:41 UTC, newer than every source (herd asset 03:32, wedding.html 02:08, the
  rest by 02:06).
- `make-film.cjs --contact-only`: 25.105 s, 26 frames, `"warnings": []`. With `--cut save-the-date`: 15.632 s, 16 frames,
  `"warnings": []`. Contact sheets 04:01 UTC.
- Looked at, once each: `out/sheet.png`, `out/sheet-phone.png`, both `.art.png` side by side, the herd at 1:1 on the card,
  and both contact sheets.
- Zoomed crops:
  - master | asset at 3–6× for V3–V5, calf 18 and every place a scan flagged, with the designer's labels overlaid where it
    mattered;
  - the cards at 8×, normal and with the contrast stretched ×4 round the ground, for V3–V5 and calf 18;
  - every Devanagari line, and the date and time lines.
- Measured against the master through the one levels move:
  - round 2's scans again: partial leaf at luminance 75 and 55 (`scan.py`, `scanT.py`), now also at 45, and hidden leaf
    within 3 px of shown leaf (`detached.py`);
  - new this round:
    - **orphans** (`orphan.py`): shown pieces beside hidden leaf, and hidden pieces 3–10 px from shown leaf;
    - **contacts** (`contact.py`): every place where shown leaf touches hidden leaf at raw luminance 45 or more, with no
      smoothing, so thin and tarnished legs count;
    - **per kept animal** (`perkept.py`): hidden leaf within 3 px of each kept animal's shown pixels;
    - **unlabelled leaf** (`unassigned.py`): hidden leaf that the segmentation gave to no animal and no star-flower,
      within 3 px of shown leaf. This is the scan that found V6;
    - **loose and dark parts** (`loose.py`, `dark.py`): unlabelled leaf near a kept animal that is not the rim of a removed
      piece; and hidden pixels beside a kept animal whose colour is not the ground's, at any luminance.
  - Facts and code points (`verify/cp.cjs`), and the text boxes, sizes and contrast in both `.qa.json`.
- Git, read-only:
  - HEAD (now `bc32b22`) holds the round-3 herd asset, byte-identical to the working file (491,790 bytes);
  - since `14daa1d` nothing else in the design has changed.

### The round-3 fixes, one by one

| Finding | Status | Checked in the asset and the render |
|---|---|---|
| V3 should: cow 42's tail tip and tuft | **fixed, right** | At 5× against the master, one continuous tail runs from the rump to the spoon-shaped tuft with its mauve core. There is no break or tone step at the old end (x ≈ 2425), no straight edge, and no speck of the star-flower above-left. On both cards at 8× (normal and ×4) the tail reads to its tuft, and the herd's highest leaf is still at y 1507. |
| V4 could: the hoof tip of removed cow 7 | **fixed, right** | The pale loop is gone. Even at ×4 the fill carries the ground's grain with no patch edge, and the kept star-flower beside it is whole. |
| V5 could: the removed star-flower's petal tips | **fixed, right** | Neither smudge nor outline remains. The kept star-flower (x ≤ 2796) is whole, and the bay's edge is unchanged. |
| Rounds 1 and 2 (C1–C9, W1; V1, V2, F2–F5) | **still holds** | wedding.html, save-the-date.html, design.json, godhuli.js and the vine strip are unchanged since round 1, and the renders measure the same. The round-3 patch touched none of the round-2 places. C6 and C9 stay declined, for the reasons I accepted in round 1. |

One claim in the finisher's record does not hold:

> So the concept's "every cow is a painter’s, whole" (W1) now holds on the top contour too.

It holds on the top contour. It does not hold for calf 18 (V6).

### New findings

#### V6 · must · both cards (shared asset) · calf 18's two hind legs, lost in cow 23's bay

**Where.**
- **The calf.** Calf 18 is the small gold calf at the right end of the herd's middle row (`work/D18/cows.json` box
  x 2472–2558, y 2260–2328, source pixels).
  - On the card it spans about x 864–924, y 1611–1663, the same on both cards.
  - Its body and forelegs are whole: all 4,213 of their leaf pixels (x 2472–2548, y 2260–2350) are shown as the master.
- **The legs.** The two hind legs come down from its rump into the place where removed cow 23 (box x 2539–2888,
  y 2312–2563) is cut out to a transparent bay.
  - **Near leg (A)** runs from x 2544, y 2321 to its hoof at x 2552–2558, y 2344–2347. The asset shows it only to
    y ≈ 2333, where the bay's edge crosses it. Its lower shin and hoof are transparent: 44 px at luminance 55 or more,
    x 2552–2557, y 2333–2346.
  - **Far leg (B)**, x 2564–2572, y 2325–2344, is transparent but for 2–5 px at its top: 74 of its 76 px at luminance
    55 or more, and 84 of 89 at 45 or more, are gone.
  - In all, 143 of the 243 leaf pixels (luminance 45 or more) in x 2548–2574, y 2321–2348 are transparent. On the card
    that is x ≈ 909–924, y ≈ 1647–1663.

**Problem.**
- **What shows.** At 5× on both cards, the calf stands on its forelegs and a stump: one hind leg stops mid-shin on the
  bay's edge, and the other is gone. At 1:1 it is small (the legs are about 3 px wide and 16 px long on the card), but
  it is there.
- **The crop did not cut them.** The legs lie wholly inside the crop.
  - The segmentation stops calf 18's label at y 2328 and gives the lower legs to no animal.
  - The star map files three pieces of them as tiny star-flowers of their own: ids 297, 299 and 308, with 35, 8 and
    5 px.
  - So the mask built from the labels dropped them along with cow 23.
- **Why every scan missed it.**
  - At luminance 55 and 75 the hidden parts are separate pieces, not joined to the calf, so the partial-leaf scans saw
    nothing cut. They join the calf only at 45.
  - The per-animal scans look round the calf's labelled pixels, which end 4–6 px above the hidden parts.
  - The finisher's scans looked along the label lines.

**Why a must.**
- It is round 1's V2 in reverse: there a removed cow's leg was left standing, here a kept calf's legs are taken away.
  V2 was a must for the same three reasons:
  - it is structural nonsense (A9): a calf standing on two legs and a stump;
  - it is the "wrong number of legs" tell that the slate's `why_not_ai` says this design avoids;
  - it breaks the slate's "no half animal appears", and makes the concept's "every cow is a painter’s, whole" false.
- **How visible.** No one sees it at phone size. A guest who zooms in on the invitation sees a broken animal, and so does
  anyone looking at the site pack's art or the AD at 1:1.
- Unlike V3 (a tail tuft), this changes the animal, not an ornament.

**Fix.** Use the same procedure as V3, in the asset: start from `r3fix/frieze-src-r3.png` and
`r3fix/frieze-debug-r3.npz`, and apply `patch_r3.py`'s rules.

1. **Restore the legs.** From the master, through the one levels move, restore both hind legs with their hooves as
   whole connected pieces, within the box x 2544–2576, y 2318–2350:
   - **Leg A:** the piece at luminance 45 or more that holds the shown upper leg (179 px, x 2544–2560, y 2318–2347).
     Of it, the 59 px from y 2332 down are missing.
   - **Leg B:** the piece at luminance 45 or more at x 2564–2572, y 2325–2344 (89 px).
   - **The star map's pieces 297, 299 and 308** belong to these legs: restore them with the legs. They are separate
     at luminance 45 from the shown star-flower 263 (x 2569–2597, y 2305–2333).
   - **Margin:** 3 px of the master's own levelled ground round both, which carries their dark outline.
2. **Keep the neighbours as they are.**
   - Keep out anything of cow 23 or of a removed star-flower that falls inside the new margin. Fill it with ring-median
     ground plus the matched grain. In the master only one stray pixel of hidden leaf (x 2574, y 2336) lies within
     5 px of the legs, so there is next to nothing to fill.
   - Leave the two shown star-flowers beside the legs as they are (x 2569–2575, y 2318–2328, and x 2544–2547,
     y 2338–2345).
3. **Recompute alpha** over the whole crop with the mask's 0.8 px feather, so the old edge across leg A at y ≈ 2333
   leaves no break or tone step.
4. **Check the legs.**
   - At 300% against the master: both legs reach their hooves as painted, with no straight edge, no step in leg A and
     no leaf of cow 23.
   - At 8× on both cards, normal and with the contrast stretched ×4.
5. **Re-sweep the whole herd** with `verify3/unassigned.py` (luminance 45) and `verify3/loose.py`. Confirm that every
   hidden, unlabelled piece of leaf beside shown leaf is the rim of a removed piece or a grain speck.
6. **Finish.**
   - Re-encode with the same settings (1840 × 745, WebP quality 90, alphaQuality 100, effort 6).
   - Render (0 problems) and re-run both contact sheets.
   - Record the fix in `D18-fixes.md`.

### The independent hunt: what passed

**The herd.** Besides V6, the scans flag only what is meant to be there:
- **Star-flowers removed whole.** The segmentation merged some star-flowers into cows 11, 13, 14, 20 and 35, and the
  designer's hand-traced cuts remove them whole. Each one checked here is either all shown or all gone.
- **The V2 and F3 star-flowers** touching cow 23's removed leg: whole.
- **Removed cows' parts, gone whole.** The legs and leaf of removed cows 3, 5 and 7 on the top contour, and cow 10's
  silver beside cow 41.
- **Cow 41.** Its tail arc, tuft and the star-flowers between its legs are as painted. The star-flowers further right
  are dropped whole.
- **The stubs above cow 42's head** (x 2118–2127 and 2158–2172, y 2079–2098).
  - They are the forelegs of removed cow 2, resting on the head, and they run out through the crop's top line.
  - Nothing above y 2079 can be restored. On the card they read as the poll of the head, so they stay accepted, as in
    rounds 1 and 2.
- **Rims and specks.** The rims of removed star-flowers, and grain specks in the ground; the scans at luminance 45 pick
  these up.
- **Edges.**
  - A pale disc cut by the crop's right edge (x 2832–2840, y 2590–2601) is hidden; on the card it would be the last
    5 px.
  - The pond band below the card's trim.
- **The silver calf's ear** on the top contour is whole.
- **Dark parts.** No dark part of a kept animal is hidden: `dark.py` finds nothing, even at a colour distance of 12 from
  the local ground.
- **The bay's alpha edge** is invisible at 1:1. It shows only when the contrast is stretched ×4.

**Facts and script lines.**
- Every English line is verbatim from the slate, and 23 May 2027 is a Sunday.
- ॥ श्री गणेशाय नमः ॥, शुभ विवाह and शुभ विवाह की तिथि are identical to `script_lines`, code point by code point, with
  `lang` sa, hi and hi.

**Type.**
- Every glyph comes from the web fonts: Vesper Libre, Vesper Libre Medium and Gilda Display.
- The shaping is right, checked again in zoomed crops: श्री's conjunct, the visarga, the ि placement, ु under श,
  and की.
- The smallest type is 40 px (about 14 px on the phone).
- The worst contrast is 5.62:1 (the gold invocation); "Save the Date" is at 6.44:1.

**The text-free art.** Both `.art.png` are calm, complete pieces. Their feet (rows 1400–1919) are identical, and the herd
starts at y 1507.

**The pair.**
- One ground, one herd and one type system: one hand.
- Culturally there is nothing to add: one Ganesh invocation, in the right register, and no deity or figure drawn.

### Film

- **Main film.** 25.105 s, open 5 bars and close 2, with 3 layers, 11 text images and `"warnings": []`. It reads as in
  round 2:
  - the poster at frame 0;
  - the invocation and heading at 1 s, the hosts at 2 s, the parents at 3 s, and the details and the rule by 5 s;
  - a hold to 15.8 s, one fade, then the close with the names and date.
  - The herd layer is cut from the round-3 asset, so V6 shows in the film too. Re-run it after the fix.
- **Save-the-date cut.** 15.632 s, 2 layers, 7 text images, `"warnings": []`.
  - The names and "23 May 2027" are over the herd at frame 0.
  - The card is complete by 3 s, then holds still.
- **Central, already reported by the finisher.** The close drops every line for about a second at 16 s.
- **Brief 6.4 on both cards.** The HTML is unchanged and the sizes in both `.qa.json` match round 2's, so round 2's ink
  measurements stand.
  - Latin date, time and venue at 40 px or more: on the wedding, 56 / 40 / 40 / 40 px; on the save-the-date, 88 px
    (Sunday at 44) and 40 px.
  - Names at 120 px, and the rule is 3 px of flat ink.
  - All text inside x 129–951. Boxes run from y 177 to 1355 on the wedding and from y 323 to 1197 on the save-the-date.
  - The names and date sit inside y 600–1300:
    - wedding: names 661–802, date 955–1061;
    - save-the-date: names 655–796, date 917–1084.

### design.json

- **Site blocks.** Both cards: lettering serif, emphasis names, align center, backdrop none, and a full palette.
  - The text zones are {7, 8, 86, 64} and {7, 13, 86, 60}.
  - Both sit on clear ground, between the band and the herd (which starts at y 1507).
- **Film block.** Complete: preset pahadi-bansuri, tonic A, seed 131, `order` [], bars open 5 and close 2, transition
  fade, `arch` null, particles none for all four scenes, parallax 0, vignette 0, shimmer 0, grain 0.02, paper and gold.
- **Credits.** Both crops are credited with every field.
- **Concept.** Its "every cow is a painter’s, whole" becomes true once V6 is fixed; no text change is needed.

### Scratch

`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/verify3/`:
- **Scripts.**
  - Scans: `scan.py`, `scanT.py`, `detached.py`, `orphan.py`, `contact.py`, `cut45.py`, `perkept.py`, `unassigned.py`,
    `loose.py`, `dark.py`.
  - V6 measurement: `legs18.py`.
  - Crops: `candov.py` (master | asset | labels), `cmpL.cjs` (master | asset), `cardz.cjs` (card, normal and ×4).
- **Evidence.**
  - V3–V5: `r3fixes-5x.png`, `card-r3fixes-8x.png`.
  - V6: `cow18-23-3x.png`, `calf18-card.png`, `rightbay-3x.png`, `rightbay-6x.png`.
  - The sweep: `una-top-4x.png`, `cand-a.png` to `cand-g.png`, `cand-bay.png`, `top-contour-4x.png`,
    `cow42-head-above.png`, `row4-6x.png`, `card-head-row4-8x.png`, `card-ghost-8x.png`.
  - Type and art: `type-crops.png`, `art-pair.png`, `herd-1x.png`.
- **Logs.** `render.log`, `film-main.log`, `film-std.log`.
- **Results.** `scan.json`, `scan-55.json`, `scan-45.json`, `detached.json`, `orphan-55.json`, `contact-45.json`,
  `cut45.json`, `perkept.json`, `unassigned-45.json`.

## Art director's rulings (7 December 2026)

Verifier, adversarial, after the finisher's work on AD1 (`D18-fixes.md`, "Art director's rulings"). I changed nothing in
the design or film folders except the outputs that my render and my two contact-sheet runs rewrite, and they came out as
the finisher's, byte for byte (the PDFs differ only in CreationDate and ModDate). My scripts, crops and measurements are in
the scratch folder `work/D18/verify4/`, outside the repository.

### Verdict

**Ships. AD1 is in, in the asset and on both cards, and it is done well. The sweep's own find, calf 13's far hind leg,
is fixed right too. No must, should or could remains.**

- **Calf 18 stands on four legs.** Both hind legs reach their hooves as painted, shown as the master through the one
  levels move. There is no step at the old cut (y ≈ 2333), no straight edge and no leaf of cow 23, and the neighbours are
  as they were.
- **The encode is the ruled one.** Re-encoding the finisher's lossless source (`ad1/frieze-src-ad1.png`) with
  `r2fix/enc.cjs` at quality 90, alphaQuality 100 and effort 6 gives the installed asset byte for byte (1840 × 745,
  492,222 bytes).
- **Only the two legs changed on the cards.** On both cards' full, art and phone renders, every pixel that moves by
  more than 13 levels against round 3 lies at the two legs: card x 117–129, y 1572–1591 and x 908–925, y 1647–1664.
  Above the herd nothing moved at all.
  - Elsewhere the re-encode shifts the herd by at most 13 levels (1.1 on average in the asset).
  - Its error against the lossless source is the same as round 3's: 2.916 levels against 2.915 on average.
- **My own sweep, built differently from the finisher's, finds no other lost limb, hoof, tail, ear or horn.**
- **Everything else holds:**
  - the facts and the three Devanagari lines, code point for code point;
  - the check: 0 problems and the same 6 warnings;
  - both films, with `"warnings": []`;
  - brief 6.4 and both site blocks.

### What I ran and looked at

- `render-design.cjs` with PDFs: **0 problems**, and the same 6 warnings as every round (overlapping text boxes from
  Vesper Libre's tall content box). Renders at 05:00 UTC, newer than every source (herd asset 04:45).
  - Every PNG, both QA files and `check.json` are byte-identical to the finisher's 04:45 render.
  - Apart from the file paths, both QA files equal round 3's.
- `make-film.cjs --contact-only`: 25.105 s, 26 frames, `"warnings": []`.
- `make-film.cjs --cut save-the-date --contact-only`: 15.632 s, 16 frames, `"warnings": []`.
- Both contact sheets (05:15 UTC) are pixel-identical to the finisher's 04:48 runs. The engine (`make-film.cjs`,
  `_engine/invite.js`) is unchanged since 6 December.
- Looked at, once each: `out/sheet.png`, `out/sheet-phone.png` and both contact sheets.
- Zoomed crops:
  - **calf 18** in the asset, master | round 3 | now: at 6×, and the legs at 10× stretched ×4;
  - **calf 13** the same way: at 5×, and the leg at 12× stretched ×4;
  - **both legs on the cards** at 8×, normal and stretched ×4, as the master at card scale | round 3 | wedding |
    save-the-date;
  - **both legs on the cards at 300%**: round 3 | wedding | save-the-date;
  - **the whole herd** in eight ghost tiles at 2× (master | asset, with hidden leaf in magenta);
  - **close-ups at 4–8×** of every place my scans flagged, and of calf 12, calf 13's rear, cow 35's rear, calf 31 and
    cow 42's head.
- Measured:
  - **`ad1check.py`:** both legs row by row, their margin, the neighbours and calf 13's box, against the master and
    round 3;
  - **the lossless source against round 3's** (`r3fix/frieze-src-r3.png`): it changed in two places only, x 1197–1222,
    y 2195–2230 and x 2544–2580, y 2322–2355;
  - **the re-encode** above;
  - **pixel diffs** of all six renders against the finisher's pre-ruling copies (`ad1/before-out/`);
  - **the finisher's two re-sweeps**, run again from copies on round 3's asset and on today's;
  - **three sweeps of my own** (see "The sweep");
  - **facts and code points** (`verify/cp.cjs`).
- Git, read-only:
  - the AD1 asset was committed in `575fd3e` (05:05 UTC). HEAD holds it, byte-identical to the working file, and the
    parent commit holds round 3's (491,790 bytes);
  - wedding.html, save-the-date.html, design.json, godhuli.js and the vine strip last changed in `425f209` (02:12 UTC),
    before round 1.

### The ruling, checked

| Part of AD1 | Status | Checked in the asset and on the cards |
|---|---|---|
| Leg A (x 2544–2560, y 2318–2347; the 59 px from y 2332 down missing) | **in, right** | The piece at luminance ≥ 45 that holds leg A runs from the thigh to the hoof at y 2347 (309 px, x 2540–2560, y 2312–2347). It is opaque in every row; in round 3, 59 of its pixels were transparent. It deviates from the levelled master by 3.7 levels on average (max 12.7, codec). At 10× stretched ×4 there is no break, step or straight edge at the old cut. |
| Leg B (x 2564–2572, y 2325–2344, 89 px) | **in, right** | All 89 px are opaque (84 were transparent), down to the hoof at y 2344. Deviation 4.7 levels on average, max 15.3. |
| Star pieces 297, 299 and 308 | **in** | 35, 8 and 5 px, all inside the legs (297 in leg B; 299 and 308 in leg A), and all shown. |
| 3 px of the master's levelled ground | **in** | The 420 px margin is 302 px opaque and 118 in the feather, with none transparent. The opaque pixels deviate from the levelled master by 3.5 levels on average (max 9.6), so the legs keep their own dark outline. |
| Cow 23 and the removed star-flowers kept out; the stray pixel becomes ground | **in** | Besides the legs, one leaf pixel became opaque: x 2574, y 2336. It is filled with ground and does not show the master's leaf. No leaf of cow 23 shows, and the bay's edge is unchanged elsewhere. |
| Star 263 and the star-flower at x 2544–2547, y 2338–2345 left alone | **in** | In the lossless source neither changes colour. One pixel of star 263 gains 3 levels of alpha. The star-flower's right-hand rim (x 2546–2547) gains 1–6 levels of alpha where the legs' new feather meets its own. Neither shows at any zoom. |
| Alpha recomputed with the 0.8 px feather | **in** | The changed alpha carries intermediate values all round both patches (330 px at calf 18, 175 at calf 13), with no hard edge at 10× ×4. |
| Checked at 300% and 8× on both cards, normal and stretched ×4 | **done, and it holds** | Both cards are identical across the herd band (y 1505 down), pixel for pixel. Calf 18 stands on four legs, both hind legs reaching the ground as painted. The restored edge shows only under ×4, as the rest of the bay's edge does. |
| Re-sweep with `unassigned.py` and `loose.py` | **done; the counts hold** | Unassigned pieces 32 → 29. Gone: calf 18's two leg pieces and calf 13's leg piece. The V5 piece is 27 px instead of 28 (one pixel, the codec). Loose pieces: 5 within 3 px and 29 within 8 px, the same before and after. |
| Sweep of kept animals at removed animals' bays | **done; one more find, fixed right** | Calf 13's far hind leg; see the next row. |
| Calf 13's far hind leg (found by the sweep) | **fixed, right** | The 143 px leg with its hoof (x 1205–1216, y 2194–2222) shows as the master. At 4×, calf 13's tail and both hind legs run to their ends as painted. Cow 15's gold shown as the master is 4 px, the same 4 as in round 3 (x 1219–1220, y 2208–2209). Its 59 px fill reads as ground at 8× and ×4. Under ×4 the hoof keeps a faint warmth: it is the master's own, as on the near hoof, which has shown since round 1. |
| Re-encoded at 1840 × 745, WebP quality 90, alphaQuality 100, effort 6 | **in** | My re-encode of the lossless source reproduces the asset byte for byte (sha1 `43689050…`). |
| Render with 0 problems, both contact sheets, recorded in `D18-fixes.md` | **in** | 0 problems; both films print `"warnings": []`; the record is under "Art director's rulings" in `D18-fixes.md`. |

A correction to my round-3 record: I called calf 18 "the small gold calf". It is silver: the median red minus blue of
its leaf is 13, like calf 13's 18. The coordinates were right, so the ruling and the fix are unaffected.

### The sweep: what I looked for, and what passed

My sweep looks for the same losses as the finisher's, by different means.

- **Ghost map** (`ghostmap.py`). It marks every master pixel of leaf (luminance ≥ 42) that the asset does not show
  (alpha under 128, or a fill 30 or more levels darker), counting runs of 4 px or more. That is 180,303 px, almost all
  of them removed animals and dropped star-flowers.
  - I looked along every hidden edge of every kept animal, in eight 2× tiles of master | asset with the hidden leaf in
    magenta.
  - Close-ups at 4–8× of the doubtful places:
    - calf 12's tail runs to its tip under removed cow 3's legs;
    - calf 13's tail and both hind legs are whole;
    - cow 35 has no tail in the master by its rump;
    - calf 31 and the V2 star-flower are whole.
- **Mislabelled leaf** (`mislabel.py`), calf 13's kind of loss: hidden leaf that the labels give to a removed animal,
  or to none, whose colour (gold or silver) is not that animal's own, within 4 px of a shown kept animal of the same
  colour. It finds 7 pieces, and none belongs to a kept animal:
  - three gold star-flowers dropped whole:
    - in cow 32's label, cut by the crop's right edge (x 2815–2839, y 2602–2632);
    - in cow 7's label, above cow 11's back (x 1897–1925, y 2102–2129);
    - in cow 23's bay (x 2540–2570, y 2396–2419);
  - the foreleg and hoof of the removed cow above calf 13. It ends above the calf's back, at the designer's hand cut;
  - the stub's rim and grain beside cow 42's head;
  - a grain speck above cow 24's back.
- **Star labels partly shown** (`partstars.py`), calf 18's kind of loss: a star label with both shown and hidden leaf,
  as 297, 299 and 308 were inside its legs. There are three, and each is right:
  - **star 333** covers cow 20's tail, shown whole, and a star-flower dropped whole;
  - **star 183** is a star-flower above cow 11's back, dropped whole. Its 15 "shown" pixels are dark rim pixels
    painted as ground;
  - **star 257** is a kept star-flower whose right petal tip touches a dropped one. 4 rim pixels sit in the feather,
    under 1 px on the card.
- **Cow 42's head.** The stubs above it stay as documented: the designer's hornless cut (`D18-design.md`), passed by the
  craft review at 4× and by rounds 1–3. AD1 did not touch them, and nothing above y 2079 can be restored.

### Facts, type, the art and the pair

- `verify/cp.cjs` again:
  - every English line is verbatim from the slate, and 23 May 2027 is a Sunday;
  - ॥ श्री गणेशाय नमः ॥, शुभ विवाह and शुभ विवाह की तिथि are identical to `script_lines`, code point by code point, with
    `lang` sa, hi and hi.
- Above the herd every render (full, art and phone, on both cards) is pixel-identical to round 3's. So the fonts, the
  shaping, the sizes and the margins are as verified then: no fallback and nothing cut off.
- Both `.art.png` are complete pieces. Their herd bands equal the full renders', and they differ from round 3 only at the
  two legs.
- The pair has the same herd, pixel for pixel, the same ground and the same type system: still one hand.

### Film

- **Main film.** 25.105 s, open 5 bars and close 2, 3 layers, 11 text images, `"warnings": []`. It reads as in round 3:
  - the poster at frame 0, and the build to the rule by 5 s;
  - the hold, one fade, then the close with the names and date.

  The herd layer is now cut from the AD1 asset.
- **Save-the-date cut.** 15.632 s, 2 layers, 7 text images, `"warnings": []`. The names and the date are over the herd
  at frame 0, and the card is complete by 3 s.
- **Central and unchanged.** The close drops every line for about a second at 16 s, as already reported.

### Brief 6.4 and the site block

The text is unchanged and both QA files equal round 3's, so round 3's measurements stand.
- **Sizes.** Latin date, time and venue at 40 px or more:
  - on the wedding, 56, 40, 40 and 40 px;
  - on the save-the-date, the date at 88 px (Sunday at 44) and the venue at 40.

  The names are at 120 px, and the rule is 3 px.
- **Safe areas.**
  - All text lies inside x 129–951. Its boxes run from y 177 to 1355 on the wedding and from y 323 to 1197 on the
    save-the-date.
  - The names and date sit inside y 600–1300: on the wedding, names 661–802 and date 955–1061; on the save-the-date,
    names 655–796 and date 917–1084.
- **Site blocks.** design.json is unchanged. The text zones {7, 8, 86, 64} and {7, 13, 86, 60} (card y 154–1382 and
  250–1402) sit on clear ground. The vine band ends at y 87, and the herd starts at y 1507 on both cards, as before.

### Remaining

Nothing. The concept's "every cow is a painter’s, whole" now holds for calf 18 and calf 13.

### Scratch

`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/verify4/`:
- **Scripts.**
  - `ad1check.py`: the ruling, part by part.
  - `ghostmap.py`, `mislabel.py`, `partstars.py`: the sweep. `sites.py` was a first try at it, superseded by
    `ghostmap.py`.
  - `panels.py` (source: master, round 3 and now), `cardpanels.py` (the cards at 8×), `mg.py` and `cands.py`
    (master | ghost close-ups).
  - `rescan_unassigned.py` and `rescan_loose.py`: the finisher's, copied.
- **Evidence.**
  - AD1 in the asset: `calf18-6x.png`, `calf18-legs-10x-stretch.png`, `calf13-5x.png`, `calf13-leg-12x-stretch.png`.
  - AD1 on the cards: `card-calf18-8x.png`, `card-calf18-8x-stretch.png`, `card-calf13-8x.png`,
    `card-calf13-8x-stretch.png`, `cards-300.png`.
  - The sweep: `ghost-2x-r0c0.png` to `ghost-2x-r1c3.png`, `z-*.png`, `cand-m1.png`, `cand-m2.png`, `cand-stars.png`.
- **Data and logs.**
  - Results: `ad1check.json`, `mislabel.json`, `una-head.json` and `una-now.json` (with their logs), `hidden.npy`.
  - Runs: `render.log`, `film-main.log`, `film-std.log`.
  - Copies: `herd-head.webp` (round 3's asset), `reenc-e6.webp` (my re-encode), `prev-out/` (the finisher's renders) and
    `contact-*.prev.png` (the finisher's contact sheets).
