# S05 Bidri Inlay: craft review

Reviewer: craft (independent of the designer), 7 December 2026. Read: PRODUCTION.md, STUDIO.md, brief §2 (A1–A25, P1–P25),
§4 and §6.3–6.5, the S05 slate entry and SLATE.md section, S05-design.md (for intent only), `assets/bidri.js`,
`assets/bidri.css`, the five cards and `design.json`.

Looked at: `out/sheet.png`, `out/sheet-phone.png`, the five `.art.png` (strip), greyscale copies of the five cards, the
film contact sheet, and crops: the five rosettes at 1:1; the Nikah, Dholki and Walima rosettes at 300% (tip, two
crossings, the wire break); a frame corner, the top node and the vine at 300%; the Bismillah at 300%; all four Urdu
lines at 200–300%; the names line at 1:1 and the connective, the ampersand, the apostrophe and the time figures at 300%;
the Manjha title block at 200%; the phone renders at 200%; five film frames at 200%; the ground beside type at 1:1
against the pilot. Crops and scripts are in `scratchpad/work/S05/review-craft/`.

**Renders are current.** Every file in `out/` (00:49:51–00:50:01) is newer than the HTML (latest 00:49:02),
`bidri.css` (00:49:10) and `bidri.js` (00:22:08); the contact sheet (00:50:55) is newer than everything.

## Verdict: ship after the shoulds

Nothing here reads as AI-made. The metal is flat with grain, not a gradient. The rosette is computed on a twelve-fold
construction: the interlace alternates, the joins are true mitres, the under-crossings are cut square and the smith's
break is there. Every word is live text. The Bismillah's harakat and all four Urdu lines are shaped correctly. There
are no glows, crescents, lanterns or figures. The signature device is on every card, and each function's variable reads
at phone size: brass wire, the green patina, the engraved copper sheet, the silver negative. The three poster cards are
handsome as they stand: real tracked Marcellus capitals, 3:1 hierarchy, a centred block with even group gaps.

What keeps the suite below the studio's bar today:
- the Nikah's text block: packed at 11–40 px gaps, the names with a third of the air P16 asks, then a 138 px hole that
  splits the date from its time (C1, C2);
- the J of MANJHA 7 px from the line under it (C3);
- an oxide grain three times the pilot's, which reads as slate or textured card rather than blackened metal (C4).

The device itself is careful but quiet. The star is 320 px with 3.2 px wire, metal is about 5% of the card, and at phone
size it reads as a fine line star. That is the slate's choice, and I do not ask for it to change. The pilot remains the
better-finished suite on layout and grouping. S05 is its equal on construction and does not resemble it.

## Findings

