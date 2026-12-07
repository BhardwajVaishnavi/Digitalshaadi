# D18 Godhuli Bela: craft review

Independent craft review of `designs/18-godhuli-bela/` (wedding.html, save-the-date.html, design.json, assets) and of both
film contact sheets, by a reviewer who did not make the design. Severities as PRODUCTION.md defines them; items cited
from research/brief.md §2 (A1–A25, P1–P25), §4 and §6.3–6.5.

## Verdict

**Ship after the musts and shoulds.** No must. Four shoulds (C1–C4), five coulds (C5–C9).

The art is the design's strength and nothing on either card looks generated: every cow is the Met painter's, whole,
with its bead collar and its cracked gold or silver leaf; the vine band is crisp at 2.4×; the painting's ground meets the
card's ground with no step (inside minus outside along the herd's contour: −0.4, 0.0, −1.1 levels); no figure part
enters either crop; the Devanagari is correctly shaped; every line reads on the phone and in greyscale. On the wedding
card, the herd bleeding off the foot under twelve quiet lines is carried out with conviction. What keeps the pair from
shipping as it is:

1. on the save-the-date the herd floats as a cut-out island over a bare foot (C1);
2. the wedding card's details have no second level: the date is one of six near-identical lines under the names (C2);
3. "Save the Date" is the weakest line on its own card (C3);
4. the main film builds the same card twice, with a ghosted herd in each dissolve (C4).

## Render currency

Renders in `out/` (01:09 UTC, 7 Dec) are newer than wedding.html (00:59), save-the-date.html (00:58),
`assets/godhuli.js` (01:02) and both crops (00:45, 00:58). The contact sheets (01:02:59 main, 01:04:50 cut) are newer
than the HTML and godhuli.js; design.json (01:06) is newer than both sheets, but its film block matches both
`film.json` files field for field. Everything judged is current.

## What I looked at

`out/sheet.png`, `out/sheet-phone.png`, both `.art.png` side by side, greyscale copies of both cards at phone width, a
1:1 crop of the wedding's text column, 2–3× crops of the invocation, both Devanagari headings, the names and ampersand,
the date and time lines and the save-the-date's date; the wedding's lower third at 1:1 and the save-the-date's lower
half at 0.5×; the herd's top contour at 2× in three segments, both flanks at 2×, the top-left calf at 2× and 4×, the
hornless silver head at 4×, both ends of the vine band at 2.4×; both contact sheets, with frames 8, 9, 10, 22 and 23 of
the main film enlarged; the pilot's wedding card once, for the minimum bar.

Measured: ink rows, gaps and centring (full minus art); contrast; the two creams' colour difference; the seam; the
herd's extent per row on both cards; the removed cows' positions (from the designer's `cows.json` and
`frieze-cfg.json`); the vine crop's gold per row; Vesper Libre's and Gilda Display's figure bounds and Vesper's GSUB
features; the headings' widths at 400 and 500; the film text layers' alpha; the engine's fade; the music's loudness at
the end. Crops: the scratch folder `work/D18/rev-craft/`.

Measured ink (y, px). Wedding: border 0–94, invocation 185–226, शुभ विवाह 279–376, hosts 442–471, request 496–588,
names 679–801 (x 135–948), parents 861–899, date 979–1021, times 1039–1131, venue and city 1181–1273, rule 1333–1335,
herd 1507–1920. Save-the-date: heading 299–396, Save the Date 442–471, names 623–745, Sunday 836–878,
23 May 2027 907–988, city and note 1034–1117, herd 1321–1746, bare ground 1747–1920. Every line is centred within
3 px of x 540.

## Findings

### C1 · should · save-the-date · the herd (y 1321–1746) and the bare foot (y 1747–1920)

