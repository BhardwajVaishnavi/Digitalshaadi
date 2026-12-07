# S02 Kalava Knot: craft review

Reviewer: independent craft review (adversarial), 7 December 2026.
Read: PRODUCTION.md, STUDIO.md, brief §2 (A1–A25, P1–P25), §4, §6.3–6.5, the S02 slate entry and S02-design.md
(read, not relied on).

Looked at:
- `out/sheet.png` and `out/sheet-phone.png`, each card's `.full.png`, `.art.png` and `.phone.png`, and greyscale
  copies of all five.
- 300–600% crops of the cord on every card, at 1:1 and at phone scale. Also of every knot: the gathbandhan, the
  border winds, the kalash wind, the braid and binding, the bells, the bow, the tassels and the latkans.
- Crops of the names, the ampersands, the date lines, the invocation and every Devanagari title.
- The film contact sheet (`films/02-kalava-knot/out/contact.png`), `film.json` and `beats.json`.
- The pilot sheet, used only as the minimum bar for finish.

Measurements used here:
- Text-only ink comes from the difference between `.full.png` and `.art.png`.
- Device extents come from the art against the ground.
- Contrast is WCAG.
- Hue shares and k-means (6 clusters, 64 × 64) were taken on `haldi.full.png`.

Render currency:
- Every `out/*.full.png` (02:09:26–02:10:10) is newer than its HTML. design.json is 01:45:58.
- `assets/kalava.js` (02:14:32) is newer than the renders, but the change is comment-only, so the renders are
  current and were judged as they stand.
- The contact sheet (02:11:44) is newer than film.json.

## Verdict: do not ship: needs rework

The idea is strong and specific: one real kalava cord tying each function's own knot. The grounds, the type system
and the copy hold up, and so do the Devanagari and the film block. What fails is the drawing of the signature device
itself:
- The cord reads as a vector rope brush (a candy stripe). The slate predicted exactly this as its risk (1).
- Every wind is a stack of separate capsules.
- The haldi's kalash is flat clip art.
- The reception bow breaks up at 300%.

All of these sit in the one shared hand (`kalava.js`), so the cord, the winds and the haldi vessel have to be redrawn
across the whole suite. That is a rework of the motif drawing, not a pass of fixes. The layout work (C8–C12) and the
site zones (C5, C12) are ordinary fixes.

Against the pilot:
- S02's type is at or above the pilot's finish.
- Its ornament is below it. The pilot's toran, jaali and chhatris hold their detail, while S02's cord and kalash do
  not.

## Findings

### C1 · must · all five cards · the border cord and every strand

**Problem.** The cord reads as a vector rope brush, a barber-pole stripe, not twisted cotton thread.
- At 300%, every ply segment is the same flat parallelogram:
  - a 13.5 px body;
  - ends only 1.6 px proud;
  - long sides convex by 0.45 px.
- That segment repeats on a fixed 17.9 px step all the way round about 5,400 px of border cord. The ±0.4 px jitter is
  invisible.
- The silhouette is therefore two ruled parallel lines, and the colour is two flat fills that alternate.
- The two 0.6 px fibre lines at 50% opacity disappear at 100%.
- At phone width it is a candy-cane stripe.
- On the haldi, the saffron ply is 1.40:1 against turmeric and close to it in hue. At phone width the cord reads as
  red dashes.
- On the dark grounds the red ply is low in luminance (1.36:1 on olive), but it still reads by hue, so it needs no
  fix.

This is slate risk (1) come true. It fails A22 (plastic smooth fills) and P8 (the thread is not drawn to its own
rules), and it falls below the pilot's finish bar.

**Fix.** In `kalava.js` (`KK.G`, `KK.segments`, `segSVG`):
1. Scallop the silhouette. Raise `bump` from 1.6 to 2.4 px and the side convexity `o` from 0.45 to 1.1 px, so that
   each ply swells between grooves and the outline steps at every groove.
2. Give each segment two flat tones, split along the 38° twist:
   - the upper 55–60% in the ply colour;
   - the lower 40–45% in the ply mixed 14% toward #2a0a04.

   Draw this as a shape, never a gradient.
3. Draw four or five fibre hairlines per segment: 0.5–0.6 px, 35–45% opacity, following the twist, in the edge tone.
   This replaces the two faint lines.
4. Add a slow seeded variation along the cord, both on a wavelength of about 200 px:
   - step 17.9 px ±5%;
   - body width ±0.5 px.

   No two corners should show the same stripe phase.
5. Add 3–4 stray fibres per 100 px of cord: 0.5 px wide, 4–9 px long, lifting off the outer edge.
6. Haldi only: raise the contact shadow from 18% to 30%, and darken the saffron segment edge from #a35d16 to #8a4a10,
   so that the saffron ply holds at phone width.