| id | sev | card | where | problem | fix |
|---|---|---|---|---|---|
| C1 | should | wedding | inside the cartouche, between the date (ink ends y 1291) and the time (ink starts y 1430) | The when-and-where is split. The time and venue stand on the cartouche's foot, 138 px under the date, while every other gap on the card is 11–40 px. The hole reads as a missing line and parts the date from its time (P13, P19 grouping); the block above it is packed tight. | Move the time and venue up 60 px (time `top` 1424 → 1364, venue 1472 → 1412). Centre a divider in the remaining gap at about y 1330: a 3 px rule 120 px wide in the card's metal with the frame's side-node lozenge (20×15 px) at its centre, as `.tx` with `data-role="divider"` and `data-group="4"`. Date, time and venue then read as one block, and the foot margin inside the box becomes about 107 px against the 53 px head margin. (Alternative without a divider: time and venue 21 px under the date, and the formal cartouche's foot raised to about y 1500.) |
| C2 | should | wedding (P11 and P16), reception (P11) | the names line (Nikah ink y 990–1063, Walima 1021–1094) and the italic hosts, invitation and parents lines | P16: on the Nikah the names have 33 px of clear ink above and 40 px below (one name-height, about 74 px of ink, is asked). P11: hero to body is 100 : 40 = 2.5:1 on both formal cards (3:1 to 9:1 is asked). The eye gets a wall of 40 px italic around the names. | Set the secondary lines (hosts, invitation, parents) in Amiri italic at 33–34 px. Brief §4.3 gives 30–36 for secondary lines, and the film's 40 px floor applies only to date, time and venue. That frees about 43 px on the Nikah (six lines × 7.2 px) and makes the ratio about 3:1; the card then has four sizes, 100/52/40/34, still within "three or four". Take the slate's own 300 px star with its centre kept at y 400 (top tip y 250, lowest tip y 550, cartouche top y 574, 10 px up). Give the gained ~53 px to the names: about 60 px of ink clearance above and below them (from 33/40), with the date still ending above y 1300. Do the same on the Walima for one system. This departs from the slate's 100/52/40 ladder, so it needs art-direction sign-off. |
| C3 | should | haldi (and sangeet, to keep one poster grid) | the MANJHA title (ink y 717–829, the J's tail lowest) over "of our daughter" (ink from y 837) | The J's tail ends 7 px above the ascender of the d in "daughter". At phone size that is 2.5 px and the two touch. | Open 16 px between the title and the connective. Move "Please join us for the" and MANJHA up 8 px (`top` 645.8 → 637.8 and 701.8 → 693.8) and "of our daughter" and Areeba down 8 px (829.8 → 837.8 and 877.8 → 885.8). The J then clears by about 23 px and the block stays centred. Make the same moves on the Dholki so the two poster blocks keep one grid. |
| C4 | should | all five | the ground (`BD.ground` in `#bg`) and the grain on the copper and silver sheets | P7, and borderline on A22 ("one grain, felt rather than seen"). The ground's fine grain measures sd 4.9 grey levels on a mean of 36 (13.6%), with 7% of pixels as specks more than 8 levels above their surroundings. The pilot's dark grounds measure sd 1.5–1.6 at the same luminance. At 1:1 the ground reads as sandy slate or textured stock, not polished blackened alloy. In greyscale the Mehndi's patina reads as a chalkboard. The sheets (Dholki copper, Walima silver) carry a visible pewter-like speckle at 1:1. | In `BD.ground`, scale both grain colour matrices by 0.4, keeping their thresholds: lite `0 0 0 0.2 -0.075` → `0 0 0 0.08 -0.03`; dark `0 0 0 0.22 -0.085` → `0 0 0 0.09 -0.035`. Drop the 0.009 mottle node, or cut it to `0 0 0 0.02 -0.008`. Halve the metal grain on the sheets (`BD.defs` strength 0.07 → 0.035). Re-measure on empty ground at 1:1: target sd of (pixel − 12 px blur) of 2 grey levels or less. If it is not reduced, the verifier should treat it as A22. |
| C5 | could | wedding, reception | the Bismillah, ink y 136–223 | The shadda and dagger alef over لّٰ reach y 136, 8 px above the film's safe top line (y 144, brief §6.4); the WhatsApp viewer's bar can cover them. | Move the Bismillah down 8 px (`top` 144 → 152, ink 144–231). With C2's 300 px star (top tip y 250) it keeps 19 px of clearance. Without C2, check the clearance over the 320 px star's tip (y 240) in a crop, and take the 300 px star if it is under 12 px. |
| C6 | could | wedding, mehendi, reception (the silver cards) | the names, the Latin titles and the Urdu headlines in silver #c9ccd1 beside the 40 px ink #ece8e0 | The silver (luminance 0.60) is darker than the ink (0.81), so the 100 px names read as a dimmer grey than the 40 px details. The material logic of Bidri is inverted: polished silver should be the brightest thing on the black. | Either set the names and Urdu headlines in the ink and keep silver for the inlay (that also keeps the metal on two elements, P10), or lift the silver to about #e2e5ea (luminance 0.78, level with the ink, about 13:1 on gunmetal) so the metal reads at least as bright as the type. |
| C7 | could | reception | the silver-sheet rosette's cut-back interlace | The negative's cut lines are 3.2 px, which is 1.15 px at phone width. On the phone the Walima star reads mostly as a plain pale starburst, so the card's one variable (teh-nishan) is faint where guests see it. | In `BD.rosette`'s negative branch only, draw the cut-back wires at 4.8 px (half-width 2.4 instead of about 1.6); they then read at about 1.7 px on the phone. Keep 3.2 px wire everywhere else. |
| C8 | could | all five | the metal and its dark channels share the `#frame` and `#star` layers | P24: foil should sit on its own flat layer so the inlay could become a real foil plate in print. Today metal, channels and the grain filter are mixed in one SVG per layer. | Draw the channels in their own group (or their own `.layer` at the same `data-depth` 1, before `#frame` and `#star`). Leave the metal paths alone in `#frame` and `#star`, so a printer can take the metal as the foil plate. If the cards are foiled, foil only the star and the 6 px rule. |

## Checklist §2.1 (A1–A25)

- A1 pass: one flat ground (about 90% of each card) plus flat metal and flat ink. The Nikah is near-neutral by the
  slate, but it is not a ramp.
- A2 pass: no glow, bloom, sparkle or vignette.
- A3 pass: flat metals with grain; no bevel or sheen.
- A4 pass: tinted gunmetal and patina grounds; no AI palette.
- A5 pass: the vine is mirrored exactly; corners are resolved with lozenge nodes; one break per card.
- A6 pass: every vertex sits on the {12/5} construction; at 300% the interlace alternates and the under-cuts are square
  and touch only their crossing.
- A7 pass: clean at 300%.
- A8 pass: one stroke family (6 / 3.2 / 2 / 1.5 px); no `ink` filter.
- A9 pass: the lowest tip points at the frame's top node on the axis.
- A10 pass: three motif types (rosette, vine, cartouche); no props in the text zone.
- A11 pass: no figures.
- A12 pass: Deccani throughout; the film's pointed arch is Deccani too.
- A13 pass. A14 pass: no letter-like marks; the Bismillah is typed text.
- A15 pass: with text the card is not a blank; the art.png is a star over an empty box, by design for the site.
- A16 pass: weekdays computed (18 Dec 2027 Saturday; 14 Tuesday; 15 Wednesday; 16 Thursday; 19 Sunday); all six
  Arabic and Urdu strings match the slate character for character.
- A17 pass. A18 pass. A19 pass.
- A20 pass: three families; three sizes per card; Marcellus never sets a figure.
- A21 pass: no raster art.
- A22 borderline: see C4.
- A23 pass.
- A24 pass, narrowly for the Manjha against the Dholki. Their blocks sit at identical positions and their grounds differ
  by a few levels; the variable (brass wire against copper sheet) does read at phone size.
- A25 pass on the contact sheet: Arabic and Urdu fade up whole, the names ink in left to right, one transition type,
  held end frame, no particles.

## Checklist §2.2 (P1–P25)

- P1 pass. P4 pass. P5 pass. P6 pass. P8 pass. P9 not applicable.
- P2 partial, slate-level: the formal textZone is 72 × 46% against about 70 × 60% asked. It clears the importer floor;
  no layout inside the slate reaches 60% H. Not a finding (see the art-director notes below).
- P3 partial, slate-level: the ground is about 90% of each card (50–77% asked) and there is no hot accent. That is
  inherent to inlay on black. Not a finding.
- P7: see C4.
- P10: not applicable as foil, because the silver is a flat ink here. If the cards are printed with foil, see C6 and C8.
- P11: see C2 for the formal cards. The posters pass at 120 : 40.
- P12 pass: lining figures, real apostrophes, Amiri's italic ampersand, italic connectives.
- P13 pass. P14 pass (lang, dir, line-heights 2.0 and 2.2, never tracked, shaping checked).
- P15 pass.
- P16: see C2 (Nikah 33/40 px). The Walima is nearly there at 64/68 px. On the posters, see C3.
- P17 pass on the craft side: the Bismillah appears once, top centre, in Amiri.
- P18 pass. P19 pass. P20 pass.
- P21 pass: every line is 40 px or more; worst-pixel contrast is 6.0:1 or better; the greyscale copies read.
- P22 pass: the art.png is complete and calm with a clear interior.
- P23 pass: tracking .1em; every word is live text with a data-role.
- P24 partial: see C8.
- P25 pass.

## Typography (§4)

Sizes hold the system: hero 100 (formal) or 120 (poster), Urdu 52 at lh 2.2, Arabic 40 at lh 2.0, details 40 with
lining figures. Kerning of "Areeba with Adnan" and of the tracked capitals is even. Ink centring is within 4 px of the
axis on every line. "request the honour of your presence" (35 characters) and "request the pleasure of your company"
(36) run just past the 34-character guide; that is the slate's wording, so I make no finding. The Urdu time on the Walima
clears 28 px above and 25 px below.

## Film (§6.3–6.5)

- Structure: 63 s, 21 bars at 84 bpm: open (the Nikah poster), Dholki, Manjha, Mehndi, Nikah, Walima, close.
- Frame 0 shows "Areeba with Adnan" and "Insha’Allah / Saturday, 18 December 2027". Each scene opens on its art alone.
  The only transition is the pointed arch, and the film ends on a held poster.
- Sizes and safe areas: date, time and venue are 40 px; Nastaliq is 52 px at lh 2.2; the names are 100 px. The names
  and date sit inside y 600–1300 on both formal cards: Nikah date ink ends at y 1291, Walima at y 1248. The one
  exception is the Bismillah's harakat (C5).
- Film block: particles none on every scene, vignette 0, parallax 0, shimmer 0, arch/pointed, the community's order,
  no beds. That matches brief §6.5 and the slate.

## For the central film pass (not a finding for the finisher)

`films/05-bidri-inlay/cards/*/L1-construction.png` exports fully transparent (alpha max 0), because the card's own CSS
hides `[data-film-only]` as PRODUCTION.md prescribes. The committed construction fade needs export-layers to un-hide
that layer when it exports it. The designer reported this too.

## Slate-level notes for the art director

- The Nikah's thirteen lines at 100/52/40 do not fit the y 600–1300 window with real air around the names. C2 is the
  smallest change that does.
- Four of the five grounds are near-black (#1e1d21, #231e1d, #1e1d21, #26242a), so the set reads as "four black cards
  and one green". The Manjha and the Dholki carry their slate moods ("intimate and homely", "warm and rhythmic") only
  through the metal. If the suite is revisited, the Manjha's ground is the one to warm.

## Measurements (scratch scripts in work/S05/review-craft/)

| measure | value |
|---|---|
| Nikah ink, top to bottom (y) | Bismillah 136–223; دعوتِ نکاح 677–748; hosts 768–843; invitation 872–956; names 990–1063; parents 1104–1184; Insha’Allah 1206–1235; date 1255–1291; time 1430–1466; venue 1479–1514 |
| Walima ink (y) | names 1021–1094 (64 px clear above, 68 below); date ends 1248; Urdu time 1373–1452 |
| Manjha ink (y) | MANJHA 717–829 (J tail); "of our daughter" 837–873; gap 7 px |
| Ground fine grain, sd of (pixel − 12 px blur) | S05 4.6–4.9 grey levels on L 36–55; pilot dark grounds 1.5–1.6 on L 36–43 |
| Ground mottle at phone scale (range after a 3 px blur) | S05 5.0–5.9; pilot 3.4–3.9 |
| Contrast, worst pixel (QA) | Manjha brass 6.0; Mehndi silver 6.5; Walima silver 8.0; Nikah silver 8.7; ink everywhere 8.5 or more |
