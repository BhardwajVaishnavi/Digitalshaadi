# D16 Postmark Edition: finisher's record

## Round 1 (7 December 2026): the craft review (C1–C12) and the culture review (W1, W2)

Both musts (C1, C2) and all seven shoulds (C3–C9) were applied, C10 as far as this design's own files reach (the film
now runs 28.3 s; the engine half is recorded below for the central film work). Of the coulds, C11, C12 and W2 were
applied; W1 is central by the reviewer's own ruling and needs no card change. One part of C8 could not be done: the
wedding strip stays at y 110 because the column has no slack left (numbers under C8).

Files changed:

- `designs/16-postmark-edition/assets/postmark.js`: `PE.engraving` redrawn, the four vignettes redrawn (khejri, fort,
  camp, saddle), the postmark die grown to 272 / 248 (`PE.RING`), the unused browse-line `pad` helper removed.
- `designs/16-postmark-edition/wedding.html`, `save-the-date.html` and `design.json`.
- The contact-sheet runs in `films/16-postmark-edition/` and `films/16-postmark-edition-save-the-date/`.

**No slate fact or script line changed.** Every word on both cards is as before, character for character. On the
save-the-date, "Saturday" and "5 February 2028" are now one element with the role `date` (C11); the words and their
order are unchanged.

**Departures from the slate's geometry and type (for the art director's nod).** All were asked for by the reviewers:

| what | slate | now | finding |
|---|---|---|---|
| stamp labels | Outfit SemiBold 40 px | 34 px | C6 |
| cancel words | Outfit SemiBold 40 px ("never make the type smaller" for a longer city) | 36 px, ring ink #3b2f4a at .85 | C5 |
| postmark die | 260 / 236 px | 272 / 248 px (both cards) | C5 |
| wedding weekend line | (designer: SemiBold) | Outfit 400 | C7 |
| wedding "and" | Outfit 40 px | Gloock 40 px, the connective | C7 |
| wedding date | Gloock 40 px | Gloock 60 px | C7 |
| save-the-date stamp | 600 × 720 at y 150 (designer: centred, x 240–840, y 98–818) | 546 × 655 at x 72–618, y 144–799 | C8, C9 |
| save-the-date date | 100 px | 120 px; names 100, "Saturday" 60 | C9 |

**The final render has 0 problems and 0 warnings** (`render-design.cjs`, with PDFs, 02:39 UTC, after the last
change to any file). Both contact sheets were run after the last change to the art (02:37 UTC) with no warnings:
the main film is 28.263 s (open 3 bars, wedding 3, close 2), the save-the-date cut 15.632 s.

Measured ink after the pass (from `*.full.png` against `*.art.png`):

| card | element | ink y | note |
|---|---|---|---|
| wedding | JAISALMER / 2028 | 234–260 / 278–304 | 36 px; JAISALMER 191 px, caps centred on the ring's centre line (y 247); corners 25 px inside the inner ring |
| wedding | labels | 393–418 (425 with descenders) | caps centred between the picture's foot (373) and the frame (435); "Wedding" 134 px, 20 / 22 px from the frame rules |
| wedding | weekend, bars, title | 502–538, 556–608, 625–686 | |
| wedding | hosts, "and", hosts | 715–752, 760–793, 811–847 | |
| wedding | request lines | 879–915, 927–964 | 32 px group space above them (was 16) |
| wedding | names | 1052–1148 | 88 px clear above and below |
| wedding | date | 1236–1297 | Gloock 60, ends at or above 1298 |
| wedding | time, time, venue | 1430–1466, 1478–1507, 1542–1578 | footer group from y 1420 |
| save-the-date | JAISALMER / 2028 | 628–654 / 672–698 | caps centred on the cancel's centre line (y 641) |
| save-the-date | names | 877–957 | 78 px clear of the stamp above and of SAVE THE DATE below |
| save-the-date | SAVE THE DATE | 1035–1064 | |
| save-the-date | Saturday / 5 February 2028 | 1098–1298 | 120 px hero, x 81–950 |
| save-the-date | place, note | 1475–1512, 1531–1560 | |

### C1 · must · save-the-date · the engraved picture: fixed

`PE.engraving` is redrawn from scratch (laid out on the picture's own 456 × 565 px, which the new stamp gives
exactly; it still scales to any size). The `clear` boxes and the 10 px minimum pitch are kept.