Then check every knot again at 300% and on the phone render.

### C2 · must · wedding (the two border winds and the knot), haldi (neck wind), mehendi (binding)

**Problem.** Every wind is drawn as separate capsules.
- Each wrap ends in two half-disc caps, and the next wrap starts 18 px lower.
- A 16.7 px cord on that pitch leaves 1.3 px slits, so the stack reads as pills or beads, not one thread going round
  and round. This fails A9 (structural nonsense) and P8.
- Wherever a strand passes under another, the 3 px gap is masked to the bare ground. On the ivory and turmeric
  grounds this reads as a white sticker outline round every over-strand.

**Fix.**
- In `KK.wind`:
  - Change the pitch from 18 to 16.2 px, so that neighbouring turns touch with a 0.5 px overlap. Five turns then
    span 81 px instead of 90 px, which fits the kalash's 84 px neck better than now.
  - Replace each half-disc cap with an end foreshortened to about 35% of the cord width: the thread seen going round
    the neck.
  - Draw a 1 px groove in the edge tone between turns.
- In `KK.scene`, keep the slate's 3 px gap, but fill it inside the under-strand's clip with the contact-shadow tone
  rather than the ground:
  - #2a0a04 at 35% on ivory and turmeric;
  - the existing dark-ground shadow colours at 50% on the dark grounds.
- Check the haldi neck, the mehendi binding and both wedding winds at 300%.

### C3 · must · haldi · the kalash, the leaves and the doob (y 1088–1755)

**Problem.** The hero object reads as stock flat-vector clip art.
- Brass #b8913a on turmeric #f2c24f is 1.76:1. At phone width and in greyscale, the vessel is a pale blob.
- Its darker tone hugs the lower silhouette as a crescent, which is flat-design shading.
- The two leaves are broad (352 × 90 and 374 × 96 px, about 3.9:1). They splay in a symmetrical V with faint veins.
- The wind on the neck is the pill stack of C2.

It is the least finished object in the suite. It fails P8 and P18 and falls below the pilot's finish bar.

**Fix.**
1. Change the metal to copper:

   | Element | Colour |
   |---|---|
   | Body | #9a4a26 (3.73:1 on turmeric; also feeds C7) |
   | Shaded zones | #6e3218 |
   | Turned rings | #c9773f |

   If the AD keeps brass, use #8a6a2a for the body (3.02:1) and #b8913a for the rings.
2. Change the shading. Replace the crescent with lathe-turned zones: the darker tone as a band between two turned
   rings on the lower belly and under the lip, with its edges following the rings' ellipses. The slate's "band along
   its lower curve" stays a band.