**Problem.** The plate stops on a straight, full-width row of whole rosettes at y 1746, with 174 px of bare indigo
under it. Above that row its sides are inset 106–323 px from the card's edges, down to y ≈ 1500 on the left and
y ≈ 1620 on the right. So the herd reads as an island cut out of the painting and pasted across the lower middle of the
card: a ragged top, stepped flanks and a ruled base hanging in the air. The text-free art shows it most plainly (P5: the
plate's cut base is a crop line shown in open ground, not at the card's edge; P22). The designer's aim, the painting's
band "walking across the middle of the card", needs a band that runs edge to edge; this crop does that only in its
bottom 125 px. On the wedding card the same plate bleeds off the foot, the card's edge trims the rosette row and the
herd stands on the card's edge, so the problem does not arise there.

**Fix.**
- Place the herd as on the wedding card: plate top 1505 (now 1319), so it bleeds 22 px past the foot.
- Move the whole text block down 40–60 px so it sits optically centred in the larger ground above. At +60 the names are
  at 683–805 and "23 May 2027" at 967–1048, still inside y 600–1300.
- Widen the save-the-date card's `site.textZone` h from 50 to about 60.

This replaces the slate's centre-low position (y 1330–1756), which does not hold up in the render. The pair then shares
one herd position; the save-the-date still differs by its missing border and invocation and its large date (A24).

### C2 · should · wedding · the details block (y 861–1273), above all the date line (y 979–1021)

**Problem.** The date is not the card's second level.
- It is set at 44 px among lines at 40 and 44 px. A 10% step does not register on a phone.
- The only other difference is colour. The hosts, request and parents are #e8e1d0 and the details #f0e4c7: ΔE 6.6 at
  the same lightness (L* 89.7 and 90.8), identical in the greyscale copy.
- So under the names, six lines of one roman at what reads as one size run from the parents to the city. Nothing ranks
  the date above the venue. STUDIO.md (Typography) asks for names, then date, then venue and time; P11 asks for
  hierarchy from size, case and space rather than colour.

It matters most on the film's poster frame, where the date is the only line beside the 120 px names and reads as a
footnote to them. The pilot, the minimum bar, sets its date apart in tracked small caps. Vesper Libre has no small
caps, so here size must do it.

**Fix.**
- Set "Sunday, 23 May 2027" at 56 px (Vesper Libre 400, cream; about 520 px wide).
- Bring the two time lines from 44 to 40 px, and the invocation with them (brief §4.3 gives 28–36 px for a one-line
  invocation; 40 px stays within 6.4). The card keeps four sizes: 120 / 88 / 56 / 40.
- Keep about 79 px of air from the parents line to the date and about 22 px from the date to the time, so the date heads
  the details.

Alternative for the art director: the same line in Gilda Display at 56 px (537 px), whose figures are true lining,
pairing the poster's two elements. The slate gives Gilda to the names alone.

### C3 · should · save-the-date · "Save the Date" (y 442–471, ochre #b58a55 at 40 px)

**Problem.** The card's English function line is its smallest and lowest-contrast line:
- 4.57:1 on the flat ground and 4.39:1 at worst against the grain (P21 asks 4.5:1 for body text; the studio QA warns
  under 4.5:1 below 48 px);
- the faintest line in the greyscale copy;
- exactly the "small low-contrast line that Canva's layer separation would paint out" that P23 warns of.

Guests who do not read the Devanagari heading cannot see at a glance what the card is.

**Fix.**
- Lighten the ochre to #cfa871 (6.44:1): still the godhuli ochre, no new hue.
- Set the line at 44 px, the size "Sunday" already uses, so the card keeps four sizes.
- Make the same change in three places: `--ochre` in save-the-date.html, and in design.json at
  `palette.per_function.save-the-date.accent`, `palette.others`, and the save-the-date card's `site.palette.accent`.

### C4 · should · film (main, `films/18-godhuli-bela/`) · 0–31.4 s

**Problem.** The same card is built twice, with a ghosted herd between.
- Every role on this wedding card is one the engine's opening shows (groups 1–3 and the details). So the opening
  assembles all twelve lines within its 9.5 s and holds them.
- At about 9–9.5 s it dissolves into the wedding scene, which is the same card. The engine's fade scales the incoming
  frame from 1.04 to 1.0, so for about half a second the herd and the text show double (frame 9.00).
