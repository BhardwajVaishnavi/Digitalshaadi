# D16 Postmark Edition: craft review

Reviewer: craft (independent, adversarial). 7 December 2026. I did not edit, render or film anything in the
repository; crops and greyscale copies were made in the scratch folder.

**Verdict: ship after the musts and shoulds.** The system is sound and in places very well made: the
perforation, the se-tenant strip, the gum shadow, the plate offset, the starved cancel, the palette and the
hero setting would pass a stationery studio. Two pieces of drawing would not: the save-the-date's engraving
(its whole picture) reads as a seascape, and its hatching shows how it was generated; the Mehendi stamp's tree
is the African safari acacia. Fix those two, then the shoulds: they are about the cards' balance, hierarchy
and the weakest stamp. The film block is correct; the film's structure needs a central fix.

## What I looked at

- `out/sheet.png`, `out/sheet-phone.png`, both `.full.png`, `.art.png` (side by side at phone size), a
  greyscale copy of both phone renders, both QA files and `check.json` (0 problems, 0 warnings).
- Crops: the strip at 1:1; the four vignettes at 2x; the Wedding cancel's left and right edges at 3x; the
  Wedding label at 3x; the wedding text at 1:1 (top block and names to venue); the ampersand at 2x with a
  column ink profile; the save-the-date stamp at 1:1; its dune crest and sun at 3x; its killer bars at 3x;
  its torn corner at 4x; its text at 1:1; the stone paper of the foot.
- Both film contact sheets, and frames 8, 9, 10, 22 and 23 of the main film enlarged.
- `wedding.html`, `save-the-date.html`, `assets/postmark.js`, `design.json`, the slate entry, SLATE.md,
  the designer's notes (for intent only), the film engine's text plan and fade (`films/_engine/invite.js`).
- The pilot's wedding phone render, as the minimum bar for finish only. D16 resembles it in nothing.

**Are the renders current?** The card renders (00:57:44–58) are newer than both HTML files (00:53) and
`postmark.js` (00:57:35). The film contact sheets (00:54) are older than the last `postmark.js` edit, so I
composited each film's exported layers (`cards/*/L0–L2`) and compared them with the current `.art.png`: they
are identical (largest channel difference 5 of 255). The contact sheets show the current art.

## Findings (most severe first)

### C1 · must · save-the-date · the engraved picture (x 285–795, y 143–773)

**Problem.** The picture reads first as the sea, and its hatching shows the generator (P8: line engraving
drawn to its own rules; P18: the place must read; the slate's signature device; the client's rule that
nothing may look generated).
- The ruled sky is the heaviest thing on the card: rules about 5 px on a 10 px pitch (half ink) at the top,
  a dark striped blind over 40 % of the stamp, while the land below is mostly bare paper. The tone is
  upside down for a desert at sunset.
- The sun (card centre about 401, 381) is a hole whose rim is made of tapered rule ends: at 3x its edge is
  ragged, and nowhere is there a clean disc.
- The central dune's lee is a stack of copies of its crest curve shifted straight down by 10 px
  (`y = crest(x) + d`), every copy starting on one vertical line near x 513; at 1:1 and on the phone the
  sharp hooked crest with its fan of strokes is a breaking wave.
- Below the near crest the picture is two long, nearly straight lines across the whole width (y about
  575–600, a shoreline) and three long wavy rows at y 731–759 (water). The cancel's wavy bars sit among
  them and read as more water.

**Fix.** Redraw `PE.engraving` (keep its `clear` boxes and the 10 px minimum pitch):
1. Sky: rules 3 px, on a 14–16 px pitch, in the upper third of the picture only, the lower sky left as
   paper; end the rules square on a true circle round the sun (r 30), or engrave its rim as one 3 px circle.
2. Dunes: draw two or three dune bodies as crescents with a crisp brink. Hatch each slip face with straight
   parallel diagonals (40–50°, 10 px pitch, swelling 3 to 6 px toward the foot of the face), clipped to the
   slip-face polygon so that every line starts on the brink, never on a vertical line.
3. Windward slopes and the foreground: contour lines that wrap round each dune body (closer together toward
   the shade), so the lower half has tone and the cancel lands on a light but drawn slope.
