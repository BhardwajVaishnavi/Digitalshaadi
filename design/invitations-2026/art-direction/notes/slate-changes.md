# Slate changes

This file records each round of critics' findings applied to `art-direction/slate.json`. For every finding it says what was done: fixed, or declined and why.

## Round 1 · 6 December 2026 · design review and culture review

**Sources**
- `notes/slate-review-design.md`: 15 musts (M1–M15), 10 collection shoulds (S1–S10), 21 shoulds by design, and 6 coulds.
- `notes/slate-review-culture-part1.md` and `notes/slate-review-culture-part2.md`: 30 findings. Three repeat design findings: S10-1 is M13, D19-1 is M14, and S03-3 is the S03 Sangeet should.

**Files**
- `slate.json`: edited, all nineteen designs.
- `SLATE.md`: regenerated with `tools/slate-to-md.cjs`, not edited by hand.
- Nothing is committed.
- `git status` also shows `art-direction/_slate-part1.json` as deleted. This round did not touch it.

**Checker**
- Command: `node tools/check-slate.cjs`, with the Google Fonts lookups.
- Result: ok, with no problems and one warning.
- The warning is deliberate and is answered in `warning_answers`:
  - Warning: "D14: ink #f3e8d2 on paper #93362a is 6.2:1 (aim for 7:1 for small text)".
  - Answer: the flat madder panel is M4's fix for a card that was one warm hue (A1, A4). Its ratio of 6.17:1 is above the 4.5:1 floor, and the smallest type on the panel is 40 px. A darker madder would lose the palampore's own red, and a whiter cream would read as paper against the cotton. The Nischitartham's indigo panel is 9.17:1.

**Collection counts after the round**

| Count | Result |
|---|---|
| Styles | ROYAL 5, TRADITIONAL 3, ILLUSTRATED 3, FLORAL 2, MODERN 3, MINIMAL 4 |
| Presets | Every one used 1–3 times; khamaj-bansuri 2, yaman-sitar 2 |
| Script faces | Pinyon Script 1 (S01), Corinthia 1 (D20) |
| Cormorant | S01 and D12 |
| Museum designs | 4: S04, S09, D14, D18 |
| Prominent Indic designs | 16 |
| Warm light papers | 4 |

### Declined or changed from the critic's fix

Each item is explained in full under its finding below.

1. **M3 (D17), disc overlap.** The discs overlap by 320 px, about 0.59 of the smaller diameter, not "about a third". A third leaves a lens too narrow for the date that the same fix asks to fit in it.
2. **S9 (D16), column position.** The column ranges left at x 72, not x 120. "Flush with the sheetlet" is x 72 for the 936 px sheetlet the review specifies.
3. **S4, Canva font menu.** The check could not be made from the slate. Every affected design flags its families and names an approved fallback; the check itself stays open.
4. **S09-1, Haldi board.** The Haldi is now the daylight card, but on a pale leaf-green board. The turmeric board #f3dc9a is declined because it is A4's AI haldi wash.
5. **D17-1, line break.** Kabir's line is set on one line, not broken after the comma. Two lines would run into the top of M3's new vermilion disc.
6. **D12-2, blessing size.** The blessing is at 40 px, not about 32 px.
7. **D19-3, Ganesh line.** The optional Ganesh line is at 40 px at y 150–200, not 36 px at y 76–112.
8. **S02 knots, crossing gap.** The under-strand gap at each crossing is 3 px, not 2 px.
9. **D15 specimen sizes, engagement word.** The engagement word is at 110 px, not about 112 px.
10. **D17-1, research notes.** The note for `culture-type.md` §2.7 and copy-deck `invocations[43]` is not done. Those research files are outside this task.

### Design review: must

- **M1 · collection · more than four sizes a card.** Fixed.
  - Every design's `fonts.notes` now states one ladder, and every card is held to it.

    | Design | Ladder (px) |
    |---|---|
    | S02 | 150 / 140 / 44 / 40 |
    | S03 | 130 / 100 / 44 / 40 |
    | S04 | 120 / 96 / 56 / 40 |
    | S05 | 100 / 52 / 40 |
    | S06 | 130 / 64 / 48 / 40 |
    | S07 | 120 / 88 / 44 / 40 |
    | S08 | 140 / 96 / 44 / 40 |
    | S09 | 104 / 80 / 44 / 40 |
    | S10 | 140 / 80 / 40 |
    | D11 | 130 / 96 / 44 / 40 |
    | D12 | 120 / 96 / 40 |
    | D13 | 104 / 80 / 44 / 40 |
    | D14 | 110 / 88 / 44 / 40 |
    | D15 | 120 / 110 / 40 / 32 |
    | D16 | 120 / 100 / 60 / 40 |
    | D17 | 200 / 120 / 56 / 44 |
    | D18 | 120 / 88 / 44 / 40 |
    | D19 | 460 / 120 / 64 / 40 |
    | D20 | 200 / 150 / 56 / 40 |

  - Hosts, requests and labels moved to 40 px, told apart by italic, small caps, weight or colour.
  - Dates moved to 40 or 44 px.
  - S05 sets every Urdu line at 52 px.
  - S08's invocation moved from Rozha One to Tiro Devanagari Sanskrit at 44 px. Its Latin replaces Libre Caslon Text, so the card stays at three families.
  - Some ladders differ from the review's list, and each still has at most four sizes:
    - The review's ladders were written for the wedding cards.
    - S02 keeps the 150 px Rozha One function titles that M15 keeps.
    - S04 adds 120 px for the Gurmukhi titles that are the heroes of its function cards (ਮਾਈਆਂ, ਮਹਿੰਦੀ, ਜਾਗੋ). Its names stay at 96 px and ੴ takes 56 px.
    - S06 adds 64 px for Janani's name on the function cards. Bodoni Moda's approved floor is 60 px.
    - D16 adds 100 px for the save-the-date's names and date.
    - D20's 200 px is the "8" on the save-the-date tile.
    - D12 was not on the review's list.
- **M2 · collection · the names are the hero.** Fixed.
  - The names are now at least 1.25 times the headline on every wedding card that leads with them:

    | Design | Names | Headline and other lines |
    |---|---|---|
    | S03 | 130 px | Galada 100 px; risk (3) lowers the slate's Galada floor from 120 to 100 px |
    | S07 | 120 px, stacked: "Nirali" over "& Maulik" | શુભ લગ્ન 88 px |
    | S08 | 140 px | शुभ विवाह 96 px |
    | S09 | 104 px, on one line | शुभ विवाह 80 px |
    | D11 | 130 px | Title 96 px |
    | D13 | 104 px, with an ampersand | शुभविवाह 80 px; hosts 40 px |
    | D14 | 110 px, "Bhavya" over "with Phanindra" | శుభలేఖ 88 px; the date still ends above y 1300 |
    | D18 | 120 px | शुभ विवाह 88 px; invocation and date 44 px; request 40 px |
    | S10 | 140 px, stacked | Plate "The Wedding" 80 px, 554 px wide |

  - D15, D17 and D19 lead with a word or the date on purpose. See their own findings.
- **M3 · D17 · the discs read as the Mastercard mark.** Fixed, with one change.
  - **Wedding card.**
    - The discs are now unequal and off-axis: vermilion 640 px at (436, 720) and indigo 540 px at (694, 800). The indigo sits 80 px lower.
    - The lens is about 491 px tall and 327 px across at its widest.
    - The date sits in the lens at wdth 100, on axis x 581, at y 648–941, every line at least 24 px inside the lens edge: "Saturday" 44 px, "20" 200 px, "November" 44 px and "2027" 44 px.
  - **Change: the overlap is 320 px, about 0.59 of the smaller diameter, not "about a third".**
    - A third of 540 px is 180 px, which makes a lens 180 px across.
    - That cannot hold the date the same fix asks for: at wdth 100 the 200 px "20" alone is about 209 px wide.
    - The review's own S5 finding assumes "a lens about 300 px wide".
    - The lens words are at 44 px, not 56 px. At 56 px the overlap would have to grow to about 0.7, further from the review's intent.
  - **Save-the-date.**
    - The same pair at 90%: 576 px at (396, 600) and 486 px at (718, 672).
    - They overlap by 200 px, 41% of the smaller diameter, which meets "at least 30%".
    - The names are knocked out across both discs at 120 px.
- **M4 · D14 · one warm hue (A1, A4).** Fixed.
  - The wedding card's text panel is a flat field of madder #93362a with cream type #f3e8d2, at 6.17:1.
  - The panel sits inside the double kalam rule. Where the rule frames the madder, its channel is flooded ochre #c9963f.
  - The Nischitartham panel is indigo #2d3b5a with cream type, at 9.17:1.
  - `palette.paper` is the madder, because the wedding type sits on it. The card's ground is still cotton #e3c9a0, so this is a text panel, not a new red wedding ground (S2).
  - By estimate, the panel alone puts about 40% of the card's pixels outside hue 20–60°. The slate tells the build to re-measure this on the render and keep it at 25% or more.
