# D14 Kalam & Madder: craft review

Reviewer: craft (independent of the designer). Reviewed 7 December 2026 against PRODUCTION.md, studio/STUDIO.md,
research/brief.md §2 (A1–A25, P1–P25), §4 and §6.3–6.5, the slate entry D14 and the designer's notes.

Looked at: `out/sheet.png`, `out/sheet-phone.png`, both `.full.png` and `.art.png`, a greyscale copy of both cards, the
film contact sheet, and crops at 2–4× of every knot, the long rules, the joints, both palampore crops (centre, top,
corners), the names, the SC labels, every detail line, every Telugu run (invocation, శుభలేఖ, చి॥ల॥సౌ॥, చి॥) and four
film frames (0, 11, 12, 39 s). Crops and helper scripts are in the scratch folder `work/D14/`.

The renders are current: `wedding.html`, `engagement.html` and `assets/kalam.js` are from 00:23:48, the renders from
00:25:02–00:25:36 and the contact sheet from 00:27:00. `check.json`: 0 problems, 0 warnings on both cards.

## Verdict: ship after the shoulds

Nothing on either card looks generated. The palampore crops are the best thing here: real cloth, sharp at 2–3×,
levelled onto the cotton with no halo, clipping or ringing, and the crop edges are hidden under the inner kalam line.
The Telugu is set well: Ramaraja shapes correctly, it is not tracked and its line-height is right. The type system
(IM Fell French Canon with its real SC cut, Sorts Mill Goudy with lining figures, Ramaraja) is one hand on both cards.
The film block follows brief 6.5 to the letter. There are no musts.

It is not yet at the studio's bar, though. Four things hold it back:

- The wedding card hangs from its top edge and stops, leaving a quarter of the card as empty cotton (C1).
- The text is packed into its panel, 22 px from the rule at the top and bottom, and on the wedding card the date runs
  straight on from the parents with no break (C2).
- The signature device does not read as drawn. At 100% the kalam rules are machine-straight. The only visible hand
  gesture is the corner loops, and they look like compass-drawn eyelets, with the facing pairs stacking like hinges
  (C3, C4).
- On the Nischitartham, చి॥ sits off its name (C5). The film runs 39.5 s against the 25–35 s target (C6).

All of these can be fixed inside the design's own system, with no change to the concept.

## Findings

