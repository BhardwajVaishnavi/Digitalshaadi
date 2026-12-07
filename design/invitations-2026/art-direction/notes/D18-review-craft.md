# D18 Godhuli Bela: craft review

Independent craft review of `designs/18-godhuli-bela/` (wedding.html, save-the-date.html, design.json, assets) and of both
film contact sheets, by a reviewer who did not make the design. Severities as PRODUCTION.md defines them; items cited
from research/brief.md §2 (A1–A25, P1–P25), §4 and §6.3–6.5.

## Verdict

**Ship after the musts and shoulds.** No must. Five shoulds (C1–C5), five coulds (C6–C10).

The art is the design's strength and nothing on either card looks generated: every cow is the Met painter's, whole,
with its bead collar and its cracked gold or silver leaf; the vine band is crisp at 2.4×; the painting's ground meets the
card's ground with no step (inside minus outside along the herd's contour: −0.4, 0.0, −1.1 levels); no figure part
enters either crop; the Devanagari is correctly shaped; every line reads on the phone and in greyscale. What keeps it
from shipping as it is:

1. on the save-the-date the herd floats as a pasted slab over a bare foot (C1);
2. a lone calf hovers on bare ground at the herd's top-left on both cards (C2);
3. the wedding card's details have no second level: the date is one of eight near-identical lines (C3);
4. "Save the Date" is the weakest line on its own card (C4);
5. the main film builds the same card twice, with a doubled herd in the dissolve between (C5).

## Render currency

Renders in `out/` (01:09 UTC, 7 Dec) are newer than wedding.html (00:59), save-the-date.html (00:58),
`assets/godhuli.js` (01:02) and both crops (00:45, 00:58). The contact sheets (01:02:59 main, 01:04:50 cut) are newer
than the HTML and godhuli.js; design.json (01:06) is newer than both sheets, but its film block matches both
`film.json` files field for field (the 01:06 change was the wedding's `site.textZone`). Everything judged is current.

## What I looked at

`out/sheet.png`, `out/sheet-phone.png`, both `.art.png` side by side, greyscale copies of both cards at phone width, a
1:1 crop of the wedding's text column, 2–3× crops of the invocation, both Devanagari headings, the names and ampersand,
the date and time lines and the save-the-date's date; both herds at 1:1, the wedding herd's top contour at 2× in three
segments, both flanks at 2×, the top-left calf and the hornless silver head at 4×, both ends of the vine band at 2.4×;
both contact sheets, with frames 8, 9, 10, 22 and 23 of the main film enlarged; the pilot's wedding card once, for the
minimum bar. Measured: ink rows and gaps (full minus art), contrast, the two creams' colour difference, the seam, the
herd plate's extent per row (from the film's exported herd layer), Vesper Libre's and Gilda Display's figure bounds,
the film text layers' alpha, and the engine's fade. Crops and scripts: the scratch folder `work/D18/rev-craft/`.

Measured ink (y, px). Wedding: border 0–94, invocation 185–226, शुभ विवाह 279–376, hosts 442–471, request 496–588,
names 679–801 (x 135–948), parents 861–899, date 979–1021, times 1039–1131, venue and city 1181–1273, rule 1333–1335,
herd from 1505. Save-the-date: heading 299–396, Save the Date 442–471, names 623–745, Sunday 836–878,
23 May 2027 907–988, city and note 1034–1117, herd 1319–1745, bare ground 1745–1920. Every line is centred within
3 px of x 540.

## Findings

### C1 · should · save-the-date · the herd (y 1319–1745) and the bare foot (y 1745–1920)

**Problem.** The frieze stops on a straight row of whole rosettes with 175 px of bare indigo under it, and its upper rows
are inset 86–312 px from the sides (it reaches the left edge only from y ≈ 1495 and the right edge only from
y ≈ 1615). So the herd reads as a strip of painting pasted across the lower middle of the card, not as cows walking home
across it; the text-free art shows it most plainly, a stepped slab floating over an empty foot (P5, P22; the signature
device: "walk across the card, extended to the card's edges"). On the wedding card, where the same plate bleeds off the
foot, the herd stands on the card's edge and the problem does not arise.

