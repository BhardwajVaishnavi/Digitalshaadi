# S03 Lal Mejhe: craft review

Reviewer: craft (independent of the designer), 7 December 2026. Read: PRODUCTION.md, STUDIO.md, brief §2 (A1–A25,
P1–P25), §4 and §6.3–6.5, the S03 slate entry (slate.json and SLATE.md), S03-design.md (for intent only),
`assets/lalmejhe.js`, the five cards, `design.json`, `out/check.json`, `films/03-lal-mejhe/film.json` and the timing
code in `films/make-film.cjs`.

Looked at: `out/sheet.png`, `out/sheet-phone.png`, the five `.full.png` and `.art.png` (as sheets), greyscale copies of
the five cards, the film contact sheet, and zoomed crops: every Bengali line at 3× (ওঁ প্রজাপতয়ে নমঃ, the Tagore line,
প্রীতিভোজ, the courtesy line) and the Galada headlines at 1.5–2×; the wedding type block, names, ampersands and figures at
2×; the five butterflies at 2× and the body at 4×; the paddy ears, the sheaf, the conches, the creeper and the fish at
2–3×; a 6× contrast stretch of each floor at phone size; the name and butterfly near-collisions; and the places where
drawing meets the card edge. Measured: hue share and 6-cluster k-means (64×64) per card; floor ΔE76 against the median
floor at phone size (0.36, blur 3 px); x-height and ink width of the date and detail lines; drawing pixels inside each
`design.json` textZone; edge contacts; the weekdays; and the film timing from make-film's own formula. Crops and
scripts are outside the repository, in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S03/`.

**Renders are current.** Every file in `out/` (01:36:05–01:36:47) is newer than the latest source (`reception.html` and
`sangeet.html`, 01:35:49; `design.json` 01:26:18; `lalmejhe.js` 01:22:39). The film's card layers (01:37:07–01:37:23),
`film.json` (01:37:37) and contact sheet (01:37:47) are newer still.

## Verdict: ship after the musts and shoulds

The idea is right and specific: a Kolkata floor, one finger's rice paste on it, and the prajapati between the names.
One hand runs across five floors, each with its own mood: red oxide for the wedding, morning turmeric, afternoon
green, the night roof, and the white marble of the groom's house. The type is careful. Galada heads three cards, every
Bengali line is shaped correctly at 3×, figures are lining, and Fraunces italic carries the relationship lines. The
facts and weekdays are right (Wednesday 10 to Sunday 14 February 2027), and the copy is specific: “Lagna at 8:42”, “Basu
Bari, the roof”, প্রীতিভোজ and পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়। Greyscale copies read, every line reads on the phone sheet, and
the film block is clean.

What keeps it from shipping today:
- the Gaye Holud is the generated haldi wash by the slate's own test: 97.7% of its pixels in one warm hue band (C1,
  must);
- several drawn motifs are alpana's vocabulary but not yet its grammar: lollipop paddy grains, snail-like conches,
  wing fillings that read as eyes, a pinned sheaf and a stock vine (C2, C6, C7, C9, C10);
- the floors carry pale smudges, and the Bou Bhaat's veins run through the type like scratches (C3, C8);
- two type-system faults: a date that reads smaller than the lines under it, and a jammed name block on the formal
  cards (C4, C5);
- the film runs 73 s against 45–65 s (C11).

## Findings

| id | sev | card | where | problem | fix |
|---|---|---|---|---|---|
| C1 | must | haldi (Gaye Holud) | the whole card; ground #d29a38 | Counting every pixel of `haldi.full.png` by its HSV hue, 97.7% fall inside 20–60° and 2.3% outside (2.4% of the chromatic pixels). The k-means ground is 81.0%, and the other chromatic clusters sit on the same ochre line: #b18738 7.7%, #dcb672 4.2%, #e9d0a5 2.3% (a near match for the wash's #E9CB9B), #9e5c2b 1.7%. That is the generated haldi wash A4 names (95–97% in one warm hue), and it fails the slate's acceptance test for this card (risk 5: 12% or more outside 20–60°). The designer's own count, 7.8% with paste and skirting treated as hueless (S03-design.md §7), also fails 12%, so the self-review's “A4 pass” does not hold. The ground is also over P3's 50–77%. | Add about 10 points of flat non-yellow colour, then re-measure counting every pixel by its hue. For example: (1) the skirting in betel green #1f3a22 instead of #1d1b19 (3.3%); (2) a 120 px red-oxide #8b2a1e border band at the foot of the floor, y 1736–1856, as old Kolkata oxide floors have, with the sheaf standing on it (6.2%); (3) the paddy stalks in betel green #3d6b35 with paste grains (about 0.6%). Together that is about 12.4% outside the band, and it brings the ground to about 75% (P3). Another route is the bride's piri (the low stool) in red oxide under the sheaf, about 6% of the card. The slate's fish-and-leaves route needs about 200,000 px of flat colour, which line drawing alone will not reach. Keep A10 at three motif types. |
| C2 | should | wedding, haldi | `LM.paddyEar` (grains as `tear` dabs starting `off = 2.5` px from the stalk's centre, pool 1.4×): the wedding's ears down the left side (x 0–400, y 0–1320); the Gaye Holud's handful (x 0–330, y 150–300) and sheaf (x 0–340, y 1420–1790) | At 2–3× each grain is a round 1.4× pool on a short stub. The ears read as lavender, fern or lollipops, not rice; at card size the sheaf reads as fern fronds. Alpana draws the dhaner shish with long grains set close along the stalk, pointing up (P8, P18). Every grain starts 2.5 px from the centreline on alternating sides, so the grain starts overlap down the middle of the stalk. Each path is drawn at 0.92 opacity, so the overlaps print a brighter ridge that reads as a highlight at zoom. | In `LM.paddyEar`: (1) draw each grain as an elongated drop about 2.5–3× as long as it is wide (34–38 px for a 12–14 px grain), with the pool at 1.1× instead of 1.4× and no stub, set 18–25° off the stalk and pointing up; (2) start each grain at the stalk's edge (`off` = w/2 − 1.5 px), not 2.5 px from the centre; (3) draw each ear's paths at full opacity inside a group at opacity 0.92, so overlaps do not brighten. Check at 300% and on the phone render. |
| C3 | should | wedding (worst), haldi, mehendi, sangeet | `LM.floor` trowel arcs: 7 fans × 4 white arcs, 26–60 px wide, blur 10 px, group opacity `arcs` (0.02 by default), seeded from seed + 101, so they fall in the same places on every card. On the wedding the clusters are at x 514–848 / y 120–287 (behind the invocation and শুভ বিবাহ), x 320–487 / y 773–1009, and x 709–1070 / y 870–1120 (behind the right wings and “Anirban”) | They read as pale brush smudges, not trowel marks. At phone size the wedding floor varies by up to ΔE 2.6 (p99 2.3; 3.1% of the floor over 2); the Sangeet reaches 1.8, the Gaye Holud 1.6 and the Mehendi 1.4. A 6× stretch shows the same clusters in the same places on all four oxide floors, and they are visible on the text-free art sheet without any stretch. Two clusters sit behind type, where they come closest to a glow (A2) and to STUDIO's “mushy painterly blobs”. The paper should be felt, not seen (A22, P7). Not a must today only because the contrast is low. | Set `arcs` to 0.008 or less on the wedding and Gaye Holud (ΔE 1 or less at phone size), or drop the arcs. If a trace of the trowel is wanted, draw a few long, shallow sweeps (radius 300–600 px) with a crisp leading edge and blur of 2 px or less. Seed them per card (seed + 101 + card index) and mask them out of the text column. Re-measure with the same ΔE test. |
| C4 | should | all five | the date line (Fraunces 44 px, opsz 144) against the time, venue and address lines (40 px, opsz 9); on the wedding the date is at y 1226, the details at 1287 and 1335 | The 144 pt optical size has a smaller x-height and finer hairlines. So the 44 px date has the same 19 px x-height as the 40 px details, with lighter strokes. On the wedding its ink is 426 px wide, against 522 px for the time and 559 px for the venue. On every card the date, the line guests act on first, reads smaller and paler than the lines under it (P11; §4.3). The display cut's hairlines are also the first thing the 480p film loses. | Set the date in the 9 pt cut the details use, at 44 px. Its x-height becomes about 21 px against the details' 19 px, with matching stroke weight, so it leads its group. The cards keep their four sizes. Check the 480p contact frames. |
| C5 | should | wedding, reception (Bou Bhaat) | the names block. Wedding: the invitation (box ends at about 579), Srijita (600), the connector (750–960), Anirban (966), the parents' lines (1098). Bou Bhaat: Anirban (621), the connector (749), Srijita (987) | On the wedding the ink gaps are about 45 px from the invitation to Srijita, 12–16 px from the j's descender to the butterfly's antenna clubs (a near-tangent), about 25 px from the butterfly to Anirban, and about 30 px from Anirban to the parents' lines. Meanwhile about 470 px of floor under the venue (y 1380–1856) is empty. So the column looks jammed and sits high. P16 and §4.3 ask for a name-height (130 px) of air round the names, and 3–8% of the height (58–154 px) between groups. The Bou Bhaat is similar: 75 px above Anirban and 43 px on each side of the butterfly, by the designer's measure. The designer reports this as a slate issue; part of it can be fixed inside the slate's frame. | (1) Move the top block up 40 px (the invocation's top to 150, inside the 144 safe line). (2) Set both names at 120 px (3:1 to the 40 px details). (3) Draw the prajapati at 88% (264 × 185 px, stroke widths unchanged). That frees about 85–90 px inside the 600–1300 window: spend about 50 px above the first name and about 20 px on each side of the butterfly. Keep the date's descenders above 1300; the time and venue may move lower, since only the names and date are pinned. Do the same on the Bou Bhaat. Record what remains of P16 as a slate exception. |
| C6 | should | sangeet (Sangeet Sondhya) | the three conches (`LM.shankha`) at (118, 330, 200, −24°), (116, 930, 160, 200°, flipped) and (232, 1690, 280, −6°) | Each conch is a flat spiral with a cone. It reads as a snail shell or a croissant rather than a shankha: no spire, no lip, no canal. The three float at unrelated places down the left edge like scattered icons. So this is the one card that loses the suite's single drawn gesture (P1, P5, P8, P18), and it is the nearest thing in the suite to clip-art. | Redraw `LM.shankha` as a Bengali shankha: a raised spire of two or three stepped whorls at the broad end, a long tapering body, the lip as a second curve open along one side, and the siphonal canal drawn out to a point. Then either carry the three on one finger line down the left side, as the other cards' lines run, or group them as one cluster at the foot. |
| C7 | should | sangeet, mehendi | the prajapati's forewing fillings: the Sangeet's conch filling (a gold almond with a curl) and the Mehendi's creeper filling (a centred spiral); the connector at y 612 and y 470 | Each forewing carries one round, centred mark. The pair reads as two eyes over the body's nose, so at card and phone size these two butterflies read as a face or a mask. A11 is not failed by the letter, since no face is drawn, but a face reading is what A11 exists to keep off the cards. The wedding's paddy filling and the Gaye Holud's fish and betel do not do this. | Move the forewing motif off centre, toward the wing tip and along the wing's long axis, or move it into the hindwings. Never put one round mark centred in each forewing. Check all five butterflies at 25% for a face reading. |
| C8 | should | reception (Bou Bhaat) | the marble veins (`LM.floor`: 6 random-walk splines, 0.8–2.4 px, opacity 0.25–0.5, #b8b0a3). One runs from about (990, 45) through বৌভাত (x 560–700, y 230–300) to about (270, 565), across the invitation. Others run at about (750, 640)–(1080, 735) beside “Anirban”, (0, 630)–(400, 760), and (760, 1280)–(1080, 1370) beside the date and time | Random-walk hairlines of even width read as scratches or a cracked screen, not marble, and they cross the headline, the invitation and the date line. The text-free art is not clear where the site sets its text: the textZone (x 227–1015, y 115–1555) has veins in it (P22). Canva's layer separation will also break each vein where it lifts out the text (P23). This is the material A22 warns about. | Keep the veins out of the text column: clip them to outside x 227–1015, y 115–1555, or fade them to 0 within 60 px of any text box. Draw marble veins as two or three long drifts running one way across the slab, each branching once or twice, with a width of 0.6–3 px along its length, opacity 0.12–0.25 and a 1–2 px soft edge. |
| C9 | should | haldi (Gaye Holud) | the sheaf: `T = [172, 1742]`, seven stalks, and the tie `LM.spline([[124,1758],[172,1744],[224,1724]])` | The tie is one stroke that sticks out about 40 px to the right and ends in a pooled knob. It reads as a pin through the stalks, not a band round them. Below it, the stalk bases end in needle points that fan into a starburst, so the sheaf reads as a broom or a firework (P8, P1). The leftmost stalks are also cut by the card edge in three places (y 1460–1689), besides the handful's deliberate crop at the top, so the sheaf looks pushed against the edge (P5). | Draw the tie as two or three short wraps across the bundle, no wider than the bundle (about 40–50 px), with no pooled ends. End the stalk bases square, on one line 30–40 px below the tie, with a blunt nib. Move the sheaf about 30 px right, or narrow its fan, so it clears the edge by 40 px; let only the handful meet the edge. |
| C10 | should | mehendi | the creeper, from (−40, 1812) up to its top curl at (204, 240), and its runner to (404, 1720) | Plain outlined almond leaves in identical opposite pairs, with loose curls. This is the stock line-art vine of template sites, not an alpana lata (P8, P18). It is the weakest drawing in the suite after the conches. | Draw it in alpana's leaf grammar: filled leaf dabs with the midrib left as floor; leaves alternating and graded smaller toward the tip; a bindu dot at each node; two or three closed buds; and tendrils that close into a tight spiral. Keep the line's entry and the runner. |
| C11 | should | film | the film block in `design.json` (`films/03-lal-mejhe/film.json`: 73.0 s, 21 bars at 72 bpm plus the 3 s tail) | Brief §6.3 asks 45–65 s for a five-card suite. Every card's hold is already at its cap (6 s, 8 s on the wedding), and each card scene needs 1.6 s + hold + 0.9 s of transition, which is 8.5 s, or 3 bars at 72 bpm. So a `bars` override cannot bring the film under 65 s. | Add `"bpm": 84` to the film block. By make-film's own formula the bar counts stay 3/3/3/3/4/3/2 and the film runs 63.0 s; 82 bpm gives 64.5 s. Clear the tempo with the music team, since khamaj-bansuri is written at 72, and re-run the contact sheet. |
| C12 | could | all five | the prajapati's body (`LM.prajapati`) at 4× | Each path is drawn at 0.92 opacity. Where the wing roots run under the body they show through as translucent lenses: small ghost marks inside the body. This is a print and zoom defect, not visible at 1× (so A14 is not failed). | Draw the butterfly's paths at full opacity inside one group at opacity 0.92, or merge the body and wing roots; this is the same change as C2's group opacity. |
| C13 | could | wedding | `design.json` textZone `{x 25, y 9.5, w 70, h 68}` (x 270–1026) | The ear tips enter the declared site text zone by up to 17 px: 1,157 drawing pixels at x 270–287, y 314–1318. The other four zones are clear of drawing (the Bou Bhaat's veins aside, C8). | Set the zone's x to 27 (w 68), or end the ears 20 px earlier. |
| C14 | could | sangeet | the title “Sangeet / Sondhya”, 130 px, line-height 1.0 | The g of Sangeet comes within about 5 px of the d of Sondhya, so the two lines nearly touch. | Set line-height 1.06–1.08 (8–10 px more), taking the space from the gap to the Tagore line. |
| C15 | could | wedding | the parents' lines “son of Smt. Sharmila & / Sri Tapas Ghosh” | The first line ends on the ampersand, which splits the couple. | Break before it: “son of Smt. Sharmila / & Sri Tapas Ghosh”. |
| C16 | could | reception (and the wedding's first invitation line) | “request the pleasure of your company / to celebrate the wedding of their son” | The lines are 36 and 37 characters (the wedding's first line 35), past the about 34 of §4.3 and P19 (28–32 for the film). | Set three lines: “request the pleasure / of your company to celebrate / the wedding of their son” (20/29/24), using space from C5; or record it as accepted. |
| C17 | could | reception, haldi | the 64 px skirting, #1d1b19 | On the white marble and the yellow floor, the near-black band reads on the phone sheet as a letterbox bar more than as the room's skirting. | Tint it per card: #3a1512 (the Bou Bhaat's ink) on the reception, and betel green #1f3a22 on the Gaye Holud, which also helps C1. |
| C18 | could | all five (site) | the prajapati is a `.tx` connector role, hidden in `art.png`, and the site pack has no connector or ornament slot | The website loses the suite's signature device: the site's Lal Mejhe cards are the floor and the edge drawing only. | An art-direction decision: add a connector or ornament slot to the site pack, or bake a small butterfly into `art.png` outside the text zone. |
| C19 | could | reception, haldi | the fish: `LM.machh` on the Bou Bhaat floor, and the wing-scale `LM.fish` in the Gaye Holud's and Bou Bhaat's butterflies | The machh's single belly-fin loop reads as a little foot. The wing fish is a plain almond with a tail, close to an ichthys. | Give the machh a pair of short pelvic and anal fin strokes instead of one loop. Give the wing fish a head line and an eye dot, like the floor fish. |
| C20 | could | wedding, mehendi, sangeet (site) | `design.json` `palette.accent2` #1d1b19, which is the site's photo-placeholder fill | The photo placeholder becomes a near-black box on the red floor and the two greens. | Use a deeper or lighter tint of each card's own floor, for example about #6e2117 on the wedding, #2a4431 on the Mehendi and #2b3b33 on the Sangeet. |
| C21 | could | reception | the top-left curl of the alta line (x 14–100, y 220–300) | Its outer turn comes within 14 px of the left edge. It neither bleeds nor clears, so it reads as a near-miss (P5). | Move the curl in to clear the edge by 40 px or more, or let it run off the edge. |
| C22 | could | haldi, mehendi, sangeet | the poster text block | The Gaye Holud and Mehendi place every line at the same y (butterfly 470, Srijita 760, date 950, through the note at 1236), with the drawing in the same left-edge column. Side by side they read as one template in two colourways, as the designer notes. P20 asks one grid, so this is polish, not a fault; A24 passes because the floor and the drawing change. | Let one structural thing move per poster card: for example, lower the Mehendi block 100–120 px so the creeper climbs past the headline, or give the Sangeet's conches the foot (C6). |

## A1–A25 (any “yes” is a must)

- **A1 no.** Each card is one flat field with flat inks. The mid-tone clusters on the red, green and marble cards are
  lines mixed into the floor by the 64×64 downsample. The Gaye Holud's ramp is A4's (C1).
- **A2 no, by the letter.** No glow, bloom or vignette. The floor smudges behind the wedding's headline and “Anirban”
  are the closest risk (C3), and so is the bright ridge in the paddy grains at zoom (C2).
- **A3 no.** No metal. The pale golds #f0cf7a and #d9b866 are flat.
- **A4 yes, on the Gaye Holud (C1).** The other four cards: no.
- **A5 no.** The butterfly is one mirrored drawing; the fish pair is mirrored about x 618.
- **A6 no.** No geometric pattern. Strokes end in pools by design (a finger's lift); the sheaf's tie is the one pool
  that reads wrong (C9).
- **A7 no.** Nothing turns to noise at 300%.
- **A8 no.** One finger stroke, 9–14 px, across the suite. The veins are the floor's material, not the ornament.
- **A9 no.** The sheaf's tie reads as a pin (C9), but nothing hangs from nothing and nothing drifts in scale.
- **A10 no.** Three motif types or fewer per card. The wedding's ear tips touch the declared textZone by 17 px (C13);
  that is a zone edge, not a prop in the text.
- **A11 no, by the letter.** No figure or face is drawn. The Sangeet and Mehendi butterflies read as faces (C7).
- **A12 no.** Bengali alpana for a Bengali Hindu wedding in Kolkata.
- **A13 no.**
- **A14 no.** No letter-like marks at 1×. The body's ghost marks at 4× are C12.
- **A15 no.** No arch; one line at one edge.
- **A16 no.** Friday 12, Wednesday 10, Thursday 11 and Sunday 14 February 2027 are the right weekdays. “Onwards” is used
  only for the Bou Bhaat's meal, and “at” for the ceremonies. No typos.
- **A17 no.** The formal lines are the standard formal wording; the rest is specific.
- **A18 no.**
- **A19 no.**
- **A20 no.** Three families (Fraunces, Galada, Tiro Bangla) and four sizes or fewer per card. Galada sets only the
  headlines.
- **A21 no.** No raster art.
- **A22 no, by the letter.** One grain everywhere. The smudges (C3) and the scratch-like veins (C8) are the risks.
- **A23 no.**
- **A24 no.** Each function changes the floor, the drawing and the wing filling. The shared poster grid is C22.
- **A25 no**, as far as the contact sheet shows. One transition type (mandala), no particles, no letter-by-letter Bengali,
  a held close.

## P1–P25 (any “no” is a should; P9, P14, P17 and P21 are musts)

- **P1 yes, except the Sangeet,** whose three floating conches replace the single gesture (C6).
- **P2 yes.** About 88–95% calm floor.
- **P3 no on the Gaye Holud** (ground 81.0%, C1). By my count the others are 61.8–72.9%, inside the band; the
  self-review's 79.8–82.6% for the Mehendi and Sangeet is a different clustering.
- **P4 yes.** The marble #f1eee8 is not white; the night floor #1d2b25 is not black.
- **P5 mostly.** The butterfly mirrors exactly. The Gaye Holud's sheaf is cropped by the edge besides the handful (C9),
  and the Bou Bhaat's curl is a near-miss (C21).
- **P6 yes.** One finger stroke and one level of detail across the suite.
- **P7 yes, with C3:** the seeded arcs repeat in the same places on four cards.
- **P8 no.** The motifs are alpana's, but the paddy grains, the shankha, the creeper and the sheaf's tie are not drawn
  to its grammar (C2, C6, C9, C10).
- **P9, P10 n/a.**
- **P11 no.** Four sizes and 3.25:1 hero to body, but the date inverts inside its own group (C4).
- **P12 yes.** Lining figures on every date and time, Fraunces's ampersand, italic for the relationship lines, a middle
  dot on the Sangeet's time line. No small caps are used, so none are faked.
- **P13 yes.** “Friday, 12 February 2027” in one family.
- **P14 yes (must).** Tiro Bangla and Galada, `lang="bn"`, no tracking, line-height 1.6. Checked at 3×: the chandrabindu
  in ওঁ, প্র, য়, the visarga (U+0983) in নমঃ, the au-kar in বৌ, হৃ in the Tagore line, প্রী and ভো, and in the courtesy line ত্র,
  দ্ব, ন্ত্র, ত্রু, the reph in র্জ and the danda (U+0964).
- **P15 yes.** The Bengali headlines are lettered with as much care as the Latin; the Tagore line and প্রীতিভোজ sit at the
  date's size.
- **P16 no on the wedding and the Bou Bhaat** (C5). Yes on the three poster cards.
- **P17 yes (must).** ওঁ প্রজাপতয়ে নমঃ once, at the top of the wedding card, in its own font; Smt. and Sri throughout; the
  community's own names (Gaye Holud, Bou Bhaat, Sangeet Sondhya, প্রীতিভোজ); the courtesy line on the groom's card.
- **P18 yes,** weakened by C6 and C10. The floor, the pituli, the prajapati, the paddy, the shankha, the machh and the
  Bou Bhaat's courtesy line are all Bengal's own.
- **P19 yes.** Weekdays, the right time words, venue and city, a dress note, “Dinner to follow”. Line lengths: C16.
- **P20 yes.** One grid, one type system, one date block and one hand (C22 is polish).
- **P21 yes (must).** Every line reads on the phone sheet and in greyscale. The smallest lines are 40 px Latin and 44 px
  Bengali, and contrast is 5.0:1 or more for body text.
- **P22 no on the Bou Bhaat** (veins in the clear field, C8). Yes on the other four. The site also loses the butterfly
  (C18).
- **P23 yes.** Live text with roles, three families, no tracking. The veins crossing the text are the one Canva risk
  (C8).
- **P24 yes.** All vector.
- **P25 yes.** Frame 0 is the poster (Srijita, the butterfly, Anirban and the date); the film ends on a held frame; one
  transition type.

## Film (brief 6.3–6.5)

- **6.3 length: no.** 73.0 s against 45–65 s (C11). The order is chronological (Mehendi, Sangeet, Gaye Holud, wedding,
  Bou Bhaat).
- **6.4 sizes and safe areas: yes.** Date 44 px, details 40 px, Bengali 44 px, names 100–130 px. All text sits inside x
  286–951 and y 190–1515; the names and dates sit inside y 600–1300.
- **6.5 film block: yes.** Particles “none” on every scene, vignette 0, parallax 0, shimmer 0, one transition type, no
  doors, grain 0.035.
- About 2 s of bare floor at 63–64 s, before the close's names arrive, is the engine's ink-reveal close, not this design.

## Signature device, one hand, Canva

- **The prajapati** is the right device: the Bengali wedding card's own butterfly, drawn in the suite's finger stroke and
  exactly mirrored. The wedding's paddy filling is the best of the five. Against it: the face reading on the Sangeet and
  Mehendi (C7), the body's ghost marks at 4× (C12), and its absence from the website (C18).
- **One hand, distinct moods:** yes. One stroke, one floor system and one type system across five floors, each card
  with its own light and occasion.
- **Canva:** live text with roles, three families, no tracking, lone lines of 34 px or more. The floor smudges (C3) and
  the veins (C8) are what layer separation would patch or break under the text. Whether Canva offers Galada and Tiro
  Bangla was not checked here (Canva is not used in review).

## Corrections to the self-review

- **A4.** “92% in the 20–60° band” does not match the render. Every pixel counted by its hue gives 97.7% in the band, and
  the designer's own figure (7.8% outside, §7) already fails the slate's 12%. A4 fails on the Gaye Holud (C1).
- **A2.** “The trowel arcs were cut back on the dark floors”: the red wedding floor, left at the default 0.02, is the
  worst of the four (ΔE 2.6 at phone size, C3).
- **P8.** The motifs belong to alpana's vocabulary, but the paddy grains, the shankha, the creeper and the tie are not
  drawn to its grammar (C2, C6, C9, C10).
- **P11.** Four sizes and 3.25:1 hold, but the date line reads smaller than the details (C4).
- **P16.** The wedding is the tightest card, not only the Bou Bhaat (C5).
- **P22.** The Bou Bhaat's veins cross the clear field (C8).

## For the culture reviewer

- Whether the paddy ears read as dhaner shish to a Bengali eye (C2), and the shankha's form (C6).
- Whether the butterflies' fillings carry any meaning that the C7 fix would lose.
- The headline scripts split by function: Bengali for the wedding, Gaye Holud and Bou Bhaat; Latin for Mehendi and
  “Sangeet Sondhya”. I read it as deliberate (the imported functions in Latin) and did not raise it.

## Notes (not findings)

- The 2 px skirting fillet may alias in the film under the push-in; not verified on a full render (none was made).
- The edge contacts on the wedding (one ear's stalk off the top at x 380–393), on the Mehendi (the creeper's entry at
  y 1796–1807) and the Gaye Holud's handful (y 189–231) are deliberate entries and read as such.
- Evidence in the scratch folder above: `art-sheet.png`, `grey-sheet.png`, `grey-<card>.png`, `bn-small.png`,
  `bn-display.png`, `type-wed.png`, `bflies.png`, `body4x.png`, `orn-wed.png`, `orn-haldi.png`, `orn-msr.png`,
  `stretch-<card>.png`, `stretch-all.png`, `collide.png`, `edges.png`; scripts `hue.cjs` (hue share and k-means),
  `smudge2.cjs` (floor ΔE), `xh.cjs` (x-heights and ink widths), `zone.cjs` (drawing in the textZones) and `edges.cjs`.