- **Sky.** Ruled lines 3 px wide on a 14–16 px pitch (14 at the top, opening to 16), in the upper third only (to
  y 188 of 565); the lower sky is paper. The rules end square on a true circle of r 30 round the sun (an even-odd
  clip, no tapered rule ends), so the disc is clean at 3×.
- **Dunes.** A long low ridge on the horizon with one sharp dune in it, then two dune bodies. Each body is a long,
  rounded back to the west that turns over at a sharp brink; the brink curves down from the summit toward the viewer
  in a slow S, and the lee side falls steeply (angle of repose), so no body is a symmetric triangle and nothing curls
  like a wave.
- **Slip faces.** Straight parallel diagonals at 45°, 10 px apart, clipped to each face polygon, whose left edge is
  the brink itself: every line starts on the brink (an S-curve, never a vertical line) and runs up to the lee
  skyline. The lines swell from 3 px under the summit to 6 px toward the foot. The far dune's small face is closed
  at its own foot (no hatching runs down behind nearer ground, which is what made rectangles in a trial).
- **Lit backs.** Seven lines per body that follow the brink's curve round the body, bunched toward it (14, 17, 21,
  26, 32, 40, 46 px apart going west) and straightening into the light; the outer three lift out early with a taper.
  They are 3–3.4 px, so the faces read clearly darker than the backs (checked in greyscale).
- **Foreground.** The two long rows and the two "shoreline" lines are gone. The near slope rises to the right (no
  water is ever tilted) and carries short staggered ripple marks 15–40 px long, each a low crest, spaced and
  lengthened toward the viewer and thinning toward the sunlit right, where the cancel lands on a light but drawn
  slope. A mark that would touch the cancel's words or bars is left out whole.
- **Check.** Looked at 1:1, 2–3× on the faces and brinks, at phone width and in greyscale: two dunes with dark faces,
  a sun and a ruled sky read before the postmark's words. The killer bars now sit among ripple marks, not water.

### C2 · must · wedding · the Mehendi tree: fixed

Redrawn as a lopped khejri. The trunk is 20 px at mid height (was 12–13), knotted at mid height, leaning a little
west on a 36 px flared foot. Three short limbs (9–12 px) are cut back to knuckles (rounded knobs 12–15 px), and
4–5 px shoots rise from them into the crown. The crown is seven overlapping tufts (two at the back in the 55 % tint,
five in front in 100 %), each notched along its top and hanging in a fringe of drooping twig ends, so it is rounded
and irregular (about 105 × 85 px) with no flat browse line, open enough that the knuckles show. Same three tints;
the smallest feature (a shoot, a twig end) is 4 px. Checked at 80 px wide and in greyscale: a stout tree with a
rounded, drooping crown on a dune, no longer the savanna acacia.

### C3 · should · wedding · the Wedding stamp: fixed