4. Replace the three long horizontal rows with short curved ripple marks (15–40 px dashes following the
   slope, staggered), so nothing reads as water; the killer bars will then read as the cancel.
5. Check at phone size and in greyscale that a stranger says "dunes" before reading JAISALMER.

### C2 · must · wedding · the Mehendi stamp's tree (vignette x 107–271, y 145–373)

**Problem.** The "khejri" is the flat-topped umbrella-thorn acacia: a straight trunk forking into a Y with a
centre prong, under four layered pads with flat undersides. It is the most common stock "safari" tree; on a
phone the first stamp of the strip says Serengeti, not the Thar (A12 by reading; P18; the slate's risk 3,
"no stock silhouettes").

**Fix.** Redraw it as a lopped khejri: a trunk about 1.5 times thicker, knotted and leaning a little, two or
three short lopped limbs ending in knuckles, and from them an open, rounded, irregular crown of drooping
tufts (five to seven overlapping lobes with notched edges, about as tall as wide, no flat browse line). Same
three tints, nothing under 4 px. Check it at 80 px wide.

### C3 · should · wedding · the Wedding stamp (vignette x 575–739, y 145–373), the website art and film frame 0

**Problem.** About 80 % of the hero stamp's picture is a flat cool grey sky (#c3c5c6); the dunes are a 30 px
band at its foot with four 16 px tents (6 px wide on a phone). On the full card the cancel's words cover the
emptiness. In `wedding.art.png` (the website: labels and cancel words hidden) and in film frame 0 (the
WhatsApp preview, before the cancel's words arrive) the hero stamp of the strip is a grey box with an empty
circle: an image placeholder (P22, P25), and the weakest of the four pictures (P1).

**Fix.** Draw the land up into the picture: the sky as stamp paper with the low sun on the horizon, a far
dune mass in the 25 % tint rising to about card y 215 (the ring's upper third), the near dune in 55 % and
100 % from about y 330, and the tents 24–28 px tall on its crest. The cancel's words then sit on the 25 %
dune at the same 5.95:1 they have now, and the stamp is a landscape with or without them.

### C4 · should · wedding · the Sangeet stamp (vignette x 341–505, y 145–373)

**Problem.** One round crenellated drum seen close reads as a chess rook or a European keep, and the flat
band of angular rock facets under it reads as paving stones or ice floes. Nothing in it is Jaisalmer (P18).
The moon is right (gibbous, lit on the right).

**Fix.** Show the fort the way Jaisalmer is recognised: two or three battered round bastions overlapping at
different distances along the crest of the Trikuta hill (the near one about 70 px wide, the far one about
40 px and lower), kangura merlons taller than wide with rounded heads and narrow gaps, and the hill as one
sloping 100 % mass rising from bottom right to top left with two or three moonlit facets on the left, in
place of the flat band of polygons. Keep the moon.

### C5 · should · both · the cancel's lettering and ring (wedding ring centre 657, 253; save-the-date 650, 628)

**Problem.** JAISALMER at 40 px is 214 px wide inside an inner ring 233 px across (92 %): its J and R sit
about 8 px from the ring, so the word reads as a label stuffed into a circle rather than a strike (P8,
philately's own rule). On the wedding card the word also crosses both vermilion frame rules (the frame's
interior is 176 px). The inner ring's diameter (236 px) equals the perforation spacing (234 px), so on the
wedding card it runs along the two columns of holes for about 80 px each side and vanishes into them: a
coincidence that reads as an accident (P5). The words are crisp at full strength while the ring is starved
at 85 % (P7).

**Fix.** Set JAISALMER and 2028 at 36 px (above the 34 px Canva floor; brief 6.4 asks 30 px for notes like
these): 193 px wide, about 19 px clear of the ring. On the wedding card, either accept the tangency or grow
the ring to 272 / 248 px with its centre at y 247: the inner ring then crosses the hole columns at an angle
instead of riding them, the outer ring stays 6 px clear of the neighbouring frames, and its foot stays at
y 383 above the label. Set the words in the ring's own ink (#3b2f4a at opacity .85, which composites to
#4f465d: 5.1:1 on the 25 % tint #c3c5c6 and 7.2:1 on the stamp paper) instead of #463c55 at full strength.

### C6 · should · wedding · the four stamp labels (y 382–431)

**Problem.** At 40 px the labels fill 128–161 px of a 176 px frame interior ("Wedding" is 7–8 px from each
vermilion rule), the descenders of Sangeet and Wedding end 7 px above the bottom rule, and on the Wedding
stamp the ring's arc passes 9 px over the caps. The captions crowd their frames like buttons, not lettering
on a stamp (spacing; brief 6.4 asks only 30 px for labels).

**Fix.** Labels at 34 px (the Canva floor for a lone short line), with the caps' optical centre midway
between the picture's foot (y 373) and the frame (y 435), top about 386: "Wedding" becomes 137 px, about
20 px clear of each rule. This departs from the slate's 40 px (risk 4); if the finisher keeps 40 px, say so
in the fixes file.

### C7 · should · wedding · hierarchy of the text column (y 494–1469)

**Problem.**
- The weekend range "Thursday 3 to Sunday 6 February 2028" in Outfit SemiBold is the heaviest line on the
  card after the names and wider (694 px) than the title it introduces (623 px). It out-shouts the wedding's
  own date, which sits at the detail size (Gloock 40 px) among the time and venue lines; STUDIO's order is
  names, then date (P11: hierarchy from size and space, not weight mixing).
- Nine of the twelve lines are Outfit 40 px told apart only by weight; the hosts and the request run on one
  48 px pitch with no group space, so five lines read as one paragraph; the lone "and" (69 px wide, Light)
  leaves a hole in the rag (P12 asks for an italic connective; neither family has an italic).
- Gloock is a display face: at 40 px the date's letters and its comma crowd.

**Fix.** Weekend line in Outfit 400 (or 300), so it reads as a kicker. Date in Gloock 60 px, the ladder's
own step, with its ink ending at y 1298 or above (raise the names about 8 px: about 88 px clear on either
side of them). Add 20 px between "Mrs. Poonam & Mr. Deepak Grover" and "request the honour…". Set "and" in
Gloock 40 px as the connective.

### C8 · should · both · vertical balance: an empty foot and a crowded top

**Problem.** All the content sits in the top three quarters of both cards. The wedding text ends at y 1469
and the save-the-date's at y 1432, leaving 451 and 488 px of bare ground at the foot, while the strip and
the stamp start at y 110 and y 98 (their tops, y 98–144, sit under the WhatsApp viewer's top bar, brief 6.4).
The ground covers 80 % and 81 % of the cards (P3 asks 50–77 %), and both read top-heavy, like a page whose
text ran out.

**Fix.** Keep the names and date where they are (pinned inside y 600–1300) and move the last group down.
Wedding: start the time and venue group at about y 1420 (about 125 px under the date), so the venue ends
near y 1580 and names plus date read as one block above a details footer. Save-the-date: move "Jaisalmer,
Rajasthan" and "Invitation to follow" down about 130 px (ending near y 1560). Any slack gained (C7, C9)
goes into bringing the strip's and stamp's top edge down to y 144 or lower (the slate's 150).

### C9 · should · save-the-date · the layout's axis and its hero

**Problem.** The stamp is centred (x 240–840), but the text hangs ranged left from its left edge (x 248),
and the long lines overrun its right edge ("Rhea & Aman" to x 881, "5 February 2028" to x 977). The block
sits 248 px from the left edge and 103 px from the right, so it reads as shifted right of the stamp: neither
centred nor on the wedding card's x 80 grid (P20, one grid for the pair; STUDIO, align to an axis). With the
column at x 248 the date cannot grow, so the names and date tie at 100 px, there is no single hero (brief
3.1: the date is the save-the-date's hero) and the hero-to-detail ratio is 2.5:1 (P11 asks 3:1).

**Fix.** Put the save-the-date on the wedding card's grid: the stamp's left perforation line at x 72 (stamp
x 72–672, the cancel moving with it) and the text at x 80. Then set "5 February 2028" in Gloock 120 px
(875 px, ending at x 955) as the hero, the names staying at 100 px and "Saturday" at 60 px: 3:1. The date's
extra 20 px of height comes from the stamp (600 × 720 to 584 × 700, the perforation pitch recomputed per
side as now) or from the air under the names, keeping at least 78 px there. If the stamp stays centred,
centre the text under it on x 540 instead.

### C10 · should (central) · wedding film · the same card is built three times

**Problem.** The main film shows the wedding card three times in a row. The open builds the whole card by
6 s. At 9–10 s it fades into itself: the fade zooms the incoming copy from 1.04, so the strip double-exposes
at two scales and pulses back (the slate's treatment says the stamps never move), and the card restarts from
an empty ring and unlabelled stamps. At 22–23 s the close does it again. The cancel's words and the four
labels vanish and re-strike twice (a cancel cannot be undone); the names, and the title, are ink-revealed
again at 12 s and 24 s (brief 6.5.7: one special name treatment per film). The film runs 31.4 s; brief 6.3
asks 20–30 s for a single with a save-the-date (P25: every motion has a cause). The cause is the engine's
open, card, close timeline for a one-card film (`order: ["wedding"]`, as the brief asks).

**Fix.** Designer side: set `"bars": {"wedding": 3}` in the film block (about 28 s). Central (record it in
`D16-fixes.md` for the engine; D17–D20 share it): when the card scene repeats the open card, start it from
the open's last frame (no zoom on the incoming copy, text already in place), and keep group-3 notes that sit
on the art (the cancel's words, the labels) on screen through the transitions, as the cut does with
`close_full`. For the planned postmark strike at 1 s: the cancel's words must land with the ring, not three
seconds after it.

### C11 · could · save-the-date (and its cut) · the poster frame has no weekday

**Problem.** "Saturday" is its own element (role `day`, group 4), so film frame 0, the WhatsApp preview of
the cut, shows "5 February 2028" without its weekday until 3 s (P19, P25).

**Fix.** Make the weekday and the date one `data-role="date"` element:
`Saturday<br><span class="big">5 February 2028</span>` (the first line at 60 px). The card looks the same;
the poster carries the whole date.

### C12 · could · wedding · the Brunch stamp's saddle-cloth (x 809–973, y 145–373)

**Problem.** The grey dome with a light rim reads as a hump cover or a food cloche, not a Rajasthani saddle
(P18). The camel itself is good: couched, structured, not a stock pose.

**Fix.** A wooden saddle frame with a short front and rear pommel (4 px uprights) over a square cloth with
a border band and the tassels, so the outline is no longer a dome.

## Checklists, card by card

### Brief 2.1, A1–A25 (any yes is a must)

| item | wedding | save-the-date | note |
|---|---|---|---|
| A1 one-hue ramp | no | no | flat violet or stone ground, blue in three tints, vermilion, violet-black |
| A2 impossible light | no | no | sun and moon are flat paper |
| A3 gradient metal | no | no | no metal |
| A4 AI palettes | no | no | |
| A5 near-repeats | no | no | holes on an exact pitch per side, corner holes, frames identical, bars in step |
| A6 broken geometry | no | no | rings close; the inner ring riding the perforation is C5 |
| A7 mush at zoom | no | no | clean at 3–4x |
| A8 inconsistent hand | no | no | 3 / 4 / 6 px family; no ink filter on rings or rules |
| A9 structural nonsense | no | no | |
| A10 motif soup | no | no | |
| A11 figures | no | no | one camel, no face |
| A12 mash-up | **yes (C2)** | no | the acacia reads as Africa |
| A13 Western stand-ins | no | no | the stamp is never opened; no seal or envelope |
| A14 pseudo-text | no | no | the cancel's words are live text; no emblem, "India", "Postage" or value |
| A15 blank arch | no | no | |
| A16 wrong facts | no | no | 3 Feb 2028 Thursday, 5 Saturday, 6 Sunday (1 Feb 2028 is a Tuesday); "Pheras at" |
| A17 boilerplate | no | no | |
| A18 template furniture | no | no | |
| A19 type effects | no | no | |
| A20 type sprawl | no | no | 2 families; 120 / 60 / 40 and 100 / 60 / 40 |
| A21–A23 | no | no | all vector; two honest paper stocks; no mock-up |
| A24 one image | n/a | n/a | the pair differs by ground, technique and layout |
| A25 film tells | see C10 | no | no tell from the design itself; the engine's repeat is C10 |

### Brief 2.2, P1–P25 (any no is a should; P14, P17, P21 must)

| item | wedding | save-the-date | note |
|---|---|---|---|
| P1 one idea | yes (hero stamp weak: C3) | yes | |
| P2 empty paper | yes | yes | site zones 86 × 68 % and 70 × 50 % |
| P3 flat-ink economy | **no** | **no** | ground 80 % and 81 % (C8) |
| P4 honest grounds | yes | yes | |
| P5 construction logic | partly (C5) | yes | the perforation itself is exemplary |
| P6 one hand | yes | yes | |
| P7 deliberate imperfection | partly (C5) | partly (C5) | crisp words on a starved ring |
| P8 named tradition | partly (C5) | **no (C1)** | the engraving does not follow engraving |
| P9, P10 | n/a | n/a | |
| P11 hierarchy | **no (C7)** | **no (C9)** | |
| P12 typographic detail | partly (C7) | yes | lining figures everywhere; no italic exists for "and" |
| P13 date as a unit | yes | yes (poster: C11) | |
| P14, P15 | n/a | n/a | no non-Latin lines |
| P16 air round the names | yes | yes | 95 px round 96 px letters; 81 / 80 round 79 |
| P17 cultural precision | yes | yes | left to the culture review |
| P18 specificity | **no (C2, C4, C12)** | **no (C1)** | |
| P19 completeness | yes | yes | two verbatim slate lines of 35–36 characters (reported by the designer) |
| P20 pair logic | partly (C9) | partly (C9) | two grids: x 80 and x 248 |
| P21 phone legibility | yes | yes | nothing under 40 px; contrast 5.95–12.5:1; the greyscale copy reads |
| P22 text-free art | **no (C3)** | yes | the bare ring reads as a cancel thanks to its bars |
| P23 Canva-safe | yes | yes | tracking 0.12em at most; every word live with a role |
| P24 print-ready | yes | yes | Gloock and Outfit still to be confirmed in Canva (slate) |
| P25 first and last frame | partly (C3, C10) | partly (C11) | both end on a held frame |

### Typography (brief 4)

Two families, three sizes a card; hero 120 px display serif (90–140); details 40 px; tracking only on
SAVE THE DATE (0.12em); lining figures in every date and time; no script, no faux small caps. The hero is
well set: the gaps either side of the ampersand are 27 and 25 px, and Gloock's ampersand is a good one.
Weak points: weight carries the hierarchy (C7) and the save-the-date has two equal heroes (C9). Gloock and
Outfit are outside brief 4.1's approved list by the slate's choice; Canva has still to confirm them.

### The film (brief 6.3–6.5)

- Sizes: date, time and venue 40 px (wedding), date 100 px (save-the-date); names 120 and 100 px. Pass.
- Safe areas: text from x 80; names and date inside y 600–1300, but only just: the date's ink ends at
  y 1294 (wedding) and 1298 (save-the-date), so any growth (C7, C9) must move up, not down.
- The film block in `design.json`: particles none on every scene, vignette 0, parallax 0 (geometry), shimmer
  0, transition fade, no `order`. Pass.
- Contact sheets: frame 0 has the names and date (the Wedding stamp a grey box: C3; the cut without its
  weekday: C11); one transition type; both end on a held frame; the repeat is C10. The cut runs 15.6 s
  (target 10–15 s): close enough.

## What works, and should be kept

- The perforation: pitch derived per side so a true hole lands on every corner, torn teeth, se-tenant rows
  shared between stamps, holes showing the ground, a 1 px gum shadow that reads on both grounds.
- The cancel's starve and ghost strike, masked to the paper so ink never lands in a hole; the killer bars
  cut by the torn edge on the save-the-date (a stamp soaked off its cover).
- The vermilion plate printed as its own offset plate; grain felt, not seen; the stone paper's mottle reads
  as paper.
- The palette and its contrast; the violet is a real dusk, not the default night navy.
- The hero setting, the ampersand, and the save-the-date's text at 1:1.
- The film block, and `#postmark` as its own layer for the future strike.