- At 10 s the card is almost empty again and rebuilds line by line (frame 10.00). शुभ विवाह is wiped in left to right:
  a second ink treatment beside the names' (6.5 rule 7: one special treatment per film).
- At about 22 s a second same-card dissolve ghosts the herd again, before the close writes the names in once more.

The guest watches the invitation assemble, vanish and reassemble for no reason (P25: every motion has a cause). A25
does not quite fail (nothing boils, warps or floats), but the ghosting is close to the tells it lists. The film also
runs 31.4 s, against the 20–30 s that brief 6.3 sets for a single with a save-the-date.

**Fix.**
- **Design.** Add `"order": []` and `"bars": {"open": 5, "close": 2}` to design.json's film block. make-film takes the
  empty list (`F.order || …`) and runs open → close:
  - the card is built once and held for most of the open's 15.8 s;
  - the Devanagari heading arrives as a line, not a wipe;
  - there is one dissolve instead of two;
  - the film comes to about 25 s, still the wedding card alone, as 6.3 asks.

  Re-run the contact sheet to confirm.
- **Central.** Report the fade as well: when both scenes show the same card, it should not scale the incoming frame.
  The engine's arch and mandala transitions already draw it at scale 1. Every film that dissolves a card into itself
  shows this ghosting.

### C5 · could · save-the-date · शुभ विवाह की तिथि (y 299–396, Vesper Libre 500 at 88 px, 626 px wide)

**Problem.** The heading is the heaviest mass on the card. It takes the eye before the names, and before the big date the
card exists to show (P1: one hero). At the same 88 px the date is set in 400, so the heading out-weighs it.

The slate measured this line at 606 px, which is its width in 400 (603.8 px). The designer's reason for 500, that the
headline "holds its own beside the 120 px names", fits the wedding's short heading, not this 626 px one.

**Fix.** Set the heading in 400 (604 px), the date's weight. Keep 500 on the wedding's short शुभ विवाह (331 px), which does
not compete.

### C6 · could · save-the-date · "23 May 2027" (y 907–988, Vesper Libre 400 at 88 px)

**Problem.** Vesper Libre has only one set of figures, and they are not true lining. Its GSUB has no `lnum`, so the
cards' `lining-nums` does nothing. Measured on the font:
- 3, 4, 5 and 9 sit 5–6% of the em below the baseline, and 7 sits 4% below;
- the figures stand at 85–91% of the cap height.

At 88 px the hero date's 3 and 7 hang 4–5 px below the baseline, and every figure stands shorter than the M of "May", so
the line bounces (P12: lining figures in every date). At 44 px the dip is 2 px and does not matter.

**Fix.** If the art director accepts a slate change, set "23 May 2027" in Gilda Display at 88 px (about 509 px wide):
the names' own face, whose figures are lining by default (on the baseline, 1 px overshoot). Otherwise accept the bounce
as Vesper's character.

### C7 · could · wedding · the top edge (y 0–5) across the vine band