The sky is the stamp's paper, with the sun (a 55 % disc) half behind the horizon on the west. The far dunes are one
25 % mass whose skyline runs at card y 207–221, so JAISALMER and 2028 (caps from y 234) sit wholly on it. The near
dune comes up from card y 334, its sunlit back in 55 % and its face in 100 %, and three ridge tents 26 px tall stand
on its back (canvas fronts in paper, sides in shade, doors with the flaps tied back). The highest ridge is at card
y 315 (the others 319 and 324), 11 px below the foot of 2028's ink (y 304), measured on the render.
Without the words (the site's art, film frame 0) the stamp is a landscape: paper sky, sun, dunes, camp. The words'
contrast on the 25 % tint is 5.1:1 by the reviewer's composite (QA reports 7.47:1 over the whole box).

### C4 · should · wedding · the Sangeet stamp: fixed

The fort as Jaisalmer is known from below: a curtain wall along the crest of Trikuta hill, stepping down to the
right, with its merlons against the sky, and three battered round bastions standing out from it and rising above
it: the near one 82 px across at its foot (64 at its parapet), the middle one 56, the far one 40 and lower. Each is
lit on its left by the moon (25 %) and dark on its right, with the shadow of the parapet's lip, and is crowned with
kangura merlons taller than wide (7 × 11, 6 × 9, 5 × 8 px) with round heads and narrow gaps, narrowing as they turn
away; none is drawn narrower than 4 px. The hill is one 100 % mass rising from bottom right to top left, with two
long moonlit planes (55 %) on its west flank in place of the band of polygons. The night sky is the 55 % tint so the
dark hill and the shaded drums read against it. The moon is unchanged (waxing gibbous, about 63 % lit, lit limb on
the right).

### C5 · should · both · the cancel's lettering and ring: fixed

JAISALMER and 2028 are 36 px on both cards (JAISALMER 191 px), in the ring's own ink, `rgba(59,47,74,.85)`. The
die is grown to 272 / 248 px for both cards (`PE.RING`), and on the wedding card its centre is now y 247: the
inner ring crosses the hole columns at an angle, the outer ring's centre line passes 6 px from the neighbouring
frames, as the reviewer computed (measured on the render at y 247, their closest: 4 px of paper between the two
inks on the Brunch side, 5 px on the Sangeet side), and its foot is at y 385, 8 px above the label's caps.
JAISALMER's corners are about 25 px inside the inner ring.

### C6 · should · wedding · the stamp labels: fixed

34 px, top 386 (caps 393–418, centred between y 373 and 435); "Wedding" is 134 px, 20 and 22 px clear of the
frame rules. This departs from the slate's 40 px (risk 4), as the reviewer asks.

### C7 · should · wedding · hierarchy of the text column: fixed

The weekend line is Outfit 400. The date is Gloock 60 (ink 1236–1297, ending at or above 1298); the names moved up
12 px to y 1042 so they have 88 px clear on both sides. There are now 32 px between "Mrs. Poonam & Mr. Deepak
Grover" and "request the honour…" (the line pitch elsewhere is 48). "and" is Gloock 40, the connective. To make room,
the weekend line, the bars and the title moved up 2 px, the hosts 27 px and the request 7 px; the title's descender
now sits 29 px over the hosts' caps.

### C8 · should · both · vertical balance: fixed on the save-the-date; on the wedding card the footer only

- **Wedding.** The time and venue group now starts at y 1420 (ink 1430–1578), so the names and date read as one
  block above a details footer. The strip's top stays at y 110: the column from the weekend line to the date now
  has no slack (the C7 spacing uses it all and the date ends at 1297 of the 1300 the film allows), so there is
  nothing to move the strip down with.
- **Save-the-date.** The stamp's top is now y 144 (the stamp is 546 × 655, see C9); "Jaisalmer, Rajasthan" and
  "Invitation to follow" moved down to end at y 1560.

### C9 · should · save-the-date · the axis and the hero: fixed

The save-the-date is on the wedding card's grid: the stamp's left perforation line is at x 72 and the text at x 80.
"5 February 2028" is Gloock 120 px (x 81–950) as the hero, the names 100 px and "Saturday" 60 px (3:1 with the
40 px details). The height came from the stamp: 546 × 655 (the reviewer's 584 × 700 left the date below y 1300 with
the stamp's top at 144), with the perforation pitch recomputed per side (25 × 21.84 px across, 30 × 21.83 px down)
and the picture exactly 456 × 565 px. The cancel moved with it (centre 417, 641). There are 78 px of air above and
below the names. The right of the stamp is left as paper, as the reviewer's own option intends.
`design.json`: the save-the-date's site text zone is now x 7, y 45, w 86, h 50 (was x 22).

### C10 · should (central) · wedding film · the same card built three times: designer side fixed; engine side central

`design.json` film block: `"bars": {"wedding": 3}`. The main film is now 28.263 s (open 3, wedding 3, close 2
bars), inside brief 6.3's 20–30 s.

**For the engine (central film work; D17–D20 share it):** when a one-card film's card scene repeats the open's card,
start it from the open's last frame (no 1.04 zoom on the incoming copy, the text already in place), and keep the
group-3 notes that sit on the art (here the cancel's words and the four labels) on screen through the transitions,
as the cut already does with `close_full`. For the planned postmark strike at 1 s, the cancel's words must land with
the ring, not three seconds after it. The contact sheet still shows the card re-building at 9–11 s and the close
re-striking at 20–21 s: that is this engine behaviour, unchanged by the designer side.

### C11 · could · save-the-date · the poster frame has no weekday: fixed

"Saturday" and "5 February 2028" are one element with the role `date`:
`Saturday<br><span class="hero">5 February 2028</span>` (Gloock 60 over 120). The cut's frame 0 now shows
"Saturday" with the date.

### C12 · could · wedding · the Brunch saddle: fixed

The dome is gone. A wooden saddle frame (25 %) sits on the hump: a padded seat sagging a little between a front
pommel leaning forward and a rear one leaning back, both 4 px uprights with round heads. Under it a square cloth
(55 %, 46 × 53 px, a little wider at its foot) hangs down the flank with a border band and a row of tassels, so the
outline over the hump is square, not a cloche. The camel is unchanged.

### W1 · could (central) · both films · frame 0 shows the cancel ring empty: no card change, recorded as central

As the reviewer rules: the cancel's words must stay live text with the role `note`, so the poster cannot hold them
from the card side. **For the central film work:** show or land the ring and its two words together, never the ring
alone: either keep `#postmark` hidden until JAISALMER and 2028 arrive and land all three at 1 s, or let a design mark
its cancel's words as part of the poster. Frame 0 of the main film now shows a landscape in the Wedding stamp (C3),
so the empty ring no longer sits over a grey box.

### W2 · could · both films · the contact sheets: done

Both contact sheets were run after the final render (`--contact-only`, and `--cut save-the-date --contact-only`),
with no warnings. Looked at: frame 0 (the strip with its four pictures and the empty ring, names and date; in the
cut the stamp, names and "Saturday 5 February 2028"), the cancel (words land at about 4 s in the main film and 2–3 s
in the cut) and the close (names and date over the strip, labels and cancel words back; the cut ends on the whole
card).

### Slate issues

None found. No slate fact looks wrong; the departures above are geometry and type only.

## Round 2 (7 December 2026): the verifier's V1–V7

The must (V1) is fixed as the verifier specified and tested it. Each card now sets four font sizes, counted on the live
page with spans included: the wedding card 120 / 60 / 40 / 36 px, the save-the-date 120 / 100 / 60 / 40 px. I compared
the three cheap coulds before and after (V4 and V5 at 3×, V6 at 1×); each was clearly better, so all three are applied.
V2 (should), V3 and V7 (coulds) are central by their own terms. I declined them here, with the reasons below; none
needs a change in this design's files.

Files changed (`design.json` is unchanged):

- `designs/16-postmark-edition/wedding.html`: the labels' size and tops (V1), the hosts' "and" (V6), and the cancel's
  comment.
- `designs/16-postmark-edition/save-the-date.html`: the cancel's size and tops, and the engraving's clear box (V1).
- `designs/16-postmark-edition/assets/postmark.js`: the far range's brink (V4) and the khejri's tufts (V5).
- The two contact-sheet runs rewrote `films/16-postmark-edition/` and `films/16-postmark-edition-save-the-date/`.

**No slate fact or script line changed.** Every word on both cards is as before, character for character. Two
settings go back to the slate's own:

- the save-the-date's JAISALMER and 2028 are 40 px again, the slate's size, now on the grown die;
- the hosts' "and" is Outfit 40 px Regular, as the slate sets the host lines.

**The final render has 0 problems and 0 warnings.** It is `render-design.cjs` with PDFs, at 03:15 UTC, after the last
change to any source file (03:11). Both contact sheets were run at 03:14, also after that change, and print
`warnings: []`. The main film is 28.263 s (open 3, wedding 3 and close 2 bars) and the save-the-date cut 15.632 s
(open 2, close 2), as before.

The departures from the slate's type, updated (the round-1 table otherwise stands):

| what | slate | round 1 | now | finding |
|---|---|---|---|---|
| stamp labels | Outfit SemiBold 40 px | 34 px, top 386 | 36 px, top 385 | C6, V1 |
| cancel words, wedding | 40 px | 36 px | 36 px (unchanged) | C5, V1 |
| cancel words, save-the-date | 40 px | 36 px | 40 px, tops 621 / 670 | C5, V1 |
| the hosts' "and" | Outfit 40 px (Regular) | Gloock 40 px | Outfit 400, 40 px | C7, V6 |

### V1 · must · both · five font sizes per card: fixed

- **Wedding.** `.label` goes from 34 px to 36 px, and the four label tops from 386 to 385.
  - The strip's small lettering is now one size: the labels and the cancel's JAISALMER and 2028 are all Outfit
    SemiBold 36 px, the labels in engraving blue and the cancel in the ring's ink. The 2 px near miss is gone.
  - Measured on the render (ink, `full.png` against `art.png`): the caps run y 394–420, and the descenders of Sangeet
    and Wedding reach 427.
  - Above them there are 9 px of paper under the ring's foot (its lowest ink is at y 384). Below, the caps are 14 px
    and the descenders 7 px above the frame's bottom rule (y 435).
  - "Wedding" is 143 px wide and 15 and 18 px clear of its side rules. Mehendi is 19 / 21 px clear, Sangeet 20 / 22 and
    Brunch 32 / 33.
  - The worst contrast is 10.21:1.
- **Save-the-date.** `.cancel` goes from 36 px to 40 px, JAISALMER's top from 623 to 621 and 2028's from 667 to 670.
  The engraving's clear box under the words widens from `cancel.cx ∓ 104` to `∓ 112`, and its foot moves from
  `cancel.cy + 64` to `+ 68`.
  - JAISALMER's ink runs x 310–523, y 627–656, centred on the cancel's centre line (y 641). 2028's runs x 371–461,
    y 676–705.
  - JAISALMER's farthest corner is 108 px from the ring's centre, 14.5 px inside the inner ring's inner edge (122.5 px).
    C5's complaint was about 8 px, on the old 260 / 236 die.
  - The worst contrast is 10.91:1.
- **Counted.** I read the computed `font-size` of every element with its own text, spans included, from both live
  pages: the wedding card is 120 / 60 / 40 / 36 and the save-the-date 120 / 100 / 60 / 40. The hero-to-detail ratio
  stays 3:1 on both cards (P11).
- **Looked at:**
  - the strip at 1×;
  - the Wedding stamp, before and after, at 2×;
  - the save-the-date's cancel, before and after, at 2×;
  - the whole stamp, before and after, at 1×;
  - both cards at phone width (`sheet-phone.png`).

  The labels read as lettering on a stamp, not as buttons. JAISALMER at 40 px still reads as a strike across the ring.
- **A side effect, checked and accepted: the slope's ripple marks were redrawn.**
  - `PE.engraving` draws a ripple mark's lift from the seeded stream only for the marks it keeps. So the one extra mark
    that the wider box leaves out shifts every mark drawn after it, and the rows nearer the viewer are a new seeded
    draw.
  - The slope has 32 marks where it had 40:
    - inside the ring above the words, 15 (was 16);
    - under the words, 1 (was 3);
    - on the bars' side, 11 (was 13);
    - right of the ring, 5 (was 8).
  - At 1× and 2× the slope still reads as a sunlit slope with ripple marks. They thin toward the right, where the
    cancel lands, as C1 intends, and the ring still lands on drawn ground above the words. I kept the verifier's tested
    box.
  - A note for whoever redraws the engraving for another destination: drawing `lift` whenever `keep` is true, before
    the bounds and clear tests, keeps the slope stable when the cancel grows, so a box change drops only the marks it
    touches.
    - Tested in scratch: the ∓ 104, ∓ 112 and ∓ 120 boxes give 32, 31 and 30 marks, and the first two share 31.
    - It is a new draw as well (31 marks here), so I have not applied it.

### V2 · should (central) · main film · the card rebuilt and the strip bare: declined here, central by its own terms

- The fix lives in `films/make-film.cjs` or `films/_engine/invite.js`. Both are shared files (PRODUCTION.md, ground
  rule 1).
- The design side is done, as the verifier says: `bars` {wedding: 3}, 28.263 s.
- I did not take D18's design-side route (`"order": []` with `"bars": {"open": 6, "close": 2}`):
  - PRODUCTION.md keeps `order` for a community's own function order. Brief 6.3 writes a single's main film as the
    wedding card. D19's finisher declined the same route for that reason, and this design's verifier rules the design
    side done.
  - It would remove only the rebuild at 9–11 s. `make-film.cjs` writes `close_full` only for `--cut`, so the strip
    would still show bare at 19 s.
  - If the art director wants it before the central fix, it is a one-line change to the film block.
- The re-run sheet still shows the card rebuilding at 9–11 s, and the strip alone at 19 s before the close re-strikes
  by 21 s.
- The central check stands: frames 9–11 s and 19–21 s must show the whole card.

### V3 · could (central) · both films · the empty ring on the poster: declined here, central

- The cancel's words must stay live text with the role `note` (W1). The card cannot put them on the poster; only the
  poster filter in `textPlan()` in `invite.js` can.
- I did not add a `data-poster` attribute: the engine would ignore it, so it would claim a behaviour the engine does
  not have. D17's finisher declined an unread key for the same reason.
- I did not move the cancel's words to `data-group="1"` either.
  - They would land at about 1 s with the weekend line, instead of 4 s.
  - But frame 0 would still show the ring empty.
  - The timing of the strike is the slate's "central decision, not for the designer" (`film.engine_work`).
- In the re-run, frame 0 of both films still shows the ring without its words. They land at 4 s in the main film and
  at 2 s in the cut.

### V4 · could · save-the-date · the far range's sharp dune: fixed

- `brink: [[258, 206], [257, 214], [255, 223], [252, 232]]`; it was `…, [258, 223], [261, 232]]`.
- The brink now runs down and west from the summit toward the viewer, as the near dunes' brinks do. The small dark face
  is a slip face, not a curl.
- Looked at before and after at 3×, and at 1× in the whole stamp. The cut's frame 0 shows the same art (parallax 0).

### V5 · could · wedding · the Mehendi khejri's crown: fixed

- In `tuft()`, the lobes now take `k = 0.94 + 0.16 * rnd()` and the notches `k = 0.72 + 0.16 * rnd()`. They were
  1.00–1.06 and 0.80–0.87.
- Every inner vertex of a tuft's top shifts by up to a third of a step either way (`(rnd() - 0.5) * 2 / 3`). The two
  end vertices stay put, so each top still meets its fringe, and neighbouring vertices cannot cross.
- It is still seeded (`C.rng(PE.SEED + 11)`). The extra draws touch only the crown, because nothing in the Mehendi
  vignette draws from that stream after the tufts.
- At 3× the seven tufts have lobes of different sizes and no shared scallop, so the crown no longer looks
  cloud-pruned. At 1× and on the phone it is the same tree.

### V6 · could · wedding · the hosts' "and": fixed

- `class="tx gl"` becomes `class="tx"`: Outfit 400 at 40 px, the host lines' own weight and the slate's setting.
- Side by side at 1×, the Gloock "and" was the heaviest small word in the host block. In Outfit, the three host lines
  read as one group (P11).
- Its baseline is on the host lines' 48 px pitch (ink y 763–792).
- This takes back C7's Gloock connective. If the art director prefers the Gloock "and", restoring it is
  `class="tx gl"`.
- The card's sizes and families are unchanged.

### V7 · could (central) · save-the-date cut · 15.632 s: declined here, central

- The length is the engine's floor at 76 BPM: two bars each for the open and the close, plus the 3 s ending. D17, D18
  and D20 have the same floor, and it goes with D17's VP9.
- By the finding's own terms, the design-side `film.bpm` (80 or 84) needs the art director's nod.
- The slate's film block leaves the tempo to the preset, and a faster tempo would also shorten the main film (27.0 s
  at 80 BPM). Not applied.

### What I ran and looked at in round 2

- `render-design.cjs --no-pdf` after the changes, then again with PDFs: 0 problems and 0 warnings both times, and the
  measured text zones are unchanged.
- Measurements:
  - the font sizes, read from the live pages with spans included;
  - the ink extents, from `full.png` against `art.png`;
  - the labels' clearances, measured on the render.
- Images, each looked at once:
  - the strip, with the Wedding stamp before and after at 2×;
  - the coulds before and after (the khejri at 3×, the brink at 3×, the hosts at 1×);
  - the save-the-date's cancel, before and after, at 2×;
  - the whole stamp, before and after, at 1×;
  - `sheet-phone.png`;
  - both contact sheets.
- Crops and scripts are in the scratch folder, under `work/D16/r2/`.
- Facts rechecked:
  - 3 to 6 February 2028 run Thursday to Sunday.
  - At 8 pm IST on 4 February 2028 the moon is about 8.7 days old, about 64 % lit and waxing, as the Sangeet stamp
    draws it.

### Slate issues

None found. No slate fact looks wrong.