| id | sev | card | where | problem | fix |
|---|---|---|---|---|---|
| C1 | should | Wedding | Foot, y 1430–1920 | The card hangs from its top edge (crown, then panel) and stops at y 1430. The bottom 490 px (25.5% of the card) is plain cotton, so the card is top-heavy and looks unfinished: on the sheet, at phone size and in `wedding.art.png`, which the website shows. The card also ends up with two near-equal grounds, cotton and the madder panel at about 42% each, and neither dominates (P3; P2 and P22 pass only on paper). The designer flagged this too (notes §6). | Carry the palampore to the foot so the wedding card shows the whole tree, as a palampore is composed. Add a fourth layer `<svg class="layer" id="mound" data-depth="1">` holding `K.crop({x0:108, x1:972, y0: panelBottom + 35.5, y1:null}, {prefix:'mo', href:'assets/palampore-mound.jpg', img:{x:120, y: y0 + 12, w:840, h:483}, dye:P.madder, poolTint:P.madderDeep, seed:5})`. With C2's panel bottom at about y 1455, the frame starts at about y 1490 and shows about 418 px of the mound and trunk, running off the foot. The Nischitartham keeps the mound alone under indigo, so the pair reads engagement = the mound (the promise), wedding = the tree in flower (A24 still passes). Report this as a departure from the slate's crown-only wedding card. Re-measure A4 (keep 25% or more outside hue 20–60°) and the art.png. |
| C2 | should | Both (wedding worst) | Inside the text panels | The text fills the panel to the rule: 22 px (wedding) and 23 px (Nischitartham) from the rule's inner edge to the first and last ink, against 60 px at the sides. On the wedding card the bottom five lines are one undivided block. The ink gap from "Smt. Sujatha" to the date is 16 px, tighter than the 17 px between the parents' own two lines, so "son of … Sujatha / Wednesday, 10 March 2027 / Jeelakarra Bellam … / Sri Satya Convention …" reads as one paragraph. The date is only 4 px larger than its neighbours. The names get 42 px of air above and below (0.54 of a name height). Cites P11, P16 and brief 4.3 (groups 3–8% of the height apart). | **Wedding**: shrink the ink gap from శుభలేఖ to the hosts from 57 to 40 px. Open the gap from the parents to the date from 16 to 36 px. Leave 48 px from the rule to the ink at the top and bottom. This moves everything from the hosts to the parents up 20 px (names box 865–1103) and leaves the date where it is (box bottom 1295, inside 1300). The panel becomes y ≈ 391–1455. Take the 29 px at the top from the crown (372 → 343 px tall; the slate allows a shorter crown, never a larger one), or only 13 px if the facing knots go (C3) and the gap between the frames closes from 35.5 to 20 px. **Nischitartham**: move every text line up 26 px (names box 775–1090, date 1109–1172) and set the panel to y 408–1386, which gives 48 px from rule to ink at both ends. Never shrink the type or thin the rule. |
| C3 | should | Both | All 12 corners (6 per card) | The corner "knots" are 12 px rings outside each corner. They are near-perfect circles, all the same size, so they read as eyelets or hooks, not as a pen turning. Across each 35 px gap between frames (crown to panel on the wedding, panel to mound on the Nischitartham) they stack in pairs like hinge pins. At the panels' free corners they hang in empty cotton (wedding foot, Nischitartham head). Kalamkari does not turn a ruled frame with a loop (P8; P7: the imperfection is a mechanism, not a hand). | In `kalam.js` `corner()`, replace the loop with a crossed corner, the way a frame is ruled by hand: the outer line runs on 6–9 px past the corner (seeded) and lifts with a 1.5–2 px end blot; the next side starts 6–9 px before the corner with a fresh-ink start blot and crosses it. That gives a '+' corner with the ink pooled at the cross. The inner line keeps its 3.5 px turn. Drop the eye paths. If the loops stay, make them radius 3.5–4.5 px, teardrop-shaped along the diagonal (lean 0.3–0.5), vary their size by ±25% (seeded), and remove both facing pairs in each gap. |
| C4 | should | Both | Every kalam rule (crown, panel and mound frames) | The signature device does not read as drawn. At 100% and on the phone the rules are machine-straight. The wobble is ±0.5 px, invisible at 1080 px. The width is 3.3–4.1 px with no visible pressure change. The re-ink joints show a 0.3 px jog and blots of 0.35–0.9 px. The madder pooling barely registers. The frame reads as a vector double rule round a colour box, and all the hand on the card comes from the photograph (P7; the slate asks for "hand-wobbled" lines). | (a) Wobble: about ±1.2 px at the long wavelengths (260–430 px), ±0.4 px mid, ±0.2 px short. The slate's ±0.5 px is below what the eye sees at 1080 px: report it as a slate number that looks wrong. (b) Re-ink joints: a 0.6–0.9 px jog corrected over 40–60 px, and a start blot swelling 1.5–2.2 px over 5–8 px. (c) Dye: in 2–3 seeded runs of 20–60 px per side, let the channel's dye creep 0.5–1.5 px over the iron line, and in one run stop it 1 px short, as hand-flooded madder does. Keep every line at 3 px or more and no displacement filter. Check at 100% and 300% that it reads as a steady hand, not a sketch effect. |
| C5 | should | Nischitartham | చి॥ above "with Phanindra", y 964–990 | The groom's honorific is centred on the card axis (ink x 517–559) and not on its name. It sits over the "ha" of Phanindra, 117 px left of the name's centre (about x 655), and between "Bhavya" and "with" it reads as "చి॥ with Phanindra". The slate says "each set above its name". చి॥ల॥సౌ॥ is centred on Bhavya correctly. | Centre చి॥ over Phanindra. Give it `right:auto` and, in `Kalam.pair`, set its left to `x0 + wc + sp + wn/2 − width/2` (about x 630–675). Keep its baseline (991) and its 20 px ink gap to the name below. |
| C6 | should | Film | `design.json` film block / timeline | The film runs 39.5 s: open 4 bars, Nischitartham 4, wedding 4, close 2, at 92 bpm. Brief 6.3 sets 25–35 s for a single with an engagement card (P25). The open already shows the whole wedding card, holding it fully for about 6 s, so the wedding's own scene repeats it at full length. | Add `"bars": {"open": 3, "wedding": 3}` to the film block. That gives 12 bars, about 34.3 s, and the Nischitartham keeps its 4 bars because it is seen only once. Re-run `--contact-only` and check that every line is in by the second bar of each scene and that the close still holds the names and date. |
| C7 | could | Both | Names stack | "with" is set at the full 110 px in IM Fell's swash italic. That makes the second name line 720 px against Bhavya's 345 px, and gives the connective the most decorative gesture on the card. On the bride's family's card, the groom's line outweighs hers. | Set "with" at 88 px (already on the size ladder), baseline-aligned with Phanindra (the line becomes about 680 px). Keep 110 px only if the period look is wanted on purpose. Do the same on the Nischitartham. |
| C8 | could | Both | Empty cotton (wedding foot, Nischitartham head) | The cotton's coarse and mid mottle is the only thing in these large empty areas. At sheet and phone size, and most clearly in the greyscale copy, it reads as stock "parchment clouds": L* runs 79.3–81.8 at an 8 px blur (A22 borderline; the thread grain itself is fine). | Halve the slow noises in `K.CLOTH` (coarse 0.035 → 0.018, mid 0.035 → 0.02) and keep the thread grain. This is moot on the wedding card once C1 fills the foot. |
| C9 | could | Nischitartham | Head, y 0–460 | 24% of the card is empty cotton above the panel, with only the corner rings in it. After C1 the empty head becomes this card's deliberate variable, but it still reads long. | After C2 (panel top at 408), you may also raise the panel and all its text by another 60 px (names box 715–1030, date 1049–1112, both still inside 600–1300) and extend the mound frame up 60 px (source y from about 2265), so the trunk rises toward the panel. |
| C10 | could | Film (central) | Poster (0 s) and close (31–39 s) | The madder panel was built for 13 lines. On the poster and on the held last frame it carries only the names and the date, in its lower half, with y 435–880 empty, so the held last frame looks as if text is missing. The engine has `close_full` (the whole card, held still), but `make-film.cjs` sets it only for cuts. | Central team: let the design's film block set `close_full` and turn it on for D14. Nothing for the designer now. |
| C11 | could | Both | Canva import | IM Fell French Canon (with its SC) and Sorts Mill Goudy are not on brief §4.1's approved list and are not confirmed in Canva. చి॥ is a 45 px-wide run on its own line, the shortest line in the collection that layer separation must pick up as text. | Before import, confirm the families in the Canva font menu or upload the OFL files to the Brand Kit, as the slate says. Use the slate's fallback only if they cannot be had. Check with `canva-textcheck.cjs` that చి॥ and చి॥ల॥సౌ॥ arrive as text. |