**Problem.** The vine strip's crop starts at source y 270, inside the painting's upper gold rule, whose lower edge
wavers between source y 270 and about 282. So a wavering sliver of gold 0–5 px deep runs along the card's top edge:
none in 18% of columns, and 3–5 px in just over half.
- On screen it is a flickering hairline at the trim.
- In print the guillotine takes it unevenly, so some cards show a gold edge and others none (P24; P5: a crop by the
  card's edge should be deliberate).

**Fix.** Start the strip at source y ≈ 285, below the rule. Then:
- the vine bleeds off the top (it fills about a quarter of the columns at that row);
- the lower rule alone closes the band;
- the band ends at about y 88 instead of 94.

Give the 6 px to the gap above the invocation.

### C8 · could · wedding · between "Dinner to follow" (ink to 1131) and "Ratan Bagh Haveli" (from 1181)

**Problem.** The 49 px gap between the time block and the venue block is 2.6% of the card's height. That is under the 3%
that brief §4.3 sets as the smallest gap between groups, so the details run together as one block.

**Fix.** With C2, open the gap to about 63 px: move the venue, the city and the rule down 14 px. The air between the rule
and the herd stays above 150 px.

### C9 · could · both cards · the herd's flanks

**Problem.** The herd reaches the card's sides only in its lower rows. Measurements are on the wedding card; the
save-the-date shows the same plate 186 px higher. Cow numbers are as in `scratch/work/D18/cows.json`.

The left flank:
- Inset 110–190 px from the herd's top down to y ≈ 1687. This is the bay left where cow 15, cut by the window, was
  removed, and the top-left calf overhangs it.
- Below y ≈ 1787, a strip of 44–88 px of bare ground above the rosette row, where cows 33 and 36 were removed.

The right flank:
- Inset 100–200 px down to y ≈ 1770: a notch at x ≈ 880–1080 where cows 10 and 23 were removed.
- Below that, within 10–40 px of the edge.

So the flanks read as a stepped cut-out rather than a band running off the card.

**Fix.** Try the 1840 px source window shifted in 20 px steps up to ±120 px.
- By the cows' bounding boxes in cows.json, a window at x 900–2740 cuts no cow on the left: cow 15 stays whole, under
  the calf.
- A window at x 1100–2940 cuts none on the right.

Check each window at 100% for figure parts (A11), and keep the one whose sides fall between cows. If none is cleaner,
accept the flanks as they are.

## The designer's open questions

- **P10, the 3 px rule.** No finding. The design declares no foil ("the gold is the painting's own leaf and never
  foil"). The rule is flat ink, which brief 6.4 allows at 3 px (foil rules need 5 px), and it reads as a line on the
  phone render. P10 passes.
- **P19, the 36-character parents line.** No finding: it is within "about 34" and breaks nowhere.
- **The top-left calf.** Keep it.
  - Measured on the render, its forequarters come within 2–3 px of the silver cow's rump, and a star-flower sits under
    its forehooves.
  - So at 1:1 and at phone size it reads as a calf leaping at the cow's heels, as the painting's calves do, not as a
    sticker.
  - The weak point is the bare bay under it, where cow 15 was removed. C9's window test can fill it.
- **The engine's same-card fade.** C4. A design-side change removes one of the two dissolves and the double build. The
  fade itself is central.

## Checklists (W = wedding, S = save-the-date)

| Item | W | S | Note |
|---|---|---|---|
| A1 One-hue ramp | pass | pass | One flat indigo field (about 70% of W and 75% of S outside the art bands) plus the painting's leaf colours and the creams |
| A2 Light | pass | pass | No glow, bloom, sparkle or vignette |
| A3 Gradient metal | pass | pass | The gold is the painting's leaf with its craquelure; the rule is flat |
| A4 AI palettes | pass | pass | |
| A5 Near-repeats | pass | pass | Only the painter's own repeats |
| A6 Broken geometry | n/a | n/a | |
| A7 Mush at zoom | pass | pass | Herd crisp at 2× and 4×, vine at 2.4×; no ringing |
| A8 Inconsistent hand | pass | pass | |
| A9 Structural nonsense | pass | pass | Nothing hangs; the top-left calf touches the silver cow's rump |
| A10 Motif soup | pass | pass | One painting's vocabulary |
| A11 Figures | pass | pass | No hand, hoof or garment of a figure in either crop (1:1 and 2×) |
| A12 Mash-up | pass | pass | Provenance and the cut temple cloth are for the culture review |
| A13–A15 | pass | pass | |
| A16 Facts | pass | pass | 23 May 2027 is a Sunday (computed); "at" on the pheras time |
| A17–A19 | pass | pass | |
| A20 Type sprawl | pass | pass | Two families, four sizes each |
| A21 Fill artefacts | pass | pass | Below native size; fills invisible at 2×; no step at the seam |
| A22 Material | pass | pass | One grain, matched to the painting's ground |
| A23 Flatlay mock-up | pass | pass | |
| A24 One image, many functions | pass | pass | The pair changes border, invocation, text and date size |
| A25 Film tells | pass, at the margin (C4) | pass | The same-card dissolve ghosts the herd for about half a second |
| P1 One idea | pass | pass (polish: C5) | |
| P2 Empty paper | pass | pass | |
| P3 Flat-ink economy | pass | pass | |
| P4 Honest grounds | pass | pass | |
| P5 Construction logic | pass (polish: C7, C9) | **no** (C1) | |
| P6 One hand | pass | pass | |
| P7 Imperfection | pass | pass | |
| P8 Named tradition | pass | pass | |
| P9 Museum art (must) | pass | pass | CC0, 0.587× and 0.4075×, one levels move, credited |
| P10 Restrained metal | pass | pass | See above |
| P11 Hierarchy | **no** (C2) | pass | |
| P12 Typographic detail | pass | pass (polish: C6) | Good ampersands; no faux features |
| P13 Date as a unit | pass | pass | |
| P14 Scripts (must) | pass | pass | श्री, गणेशाय, नमः (U+0903), ॥ (U+0965), शुभ, विवाह, की, तिथि correct at 3×; lang sa / hi; no tracking; lh 1.55 |
| P15 Bilingual balance | pass | pass | |
| P16 Air round the names | pass | pass | |
| P17 Cultural precision (must) | pass | pass | Craft view only; the culture review owns it |
| P18 Specificity | pass | pass | |
| P19 Completeness | pass | pass | |
| P20 Pair logic | pass | pass | |
| P21 Phone legibility (must) | pass | pass, at the margin (C3) | |
| P22 Text-free art | pass | **no** (C1) | |
| P23 Canva-safe | pass | pass, at the margin (C3) | Vesper Libre in Canva is still unconfirmed (slate risk) |
| P24 Print-ready | pass (polish: C7) | pass | |
| P25 First and last frame | **no** (C4) | pass | |

## Film

**Brief 6.4, sizes and safe areas.** Both cards pass every item:

- Latin date, time and venue:
  - wedding at 44 / 44 / 40 / 40 px;
  - save-the-date date at 88 px, Sunday at 44 px, city at 40 px.
- Names at 120 px. The rule is 3 px of flat ink.
- Essential text sits inside x 135–948. Vertically it spans y 185–1335 on the wedding and y 299–1117 on the
  save-the-date.
- Names and date sit inside y 600–1300:
  - wedding 679–801 and 979–1021;
  - save-the-date 623–745 and 836–988.

C2's 56 px date and C1's lowered block stay inside these limits.

**Brief 6.5, the film block.** Passes:

- particles none on all four scenes;
- vignette 0, parallax 0 (a textile), shimmer 0;
- one transition type (fade).

C4 adds `order` and `bars`.

**Contact sheets.**

- Names and date are on frame 0 of both films.
- The text layers are clean: no dark opaque pixels and no rest layer.
- Nothing essential is cut off. The opening's 1.03 settle trims 26 px of the border and 31 px of the herd's foot; both
  are bleeds.
- The save-the-date cut is clean. The heading, day, city and note arrive, then a still hold.
  - It runs 15.6 s against the 10–15 s target.
  - That timing comes from the engine's cut, not from the design, so it is not a finding.
- The main film: see C4.
- The music bed plays to about 29.5 s and rings out to silence by about 31.2 s, so the sound is not cut off. Whether the
  last phrase lands on a cadence is for the music check; I did not listen.

## For others

- **Culture review:** the designer's handover raises these, and I have not judged them:
  - the cut temple hanging;
  - the Deccan provenance on a card for a Rajasthani family;
  - Jyeshtha;
  - the draft 7:15 pm muhurat;
  - the Pushtimarg invocation question.
- **Canva importer:** Vesper Libre must be confirmed in Canva, or uploaded to the Brand Kit, before import. It is also
  outside brief §4.1's approved list (the slate chose it).
- **Central:** the fade transition (C4).