- **M5 · S05 · the Nikah and the Walima are one picture (A24).** Fixed.
  - Each card now varies the Bidri technique as well as the metal:

    | Card | Technique |
    |---|---|
    | Nikah | Silver tarkashi wire |
    | Walima | The same star as a solid silver sheet (teh-nishan), with the interlace cut back to the black |
    | Manjha | Brass wire |
    | Dholki | A copper-sheet star |
    | Mehndi | Silver wire on the green patina |

  - No word sits on the silver sheet, because pale type on silver is 1.27:1. See risk (9).
- **M6 · S08 · five motif types in the grove (A10).** Fixed.
  - The grove is kadamb and creeper only, cut once for the suite.
  - Each card has one cut object of its own:

    | Card | Cut object |
    |---|---|
    | Wedding | The lotus pond |
    | Haldi | Marigold bushes |
    | Mehendi | Two small parrots |
    | Sangeet | The moon |
    | Pritibhoj | A row of diyas |

- **M7 · S03 · a perturbed mirror (A5).** Fixed.
  - The prajapati is mirrored exactly, with no geometric perturbation.
  - The hand shows only in each stroke's seeded taper, pool and lift: 9–14 px width, a 30 px taper and a 1.4× pool, drawn stroke by stroke on both wings.
- **M8 · D11 · the ink filter on geometry (A8).** Fixed.
  - The scissor waver is drawn into the paths. Each point moves ±0.6 px along the normal, from `Craft.rng(seed)`, every 8–12 px.
  - The circles stay as paths.
  - The ink filter is used only on leaves and petals, if at all.
- **M9 · S02 · a specular highlight on brass (A2).** Fixed.
  - The ghungroo use two flat brass tones: #b8913a with a darker #8a6a2a crescent along the lower edge.
  - They keep the 1 px slit and have no highlight.
- **M10 · D12 · the museum piece is not a kasavu.** Fixed.
  - met:86139 is dropped from `art_source`.
  - The kasavu is drawn instead:
    - a flat zari band in #b8913a, 44 px tall, with 4% grain;
    - two 3 px zari lines 8 px outside it;
    - an off-white cloth field with a faint weave;
    - placed at the foot, and as a 64 px slice at the head, with no motifs.
  - Tidy: the catalogue entry for met:86139 is also removed from `references`.
  - Museum designs are now four, which still meets the minimum.
- **M11 · D16 · mixed date formats (A16).** Fixed.
  - The stamps carry the function alone: Mehendi, Sangeet, Wedding and Brunch.
  - The weekend prints once under the sheetlet: "Thursday 3 to Sunday 6 February 2028".
  - Each function's day goes in the WhatsApp message.
- **M12 · D16 · a crescent on a gibbous night.** Fixed. The Sangeet moon is waxing gibbous, about two-thirds lit on the side toward the set sun, as it is on 4 February 2028. Risk (7) says to redraw it for any other date.
- **M13 · S10 · wrong parent's name.** Fixed. The concept now reads "Mrs. Jyoti & Mr. Haresh Advani".
- **M14 · D19 · wrong parent's name.** Fixed. The concept now reads "Smt. Mamta & Shri Satish Dubey".
- **M15 · S02 · Rozha One under its 70 px floor.** Fixed.
  - ॥ श्री गणेशाय नमः ॥ is set in Tiro Devanagari Sanskrit at 44 px, with lang sa. That is the third family.
  - Rozha One sets only the 150 px function titles.
  - The 64 px instruction is gone from the risks.

### Design review: should, collection

- **S1 · film: nineteen films that are one film.** Fixed.
  - Five engine items are committed in `film.engine_work`, each written "Committed, built centrally: …":

    | Design | Engine item |
    |---|---|
    | S03 | The alpana draws itself at an uneven hand speed |
    | S04 | The bagh diamond stitches itself row by row |
    | S05 | The construction lines (group "construction") fade as the silver settles |
    | S08 | A raking light moves the shadows of the cut edges (group "shadow") |
    | D17 | The discs slide in and stop in register, from layers "vermilion", "indigo" and "lens" |

  - The other engine items stay "Central decision, not for the designer".
  - "Divider draws outward" stays only on D12, D14, D16 and D17.
  - It is dropped from S02, S04, S07, S10 and D13. D13's zari divider is now part of the still cloth.
  - It is also dropped from D11, whose gota-scallop divider drew outward too, so the cap of four holds.
- **S2 · palette: navy for every night.** Fixed.

  | Card | Ground | Ink | Note |
  |---|---|---|---|
  | S02 Sangeet | Teal #12454b | Ivory #f3e9d6, 8.81:1 | Brass is ornament only |
  | S02 Reception | Bottle green #1f3b2c | Champagne #f1e3c8, 9.63:1 | |
  | D16 wedding | Desert-dusk violet #2e2440 | #f3ebdd, 12.30:1 | |

  - The navies that a concept names (S04, D18, S10) stay.
  - No red wedding ground was added.
  - S09's Haldi also leaves its indigo board (see S09-1).
- **S3 · fonts: no script names.** Fixed.
  - D12 sets the names in Cormorant Upright at 120 px, about 805 px. Cormorant is now in two designs.
  - D20 sets the names in Corinthia at 150 px on the nameplate, painted in cobalt #1b2d5a.
    - "Leanne" over "& Craig" measures about 300 and 343 px.
    - On the save-the-date the names run on one line, 652 px.
  - The checker requires a script face to be one of the design's own families. So Corinthia is D20's display face, as Pinyon Script is S01's.
  - Gloock is dropped from D20: it would have set only figures, which Crimson Pro sets.
- **S4 · fonts: seventeen families outside the approved list.** Partly done; the check in Canva's font menu is open.
  - Figtree is gone (D11 now uses Spectral), and Gloock is gone from D20.
  - Every design that still uses one of the other families says so in `fonts.notes`. Each note says the family is outside brief §4.1 and not yet confirmed in Canva's font menu, says to confirm it before production and upload the OFL file to the Brand Kit if it is missing, and names an approved fallback in the same role:

    | Design | Family | Fallback |
    |---|---|---|
    | S03 | Fraunces | Gilda Display for the names, EB Garamond for the details |
    | S05 | Marcellus | Gilda Display |
    | S10 | Limelight | Italiana |
    | D11 | DM Serif Display | Libre Caslon Display |
    | D11 | Yatra One | Eczar |
    | D12 | Forum | EB Garamond |
    | D13 | Yeseva One | Bodoni Moda Black |
    | D14 | IM Fell French Canon, with its SC | Libre Caslon Display, and tracked EB Garamond capitals for the SC |
    | D14 | Sorts Mill Goudy | EB Garamond |
    | D16 | Gloock | Libre Caslon Display |
    | D16 | Outfit | Jost |
    | D17 | Anek Devanagari | Mukta |
    | D18 | Vesper Libre | Tiro Devanagari Hindi |
    | D19 | Big Shoulders Display | Jost Bold |
    | D19 | Hind | Mukta |
    | D20 | Crimson Pro | EB Garamond |

  - Not done: the check itself, and recording its result in the slate. There was no Canva session in this step, and the check is a step before production. Whoever imports the first design should record each family's status in the slate.
- **S5 · fonts: variable-axis settings Canva cannot keep.** Fixed.
  - S03 uses two static Fraunces cuts uploaded to the Brand Kit: 144pt Soft for the names, headlines and date, and 9pt Soft for the details. The HTML sets the variable font to exactly those cuts' axis values.
  - S02 and S06 set Bodoni Moda at its default instance: opsz 11, with no variation settings.
  - D17 sets the date at wdth 100.
- **S6 · concept: eight textiles, three sari borders, two triangle joins.** Fixed.
  - D13's divider is a 3 px zari line, 120 px long. Its triangles appear only on the narali edge of the pallu.
  - D12's band is a plain kasavu kara (M10).
  - S04's panels bleed off the card edges (see the S04 should).
- **S7 · craft_system: textures finer than a phone can show.** Fixed.
  - The rule applied: nothing repeats finer than a 10 px period with 3 px lines, unless it stays at 5% contrast or less.
  - S06's warp is kept as the 3% sheen only.
  - D13's stripe is 3 px on a 12 px period, at 8% contrast.
  - D15's grid is 3 px terracotta rules every 48 px.
  - D16's small vignettes are three flat tints: 100%, 55% #838d9b and 25% #c3c5c6.
  - D16's line engraving is only on the save-the-date's large stamp, at a 10 px pitch with 3–6 px lines.