## The checklists, card by card (W = wedding, N = Nischitartham)

**A1–A25** (a "yes" would be a must; none found)

- A1 no (W, N): a flat cotton plus a flat madder or indigo field, iron black and ochre. 40.4% (W) and 40.8% (N) of
  pixels lie outside hue 20–60°.
- A2 no. A3 no (no metal; the ochre is a flat dye).
- A4 no: the cotton sits near #E9CB9B, but the panel carries each card off the haldi wash (40%, above the 25% the slate
  asks).
- A5 no: the knots are the only repeat; their look is C3.
- A6 no: the rules close, the open frames run off the card, and no line ends in a stray blob.
- A7 no: both crops hold at 2–3×. Highlights clip on 0.08% of the red channel only.
- A8 no: one stroke family and no displacement filter. The problem is the opposite one, too little visible hand (C4).
- A9 no, but the rings read as hooks (C3).
- A10 no. A11 no: both crops scanned at 2×, top corners included; flowers, feathery leaves and the mound only, with no
  figure, bird or animal. A12 no: a Coromandel palampore and kalam drawing for Coastal Andhra.
- A13–A19 no.
- A20 no: three families on each card; four sizes on W (110/88/44/40) and three on N.
- A21 no: crops at 0.44× of the museum image, levels only, no halo at 3×.
- A22 no, but the empty cotton is borderline (C8).
- A23 no. A24 no: the crop and the dye change between the cards.
- A25 no: fades only, no particles, the last frame is held, frame 0 is the poster. The engine's left-to-right ink wipe
  also falls on శుభలేఖ, చి॥ల॥సౌ॥ and చి॥. It is a soft wipe of the whole word in the script's own direction, which
  brief 6.5 rule 2 allows (by line or word, never by letter).

**P1–P25** (a "no" is a should unless marked must)

- P1 yes.
- P2 yes on the numbers. But half the wedding card's calm ground is the dead foot (C1).
- P3 partial: two grounds of about 42% each (cotton and the panel), none at 50–77% (C1 fixes it on W).
- P4 yes. P5 yes. P6 yes.
- P7 partial: the imperfection is seeded but too small to see (C4).
- P8 partial: kalamkari's order is right (outline first, dye flooded after), but the corner loops are not kalamkari (C3).
- P9 yes (must): the credits match `catalog.json` (Met 446817, accession 15.101, isPublicDomain true); 0.44× on the
  card, stored at 0.88×; levels only.