3. Redraw the leaves:
   - narrower, with drawn-out tips, about 5:1 (300–340 × 62–70 px);
   - 6–8 pairs of lateral veins in the pale ground colour, and a slightly wavy margin;
   - one leaf turned to show its paler underside (#6f8f4a);
   - overlapping each other under the wraps rather than splayed in a mirror V;
   - five leaves, the pancha pallava of a purna kalash, if the AD agrees to change the slate's two (see C7).
4. Redraw the wind as in C2.

### C4 · must · reception · the bow's centre (about x 470–610, y 1545–1600)

**Problem.** At 300–600% the under-crossing masks leave slivers of strand 2–3 px high along the level cord, under
the left loop (about x 475–530, y 1572–1576). There are also hard, square-chopped strand pieces round the centre band,
where a loop's leg runs almost parallel to the cord it passes under. This is broken construction at zoom (A6, A7).

**Fix.**
- Re-route the left loop's lower leg so that it leaves the centre band at 30° or more to the level cord, or lift it at
  least 4 px clear before it crosses. Each crossing then cuts one clean 3 px gap across the full width of the
  under-strand.
- In `KK.scene`, drop any segment whose visible area after masking is under 25%, so that no fragment narrower than
  4 px survives.
- Check again at 300% and 600%.

### C5 · must · sangeet · site block in design.json

**Problem.** The sangeet has no `textZone`, so the website uses the measured zone {x 14, y 21, w 72, h 52}, which is
y 403–1402 px. That zone runs straight across the five ghungroo and their cord (y 663–765). The website spreads its
own lines from the zone's top to its bottom, so its text will be set over the bells. This breaks STUDIO.md's rule:
set `textZone` where the art crowds the measured zone.

**Fix.**
- Set `"textZone": {"x": 14, "y": 43, "w": 72, "h": 50}`. That is y 826–1786: 61 px under the lowest bell and 62 px
  above the bottom cord's inner edge. It clears the 50 × 30% floor for event-led cards.
- Check the site-pack preview.

### C6 · should · wedding · the gathbandhan (centre, y 772–847)

**Problem.** The reef knot is dressed loose and open: about 136 × 76 px, both bights standing wide, with ground-colour
gaps round every crossing. It reads as a textbook square-knot diagram, not a pulled-tight ritual knot, and at sheet
size it competes with the names. This is P8 and slate risk (2). Clearance to the names is 28 px above (Pragya) and
34 px below (Saurabh).

**Fix.**
- Dress the knot tight: the knot body about 70–80 px wide and 36–44 px tall, with the two bights nearly closed round
  each other.
- Let the two tails run 40–60 px past the knot, with frayed ends of unequal length (±10 px).
- Fill the gaps as in C2.
- The knot then sits inside the gap between the names instead of filling it.

### C7 · should (AD ruling needed) · haldi · colour balance (A1/A4 and the slate's own guard)

**Problem.** On `haldi.full.png`:
- 94.7% of pixels sit in hue 20–60°, so only 5.3% are outside. The slate asks for 15%.
- Green leaves are 1.85%. The slate asks for 4%.
- k-means:

  | Cluster | Share | Hue |
  |---|---|---|
  | #edbe4e | 76.6% | yellow-to-brown line |
  | #d99f41 | 13.6% | yellow-to-brown line |
  | #c07f33 | 6.8% | yellow-to-brown line |
  | #8e742e | 1.2% | yellow-to-brown line |
  | #6d3414 | 0.2% | yellow-to-brown line |
  | #466e2b | 1.6% | green |

The flat ground and the one green cluster keep this short of a strict A1 fail. It still sits at the edge of A4 ("about
95–97% of pixels in one warm hue"), misses the slate's own test, and misses its mood line ("green as well as yellow").
The designer is right that 15% cannot be reached while turmeric covers 77% of the card.

**Fix.**
1. The copper kalash (C3) moves about 3.5–4% of the card out of the band. Its body and shade sit at hue 18–19°;
   only the rings stay inside the band.
2. Five leaves at C3's proportions take green to about 2.5–3%.
3. Together that is about 10% outside 20–60°. The AD should then do one of these:
   - restate the guard at what the new render measures (about 10% outside, leaves about 2.5–3%);
   - or change the ground.
4. Measure again on the new render.

### C8 · should · reception · vertical spacing (title, names, date), hero conflict and site zone

**Problem.** The rhythm runs backwards (ink y):

| Element | Ink rows |
|---|---|
| Title line 1 (आशीर्वाद) | 149–279 |
| Title line 2 (समारोह) | 385–504 |
| Hosts | 591–622 |
| Invitation | 653–756 |
| Saurabh | 838–946 |
| & Pragya | 992–1135 |
| Date | 1184–1225 |
| Time | 1246–1286 |
| Venue | 1352–1392 |
| Address | 1414–1455 |
| Bow | from 1537 |

What goes wrong:
- **Title splits.** The two title lines are 106 px apart, but the title is only 87 px above the hosts, so it falls
  apart into two words.
- **Names crowd the date.** The names end 49 px above the date. That is under §4.3's group gap (3% = 58 px) and under
  half a name-height (P16).
- **Title crowds the cord.** The reph tops out at y 149: 77 px under the cord, and 5 px inside the y 144 safe line
  (§6.4).
- **Site zone at the cord.** The measured site zone starts at y 4% (77 px), 5 px under the cord.
- **Two heroes.** The 150 px Rozha title and the 140 px names are near-equal heroes (P1).

**Fix.** This keeps the Devanagari line-height inside its 1.5–1.6 range (§4.4).
1. Set the title at 120 px (Rozha One is approved from 70 px), line-height 1.5, with its ink starting at about
   y 170. The two lines then sit about 79 px apart, and the title ink ends at about 448.
2. Set `.tx` line-height to 54 px (C9).
3. Place the ink at these targets:

   | Element | Target ink y |
   |---|---|
   | Hosts | 560–591 |
   | Invitation | 614–709 |
   | Saurabh | 809–917 |
   | & Pragya | 963–1106 |
   | Date | 1204–1245 |
   | Time | 1258–1298 |
   | Venue | 1364–1404 |
   | Address | 1418–1459 |
   | Bow | unchanged, from 1537 |

   The resulting gaps:

   | Gap | Size |
   |---|---|
   | Title to hosts | about 112 px |
   | Invitation to names | about 100 px |
   | Names to date | about 98 px |
   | Address to bow | about 78 px |

4. Then set `"textZone": {"x": 14, "y": 8, "w": 72, "h": 69}`, which is y 154–1478, 59 px above the bow.

### C9 · should · all five cards · Latin line pitch

**Problem.** All 40 px Latin lines sit on a 62 px pitch (line-height 1.55). §4.3 sets 1.2–1.4.
- The designer left 54 px only to silence the QA's overlapping-text-box warning, which STUDIO.md lists as "look and
  decide".
- A 40 px Bodoni line's ink spans about 41 px, so a 54 px pitch still leaves 13 px between lines.
- The loose pitch breaks each group into separate lines, and it uses up the air the names need (C8, C10).

**Fix.**
- Set `.tx{line-height:54px}` (1.35) on all five cards.
- Keep each group's first `top` and move every later line in the group up by 8 px for each line above it.
- Accept the box-overlap warnings after looking at the crops.
- Keep the group gaps at 3–8% of the height.

### C10 · should · wedding · air round the names (P16)

**Problem.** There is 84 px of air above Pragya (the invitation ink ends at 519 and Pragya starts at 603), and 87 px
below Saurabh (961, then the parents at 1048). P16 asks for one name-height; Saurabh's ascender-to-baseline is about
105 px.

**Fix.** With C9's 54 px pitch, leave the names, the knot and the date `top` where they are, and set:

| Line | `top` |
|---|---|
| Hosts | 340 |
| Invitation | 394 |
| Parents | 1058 (from 1034) |
| Date | 1236 |
| Time | 1290 |
| Venue | 1396 |
| Address | 1450 |

Results:
- 104 px of air above Pragya (the invitation ink ends at about 499).
- 107 px below Saurabh (the parents ink starts at about 1068).
- 93 px between the parents and the date.
- The names and the date stay inside y 600–1300 (§6.4); the date ink is about 1246–1287.

### C11 · should · all five cards · the date line (P11, P13)

**Problem.** The haldi, mehendi and sangeet cards use two sizes (a 150 px title and 40 px for everything else), under
P11's three or four. On every card, the date, the line guests act on, is set exactly like the address and the dress
code.

**Fix.**
- Set the date line at 44 px on all five cards, so the suite keeps one date block. 44 is the ladder's existing step
  and the top of §4.3's preferred 38–44.
- Keep it roman with lnum.
- Leave the time, venue and address at 40.
- The widest date, "Wednesday, 19 January 2028", grows from 527 to about 580 px.

### C12 · should · mehendi and haldi · site blocks in design.json

**Problem.** The measured zones crowd the art at one edge. The website sets its lines from the zone's top to its
bottom, so one line will touch the device.
- Mehendi {21, 42, 59, 44} starts at y 806, 12 px under the tassel tips (794). The website's first line lands there.
- Haldi {22, 11, 56, 44} ends at y 1056, 32 px above the mango leaves (1088). The website's last line lands there.

This is STUDIO.md's text-zone rule.

**Fix.**
- Mehendi: `"textZone": {"x": 14, "y": 46, "w": 72, "h": 44}`, which is y 883–1728, 89 px under the tassels.
- Haldi: `"textZone": {"x": 14, "y": 11, "w": 72, "h": 41}`, which is y 211–998, 90 px above the leaves.
- Both clear the 50 × 30% floor for event-led cards.

### C13 · should · reception · the bow (y 1537–1819)

**Problem.** At sheet size, a two-loop bow in red-and-saffron stripes on bottle green, with gold latkans, reads as a
gift-ribbon bow. The green, red and gold together read as Christmas. Beyond the kalava itself, which C1's stripe
hides, only the latkans of a lehenga dori pull it back to India (A13 in spirit; P18).

**Fix.**
- Tie it as a dori: a half bow (slipped knot) with one loop of about 60 px, its two ends running on about 220 and
  180 px into the latkans.
- The latkans then lead, and the ribbon-bow silhouette goes. It is still "a bow with two latkans" as the slate words
  it.

### C14 · should · mehendi · how the braid hangs (x 453–621, y 100–794)

**Problem.** The three strands come out from under the top border cord with nothing tying them on, so the braid hangs
from nothing (A9 in spirit). Ruler-straight down the axis, with three tassels, it reads as a curtain tie-back, not the
slate's "playful and leafy" mehendi.

**Fix.**
- Hitch the three strands over the border cord with a lark's head: the bight in front, both legs passing behind, and
  the gaps filled as in C2.
- Give the plait a slow S-sway of 6–10 px over its 418 px.
- Splay the tassels further: 115° / 92° / 68° instead of 103° / 91° / 78°, with 6–10 strands of each crossing its
  neighbour.

### C15 · should · film · length

**Problem.** The film runs 66.0 s: 21 bars at 3 s, plus a held 3 s tail after the music ends at 63.0. That is over
§6.3's 45–65 s for a five-card suite.

**Fix.**
- Add `"bars": {"wedding": 3}` to design.json's film block, which gives 63 s. The wedding card is already on screen
  in the open and the close.
- Re-run the contact sheet only (`--contact-only`).

### C16 · could · wedding · the invocation in Canva

**Problem.** The tightening before the closing ॥ is an inline `margin-right:-.30em` on नमः (about 13 px). Canva drops
inline margins, so the imported invocation opens up on the right by about 13 px. Canva can also turn the visarga into
a colon (brief, Canva fidelity).

**Fix.**
- Add a line to the Canva hand-off. After import, the gap before the closing ॥ grows from 16 to about 29 px; close it
  in Canva. Also check that नमः still carries U+0903.
- Or fix it in the source: if Tiro Devanagari Sanskrit carries a hair space (U+200A), use it in place of the word
  space before the closing ॥ and drop the margin span. The space then stays a character and travels to Canva. Check
  the balance at 300%.

### C17 · could · wedding · line break in the parents line

**Problem.** "son of Smt. Anita &" ends on the ampersand, which splits the couple across the break.

**Fix.** Break before it: "son of Smt. Anita" / "& Shri Pramod Srivastava" (17 and 24 characters).

## Checked and passing

- **Facts.**
  - Every weekday matches its date: Tue 18, Wed 19, Thu 20, Fri 21 and Sat 22 January 2028.
  - The order is the family's: mehendi, sangeet, haldi, wedding, reception.
- **Devanagari (P14).**
  - The faces are right: Tiro Devanagari Sanskrit (`lang="sa"`) for the invocation, Rozha One (`lang="hi"`) for the
    titles.
  - Code points: dandas U+0965, visarga U+0903.
  - Shaping at 300%: the half ल of हल्दी, the anusvara of मेहंदी and संगीत, the reph of आशीर्वाद sitting on its
    stem, and the ो of समारोह.
  - No tracking. Line-height 1.55.
  - The invocation is balanced: 16 px from each ॥ to the words.
- **Type.**
  - Three families.
  - Italic for people, roman with lnum for facts.
  - The Bodoni italic ampersand is good. Apostrophes are curly.
  - No tracking anywhere.
  - Every line is optically centred: line-box centres are within ±5 px of the axis, and ink-mass centres within
    ±12 px.
- **§6.4 sizes and safe area.**
  - Names 140 px; date, time and venue 40 px; titles 150 px.
  - All essential text sits inside x 72–1008 and y 144–1700. The reception title is the tight one (see C8).
  - The wedding's names and date sit inside y 600–1300: Pragya from 603, the date to 1291.
- **Phone legibility and greyscale (P21).** Every line reads on all five cards. The ink contrasts:

  | Card | Ink | Soft | Accent |
  |---|---|---|---|
  | Wedding | 11.2 | 6.3 | 5.7 |
  | Haldi | 7.7 | 5.4 | 5.3 |
  | Mehendi | 7.7 | 6.2 | 4.9 |
  | Sangeet | 8.8 | 6.6 | 6.2 |
  | Reception | 9.6 | 7.1 | 7.3 |

- **Grounds.**
  - Flat and even: the per-cell median range is 3–6 luma.
  - No vignette, bloom or glow (A2).
  - None is pure white or black (P4).
  - One flat ground at 74–77% of each card (P3).
- **Art and motifs.**
  - The text-free art (P22) is calm on all five cards.
  - No motif soup (A10), no figures (A11), no pseudo-text (A14), no template furniture (A18).
  - Each function changes ground and knot (A24, P20).
- **Tassels and latkans at 300%.** Fanned, two-colour, trimmed unevenly. They hold up.
- **Canva (P23).** Every word is live text with a `data-role`. There is no tracking. Bodoni Moda is at its default
  instance (`font-optical-sizing:none`). C16 is the one exception.
- **Film block (§6.5).** Fade only; particles none on every scene; parallax 0, vignette 0, shimmer 0, grain 0.03; no
  doors.
- **Contact sheet (P25).**
  - Frame 0 is the finished poster, with the names and the date.
  - Groups arrive in order.
  - One transition type is used throughout.
  - The close is held, not faded out.
  - Nothing is cut off at 9:16.
- **Line length.** The reception hosts (35 characters), the reception invitation (36), and the wedding invitation
  and time lines (35 each) run just over §4.3's "about 34". Their measures are 57–61% of the width, inside the
  45–65% column. This is left to the culture review, because the copy is the slate's.