- **S8 · craft_system: light edges on flat metal (A2, A3).** Fixed.
  - S05's silver, S10's brass rails and D19's staples are each one flat tone.
  - Where depth is wanted, a darker 2–3 px tone runs along the lower edge. D19's staples are #8a8985, with a #5e5d5a shadow.
  - No lighter top line anywhere.
- **S9 · concept: seventeen centred layouts.** Fixed, with one change.
  - S09 ranges every card left on the swatch's left edge, x 144.
  - D16's wedding card ranges left at x 72, not x 120.
    - The finding asks for the column "flush with the sheetlet", and the 936 px sheetlet it specifies (S-D16) runs x 72–1008.
    - At x 120 the column would sit 48 px inside the sheetlet's edge, neither flush nor centred.
- **S10 · concept: ornaments between the names.** Fixed.
  - S02's knot and S03's prajapati stay.
  - S04's connector is "and" in Alegreya italic at 40 px, in kesri.
  - S07's connector is a Rasa "&" at the names' size.

### Design review: should, by design

- **S02 · knots "traced from a photograph".** Fixed, with one change.
  - Each knot is built from its over-and-under crossing sequence.
  - The cord is drawn as the lens chain along that path.
  - Each knot is checked at 300%.
  - Change: the under-strand breaks at every crossing with a 3 px gap, not 2 px. S7 sets 3 px as the finest line, and a 2 px gap is 0.7 px on a phone.
- **S02 · the gathbandhan has no path.** Fixed.
  - On the wedding card, the cord leaves the left and right borders at the line between the stacked names, about y 800.
  - It runs level to the knot at the centre.
  - The border is continuous everywhere else.
- **S02 · the Haldi cord winds round nothing.** Fixed. The five turns wind round the neck of a drawn brass kalash, with mango leaves and doob tucked under the cord at the rim. The kalash is drawn flat, like the ghungroo.
- **S03 · the Sangeet floor is black.** Fixed.
  - #1d2b25 is the Sangeet floor; ink #efe7d7 is 11.99:1 on it.
  - Black oxide #211f1c is offered only as the family's option.
  - Risk (7) is reworded to match.
- **S03 · the Gaye Holud ink is on the ground's hue.** Fixed.
  - The ink is betel-leaf green #1f3a22, 4.99:1 on #d29a38.
  - The fish is red oxide #8b2a1e, which is the card's accent.
- **S04 · floating panels, and an Anand Karaj card with no air.** Fixed.
  - Every panel bleeds off at least one card edge. The kesri stitch tacks only its inner edges.

    | Card | Panel |
    |---|---|
    | Anand Karaj | A full-width band off the top: crop (392,420)–(2552,1100) at 0.5×, 1080 × 340 px, with ੴ below it at the head of the text |
    | Maiyan | Off the left edge |
    | Mehndi | Off the top |
    | Jaggo | Off the left edge |

  - The Anand Karaj text starts about 150 px higher. The names have their air, and the date ends above y 1300.
  - Risks (3) and (8) are updated.
- **S06 · foil hairlines, and names that cannot fit.** Fixed.
  - "Janani" is stacked over "& Aravind" at 130 px: 404 and 643 px, in a 708 px column.
  - The names are in Bodoni Moda SemiBold at the default optical size, so every foil stroke is at least 3 px. The slate says to check the thinnest stroke at 300%.
  - The venue runs on two lines: "Thirumagal Kalyana Mandapam" over "Chennai".
- **S07 · the Pithi panel is the AI haldi wash.** Fixed.
  - The Pithi panel is the suite's paper, #f3eee3.
  - Turmeric appears only in the cloth.
  - Risk (9) is added.
- **S08 · too much to build in a day.** Fixed, together with M6.
  - One grove stencil, rising from the bottom-left corner and down the right edge, is reused on all five cards.
  - Five small objects are bridged into it.
- **S08 · a text axis 40 px off centre.** Fixed. The text is centred on x 540, in the uncut field x 160–920, with every line at least 40 px from any cut.
- **S09 · the Sangeet swatch disappears into its board.** Fixed with the second option.
  - The charcoal board stays, and the swatch sits in a 14 px ivory #efe9dd window mat, 12.48:1 against the board.
  - The headline accent #6c9fbf (5.28:1) was already in the slate and is unchanged.
- **D11 · a stock blush Roka.** Fixed. The Roka is rose #8f4a5e with ivory type #f6e9d6, at 5.30:1.
- **D11 · Figtree makes three unrelated voices.** Fixed.
  - The details are in Spectral at 40 px, with "with" in Spectral italic.
  - Figtree is gone from the slate.
- **D14 · the crown has no clean edge.** Fixed.
  - The crown is a straight-edged panel inside the double kalam rule. It is cropped just inside the dotted frame line: source (500,500)–(2410,1410) at 0.42×, at x 139–941, y 0–382.
  - The mound is framed the same way, from source y 2350–3500.
  - There is no hand masking.
- **D14 · leaf particles over a textile.** Fixed. `film.particles` is "none" on every scene.
- **D15 · every hero line overflows the measure.** Fixed, with one change.
  - Both wedding words are at 120 px: Tamil about 867 px and Malayalam about 901 px.
  - The names are stacked "Keerthana" over "and Nikhil" at 110 px.
  - The slate says to measure every line in the build.
  - Change: the engagement word is at 110 px (about 878 px), not about 112 px. That is the names' size, so the ladder stays at four, which is M1's own ladder for D15.
- **D16 · stamps too small to read, and a stock genre.** Fixed.
  - Four 220 × 300 px stamps sit with 12 px gutters in the sheetlet, x 72–1008 and y 150–470.
  - Each stamp has a one-word label on one line.
  - The vignettes are in three flat tints of engraving blue (S7).
  - The save-the-date's large stamp keeps the line engraving. It is set square to the card, and its killer bars end at its edge.
- **D17 · too many lines, and a verse that mentions death.** Fixed.
  - Only the couplet's second line is printed: ढाई आखर प्रेम का, पढ़े सो पंडित होय ॥, at 44 px on one line (about 611 px).
  - "Together with their families" is dropped.
  - Tidy: the culture-type reference no longer points at that line.
- **D18 · the type split rests on a false claim.** Fixed.
  - Vesper Libre sets the date, the times and all the details at 40–44 px.
  - Gilda Display sets the names alone.
  - The review's premise needs one correction, now written into `fonts.notes` and risk (5):
    - Vesper Libre's figures are cap-height lining figures.
    - But 3, 4, 5, 7 and 9 dip a few per cent below the baseline, about 2–3 px at 44 px, as a rendered crop shows.
    - That is a pen-made touch, not old-style figures, so the fix stands.
- **D19 · the names read as a caption.** Fixed.
  - The numeral is about 460 px: 358 × 373 px, at y 760–1133.
  - The names are directly under it at 120 px: 650 px, at y 1153–1251.
  - The band and the weekday sit above the numeral, and the whole unit is inside y 600–1300.
- **D20 · fourteen lines, and a line too long.** Fixed.
  - The card has twelve lines, counting the nameplate's two.
  - "Our Lady of the Seven Joys, Siolim" is 34 characters. Bardez, Goa moves to the WhatsApp message.
  - "Reception at home from 7:30 pm" replaces the garden line, and the garden moves to the message.
  - The venue and `time_line` match these lines.

### Design review: could

- **collection · film.preset.** Applied. D17 moves to khamaj-bansuri, now used by S03 and D17. yaman-sitar stays on S01 and S09.
- **S03 · fonts.text.** Applied. `fonts.text` is Fraunces. Tiro Bangla is named in `fonts.notes` as the Bengali text face, beside Galada.
- **D15 · crop marks a print shop could trim to.** Applied.
  - Registration targets replace the crop marks: a 32 px circle and a 48 px cross, in 3 px lines.
  - They sit at (36, 96), (1044, 96), (36, 1824) and (1044, 1824).
- **D18 · flat fills inside the painting.** Applied.
  - Each fill is sampled from the levelled ground beside its mask.
  - It gets 2–3% noise, matched to a clear patch of the ground.
  - The slate says to check each seam at 300%.
- **D19 · no ground stated outside the leaf.** Applied. Chipboard #8a8985, with a 2% fibre grain, fills the card around the leaf.
- **D20 · the nameplate does not add up.** Applied. The nameplate is 740 × 372 px, at x 170–910 and y 590–962.

### Culture review, part 1

- **D11-1 (must) · wedding time outside the muhurat.** Fixed with the first option.
  - The time line is "Baraat at 5 pm · Pheras at 6:45 pm".
  - The event note says the pheras fall inside 9 May's window, which closes at about 7:40 pm.
  - The late-night alternative is not the default: 7 May, "Baraat at 9 pm · Pheras at 11:50 pm". It stays in the slate as the family's option, to be confirmed on a second list first.