- P10 yes (no metal).
- P11 partial: hero to body is 110/40 = 2.75:1, from the slate's ladder. It looks larger, because Goudy's x-height is
  small. Below the names, space does not build hierarchy (C2).
- P12 yes: the real IM Fell SC cut in mixed case, `lining-nums` on every date and time (Goudy's lining 7 dips about
  3 px, which the slate accepts), Goudy's italic ampersand, the italic "with", real apostrophes.
- P13 yes.
- P14 yes (must): Ramaraja, `lang="te"`, no tracking, line-height 1.65, dandas as U+0965. Shaping checked at 3×:
  ra-vattu and ī in శ్రీ, ta-vattu in స్తు, na-vattu in ఘ్న, the e-sign in లే, au in సౌ.
- P15 yes: శుభలేఖ at 88 px is the heaviest mark on the wedding card.
- P16 partial: 0.54 of a name height above and below the names on W (C2). Margins of 108 px or more.
- P17 yes from the craft side (the culture review has the final word): the invocation once, top centre; Sri/Smt.
  throughout.
- P18 yes. P19 yes, with the slate's 13 lines on W and one 35-character line.
- P20 yes: one grid, one rule, one type system; each card stands alone.
- P21 yes (must): details at 40 px, SC at 40 px (seen at about 29 px), contrast 6.0–6.3:1 on madder and 8.9–9.3:1 on
  indigo; every line reads on the phone sheet; the greyscale copy reads.
- P22 yes on function: both art.png files have a clear, calm dyed panel, and the textZones lie inside the panels. But
  the wedding art has the empty foot (C1).
- P23 yes: every word is live text with a data-role; three families; tracking 0; the lone short lines are 40 px or more;
  the site colours on madder are 5.3–6.2:1 (C11 covers the fonts).
- P24 yes: the rules are vector, the crops are stored at twice their size on the card, no foil.
- P25 partial: the poster at frame 0 has the names and date, the film ends on a held frame, one transition type, but it
  runs 39.5 s (C6).

## Typography, set as a whole

- The pairing works: IM Fell's inky early roman for the names, Goudy for the details (its italic for the family's voice),
  and Ramaraja's heavy display Telugu, which gives the Telugu the weight it should have. The kerning of "Bhavya" and
  "Phanindra" is clean at 110 px.
- The line breaks are good: the ampersands end the first lines of the hosts and parents, and the invitation breaks
  after "presence". No widows. The centres of all 25 lines fall within x 536–542. "with Phanindra" is measured and
  centred (ink 183–900).
- The SC labels ("Jeelakarra Bellam", "Nischitartham") are a touch heavier than the Goudy around them. That is
  acceptable as a period label.
- What needs work is space, not type (C2), plus the connective's size (C7).

## Film

- Text sizes (brief 6.4): date 44 px; time and venue 40 px; Telugu 44 px; names 110 px; rules 3.3–4.1 px.
- Safe areas: all essential text inside x 183–900 and y 456–1393. Names inside y 885–1123 (W) and 801–1116 (N); the
  date box ends at 1295 (W) and 1198 (N). All inside the limits.
- Film block (brief 6.5): particles none on all four scenes, vignette 0, parallax 0, shimmer 0, fade transitions,
  text_blur 4, grain 0.025, paper set to the cotton. `make-film` printed no warnings.
- Contact sheet: frame 0 is the poster with the names and the date. The layers are clean. Nothing is cut off. The only
  doubling is inside the two cross-fades (10 s and 20 s). The close holds the names and the date from 34 s.
- Length: 39.5 s (C6). The empty panel on the poster and the close is C10 (central).

## Measurements (ink rows, full render against the art render)

| W line | ink y | ink-to-ink gap above |
|---|---|---|
| invocation | 456–502 | 22 to the rule's inner edge |
| శుభలేఖ | 541–618 | 39 |
| hosts | 675–754 | 57 |
| invitation | 780–865 | 26 |
| Bhavya | 907–1006 | 42 |
| with Phanindra | 1017–1097 | 11 |
| parents | 1139–1224 | 42 |
| date | 1240–1282 | **16** |
| time | 1302–1339 | 20 |
| venue | 1355–1393 | 16; 23 to the rule's inner edge |

On N: from the rule to the first ink is 22 px, from the last ink to the rule 23 px; from the names to the date 53 px;
చి॥ at x 517–559 against Phanindra's centre at about x 655.
