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
