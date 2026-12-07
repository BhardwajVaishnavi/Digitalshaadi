# S04 Nani’s Phulkari: craft review

Reviewer: craft (independent of the designer), 7 December 2026. Read: PRODUCTION.md, STUDIO.md, brief §2 (A1–A25,
P1–P25), §3.0, §3.9, §3.12, §4 and §6.3–6.5, AD20, the S04 slate entry, S04-design.md (for intent only),
`assets/phulkari.js`, `assets/phulkari.css`, the five cards, `design.json`, `films/04-nanis-phulkari/film.json` and the
timing code in `films/make-film.cjs`.

Looked at: `out/sheet.png`, `out/sheet-phone.png`, the five `.full.png` and `.art.png` (as a strip), greyscale copies
of the five cards, the film contact sheet and five film frames at 2×, the pilot's sheet (as the finish bar only), and
zoomed crops: the Anand Karaj band and its stitch (2×), ੴ and the nazar break (3×), the names, the italic “and”, the
date and the times (2–3×), every italic line (3×), the bagh diamond (4×), ਮਾਈਆਂ, ਮਹਿੰਦੀ and ਜਾਗੋ (3×), the Maiyan panel and
its stitch (2×), the gaagar (3×), the Jaggo strip's ends beside the museum source, the Mehndi and Reception cloth edges
(2×), the stitch on the phone renders (3×), and the five grounds measured beside the type. Every Gurmukhi run was also
checked code point by code point against the slate (all four match). Crops and scripts are outside the repository, in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S04/`.

**Renders are current.** Every file in `out/` (01:06:04–01:06:33) is newer than the latest source (`haldi.html`,
01:05:55). The contact sheet (01:02:31) predates that last `haldi.html` save, but the film's `cards/haldi` layers are
pixel-identical to the current `haldi.art.png` (largest difference 0) and its text boxes match, so the contact sheet
shows the cards as they are.

## Verdict: ship after the musts and shoulds

The idea is right and most of the execution is studio-grade. A real nineteenth-century phulkari, at its own tones and
at native size or smaller, runs off a different edge of every card, and almost nothing else is drawn. The type is
careful: Alegreya SC for the names, lining figures, Alegreya's italic ampersand, curly apostrophes, the f spaced before
its neighbours. ੴ is one glyph (U+0A74). ਮਾਈਆਂ, ਮਹਿੰਦੀ and ਜਾਗੋ are shaped correctly at 3×: the bindi after the kanna, ੲ with
its bihari, the sihari before ਹ with the tippi, the hora on ਗ. Every fact matches the slate, and the weekdays are right
(Thursday 18 to Monday 22 November 2027). Greyscale copies read, the text-free art is calm, and the film block is clean.
Nothing here resembles the pilot's jharokha frames. The type is finished to the pilot's level; the drawn things are
not.

What keeps it from shipping today:
- the Jaggo's gaagar, the one drawn object on the function cards, reads as a stock “pot with diyas” icon (C1, must);
- the tacking stitch, the half of the signature that makes a picture into cloth on card, vanishes on the phone, and at
  2× reads as a dashed vector line (C2). On the Reception the cloth's edge dissolves into the ground (C6);
- the bagh diamond is bars on a gold tile, not darning, and it floats in the foot (C3, C4);
- the formal pair's hierarchy and grouping: 2.4:1, with the groom's parents grouped with the date (C5, C8);
- the poster headlines at 3× the details (C7), the Jaggo strip's near-miss ends (C10) and a film 4 s over the brief's
  65 s (C9).

## Findings

| id | sev | card | where | problem | fix |
|---|---|---|---|---|---|
| C1 | must | sangeet (Jaggo) | the gaagar, ink x 488–695, y 484–738 (`svg#gaagar`, `NP.gaagar(592, 739, {h: 220})`) | A flat vector ochre pot with a lit half, two engraved bands and five almond flames with pale cores. At card and phone size it reads as a stock “kalash with diyas” icon. It is the only clip-art in the suite, in a different hand from the photographed cloth beside it and the bagh on the Anand Karaj card (PRODUCTION's clip-art must; A8, a second hand in the ornament; P6; P8). The five lamps stand almost in one row, because the ring's ellipse is only about 14 px deep at T 0.14. They read as candles on a cake, not lamps set round a rim. | Draw it in the suite's textile hand, as a phulkari motif darned in floss. (1) Fill the body with horizontal brass-floss floats 6 px thick on a 9 px pitch. Follow the belly's ellipses with the existing `arc(dy)` and clip them to the silhouette. Turn the floats vertical on the neck and the foot band, so the light changes between them (AD20). (2) Turn the two engraved bands into rows of counted two-float chevrons in the engrave colour. (3) Make each flame 3–5 satin floats of kesri with one cream core float, and each diya a small darned saucer in the dough colour. (4) Stack the lamps as on a Jaggo gaagar: three on the front of the rim, and two behind them, 10–12 px higher, at 0.85× and partly hidden by the front flames. (5) Keep `g.gaagar`, `path.gaagar-body` and the five `g.diya[data-diya]` with `path.flame` and `path.core` for the film. Alternative within the slate's craft system: a two-plate block print (a body plate and a line plate), misregistered 1–2 px, with ink grain and a hand-cut silhouette. Check at 300% and on the phone render that it reads as stitched or printed, not drawn. |
| C2 | should | all five | the tacking stitch on every tacked edge: Anand Karaj y ≈ 326–330; Maiyan x ≈ 324 and y ≈ 332, 1108; Mehndi x ≈ 122, 958 and y ≈ 504; Jaggo x ≈ 108 and both ends; Reception y ≈ 1711 | At 2× it reads as an even dashed vector line with round ends, like a coupon's cut line. Every dash lies on one straight track, and the ±1.6 px wander, the 1 px twist and the 1 px shadow fall below what the eye resolves. On every phone render the card is shown at 0.36, so the 3 px thread becomes about 1 px and the 9–12 px dashes about 4 px. The stitch disappears into the cloth, and the panel reads as a picture laid on the card, which is what the stitch exists to prevent (P7; a risk the slate itself names). | Widen the ranges and give each dash a hand. Dashes 14–22 px, gaps 8–14 px, thread 4 px. Turn each dash ±3–5° and let it sag 0.5–1 px at its middle. Let the track's inset wander ±3 px between knots. Draw the twist as 2–3 short 1 px diagonals in each dash, and the shadow at 1.5 px and 40%. Where the stitch crosses ivory or gold floss, mix the kesri 20% toward madder so it holds. Check on the phone renders that it reads as a dotted line. The slate fixes 9–12 px dashes, 7–9 px gaps and a 3 px thread, so propose the new ranges to the art director. |
| C3 | should | wedding (Anand Karaj) | the bagh diamond, 96 px, centre (540, 1640) | At 4× it is a solid gold tile with nine thin bars on it, each bar with its own shadow and highlight. It reads as bevelled bars, not darning (P8; A22 at zoom). Bagh darning covers the ground with floss and makes its pattern from the direction of the floats; AD20 asks for “one float direction per lozenge, so the light changes between them”. At 1× and on the phone, the 3 px floats on a 10 px pitch merge into a plain yellow rhombus. | Keep the slate's 10 px pitch and nine `data-step` passes, but make the floats 7–8 px thick, so only 2–3 px valleys of the ground show. Lay the floats in two directions: horizontal in the top and bottom quarters, vertical in the left and right ones (or split by halves). Use two flat tones, #F2C46B and about #E6B254, so the light changes between them. Group them into nine passes for the film. Drop the per-float 1 px shadow and the highlight turbulence, and keep the card's tooth. The 3 px float is the slate's, so this needs art-direction sign-off. |
| C4 | should | wedding (Anand Karaj) | the foot, y 1438–1920, where the diamond sits at y 1592–1688 | The closing mark floats. It has 165 px of clear ink above it, under the last line, and 232 px below it to the trim, so it belongs to neither the text nor the foot. 165 px is past §4.3's group gap of 3–8% of the height (58–154 px). The foot reads as dead space, and the card as top-heavy under its 340 px band. | Move the diamond up so its top sits 72–80 px under the last line's ink, inside the 3–8% group gap. That puts its centre at about y 1560 with the text as it is, or about y 1550 after the C5/C8/C12 plan below. The ~310 px left under it then reads as a deliberate foot margin, about the depth of the band at the top. |
| C5 | should | wedding (Anand Karaj) | the parents' lines “son of Sardarni Paramjit Kaur & / Sardar Kulwinder Singh Bajwa”, line boxes y 1091–1187 | They sit 96 px (about 110 px of ink) under HARKIRAT SINGH and 32 px (about 45 px of ink) above the date. So the groom's attribution groups with the date, time and venue (proximity; P11 and P16). The 32 px is also under §4.3's 3–8% group gap (58–154 px). The pilot sets this line under the groom. | Set the parents' lines 24 px under the groom's line box (box 1019–1115), and leave 96 px, one name-height, before the date. The date box becomes 1211–1259, 8 px higher than now, and the time, venue and address move up 8 px. This reads the slate's “a name-height of air above and below the names” as air round the names group, as the pilot does. With C8 and C12, use the plan table below. |
| C6 | should | reception | the band's top edge (y 1699) and its stitch (y ≈ 1711) | The cloth's madder (about 119,34,26) against the ground (about 109,30,29) is about 1.1:1 in luminance and almost the same hue. The cloth's edge dissolves into the card, the band reads as a printed border, and its stitch looks like a dashed line on the card. The slate wants the opposite: cloth stitched onto the card, not a picture floating on it (P7). | Give the band a turned hem. Run a 2 px fold line along y 1699–1701 in the cloth's madder lightened 18% (#8F4A43, 1.8:1 on the ground), with a seeded 0.5 px edge irregularity. Add a 2 px contact shadow at 35% on the card above it (y 1697–1698). Optionally move the ground's hue toward the brief's reception merlot #6B1E2E (§3.0; cream 9.7:1, kesri 5.1:1), so the orange-red cloth also separates by hue. Never darken toward the flatlay maroon #570E0A (A4). |
| C7 | should | haldi (Maiyan), mehendi (Mehndi), sangeet (Jaggo) | the Gurmukhi headlines ਮਾਈਆਂ, ਮਹਿੰਦੀ and ਜਾਗੋ, 120 px, line box from y 787 | At 120 px they are 3× the 40 px details, and §4.3 asks 4–6× for a poster card's function title (160–240 px with these details). These cards are 71–81% calm ground, so the hero is under-scaled and the cards read timid rather than spare (the designer's own risk note). | Set them at 160 px (4×) with line-height 1.5 (§4.4 gives 1.5–1.6). Their ink widths become about 428, 371 and 251 px, which fit every column, and the blocks end at about y 1430. Keep the shared headline line at y 787, and re-tune the Maiyan's seam alignment. The slate gives 120 px, so this needs art-direction sign-off. |
| C8 | should | wedding (Anand Karaj), reception | the hosts, invitation and (on the Anand Karaj card) parents' lines, at 40 px against the 96 px names | Hero to body is 96:40 = 2.4:1, and P11 asks 3:1 to 9:1. The designer reported this as a slate issue. The names cannot grow much: in small caps they are already about 691 px, 64% of the width, against §4.3's 45–65% formal column. | Set the hosts, invitation and parents' lines in Alegreya italic at 32 px. §4.3 gives 30–36 for secondary lines and P21's floor is 30; the film's 40 px rule covers date, time and venue only. That makes 96:32 = 3:1, with four sizes (96/56/40/32). On the Anand Karaj card it frees about 58 px (six lines × 9.6 px), which pays for C5 and C12 with the date where it is (plan table below). On the Reception it frees about 38 px (four lines); add them to the air above the names. This departs from the slate's ladder, so it needs art-direction sign-off; otherwise the verifier records P11 as a slate exception for the formal pair. |
| C9 | should | film | the film block in `design.json` (`films/04-nanis-phulkari/film.json`) | 21 bars at 76 bpm plus the 3 s tail run 69.3 s, and brief §6.3 asks 45–65 s for a five-card suite (the pilot runs 63 s). Every hold is already at its cap (6 s, 8 s on the Anand Karaj card), so nothing can be trimmed inside the cards. | Add `"bpm": 84` to the film block. The bar becomes 2.857 s while the bar counts stay 3/3/3/3/4/3/2 (checked with make-film's own formula), and the film runs about 63.0 s (60.0 s plus the tail). 82 bpm gives about 64.5 s. Clear the tempo with the music team, since the pahadi-bansuri preset is written at 76. |
| C10 | should | sangeet (Jaggo) | the strip's ends at y 27 and y 1892 | The strip stops 27 px and 28 px short of the trims, so on the phone it nearly bleeds and doesn't. Both ends are straight cuts 2–8 px inside the shawl's real hem: the hem is at source y ≈ 32 and ≈ 1907, and the crop runs y 40–1905. The near-miss reads as a placement error, not a decision (P5). A full bleed would need about a 1.02× enlargement, which A21 forbids. | Recrop (392,24)-(512,1914), with an alpha mask that follows the real hem. Place it at y 15–1905 and tack through the hem: the ends then show the shawl's own finished edge, 23 px from each trim. Or inset both ends to a deliberate 72 px, with a turned hem (as in C14). |
| C11 | could | haldi (Maiyan), mehendi (Mehndi), sangeet (Jaggo) | the three cloth crops | The Maiyan and Jaggo crops are shown at 1.0× of the museum image and the Mehndi at 0.86×, so they are sharp only at the 1080 size. The self-review's P24 line (“the crops native at the PDF's 2×”) holds for the Anand Karaj and Reception bands (0.5× and 0.49×), but not for these three (P24). Every deliverable is 1080 × 1920 and print files come from Canva, so this is a limit to record, not a defect today. | Record a print limit in `design.json` and the Canva notes: these three cards are sharp to about 1080 px wide, which is 3.6 in at 300 dpi. Correct the self-review's P24 line. If a 2× print is wanted, recrop wider and show the crops at 0.5–0.72×, then re-check the seam and the nazar break. |
| C12 | could | wedding (Anand Karaj) | ੴ under the band, line box from y 356 | Its ink sits 19 px under the band's edge, following the slate's 16 px line box, so the invocation is pressed against the cloth and its stitch. | Start its line box at y 380 (+24 px), for about 43 px of clear ink under the band. C8 pays for it (plan table below). This is a slate change. |
| C13 | could | haldi (Maiyan) | the panel's tan lozenge, y ≈ 470–650 | At card size this lozenge, the panel's strongest shape, reads as a fish. | If the culture reviewer agrees, shift the crop about 160 px down the source, so a panel edge cuts the lozenge instead of it standing whole near the top. Keep the seam that the column aligns to, and re-check the stitch alignment. |
| C14 | could | all five | the cloth's on-card edges | The edges are straight digital cuts. The 1 px contact shadow at 20% vanishes on the four dark grounds, so the cloth has no thickness. | Add a 2 px soft contact shadow at 25–30%, offset (1, 1), on the card side. Add a 1 px turned-hem fold line 5 px inside each on-card edge, in the cloth's own colour lightened 15%, and a seeded 0.5 px irregularity on the edge. No glow. (C6 is the Reception's worst case of this.) |
| C15 | could | film | frame 0 (the open's poster) and the held close | Both show the Anand Karaj card without ੴ, which heads the card itself. | A central engine decision: on Sikh designs, include the `invocation` role in the poster and close layers. Defer to the culture reviewer. |

## Anand Karaj card: one plan for C5, C8 and C12 (line boxes, y)

| line | now | plan |
|---|---|---|
| ੴ, 56 px | 356–443 | 380–467 (C12) |
| hosts, two lines | 40 px, 459–555 | 32 px, 483–560 (C8) |
| invitation, two lines | 40 px, 563–659 | 32 px, 568–644 (C8) |
| Gurleen Kaur, 96 px | 755–851 | 756–852 (112 px of air above) |
| and, 40 px | 851–899 | 852–900 |
| Harkirat Singh, 96 px | 899–995 | 900–996 |
| son of …, two lines | 40 px, 1091–1187 | 32 px, 1020–1097 (24 px under the groom, C5) |
| date | 1219–1267 | 1209–1257 (112 px under the parents) |
| time, venue, address | last ink ≈ 1438 | 10 px higher, last ink ≈ 1428 |
| bagh diamond | centre 1640 | centre ≈ 1550 (C4) |

The names stay at y 756–996 and the date ends at 1257, inside the film's y 600–1300. Each side of the names group
keeps more than one name-height of air (P16). The card then has four sizes (96/56/40/32).

## A1–A25 (any “yes” is a must)

No “yes” on the Anand Karaj, Maiyan, Mehndi or Reception cards. On the Jaggo, the gaagar is a “yes” on the clip-art
test (A8, C1).

- A1 one-hue ramp: no. One flat ground at 71–81% on every card, plus the cloth's own madder, ivory and gold and one ink.
- A2 light paper cannot have: no. No glow, bloom, vignette or sparkle, in the cards or the film.
- A3 gradient metal: no. There is no foil, the gaagar's brass is flat, and the bagh is floss, not metal (its per-float
  bevel is in C3).
- A4 known AI palettes: no. The Maiyan's surmai ink on khaddar avoids the flatlay set, as the slate intends. The
  Reception's #6b1b1a is the closest card to the flatlay maroon but is not it (any change goes toward merlot, C6).
- A5 near-repeats: no. The stitch varies as a hand stitch should, and the bagh's rows are exact.
- A6 broken geometry and A7 mush at zoom: no. At 300% the cloth is the museum's own pixels, with weave, stains and
  mends.
- A8 inconsistent hand: **yes on the Jaggo** (the gaagar, C1); no elsewhere.
- A9–A15: no. The diyas stand on the rim (their depth is in C1); there are three motif types at most (the cloth, the
  gaagar and its diyas); no figures; no mash-up; no Western stand-ins; no pseudo-text; no blank arch.
- A16 wrong facts: no. The facts match the slate word for word, and the weekdays were computed.
- A17–A20: no. No boilerplate, template furniture or type effects. There are three families (Alegreya, its SC cut and
  Tiro Gurmukhi) and four sizes or fewer per card.
- A21 upscale and fill: no. Every crop is at native size or smaller and levels-identity (mean bias about 0; median
  absolute difference 4.3–5.0 levels from re-encoding, 8.7 on the resampled Reception band). There are no sharpening
  halos, no fill and no clone stamp.
- A22 material: no. There is one grain everywhere (spread 1.0–1.6 levels, row means within 0.12–0.24): felt, not seen.
- A23 flatlay: no. A24 one image, many functions: no. Each function changes its ground, its cloth crop and edge, and
  its headline.
- A25 film tells: no (on the contact sheet). There is one transition type, a held close and no particles; Gurmukhi
  arrives by line, never by letter.

## P1–P25 (any “no” is a should; P9, P14, P17 and P21 are musts)

| item | Anand Karaj | Maiyan | Mehndi | Jaggo | Reception |
|---|---|---|---|---|---|
| P1 one idea | yes | yes | yes | yes | yes |
| P2 empty paper | yes (text zone 76 × 59%) | yes | yes | yes | yes |
| P3 flat-ink economy | yes | yes | yes | yes | yes |
| P4 honest grounds | yes | yes | yes | yes | yes |
| P5 construction logic | yes | yes | yes | no (C10) | yes |
| P6 one hand | yes | yes | yes | no (C1) | yes |
| P7 deliberate imperfection | no (C2) | no (C2) | no (C2) | no (C2) | no (C2, C6) |
| P8 named tradition, its rules | no (C3) | yes | yes | no (C1) | yes |
| P9 museum art (must) | yes (0.5×) | yes (1.0×) | yes (0.86×) | yes (1.0×) | yes (0.49×) |
| P10 restrained metal | n/a, no foil | n/a | n/a | n/a | n/a |
| P11 hierarchy | no, 2.4:1 (C8) | yes, 3:1 (C7) | yes (C7) | yes (C7) | no, 2.4:1 (C8) |
| P12 typographic detail | yes | yes | yes | yes | yes |
| P13 date as one unit | yes | yes | yes | yes | yes |
| P14 scripts (must) | yes (ੴ) | yes | yes | yes | n/a |
| P15 bilingual balance | yes | yes (size in C7) | yes (C7) | yes (C7) | n/a |
| P16 air round the names | yes by box; grouping in C5 | yes | yes | yes | yes |
| P17 cultural precision (must) | yes, for the culture reviewer | yes | yes | yes | yes |
| P18 specificity | yes | yes | yes | yes (the gaagar is the right object; its drawing is C1) | yes |
| P19 completeness | yes (Langar to follow) | yes (Wear yellow) | yes | yes | yes |
| P20 suite logic | yes | yes | yes | yes, except the gaagar's hand | yes |
| P21 phone legibility (must) | yes, 10.2:1 | yes, 9.6:1 | yes, 8.3:1 | yes, 12.8:1 | yes, 9.7:1 |
| P22 text-free art | yes | yes | yes | yes | yes |
| P23 Canva-safe | yes | yes | yes | yes | yes |
| P24 print-ready | yes | limit (C11) | limit (C11) | limit (C11) | yes |
| P25 first and last frame | yes (the film) | – | – | – | – |

Kesri text: the “and” is 5.5:1 on the Anand Karaj card and 5.1:1 on the Reception, and the “Reception” head is 5.1:1.
The Maiyan's #c98a1f is thread only, never text. Every detail line is 40 px; ੴ and the “Reception” head are 56, the
names 96 and the Gurmukhi headlines 120. Lone short lines are 40 px. The widest line is the Anand Karaj time line
(654 px).

## Film (brief 6.3–6.5)

- §6.3 length: **no**. 69.3 s against 45–65 s (C9). The names, date and venue read in the first 10 s, and the close
  stops on a held frame.
- §6.4 sizes and safe areas: yes. Date, time and venue are 40 px Latin, with no Gurmukhi details; the names are 96 px.
  The names sit at y 737–1012 and the date ends at 1270, inside y 600–1300. All text is inside x 72–1008 and
  y 144–1700.
- §6.5 film block: yes. `particles: "none"` on every scene, `vignette: 0`, `parallax: 0`, `shimmer: 0`, grain 0.03,
  one transition (the cusped arch), never doors. make-film gave no warnings.
- Contact sheet: frame 0 is the finished poster with names and date. Each scene opens on its card's art, then its text
  arrives by data group. Nothing is cut off or doubled, and the film ends on the held close (C15 for ੴ). The music's
  cadence cannot be judged at this stage.

## Signature device, one hand, Canva

- **Signature device.** The cloth is the best thing in the suite: an honest photograph of a real phulkari, levels only,
  at native size or smaller. It runs off a different edge of each card in Sikh order, and the pieced seam and nazar
  break are in view on the Anand Karaj band. The stitch is the weak half (C2), and the Reception's edge loses the cloth
  altogether (C6).
- **One hand.** One museum source family (two Cleveland shawls), one grain, one type system, one stitch. The gaagar is
  the exception (C1), and the bagh is a step off it (C3).
- **Canva.** Every word is live text with a `data-role`. There are three families, tracking is .08em at most, and no
  small low-contrast line could be painted out. Ready.

## For the culture reviewer

- “Come out for Gurleen’s Jaggo” (the Maiyan and Mehndi say “Join us for”). It may be deliberate, since people do come
  out into the lanes for a Jaggo. Please confirm the wording.
- The Reception is the Bajwa family's card. It names Gurleen without a “daughter of” line, while §3.9's order lists
  names “with ‘daughter of’ and ‘son of’”.
- The Maiyan panel's tan lozenge reads to me as a fish at card size (C13).
- ੴ is not on the film's frame 0 or its held close (C15).
- AD20 lists the Anand Karaj card among the cards with a Gurmukhi headline, but the slate gives it ੴ alone. The design
  follows the slate.
- The romanised “Maiyan”, “Mehndi”, “Jaggo”, “boliyan” and “giddha” still need the native proof the designer asks for.

## Notes (not findings)

- The Anand Karaj card has 14 lines if “and” and ੴ count (the slate's own count is thirteen). That is the slate's
  stated exception to the brief's twelve.
- The 35–36-character lines (the invitation and the parents' lines) are within “about 34”.
- The self-review's P24 line is true for the two wide bands only (C11). Its P11 lines are correct.
- I edited, rendered and filmed nothing in the repository.