- **D11-2 · a real venue name.** Fixed. The venue is now "Kachnar Greens Farmhouse", Chhattarpur, New Delhi, in the venue field and in the concept.
- **D12-1 · community.** Fixed.
  - The community is "Kerala Syrian Christian (Syro-Malabar Catholic)".
  - Risk (8) is added in the critic's words.
- **D12-2 · no blessing line.** Fixed, with one change.
  - "With the blessings of the Lord" is centred under the lotus on the wedding card and on the Manasammatham card, in ink #3b3326.
  - The wedding card goes to thirteen lines. The space comes from the gap between the cross and the hosts (risk 5).
  - Change: the line is in Cormorant Upright at 40 px, not about 32 px, for two reasons:
    - PRODUCTION.md wants lone short lines at 34 px or more, or Canva's layer separation paints them out.
    - M1 sets secondary lines at 40 px and tells them apart by face or style, not by a smaller size.
- **D15-1 · muhurtham in Kuligai.** Fixed. The time line is "Muhurtham 8.00 to 9.00 am", and a note says why that window is clear.
- **S03-1 · "Shri" in a Bengali family.** Fixed. The parents are "Smt. Mitali & Sri Prabir Basu" and "Smt. Sharmila & Sri Tapas Ghosh".
- **S05-1 · no "Insha'Allah" before the date.** Fixed.
  - "Insha'Allah" is its own line directly above the date on the Nikah card.
  - The star goes from 360 to 320 px, so the date stays above y 1300.
  - The Walima takes the line only if its date still ends above y 1300. See risk (6).
- **D11-3 (could) · roka in Rahu kaal.** Applied. The time line is "At 11:30 am · Lunch to follow", with a note on Wednesday's Rahu kaal.
- **S03-2 (could) · Gaye Holud too early.** Applied. The time line is "At 9 in the morning".
- **S03-3 (could) · Sangeet ground.** Applied. This is the same change as the S03 Sangeet should above.
- **S05-2 (could) · Syeda.** Applied. The bride's full name is "Syeda Areeba Hussaini".
- **S05-3 (could) · black for the formal cards.** Applied. The Nikah and the Walima have a ready variant on the green patina #173a2e: ink #ece8e0 at 10.2:1, with silver inlay. It is noted in `palette.notes` and risk (8).
- **S06-1 (could) · two communities on one card.** Applied with the first option.
  - The parents are "Sri S. Venkatesan & Smt. V. Uma" and "Sri R. Krishnan & Smt. K. Kalyani". This fits the Janavasam and the veena kutcheri already on the cards.
  - The risks give the non-Brahmin version: Thiru./Tmt., with "Mappillai Azhaippu at 5.30 pm · Varaverpu from 6.30 pm".
- **S04-1 (could) · the addak note.** Applied. Risk (4) now reads as the critic gave it.
- **D14-1 (could) · Shubhalekha.** Applied. The headline, the transliteration and the cd-a-14 reference now read "Subhalekha".
- **D15-2 (could) · transliteration.** Applied. The transliteration is "Nischayathartham".
- **D15-3 (could) · no invocation.** Applied.
  - உ is added as a script line: wedding, invocation, Tamil, lang ta, transliterated "U (pillaiyar suzhi)".
  - Its source ends "the Tamil family's opt-in, set only if they ask for it".
  - The concept and `fonts.notes` set it at 40 px at the head of the specimen column, only if the family asks. The sample prints none.

### Culture review, part 2

- **S08-1 (must) · pheras at 10:40 pm in no window.** Fixed with the first option.
  - The time line is "Baraat at 9 pm · Pheras at 4:30 am", 34 characters.
  - The concept is updated, and the event note is the critic's.
  - The 25 April alternative is kept in the risks only. It needs a second list to confirm it.
- **S10-1 (must).** Fixed. This is the same change as M13.
- **D19-1 (must).** Fixed. This is the same change as M14.
- **D16-1 · "sunset" a quarter-hour early.** Fixed.
  - The time line is "Pheras at sunset, 6:30 pm · Dinner under the stars".
  - The concept is updated.
  - The note adds "Sunset at Sam on 5 February 2028 is about 6:32 pm."
- **D17-1 · the first verse line speaks of death.** Fixed, with one change and one part not done.
  - The पोथी line is deleted.
  - The kept line means "Whoever reads the two and a half letters of love is wise (Kabir)".
  - The concept now says "Kabir's line".
  - Risk (5) reads "Kabir's line ends in ॥ (U+0965), never a pipe."
  - `why_not_ai` reads "with its double danda".
  - Change: the line is set on one line at 44 px (about 611 px, y 290–345), not broken after the comma at y 300–436.
    - With M3's larger, lower discs, the vermilion disc's top is at y 400. A two-line setting would run into it.
    - The design review's line-count finding gives the same one-line setting.
  - Not done: the suggested note in `culture-type.md` §2.7 and copy-deck `invocations[43]`, that wedding cards print line 2 alone. Those research files are outside this task's files; it is passed on here for whoever owns them.
- **D18-1 · a ground that reads as black.** Fixed.
  - The ground is #1f2a44 in `palette.paper`, the save-the-date ground, the concept and `craft_system`. #1b1f2d no longer appears.
  - The levels move is recomputed so that #262324 lands on #1f2a44: R ×1.032 −8, G ×0.968 +8, B ×0.763 +40.5.
  - `palette.notes` restates the ratios: 11.29, 10.94, 5.62, 4.57 and 4.46:1. Silver sets no type.
  - The check at 100% that the gold and silver leaf still read is a build step.
- **S09-1 · the Haldi is a night card.** Partly fixed; the turmeric board is declined.
  - The Haldi is now the daylight card that brief §3.0 asks for: "turmeric … with leaf green and a rani accent".
    - The saffron swatch is its turmeric.
    - The board is pale leaf green #dfe3c6, with ink #2b1416 at 13.13:1 and a rani accent #a8234f at 5.28:1.
    - The card's mood, the concept and `palette.notes` are updated.
  - Declined: the turmeric board #f3dc9a.
    - It is within 1.11:1 of A4's generated haldi wash #FCE7BB, and 1.15:1 of #E9CB9B.
    - With the saffron swatch on it, nearly every pixel of the card would fall in hue 20–60°. That is the A4 failure the design review flags on D14 (M4) and S07 in this same round.
    - The leaf green, at hue 68°, sits outside that band.
- **S07-1 (could) · the Jain variant.** Applied. Risk (6) is replaced with the critic's text.
- **S09-2 (could) · a half-translated sign-off.** Applied.
  - A script line समस्त राय परिवार is added: wedding, compliments, transliterated "Samast Rai parivar".
  - The concept and the event note now read "दर्शनाभिलाषी over समस्त राय परिवार".
- **D18-2 (could) · godhuli versus the published lists.** Applied. The event note is added in the critic's words.
- **D18-3 (could) · Jyeshtha.** Applied. Risk (7) is added.
- **D19-2 (could) · Jyeshtha and the 13.** Applied. Risk (6) is added, with the 16 May 2027 alternative. No other design uses that date.
- **D19-3 (could) · the family will ask where the invocation goes.** Applied, with one change.
  - Risk (7) offers the optional ॥ श्री गणेशाय नमः ॥ in Hind SemiBold, in press black on the chipboard, at 5.22:1.
  - Change: it is at 40 px at y 150–200, not 36 px at y 76–112.
    - 36 px would be a fifth size on D19's ladder (M1).
    - y 76–112 is outside PRODUCTION.md's essential-text area, y 144–1700.

### Left open after this round

- **Canva font menu (S4).** Confirm each flagged family in Canva's menu, upload any missing OFL files to the Brand Kit, and record the result in the slate.
- **Measurements the slate leaves to the build.**
  - D14: the share of pixels outside hue 20–60°, kept at 25% or more.
  - D18: the gold and silver at 100% after the levels move.
  - Every line width the slate gives as "about", on D15, D16, D17, D19 and D20.
  - S02: the knots at 300%.
  - S06: the foil strokes at 300%.
  - D18: the mask seams at 300%.
- **Dates offered but not taken.**
  - D11: 7 May.
  - S08: 25 April.
  - D19: 16 May, in its risks.
  - Each is to be confirmed on a second list before a family uses it.
- **Engine items.** S09 and D15 still have none. The review noted this, but its fix did not ask for any.

## Fix round 1 · 6 December 2026 · the verifier's open items

**Source**
- `notes/slate-verify.md`, round 1: one must (V1), five shoulds (V2–V6) and seven coulds (V7–V13).

**Files**
- `slate.json`: 15 fields in eight designs (S02, S05, S06, D13, D14, D15, D16, D19). sha1 `85b610b5e159ba6d158cbfb1bd372b2bd1ee2d00` before, `5555f16b5e8a066bf3abee8719fd82d9f8e59321` after.
- `SLATE.md`: regenerated with `tools/slate-to-md.cjs`, not edited by hand.
- Nothing is committed.