**Fix.** Place the herd as on the wedding card: plate top 1505, so it bleeds 22 px past the foot and the card's edge
trims the rosette row. Move the whole text block down 40–60 px so it sits optically centred in the ground above (at
+60 the names are at 683–805 and the date at 967–1048, still inside y 600–1300). Widen the save-the-date's
`site.textZone` h from 50 to about 60. This replaces the slate's centre-low position (y 1330–1756), which does not hold
up in the render.

### C2 · should · both cards · the silver calf at the herd's top-left (wedding x ≈ 110–180, y ≈ 1540–1590; save-the-date the same x, y ≈ 1354–1404)

**Problem.** It is the only animal standing wholly on bare card ground: no star-flower round it, 20–30 px clear of the
nearest cow, at the corner of the herd's outline. At card and phone size it reads as a sticker hovering above the herd,
the one place where the hand-cut contour shows as a cut-out (P5; the designer's own risk 8 asks exactly this).

**Fix.** Remove it whole, as the designer proposed: add its label to `remove` in `scratch/work/D18/frieze-cfg.json`,
re-run `frieze.py` (fill with the ring median plus the matched grain, like the other removals), and check the spot at
2× on both cards for any rim.

### C3 · should · wedding · the details block (y 861–1273), above all the date line (y 979–1021)

**Problem.** The date is not the card's second level. It is set at 44 px among lines at 40 and 44 px. A 10% step does
not register on a phone. The hosts, request and parents are told from the rest by colour alone: #e8e1d0 against
#f0e4c7 is ΔE 6.6 at the same lightness, identical in the greyscale copy. So below the names, eight lines of one roman
at what reads as one size run from the parents to the city, and nothing ranks the date above the venue (STUDIO.md
Typography: names, then date, then venue and time; P11: hierarchy from size, case and space rather than colour). It
matters most on the film's poster frame, where the date is the only line beside the 120 px names and reads as a
footnote to them. The pilot, the minimum bar, steps its date up.

**Fix.**
- Set "Sunday, 23 May 2027" at 56 px (Vesper Libre 400, cream, about 523 px wide).
- Bring the two time lines and the invocation from 44 to 40 px, so the card keeps four sizes (120 / 88 / 56 / 40).
- Keep the 79 px gap from the parents line to the date, and set the date-to-time ink gap to about 22 px, so the date
  heads the details.

Alternative for the art director: the same line in Gilda Display 400 at 56 px (537 px), with true lining figures,
pairing the poster's two elements; the slate gives Gilda to the names alone.

### C4 · should · save-the-date · "Save the Date" (y 442–471, ochre #b58a55 at 40 px)

**Problem.** The card's English function line is its smallest and lowest-contrast line:
- 4.57:1 on the flat ground and 4.39:1 at worst against the grain (the studio QA aims for 4.5:1 at 40 px);
- the faintest line in the greyscale copy;
- the kind of small low-contrast line Canva's layer separation can paint out (P21, P23).

Guests who do not read the Devanagari heading cannot see at a glance what the card is.

**Fix.** Lighten the ochre to #cfa871 (6.44:1, still the godhuli ochre, no new hue) and set the line at 44 px, the size
"Sunday" already uses, so the card keeps four sizes. Change the save-the-date's `site.palette.accent` to the same value.

### C5 · should · film (main, `films/18-godhuli-bela/`) · 0–31.4 s

**Problem.** The same card is built twice, with a doubled herd between.
- Every role on this wedding card is one the engine's opening shows, so the opening already assembles all twelve lines
  by 5 s and holds them.
- At 8.6–9.5 s it dissolves into the wedding scene, which is the same card. The engine's fade scales the incoming frame
  from 1.04 to 1.0, so for about half a second the herd and the text show double (frame 9.00).
- At 10 s the card is almost empty again and rebuilds line by line, with शुभ विवाह wiped in left to right
  (frame 10.00).
- At 21.2–22.1 s a second same-card dissolve doubles the herd again, before the close writes the names in a third time.

The guest watches the invitation assemble, vanish and reassemble for no reason (P25: every motion has a cause; A25).
The film also runs 31.4 s, against the 20–30 s that brief 6.3 sets for a single with a save-the-date.

**Fix.**
- **Design.** Add `"order": []` and `"bars": {"open": 5, "close": 2}` to design.json's film block. make-film then runs
  open → close:
  - the card is built once and held about 10 s;
  - the Devanagari heading arrives as a line, not a wipe;
  - there is one dissolve instead of two;
  - the film comes to about 25 s.

  Re-run the contact sheet to confirm.
- **Central.** Report the fade as well: when both scenes show the same card, it should not scale the incoming frame.
  The engine's arch and mandala transitions already draw it at scale 1. Every single-card film shows this doubling.

### C6 · could · save-the-date · शुभ विवाह की तिथि (y 299–396, Vesper Libre 500 at 88 px, 626 px wide)

**Problem.** The heading is the heaviest mass on the card. It takes the eye before the names, and before the big date the
slate's mood promises (P1: one hero). At the same 88 px the date is set in 400, so the heading out-weighs it.

**Fix.** Set the heading in 400 (604 px), the date's weight. Keep 500 on the wedding's short शुभ विवाह (332 px), which does
not compete.

### C7 · could · save-the-date · "23 May 2027" (y 907–988, Vesper Libre 88 px)

**Problem.** Vesper Libre has no true lining figures (measured on the font):
- 3, 4, 5 and 9 sit 5–6% of the em below the baseline, and 7 sits 4% below;
- its figures stand at about 85–90% of the capital M.

At 88 px the hero date's 3 and 7 hang about 4 px below the line and the year sits lower and smaller than "May", so the
line bounces (P12: lining figures in every date). At 44 px it is a 2 px dip and does not matter.

**Fix.** If the art director accepts a slate change, set "23 May 2027" in Gilda Display 400 at 88 px (509 px): the names'
own face, with lining figures on the baseline (1 px overshoot). Otherwise accept the bounce as Vesper's character.

### C8 · could · wedding · the top edge (y 0–5) across the vine band

**Problem.** The vine strip's crop starts inside the painting's upper gold rule, so a wavering sliver of gold 0–5 px deep
runs along the card's top edge: no gold in 18% of columns, 3–5 px in just over half. On screen it is a flickering
hairline at the trim. In print the guillotine will take it unevenly, so some cards show a gold edge and others none
(P24).

**Fix.** Crop the strip from just below the upper rule (source y ≈ 285; the rule wavers ±6 px about y 263–277). The vine
itself then bleeds off the top, and the lower rule alone closes the band, which ends at about y 88. Add the 6 px it
loses to the gap above the invocation.

### C9 · could · wedding · between "Dinner to follow" (ink to 1131) and "Ratan Bagh Haveli" (from 1181)

**Problem.** The 49 px gap between the time block and the venue block is 2.6% of the card's height. That is under the 3%
that brief 4.3 sets as the smallest gap between groups, so six detail lines run together as one block.

**Fix.** With C3, open the gap to about 63 px: move the venue, the city and the rule down 14 px. The air between the rule
and the herd is then about 155 px.

### C10 · could · both cards · the herd's flanks

**Problem.** On the wedding card:
- the right flank recedes 84–188 px from the edge from the herd's top down to y ≈ 1780, and then its last rows run to
  within 5–16 px of the edge;
- the left foot leaves a 32–48 px strip of bare ground above the rosette row (y 1780–1900).

The deep bay at x ≈ 900–1080, y ≈ 1600–1780 is where a cow cut by the crop was removed. It reads as a bite out of the
herd rather than its edge. The save-the-date has the same shape.

**Fix.** Try the 1840 px source window shifted in 20 px steps up to ±120 px. Keep the window whose side edges pass between
cows, so fewer cows have to be removed and both flanks reach the card's edges. If none is cleaner, accept it as it is.

## The designer's open questions

- **P10, the 3 px rule.** No finding. There is no foil on either card. The rule is flat ink, which brief 6.4 allows at
  3 px (foil rules need 5 px), and it reads as a line on the phone render. P10 passes.
- **P19, the 36-character parents line.** No finding: it is within "about 34", and it breaks nowhere.
- **The top-left calf.** Remove it (C2).
- **The engine's same-card fade.** C5: a design-side change removes one of the two dissolves and the double build; the
  fade itself is central.

## Checklists (W = wedding, S = save-the-date)

| Item | W | S | Note |
|---|---|---|---|
| A1 One-hue ramp | pass | pass | One flat indigo field (62% W, 72% S) plus the painting's leaf colours and the creams |
| A2 Light | pass | pass | No glow, bloom, sparkle or vignette |
| A3 Gradient metal | pass | pass | The gold is the painting's leaf with its craquelure; the rule is flat |
| A4 AI palettes | pass | pass | |
| A5 Near-repeats | pass | pass | Only the painter's own repeats |
| A6 Broken geometry | n/a | n/a | |
| A7 Mush at zoom | pass | pass | Herd crisp at 2× and 4×, vine at 2.4×; no ringing |
| A8 Inconsistent hand | pass | pass | |
| A9 Structural nonsense | pass | pass | The floating calf is a construction point (C2, P5), not a hanging object |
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
| A24 One image, many functions | n/a | n/a | A pair; it varies enough |
| A25 Film tells | see C5 | pass | Same-card dissolve doubles the herd; the card is built twice |
| P1 One idea | pass | could (C6) | |
| P2 Empty paper | pass | pass | |
| P3 Flat-ink economy | pass | pass | |
| P4 Honest grounds | pass | pass | |
| P5 Construction logic | **no** (C2, C8, C10) | **no** (C1, C2, C10) | |
| P6 One hand | pass | pass | |
| P7 Imperfection | pass | pass | |
| P8 Named tradition | pass | pass | |
| P9 Museum art (must) | pass | pass | CC0, 0.587× and 0.4075×, one levels move, credited |
| P10 Restrained metal | pass | pass | See above |
| P11 Hierarchy | **no** (C3) | pass | |
| P12 Typographic detail | pass | could (C7) | Good ampersands; no faux features |
| P13 Date as a unit | pass | pass | |
| P14 Scripts (must) | pass | pass | श्री, गणेशाय, नमः (U+0903), ॥ (U+0965), शुभ, विवाह, की, तिथि correct at 3×; lang sa / hi; no tracking; lh 1.55 |
| P15 Bilingual balance | pass | pass | |
| P16 Air round the names | pass | pass | |
| P17 Cultural precision (must) | pass | pass | Craft view only; the culture review owns it |
| P18 Specificity | pass | pass | |
| P19 Completeness | pass | pass | |
| P20 Pair logic | pass | pass | |
| P21 Phone legibility (must) | pass | pass, at the margin (C4) | |
| P22 Text-free art | pass | **no** (C1) | |
| P23 Canva-safe | pass | pass, at the margin (C4) | Vesper Libre in Canva is still unconfirmed (slate risk) |
| P24 Print-ready | could (C8) | pass | |
| P25 First and last frame | **no** (C5) | pass | |

## Film

**Brief 6.4, sizes and safe areas.** All pass on both cards.
- Latin date, time and venue: W at 44 / 44 / 40 / 40 px; S date at 88 px, Sunday at 44, city at 40.
- Names at 120 px. The rule is 3 px of flat ink.
- Essential text inside x 135–948, and inside y 185–1335 (W) and y 299–1117 (S).
- Names and date inside y 600–1300: W 679–801 and 979–1021; S 623–745 and 836–988.

C3's 56 px date and C1's lowered block stay inside these limits.

**Brief 6.5, the film block.** Passes:
- particles none on all four scenes;
- vignette 0, parallax 0 (a textile), shimmer 0;
- transition fade, one type;
- make-film reported no warnings.

C5 adds `order` and `bars`.

**Contact sheets.**
- Names and date are on frame 0 of both films.
- Text layers are clean: no dark opaque pixels and no rest layer.
- Nothing essential is cut off: the opening's 1.03 settle trims 26 px of the border and 31 px of the herd's foot, both
  bleeds.
- The save-the-date cut is clean (heading, day, city and note arrive, then a still hold) and runs 15.6 s against the
  10–15 s target. That timing is the engine's, not the design's, so it is not a finding.
- The main film: C5.

## For others

- **Culture review:** the cut temple hanging, the Deccan provenance for a Rajasthani family, Jyeshtha, the draft
  7:15 pm muhurat and the Pushtimarg invocation question (the designer's handover). Not judged here.
- **Canva importer:** Vesper Libre must be confirmed in Canva, or uploaded to the Brand Kit, before import (slate risk).
- **Central:** the fade transition (C5).