**Checker**
- Command: `node tools/check-slate.cjs`, with the Google Fonts lookups.
- Result: ok, with no problems and one warning: "D14: ink #f3e8d2 on paper #93362a is 6.2:1 (aim for 7:1 for small text)". It is the same deliberate warning as before and is already answered in `warning_answers`. This round did not touch D14's palette.
- The collection counts are unchanged: ROYAL 5, TRADITIONAL 3, ILLUSTRATED 3, FLORAL 2, MODERN 3, MINIMAL 4; every preset used 1–3 times; Cormorant on S01 and D12; four museum designs; 16 prominent Indic designs; four warm light papers.

**How the numbers were checked**
- Every width and vertical budget in this round's edits was measured again in Chromium with the live Google Fonts, not copied from the verifier. The widths match the verifier's to 0.1 px.
- The scripts and their outputs are in the session scratchpad, under `slate-verify-fix-r1/` (`widths.cjs`, `vstack.cjs`).
- Where the date's line box ends:

  | Card | Stated settings | Tight | Usual | Loose |
  |---|---|---|---|---|
  | D14 wedding | y 1255 | y 1199 | y 1333 | y 1428 |
  | S05 Nikah | y 1244 | y 1188 | y 1314 | y 1407 |
  | S02 Aashirwad Samaroh, stacked | y 1119 | y 1087 | y 1179 | y 1241 |
  | S07 wedding, hosts on one line | y 1013 | y 973 | y 1077 | y 1150 |
  | S07 wedding, hosts broken | y 1061 | y 1021 | y 1129 | y 1206 |
  | D15 wedding | y 892 | y 868 | y 934 | y 977 |

  - Stated: Latin at line-height 1.2, names at 1.0, the text 16 px under the panel or rule, 8 px between groups.
  - Tight: the same, with no padding and no gaps.
  - Usual: 1.3 and 1.1, 24 px and 12 px. Loose: 1.4 and 1.15, 40 px and 20 px.
  - Script lines keep their own line-heights: Telugu 1.65, Nastaliq 2.2, Devanagari 1.55, Gujarati 1.5, Tamil and Malayalam 1.7.
  - S02, S07 and D15 start at a stated y (150, 290 and 144), so only their line-heights and gaps vary.

### Declined or changed from the verifier's fix

1. **V13 (S07), declined.** Breaking the host line takes the wedding card from thirteen rows to fourteen. See V13 below.
2. **V4 (S05), applied on a narrower ground.** Brief 6.4's 3 px is for rules beside the text, and it lets ornament hairlines stay at about 1.2 px. The fix holds on A25 instead, because a committed film item animates these lines.
3. **V8 (S05), one reconciliation.** The cartouche's "40 px inner margin" now applies at the sides and the foot, so it no longer contradicts "16 px below the top rule".
4. **V6 (D16), one clarification.** "Slightly off-centre" now says the postmark lands off-centre on its stamp, and the rings are concentric, as cd-a-12 has them.

### Must

- **V1 · D15 · the colophon at 32 px.** Fixed with the verifier's full fix.
  - `fonts.notes`: the ladder is 120 / 110 / 44 / 40 px (with V12). The colophon is at 40 px on 48 px leading (six baselines of the 8 px grid), in the two 444 px columns:

    | Column | Lines, with widths at 40 px |
    |---|---|
    | Left, x 72–516 | Thiru. N. Sundaram & (390) / Tmt. S. Revathi (261) / Coimbatore (206) |
    | Right, x 564–1008 | Mr. Gopakumar Pillai & (417) / Mrs. Sreelatha (261) / Thekkedath House, (340) / Palakkad (165) |

  - "Thekkedath House, Palakkad" is 514 px at 40 px, so it breaks after the comma.
  - `concept`: the right column breaks the same way, "both at 40 px on 48 px leading and ending by y 1700".
  - Risk (5) is rewritten:
    - the left column is three lines and the right four;
    - both hang from one baseline, and the last row ends by y 1700;
    - the colophon never goes under 40 px: its house name and cities are place lines, which brief 6.4 sets at 40 px for the film, and short lines under 34 px drop out in Canva.
  - "Thirteen rows" in the concept and in risk (7) is now true: nine rows in the specimen column and the colophon's four. Risk (7) now says so.
  - Why 40 px and not the 34 px minimum:
    - With V12's 44 px rung, 34 px would be a fifth size on the ladder (M1).
    - 40 px is M1's rung for hosts.
    - D12-2 set its blessing at 40 px for the same reason.

### Should

- **V2 · S02 · the Aashirwad Samaroh title and names.** Fixed.
  - `concept`: "आशीर्वाद over समारोह, on two lines at 150 px (506 and 420 px; on one line the title is 958 px, wider than the 840 px column), line-height 1.55", then "“Saurabh” over “& Pragya” in Bodoni Moda italic at 140 px (517 and 596 px; on one line 1148 px)". The date ends near y 1180.
  - `fonts.notes`: both stacks, the other three titles' widths (270, 291 and 735 px) and "breaking at the space".
  - The script line आशीर्वाद समारोह is unchanged: the space becomes the line break, so no character changes.
  - Measured with the title from y 150: the date ends at y 1087–1241 and the names sit at y 759–1165 across the four settings, all inside y 600–1300. "Saurabh" over "& Pragya" has 30 px of clear space between the word boxes even at line-height 1.0.
- **V3 · S05 · the construction circle.** Fixed. `craft_system` reads "a 320 px circle (300 px if the date slips) divided into twelve". Centred at y 400, the circle spans y 240–560: 16 px under the Bismillah's line (y 224) and 24 px above the cartouche's top rule (y 584).
- **V4 · S05 · 1.5 px construction lines in the film.** Fixed, with the reason narrowed.
  - `craft_system`: "(3 px silver lines at 40% opacity, never finer, because the film shows them)".
  - `film.engine_work`: the committed item names the same lines, which "fade from there to nothing as the silver settles".
  - `film.treatment` said "in silver hairline". It now says "as 3 px silver lines at 40% opacity", so the three fields agree.
  - On the reason:
    - Brief 6.4 asks 3 px for rules beside the text, and lets ornament hairlines stay at about 1.2 px.
    - These lines are different: the committed film item animates them, at 9.5–10.4:1 on the gunmetal. A 1.5 px line is about 0.66 px at 480p and would boil as it fades (A25).
    - At 40%, the silver over the gunmetal composites to #626367 on #1e1d21 (2.79:1) and #67676d on #26242a (2.73:1): seen, but quieter than the inlay.
  - The 1.5 px incised lines that flank each band stay. They are ornament hairlines inside 6.4's allowance, and nothing animates them.
- **V5 · D14 · the wedding card's vertical budget.** Fixed.
  - `craft_system` now gives the settings: Latin at line-height 1.2, the stacked names at 1.0, Telugu at 1.65, the text 16 px below the panel's top, and 8 px between groups (the invocation with శుభలేఖ, hosts, invitation, names, parents, the date).
  - At those settings the names fall near y 870–1090 and the date ends near y 1255 (measured). Usual settings end at y 1333.
  - If the render still ends below y 1300: shorten the crown panel and raise the text panel by the overrun; never shrink the type.
  - Risk (7) is rewritten to match. It keeps "never enlarge the crown or the names".
  - IM Fell French Canon's stacked names are safe at line-height 1.0: the descender of "Bhavya" and the ascenders of "with Phanindra" leave 10 px clear.
- **V6 · D16 · the postmark's geometry.** Fixed.
  - `craft_system`:
    - two concentric rings: the outer 260 px across and 4 px wide; the inner 3 px wide on a 236 px circle, about 6 px inside the outer;
    - JAISALMER (about 214 px) centred on the horizontal diameter, its corners about 8 px clear of the inner ring;
    - 2028 under it;
    - for a longer city name, grow the postmark, never make the type smaller.
  - `concept`: "a 260 px postmark reading JAISALMER across its centre and 2028 under it".
  - The geometry, measured:

    | Item | Value |
    |---|---|
    | JAISALMER's ink in Outfit SemiBold at 40 px | 213.9 × 30 px (cap height 29 px) |
    | Its corners, centred on the diameter | 108.0 px from the centre |
    | The inner ring's inner edge | 116.5 px: 8.5 px clear |
    | The gap between the rings | 6.5 px (the outer ring's inner edge at 126 px, the inner ring's outer edge at 119.5 px) |
    | 2028 (ink 90.6 px wide), one 48 px line lower | its far corners 77.6 px from the centre |

### Could

- **V7 · S05 · a 1 px gap in the wire.** Applied. "One deliberate 3 px gap in the wire per card".
- **V8 · S05 · the Nikah's vertical plan.** Applied.
  - `craft_system` gives the settings: Latin at line-height 1.2, the names at 1.0 and the Urdu at 2.2, the text 16 px below the rule, and 8 px between groups (title, hosts, invitation, names, parents, then "Insha’Allah" with the date).
  - The names fall near y 936–1036 and the date ends near y 1244 (measured). Usual settings end at y 1314.
  - The 300 px fallback for the star stays.
  - The cartouche's 40 px inner margin is now "at the sides and the foot". See the list above.
- **V9 · D13 · "the same 6 px grid".** Applied. "built cell by cell on a 6 px pick grid".
- **V10 · D19 · two end lines.** Applied. The concept now says "by y 1680", as the event note does.
- **V11 · S06 · the Varaverpu title.** Applied. `fonts.notes` reads "about 701 px, inside the 708 px column with 7 px to spare: measure it in the build". Measured: 701 px advance; its ink is about 679 px.
- **V12 · D15 · Indian-script lines at 40 px.** Applied.
  - The Malayalam welcome ഏവരെയും സാദരം ക്ഷണിക്കുന്നു (697 px) and the opt-in உ are at 44 px.
  - This is the ladder's Indian-script rung, as brief 6.4 sets Indian-script details.
  - Changed in `fonts.notes` and in two places in `concept`.
- **V13 · S07 · a 38-character host line.** Declined.
  - The verifier's condition holds. With the break the date ends at y 1021–1206 across the settings, and the names move from y 608–848 to y 656–896 (stated settings).
  - But the break takes the wedding card from thirteen rows to fourteen:
    - PRODUCTION allows "at most about twelve lines";
    - the slate holds this card at thirteen, with "nothing is added" (risk 8);
    - the design review treated fourteen lines as a fault and merged D20 down to twelve.
  - It would trade one written limit (about 34 characters) for another (about twelve lines), so it is not clearly better, which a could needs.
  - The line fits: 600 px in the 672 px field, in Rasa italic at 40 px.
  - Honorifics were not shortened to save the characters. That would be a culture change outside these findings: culture-type.md §4.1's Gujarati sample has bare -ben/-bhai, but the culture review passed the parents' names as written ("The parents carry the -ben and -bhai forms", part 2).

### Left open after this fix round

- **S07's host line (V13): the art director's choice.** If the symmetric parents' blocks are wanted, break it as "Smt. Bhavnaben & / Shri Hiteshbhai Desai" and change "thirteen lines" to fourteen in the concept and risk (8). The budget allows it.
- **The other 38-character lines.** These are:
  - S07's and S09's "invite you to their daughter’s wedding" (550 px in S07's 672 px field);
  - S10's and D17's time lines.

  Measure them in the build, as the verifier asks.
- **Noticed in passing; not slate changes:**
  - D15: the specimen words at 120 px and line-height 1.7 take 408 px. From y 144, the names start near y 552 unless one 48 px ruled row separates them. Risk (7) already asks for the names inside y 600–1300.
  - S02's wedding card: "Pragya" over "Saurabh" cannot be set solid. At line-height 1.0 the word boxes overlap by 4 px: Pragya's descenders are 37 px and Saurabh's ascenders 107 px, in a 140 px pitch. The gathbandhan tied between them gives that room. Do not copy the reception's 1.0.
- **The central team's items.** The Canva menu, the D17-1 research note, the build measurements and the dates offered but not taken are unchanged from `slate-verify.md`.

## Fix round 2 · 6 December 2026 · the verifier's round-2 open items

**Source**
- `notes/slate-verify.md`, round 2: three shoulds (R2-1 to R2-3) and seven coulds (R2-4 to R2-10). There was no must.

**Files**
- `slate.json`: 23 fields in seven designs (S03, S04, D12, D13, D14, D16, D17). sha1 `5555f16b5e8a066bf3abee8719fd82d9f8e59321` before, `eb91cbc4a9628f199cfeb6b51e52a7aca0c03d20` after.
- `SLATE.md`: regenerated with `tools/slate-to-md.cjs`, not edited by hand. It matches a fresh regeneration byte for byte (sha1 `d3ad0b5c4ebdb4769a56006cd3ac097639c418ab`).
- Nothing is committed.

**Checker**
- Command: `node tools/check-slate.cjs`, with the Google Fonts lookups. Every family resolved, and no lookup failed.
- Result: ok, with no problems and one warning: "D14: ink #f3e8d2 on paper #93362a is 6.2:1 (aim for 7:1 for small text)".
  - It is the same deliberate warning as before, already answered in `warning_answers`.
  - This round changed D14's rule and grid, not its palette. The smallest type on the panel is still 40 px, so the answer holds.
- The collection counts are unchanged:
  - styles: ROYAL 5, TRADITIONAL 3, ILLUSTRATED 3, FLORAL 2, MODERN 3, MINIMAL 4;
  - every preset used 1–3 times;
  - Cormorant on S01 and D12;
  - four museum designs, 16 prominent Indic designs and four warm light papers.

**How the numbers were checked**
- Every stack and position in this round's edits was measured again in Chromium with the live Google Fonts, not copied from the verifier.
- Where the settings match the verifier's, so do the results: S03 600 / 1235, D13 603 / 872, D12 612 / 999 and S04 747 / 1235.
- The scripts and their outputs are in the session scratchpad, under `slate-fix-r2/` (`stack.cjs`, `d17.cjs`, `apply.cjs`).
- Script lines keep their own line-heights: Telugu 1.65, Bengali 1.6, Gurmukhi and Devanagari 1.55, Malayalam 1.65.
- A divider sets its own clear space in place of the group gap.

  | Card | Start and settings | Names | Divider or bars | Date ends | Last line ends |
  |---|---|---|---|---|---|
  | D12 wedding | blessing from y 264; Latin 1.3, names 1.1, 12 px | y 612–744 | y 928–931 | y 999 | y 1127 |
  | D12 wedding | the same start at 1.2, 1.0, 8 px (not used) | y 576–696 | y 864–867 | y 931 | y 1043 |
  | D12 Manasammatham | blessing from y 264; 1.3, 1.1, 12 px | y 718–824 | y 840–843 | y 911 | y 1091 |
  | D14 wedding | text from y 451; 1.2, 1.0, 8 px | y 885–1105 | — | y 1270 | y 1382 |
  | D14 wedding | text from y 451; 1.3, 1.1, 12 px | y 913–1155 | — | y 1340 | y 1468 |
  | S04 Anand Karaj | ੴ from y 356; 1.2, 1.0, 8 px; 96 px of air | y 747–987 | — | y 1235 | y 1395 (diamond to y 1499) |
  | S04 Anand Karaj | ੴ from y 356; 1.3, 1.1, 12 px; 96 px of air | y 771–1034 | — | y 1298 | y 1478 |
  | S04 Anand Karaj | ੴ from y 356; 1.3, 1.1, 12 px; 64 px of air | y 739–1002 | — | y 1234 | y 1414 |
  | S03 wedding | invocation from y 194; 1.2, 1.0, 8 px | y 600–1070 | — | y 1235 | y 1347 |
  | S03 wedding | invocation from y 194; 1.3, 1.1, 12 px | y 628–1124 | — | y 1310 | y 1438 |
  | S03 wedding | with the paddy-loop divider (not taken) | y 600–1070 | y 1182–1214 | y 1275 | y 1387 |
  | D13 wedding | column from y 235; 1.2, 1.0, 8 px | y 603–707 | — | y 872 | y 984 |
  | D13 wedding | column from y 235; 1.3, 1.1, 12 px | y 631–746 | — | y 931 | y 1059 |
  | D16 wedding | weekend line from y 510; 1.2, 1.0, 8 px; 53 px bars | y 979–1099 | y 574–627 | y 1155 | y 1315 |
  | D16 wedding | weekend line from y 510; 1.3, 1.1, 12 px | y 1021–1153 | y 578–631 | y 1217 | y 1397 |
  | D17 wedding | names' ink at y 1100–1185; 1.2, 1.0, 8 px | box y 1102–1222 | y 1306–1309 | in the lens | y 1613 |
  | D17 wedding | the same ink; 1.3, 1.1, 12 px | box y 1096–1228 | y 1321–1324 | in the lens | y 1658 |

### Declined or changed from the verifier's fix

Nothing is declined. Six items differ from the verifier's wording. Each is explained in full under its finding below.

1. **R2-1 (D12): where the divider goes on the Manasammatham.** "Between the last family line and the date" works on the wedding card only. On the Manasammatham the families come before the invitation and the names. There the rule goes "just above the date", between "Aleena & Abin" and the date.
2. **R2-2 (D14): what the re-check found.** With the 13–15 px rule inside the panel's edge, "16 px below the panel's top" would leave 1–3 px between the rule and the first line box. The text now starts 16 px inside the rule at its widest (y 451), and the budget moves down 15 px.
3. **R2-3 (S04): one addition, and the alternative left out.** The solid diamond is "kept as its own path", so the film can reveal it with the rows. The denser alternative (a 6 px pitch in golds 5% apart) is not written in, so the slate gives one instruction.
4. **R2-4 (D14) and R2-5 (S03): the first option in both.** Both films drop the divider. Neither card gains one.
5. **R2-9 (D16): "8 px apart" read as 8 px clear.** The bars are on an 11 px pitch. An 8 px pitch with 3 px bars would break S7's 10 px floor.
6. **R2-10 (D12): one clarification.** The 90 px cross now includes its lotus. The verifier's numbers assume the lotus ends by y 240.

### Should

- **R2-1 · D12 · the "hairline" divider.** Fixed.
  - `craft_system` now reads: "one gold divider … The divider is a 3 px #b8913a rule, 120 px long, centred on the column just above the date with 16 px clear above and below: on the wedding card between “Pallathussery House, Changanassery” and “Saturday, 16 October 2027”, on the Manasammatham between “Aleena & Abin” and “Saturday, 11 September 2027”; it is set in the text layer as a divider, so the film draws it outward and the site art drops it."
  - "Hairline" is now "divider" in the other four fields:
    - `film.treatment`: "a gold divider draws outward";
    - `palette.notes`: "the kara, the cross, the lotus and the divider only";
    - `art_source.notes`: "the one gold divider (a 3 px rule in the text layer)";
    - `why_not_ai`: "the kara, the cross and the divider only".
  - No "hairline" is left in D12.
  - Measured at R2-10's settings:
    - wedding card: the divider at y 928–931, the date ending at y 999;
    - Manasammatham: the divider at y 840–843, the date ending at y 911.
  - At Latin 1.2 the wedding card's date would end at y 931. The verifier's y 923 starts the blessing 8 px higher, at y 256.
  - D12 is one of the four films that S1 lets keep an outward-drawn divider.

- **R2-2 · D14 · the double kalam rule's 2 px lines.** Fixed.
  - `craft_system`: "each 3–4 px wide (the kalam’s pressure varying along the line, never under 3 px), so the rule is 13–15 px across".
  - What the re-check of the 16 px found:
    - The rule lies inside the panel's edge (y 420–435 at the top). Measured from the panel's top, 16 px would put the first line box 1–3 px from the rule's inner line.
    - The invocation's ink starts 5.8 px into its 72.6 px line box (Ramaraja at 44 px, line-height 1.65). The visible gap would therefore be about 7–9 px.
  - The grid now reads: "The text panel’s double rule lies inside its edge (on the wedding card, y 420–435 at the top), and the text starts 16 px inside the rule at its widest (y 451), which leaves about 22 px between the rule and the invocation’s ink; the panel ends 16 px under the last line, inside the rule."
  - The budget moves down 15 px:
    - At the stated settings, the names fall near y 885–1105 and the date ends near y 1270. At the usual settings the date ends near y 1340.
    - The panel now runs to about y 1415, because the last line ends at y 1382.
    - The overrun rule stands, and now says "never shrink the type or thin the rule".
  - Risk (7) is rewritten with the same numbers.
  - Between the crown's frame and the panel's top rule there are 23–38 px of cotton. The figure depends on whether the crown's rule sits outside the crop's edge or over it. The slate does not fix that, and either works.

- **R2-3 · S04 · the bagh diamond's darn rows.** Fixed.
  - `craft_system` now reads: "the bagh diamond (96 px, the Anand Karaj card’s closing mark: a solid #E3A73A diamond, kept as its own path, with its darn rows laid over it as 3 px #F2C46B floats on a 10 px pitch, nine rows, each row a separate path in stitching order so the film can stitch it; nothing in it repeats finer than 10 px)".
  - Nine rows on a 10 px pitch span 83 px of the 96 px diamond. The rows at the tips are about 16 px long.
  - `art_source.notes` and the committed `film.engine_work` item name the same nine 3 px rows, so the three fields agree.
  - Each row is 1.3 px at 480p.
  - The two golds are 1.31:1 apart. That no longer matters, because the period is at S7's floor.
  - SLATE.md prints only the film's treatment, preset, transition and particles, not `film.engine_work`. The engine-work change is therefore in slate.json only.

### Could

- **R2-4 · D14 · a divider the cards do not have.** Applied, the first option.
  - `film.treatment` now reads: "the double kalam rule is on the card at frame 0 with the panels (its tracing round the panel is the central team’s decision, cd-b-10)".
  - Why not the second option: after R2-2 the date ends near y 1270. A 160 px divider under శుభలేఖ would push it to about y 1292, 8 px from the limit.
  - Three films now draw a divider outward: D12, D16 and D17. S1 allows four.

- **R2-5 · S03 · the wedding column.** Applied, the first option.
  - The grid in `craft_system` now reads: "Wedding card: the invocation’s top near y 194, Latin at line-height 1.2, the names at 1.0 with the 210 px prajapati between them, Bengali at 1.6 and 8 px between groups, so the names begin near y 600 and the date ends near y 1235 (measured; usual settings, Latin 1.3, names 1.1 and 12 px, end it near y 1310)".
  - Risk (6) is rewritten to the same settings:
    - The old clause ("the date ended near y 1245 … moves up") is gone.
    - It now also says "add no … divider".
  - `film.treatment` drops "under a paddy-loop divider". Three reasons:
    - The divider would end the date near y 1275 at the stated settings and near y 1346 at the usual ones.
    - The engine draws every `divider` outward. That would make a fifth divider film, and S1 allows four.
    - Risk (6) holds this card at twelve lines with nothing added.

- **R2-6 · D13 · the column start and the zari line.** Applied.
  - Risk (5) now reads: "start the column near y 235, so that at Latin line-height 1.2, the names at 1.0 and 8 px between groups the names begin near y 600 and the date ends near y 870 (y 631 and y 931 at 1.3, 1.1 and 12 px), above y 1300 and clear of the pallu". It names the settings because the verifier's numbers depend on them.
  - `craft_system` now reads: "the one zari line is 3 px and 120 px long, woven into the cloth layer outside the text block, centred on the column 32 px above the narali edge, so it stays still in the film and stays out of the text zone in the site’s text-free art". The grid now gives the column's start, pointing to risk (5).
  - Where the line lands:
    - The pallu starts at y 1344, so the line sits near y 1290–1310, depending on how tall the narali teeth are.
    - That is about 230–330 px below the last line of text (y 984–1059).
    - It stays outside the text zone even when the site pack widens the zone to 45% of the card's height.
  - The line no longer divides any text, so it is called "the zari line":
    - in the ornament vocabulary, `palette.notes` and `art_source.notes`;
    - `film.treatment` now reads "ink in over the still cloth".
  - Risk (7)'s "a triangle divider" stays, because it forbids one.
  - D13 still has no outward-drawn divider, as S1 asked.

- **R2-7 · S04 · the Anand Karaj budget.** Applied.
  - `craft_system` now reads: "with ੴ 16 px under the band at the head of the text (its line box from y 356, at line-height 1.55), Latin at line-height 1.2, the names at 1.0, 8 px between groups and a name-height (96 px) of air above and below the names, so the names fall near y 747–987 and the date ends near y 1235 (measured); if the date ends below y 1300, take air from round the names (down to 64 px), never the type". The reference to "the old 374 px panel" is gone.
  - Risk (3) gives the same settings, with the numbers for the usual settings.
  - Those numbers are 8 px above the verifier's: y 1298 and y 1234, against y 1306 and y 1242. ੴ is now fixed at y 356, while the verifier's usual settings added a 24 px pad under the band.

- **R2-8 · D17 · "Melvin" and the rule.** Applied.
  - `concept` now reads: "“Melvin” starting on the lens and running onto the indigo".
  - Measured in Anek Devanagari Medium at 120 px:
    - The ink is 759.9 px wide, in 780.7 px of room (x 150.7–931.4).
    - "Shruti" ends at x 453–474, left of the lens (x 475–481 at that height).
    - The "&" sits at x 490–583, on the lens.
    - "Melvin" starts at x 594–614, and its M crosses the lens's right edge (x 665–683).
  - `craft_system` now reads: "One 3 px two-colour rule is the only divider, on the wedding card alone: 240 px long, centred at x 540 (vermilion x 420–540 butted to indigo x 540–660), 24 px clear under “invite you to their wedding” and 24 px above the families’ two columns, set in the text layer as a divider so the film draws it outward and the site art drops it; the venue line then ends near y 1615 at Latin line-height 1.2 (near y 1660 at 1.3), inside y 1700".
  - "On the wedding card alone" only states what the save-the-date's concept already implies, since it lists no rule.
  - The venue's end is given because the rule adds about 40 px to a column that ends near PRODUCTION's y 1700.

- **R2-9 · D16 · the killer-bar divider.** Applied.
  - `craft_system` now reads: "On the wedding card the divider is five 3 px wavy killer bars on an 11 px pitch (8 px clear between bars), 240 px long and ranged left at x 72, their waves in step, about 6 px from crest to trough on a 40 px wavelength, so the block is about 53 px tall; it sits between the weekend line and “The Wedding Weekend” with 16 px clear above and below, set in the text layer as a divider so the film draws it outward and the site art drops it."
  - The wave is given so that the block has a definite height. A 40 px wavelength is well above S7's floor.
  - To confirm the names, the column needed a start and settings, which the slate did not give. They are now written: "With the weekend line 40 px under the sheetlet (from y 510), Latin at line-height 1.2, the names at 1.0 and 8 px between groups, the bars fall at y 574–627, the names near y 980–1100 and the date ends near y 1155".
  - Measured, the names sit at y 979–1099, as the concept says. At the usual settings they move to y 1021–1153, still inside y 600–1300.

- **R2-10 · D12 · the grid's settings.** Applied.
  - The grid in `craft_system` now reads: "the cross on its lotus at y 150–240 and the blessing line 24 px under the lotus (its line box from y 264); Latin at line-height 1.3, the names at 1.1 and 12 px between groups, so the wedding card’s names begin near y 612 and its date ends near y 999 with the divider, and the Manasammatham’s names sit near y 718–824 and its date ends near y 911 (measured; Latin at 1.2 with the names at 1.0 and 8 px gaps would start the wedding card’s names at y 576, above y 600)".
  - The cross sentence now reads "90 px tall from the head of the cross to the foot of the lotus".
    - Before, it called the cross alone 90 px tall, standing on a lotus, while the grid gave it y 150–240.
    - The verifier's numbers and these both assume the lotus ends by y 240.

### Left open after this fix round

- **D16's save-the-date bars.** On that card the five bars "end at the stamp's edge", but their pitch is not given. Build them as the wedding card's bars (3 px on an 11 px pitch), cut at the stamp's edge.
- **SLATE.md does not print `film.engine_work`.** Readers of SLATE.md alone miss every committed engine item, including this round's S04 change. Fixing that means changing `tools/slate-to-md.cjs`, which is outside this task.
- **The central team's items.** They are unchanged from round 2 of `slate-verify.md`:
  - the Canva font menu;
  - the D17-1 research note;
  - the build measurements;
  - the dates offered but not taken;
  - the travel of S08's raking light;
  - the locks for S02's latkan strands.

## After verify round 3: the three open coulds, applied by the lead

The verifier passed the slate with three coulds open (slate-verify.md, round 3). All three were cheap and clearly right, so they are applied in `slate.json` and `SLATE.md` was regenerated (`tools/slate-to-md.cjs`); `tools/check-slate.cjs` still reports ok, 0 problems (one answered warning, D14's 6.2:1 panel contrast).

- **S03, fonts.notes.** “Sangeet Sondhya” is now set on two lines, “Sangeet” over “Sondhya” (400 and 445 px at 130 px, breaking at the space), so it centres in the bare floor clear of the alpana instead of needing the floor bare from x 140 to x 1008 for an 867 px line. “Anirban” is 410 px in the named Fraunces 144pt Soft cut (402 px was the cut without SOFT).
- **D16, craft_system.** The save-the-date's killer bars now have their own spec in the brief, not only in this file's “Left open”: the wedding card's five 3 px wavy bars on an 11 px pitch, waves in step, about 6 px crest to trough on a 40 px wavelength, running out from the postmark ring and cut at the stamp's edge.
- **D14, fonts.notes.** Sorts Mill Goudy's figures are old-style by default: the details now say lnum, and that with lnum the 4 and the 7 still dip 6–8% below the baseline (about 3 px at 44 px).

## Art director's rulings after production verify (7 December 2026)

- S10 Marine Drive Deco: the Sangeet's and the Reception's time_line "From 8 at night" becomes "From 8 in the evening"
  (the culture review's note: "at night" reads as a calque of "raat 8 baje se"). Both cards are reset to the new line
  and re-verified.
- D20 Goan Azulejo: the save-the-date's single 480 px date tile (about 40 cm on a wall of 15 cm tiles) breaks the tile
  module, so it becomes a 3 × 3 panel of the wall's own 180 px tiles with the "8" alone on the centre tile and the day
  and month painted across the grout; "Save the date" moves above the names (brief §3.1's order), and the wedding
  card's cross tile is added at the top so the pair reads as one wall. The concept, craft_system and the save-the-date
  event's notes now say so.
- Kept as built after review (no card change): S06's "Janani / & Aravind" on the Muhurtham (the parentage line under it
  resolves the "&"; the Varaverpu, which has no such line, now reads "Janani with Aravind"); D15's two honorific systems
  (each family in its own convention) and the Nischayathartham card without the groom's parents; D19's 13 June 2027.

- S10 Marine Drive Deco, the Sangeet's invitation line: with the time line now "From 8 in the evening", the culture
  fix "An evening of music and dance for" said "evening" twice in three lines, so the line goes back to the designer's
  first "A night of music and dance for" (S10 verify V4). Card copy only; the slate gives no invitation line.
- D20 Goan Azulejo, slate as built (S1 of the D20 fixes): the concept, `fonts.notes`, `palette.notes` and the
  save-the-date's mood now describe the cards as built. The wedding's names are 140 px and its date SemiBold 56 px;
  "son of" sits in italic over the groom's parents' line; the save-the-date sets "Save the date" above the names, and
  the 3 × 3 panel carries "Saturday" and "January 2028" in italic 400 at 64 px round a cobalt "8" at 200 px. The pair
  now has two ladders (140 / 56 / 40 and 200 / 150 / 64 / 40) instead of one. PRODUCTION.md's save-the-date order
  now allows "Save the date" before the names, as brief §3.1 gives it.

## Slate as built (7 December 2026)

Each final design's slate entry brought in line with its cards, from the issues its reviews recorded; one patch per
design, adversarially verified (work notes outside the repository). Card facts that differ from the slate were ruled on
by the art director and are listed with each design.

### S08 Sanjhi Cutwork

- S08 Sanjhi Cutwork, slate as built (S08-verify.md V1, confirmed by the art director): the wedding’s invocation is Tiro Devanagari Sanskrit at 40 px, not 44 px, in `concept` and `fonts.notes`; the ladder stays 140 / 96 / 44 / 40.
- S08, the date (C8, approved): on all five cards the date is Tiro Devanagari Sanskrit at 44 px with lining figures, not Libre Caslon Display, whose hairlines made it the faintest line; `concept` and `fonts.notes` say so.
- S08, the groom’s parents (C17, approved): the `concept` breaks the line before the ampersand, “son of Smt. Seema / & Shri Vinod Bansal”, as the art director ruled for S03; the words are unchanged.
- S08, the Pritibhoj (approved): its names read “Keshav & Vrinda”, the hosts’ son first, in `concept` and `fonts.notes`; its cut object is five diyas, three and two, on two steps of a ghat beside a chhatri (C2), not a row of diyas, in `concept`, `craft_system`, `art_source.notes` and its mood.
- S08, the Mehendi’s parrots (approved): `craft_system` gives them as built, two small parrots on a henna shrub, about 196 and 161 px tall from crown to tail tip; `art_source.notes` adds the shrub.
- S08, the Sangeet’s moon: `craft_system` says it is a paper disc held inside a cut ring by six bridges (both edges 22-sided near-circles, radius 118 and 106 px, ±1.5 px), so it reads as a full moon, not a dark disc; `art_source.notes` adds the Yamuna under it.
- S08, the function cards’ last line: the `concept` now lists it, the dress code on the Haldi and the Sangeet and #VrindaWedsKeshav on the Mehendi and the Pritibhoj (the slate gives the Mehendi no dress code).
- S08, the Haldi’s time: its event note gives the two built lines, “At 10:30 in the morning” over “Brunch to follow”, the middle dot dropped at the break; the time itself is unchanged.
- S08, the Sangeet’s place (art director, 7 December 2026): the card prints “Yamuna Pulin Lawns, Vrindavan” on one line, as the wedding card at the same venue does, and Mathura-Vrindavan Marg goes in the WhatsApp message; `events[3].notes` says so. No card changes.
- S08, slate verifier’s coulds (SV1–SV4): the Haldi time note names the 680 px measure; `fonts.notes` drops the superseded face; `palette.notes` adds शुभ विवाह in sindoor and the मेहंदी title in henna; `craft_system` gives the nicks’ seed as built, Craft.rng(69).
