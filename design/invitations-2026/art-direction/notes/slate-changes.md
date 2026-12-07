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

### S02 Kalava Knot

- S02 Kalava Knot, slate as built (S02-fixes.md AD points 1–3, AD1 and V8, approved): the Haldi’s kalash is copper (#9a4a26, #6e3218 in its turned recesses, #c9773f turned rings, #4f200f inside the mouth), not brass, and it is dressed with five mango leaves (pancha pallava) standing in the kalash’s mouth, with a doob sprig among them, in `concept`, `signature_device`, `craft_system`, `art_source.notes` and the Haldi’s mood; `palette.notes` keeps brass for the ghungroo and latkans and adds the copper and the leaf underside #6f8f4a; `palette.others` matches design.json.
- S02, the Haldi hue guard (C7, AD point 4, V7): `palette.notes` and risk (3) restate it from the five-leaf render, at least 7% of pixels outside hue 20–60° (7.34% measured) and the leaves at least 1% (1.05%), carried by the cord’s red ply, the copper kalash, the brown type and the leaves.
- S02, the Aashirwad Samaroh (C8, approved): its title is Rozha One at 120 px on two lines (404 and 336 px), line-height 1.5, and its date ends at y 1248, in `concept`, `fonts.notes`, risk (5) and `why_not_ai`; the ladder is 150 / 140 / 120 / 44 / 40, no more than four on a card. “The most white space” is dropped from the concept and the mood: the card has less bare ground than the Mehendi, the Sangeet and the wedding.
- S02, the type (C11, C17): every date is 44 px in `fonts.notes`, which also names the groom’s parents’ line in italic with the hosts and the invitation, as the card sets it; the `concept` breaks the groom’s parents’ line before the ampersand, “son of Smt. Anita / & Shri Pramod Srivastava”, as approved; the words are unchanged.
- S02, the cord as built (C1, C2, AD points 8 and 10, approved): `craft_system` gives the lens’s two flat tones, four or five fibre hairlines, the per-strand seeds, a slow drift, ±3% tone and stray fibres, the 3 px gaps filled with the shade tone, the shadow at 18%, 30% on the turmeric and 32% on the dark grounds, tassels and latkans of 48–70 strands, and ghungroo 38 px across with a 1.3 px slit.
- S02, smaller corrections: the type is one ink on each card (kumkum brown on the wedding card), as design.json’s concept says after W5; the Mahila Sangeet ends with “Dholak and the family’s own songs” in place of a dress code; its mood strings the ghungroo on the saffron ply, as the concept does.
- S02, the Mahila Sangeet’s place (art director, 7 December 2026, AD2): “Sinha Niwas, the front lawn”, not “Sinha Niwas, the courtyard”, in `events[3].venue`, already in the slate. The Haldi stays in “the aangan”, so the house’s inner aangan, for the family rite, and its front lawn, for a 7 pm sangeet with dinner, are two places with two names. The card follows.
- Verified in round 1 (the verifier’s should and coulds V1–V6 are fixed in round 2); the round-2 verifier did not run (the account’s usage limit stopped it), so round 2 was applied after a dry run and check-slate.

### S03 Lal Mejhe

- S03 Lal Mejhe, slate as built (the art director’s ruling on S03-fixes.md points 1–8, 7 December): the wedding card’s names are 120 px and its prajapati is drawn at 88%, 264 × 185 px with the strokes keeping their widths, as on the Bou Bhaat; the Gaye Holud, the Mehendi and the Sangeet Sondhya keep the 300 × 210 px butterfly. `concept`, `craft_system`, `fonts.notes` (the wedding’s ladder 120 / 100 / 44 / 40, “Anirban” 379 px) and risk (6) say so (C5).
- S03, the wedding grid as built (point 2, P16; C5): the invocation’s top near y 150, Latin 1.2, names 1.0 and 35–45 px of clear floor between groups, 83 px above Srijita, so the names begin near y 600 and the date’s ink ends at y 1292. The y 194 / 1235 settings and the 1310 estimate, measured on the 130 px layout, are gone from `craft_system` and risk (6); the air round the names on the wedding card and the Bou Bhaat stays under P16’s one name-height, a slate exception.
- S03, the date (point 3, C4): `fonts.notes` sets it in the Fraunces 9pt Soft cut at 44 px, a size up from the details, so it leads its group; the 144pt cut is for the names and the English headlines.
- S03, the trowel arcs (point 4, C3): `craft_system` gives them at 0.8–1.2%, none on the marble; at 2% they printed as smudges.
- S03, the skirting (point 5, C17): `craft_system` and `palette.notes` keep black oxide #1d1b19 on the wedding card, the Mehendi and the Sangeet Sondhya and give the Gaye Holud and the Bou Bhaat the card’s ink (#1f3a22, #3a1512), under a 2 px fillet in the card’s paste; black read as a letterbox bar on the yellow floor and the marble. The Gaye Holud is down to five colours (P3’s 3–5).
- S03, the Gaye Holud (point 6, C1): a 144 px red-oxide border band runs along the foot of the floor above the betel-leaf green skirting; with them 13.0% of the card is outside hue 20–60° (the fish, leaves and type alone gave 2.3%). `palette.notes`, `craft_system` and `why_not_ai` say so; risk (5) stands.
- S03, the shankhas (point 7, C6, C7, V1): no “conch spirals”, which read as snail shells or eyes. The Sangeet Sondhya’s floor has three shankhas in pale gold at its foot, and its butterfly the paddy loop with a pale-gold shankha (`concept`, `craft_system`, `art_source.notes`, the Sangeet’s mood); pale gold #f0cf7a is for display words only, the Mehendi’s headline.
- S03, the stroke ends (point 8, C2, C9, C10): `craft_system` keeps the 30 px entry and the 1.4× pool as the family’s default and lists the exceptions as built (the paddy stalks, fish fins, the wing fish’s gills, shankha sutures and bud stalks at 1.0–1.15×; grains, leaves, buds and wing shankhas as shaped dabs; bindus and eyes as single dots; the sheaf’s stalks cut square and its tie unpooled); risk (1) points to them.
- S03, the Bou Bhaat’s invitation (culture W1): `concept` quotes it as built, “request the pleasure of your company / at the Bou Bhaat of their son”. The ruling’s “to celebrate the wedding of their son” is the line W1 replaced.
- S03, the Gaye Holud’s note: the card prints the slate’s note on two lines, “Family and close friends” over “Wear yellow”, and the event’s notes say so (approved).
- S03, digits: `fonts.notes` records Latin digits in every date and time (brief: Bengali defaults to Bengali digits, decide explicitly; approved).
- S03, P3 (V3, point 13): risk (2) records the Mehendi’s and the Sangeet Sondhya’s ground, 79.9% and 83.8%, above P3’s 50–77%, as an exception for the bare floor (P2 allows 60–85% on type-led cards).
- S03, the butterfly’s place (culture W2): `signature_device` puts it between the names on the wedding card and the Bou Bhaat and under the headline on the other three.
- S03, kept as slate: the 35- and 36-character invitation lines (the slate’s own phrases; C16) and “Lagna at 8:42 in the evening” until the family’s panjika confirms a moment or a window; the parents’ break was already quoted as AD1 set it. The film items (bpm 84 or 88, the Bengali headlines fading in under E27, the shankha and ulu cue) go to film production.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### S04 Nani’s Phulkari

- S04 Nani’s Phulkari, slate as built: `craft_system` gives the tacking stitch as built (C2, approved): dashes 14–22 px and gaps 8–14 px on a track 12 px inside the edge that wanders ±3 px, each a 4 px thread pinched to 2.4 px at the holes with two or three twist lines and a 40% shadow, mixed up to 20% toward madder over ivory floss.
- S04, `craft_system`: every cut edge on the card has a turned hem (C14, C6, approved): a 0–1 px wander, a crest lightened 15% (2 px at 18% on the Reception band), a fold line 5 px in at 12% and a contact shadow at 25–35%, in place of the 1 px shadow at 20%; the Jaggo strip’s ends are the shawl’s own hem.
- S04, `craft_system` and `art_source.notes`: the bagh is darned (C3, approved): 7.5 px floats on the 10 px pitch in two directions and two tones (#F2C46B, #E6B254), in nine passes whose row and column share one data-step (V1), in place of nine 3 px rows.
- S04, `craft_system` and `art_source.notes`: the Jaggo gaagar is darned in floss (C1, approved): 6 px floats on a 9 px pitch, two chevron bands, five dough diyas (three in front, two behind at 0.85×) with flames of satin floats, in place of flat teardrop flames.
- S04, `concept` and `fonts.notes`: the poster cards’ Gurmukhi headlines are 160 px at line-height 1.5 (C7, approved); the ladder is 160 / 96 / 56 / 40 / 32 px, at most four sizes on a card.
- S04, `fonts.notes`: the formal pair’s hosts, invitation and parents are 32 px italic (C8, approved); the names are 3:1 to them and 2.4:1 to the 40 px date, time and place, recorded as a known departure from P11 (art director: keep). The Reception’s head, Alegreya SC at 56 px in kesri, is named (V5).
- S04, `craft_system` and `risks` (3): the Anand Karaj plan as built (C12, C5, C8, approved): ੴ’s line box from y 380, 40 px under the band; 112 px of air above the names and before the date; the parents 24 px under the groom; the names at y 756–996 and the date ending at y 1257. The “usual settings” figures, worked out for the old 40 px plan, are dropped.
- S04, `concept` and `palette.notes`: ੴ is set in kesri (W2).
- S04, `concept` and `risks` (3): the Anand Karaj card has fourteen lines, two over the brief’s twelve (the slate’s own list already counted fourteen).
- S04, `concept`: the Reception names the bride’s parents under her name, so it too has fourteen lines (W1).
- S04, `craft_system` and `art_source`: the Maiyan panel sits at y 333–1133, so the seam meets the 160 px headline (approved).
- S04, `craft_system` and `art_source`: the Jaggo strip is the crop (392,24)-(512,1914), 120 × 1890 at y 14–1904, ending in the shawl’s own hem through an alpha mask, the suite’s only mask (C10, approved).
- S04, `palette.notes`: the Maiyan’s thread is madder #b5432a, because #c98a1f vanishes on the gold cloth (approved); #c98a1f stays the declared accent and is never text.
- S04, `palette.notes`: on the Mehndi the kesri is thread only, and the website’s accent there is #e6a94f (approved; #e4a03c is 4.46:1 on the card’s art in the site’s text zone).
- S04, `events` (Mehndi, Jaggo): the notes now give the cards’ printed note lines, “Henna, boliyan and giddha” and “With the gaagar through the lanes” (art director).
- S04, `events` (Reception): “Hosted by the Bajwa family” is carried by the card’s hosts line, and the card prints no note line (art director).
- S04, kept: “Milni 8:30 am · Anand Karaj 9:30 am” without “at” (art director: keep, the slate’s wording); the Reception’s ground stays #6b1b1a (C6’s merlot declined); the Maiyan lozenge stays (C13 declined).
- S04, for the film pass (film is not edited here): bpm 84 (C9, approved), the bagh’s passes in `film.engine_work`, and the Gurmukhi headlines’ fade (E27) in `film.treatment`.
- S04, verifier’s coulds SV1, SV2 and SV4 taken into the patch: the shadow is 0.9 px right and 1.2 px down at 40%; the 8 px gaps are between the hosts and the invitation and between the date, time, venue and address; risk (2) says “twist lines”.
- Verified: the slate verifier passed the patch; its four coulds (SV1–SV4) are taken in.

### S05 Bidri Inlay

- S05 Bidri Inlay, slate as built (art director, S05-verify V4): the Nikah and the Walima set the hosts, the invitation and the parents in Amiri italic at 34 px, so the ladder is 120 / 100 / 52 / 40 / 34 px, at most four sizes on a card, and the names have about 60 px of air above and below (about 70 px on the Walima); `concept`, `craft_system`, `fonts.notes` and risk (6).
- S05, `concept`, `craft_system` and risk (6): the formal cards’ star is 300 px and the cartouche starts at y 574 (approved); the poster cards keep the 320 px star. The slip rule (“the star drops to 300 px … the type never shrinks”) is dropped, since the build has taken both steps.
- S05, `concept` and `craft_system`: the Bismillah’s line is y 152–232, its ink y 144–231 (approved).
- S05, `concept`, `craft_system` and `art_source.notes`: both formal cards carry an inlaid divider between the date and the time, a 120 px rule of the 3.2 px wire with the frame’s 20 × 15 px lozenge at its centre (approved); it carries no words.
- S05, `craft_system`: the cartouche carries the vine’s 30 px band and a 3.2 px wire inside its 6 px rule, and the text starts 16 px below that wire; the Nikah’s names fall near y 968–1068 and its date ends near y 1291; the foot is y 1600 on every card.
- S05, `palette.notes`: silver is the inlay only; the names, the titles and the Urdu headlines are in each card’s ink, except the Manjha’s title and Areeba’s name in its brass (7.1:1) (approved).
- S05, `craft_system`: the oxide grain is given as measured, an sd of 1.7–1.85 grey levels against a 12 px blur (3–6% of the ground’s mean), in place of “4%” (approved).
- S05, `fonts.notes`: the poster cards’ titles are Marcellus capitals at 120 px, tracked .1em (approved).
- S05, `concept`: the poster cards set the title and Areeba’s name inside one invitation sentence (“Please join us for the / MANJHA / of our daughter / Areeba”) and print the residence over “Banjara Hills, Hyderabad”.
- S05, `craft_system`: the film-only construction lines are 3 px in the card’s metal, brass on the Manjha and copper on the Dholki; the film block still says silver (for the film pass).
- S05, kept: the patina alternates’ ink #ece8e0 (the slate’s); the Mehndi’s and the Dholki’s event notes (each card prints the same content as one line); the four near-black grounds.
- S05, events[4] (Walima), art director’s ruling on the facts mismatch: the card prints “Zafraan Gardens, Hyderabad” on one line, as the Nikah’s card does, and Shaikpet goes in the WhatsApp message (as ruled for S08’s sangeet). No card change.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### S06 Kanchi Korvai

- S06 Kanchi Korvai, slate as built: the korvai is a 190 px field and a row of 24 stepped temple teeth 60 px deep on an 80 px pitch (four tiers 15 px deep, 70/50/30/10 px tall), with the 2 px gap of body colour between the field and its teeth; with its teeth the band is about a fifth of the width (C2, approved: the slate’s own risk 1); `concept`, `signature_device`, `craft_system`, `palette.notes` and risk (1).
- S06, `craft_system`: the teeth are an exact repeat (24 × 80 = 1920), not seeded ±1 px (approved).
- S06, `craft_system`, `fonts.notes` and risk (5): the column is x 300–1000, 700 px (approved); வரவேற்பு is set at x 292, its ink 679 px at x 301–979.
- S06, `craft_system`, `palette.notes` and `art_source.notes`: the zari pair is #d1aa55 except on the Varaverpu’s mambazham border, where it is woven in vadamalli #5a2350; the muhurtham block and the Kutcheri’s programme are ruled by an unbroken #d1aa55 pair (approved).
- S06, `palette.notes`: the function titles are set flat, arakku on the Mangala Snanam, the zari on the Mehendi and the Kutcheri, mambazham on the Varaverpu (approved).
- S06, `craft_system`: each card breaks its zari at its own picks, Craft.rng(31) on the Muhurtham and 32 to 35 on the function cards.
- S06, `craft_system` and `art_source.notes`: the sheen’s peak is set per silk, 3% on the mustard and 1.4–1.9% on the four darker silks (C10).
- S06, `concept`, `fonts.notes` and `palette.notes`: உ is 64 px in the zari (C9, W4).
- S06, `fonts.notes` and risk (3): the SemiBold’s hairlines and serifs are 2.3–2.6 px at 130 px; the foil’s 0.8 px transparent text-stroke brings them to 3 px or more.
- S06, `events[0].notes`, `concept` and risk (5): the Muhurtham prints “Thirumagal Kalyana Mandapam” over “T. Nagar, Chennai” (C7, W5; approved).
- S06, `concept`: the parentage breaks before the “&”: “son of Sri R. Krishnan / & Smt. K. Kalyani” (C6, W3).
- S06, `fonts.notes`: the Kutcheri and the Varaverpu set the couple at 64 px, “Janani & Aravind” and “Janani with Aravind” (C5, W1).
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### S07 Panetar & Gharchola

- S07 Panetar & Gharchola, slate as built (art director, 7 December; S07-fixes.md C1): the function cards set Nirali & Maulik at 96 px, the film’s floor for names, so the ladder is 120 / 96 / 88 / 44 / 40 px, four on any card (the wedding 120 / 88 / 44 / 40, the function cards 120 / 96 / 44 / 40); `concept` and `fonts.notes`.
- S07, the Pithi’s zari (C3, approved): #7d5a12, 2.42:1 on the turmeric, because #c9a23f is 1.08:1 there and the grid vanished; the other four cards keep #c9a23f. `craft_system` and `palette.notes`.
- S07, the Garba’s mirror discs (C7, approved): flat #cfd3d6 in the 2 px zari rim, 7.81:1 on the indigo, not paper-white; `palette.notes` and `art_source.notes`.
- S07, the Panetar (approved): a 4 px plain-silk selvedge outside the 24 px band, and the tie lattice leaves out partly covered dots (any the panel’s edge would cut or that come within 2 px of it); `craft_system`.
- S07, the ties (C5): the trikunti, chaubundi and satbundi are set four to a cell, each satbundi a centre with six dots 15 px round it, and the ekdali is a 4 × 4 field on a 30 px pitch; `craft_system`.
- S07, the Pithi’s invitation (W1, approved): “Join us before the wedding of” over “Nirali & Maulik”, so the card no longer asks guests to bless the groom at the bride’s home; `concept`.
- S07, the Sneh Milan (W2; C10 with W3): the Trivedi family’s card names its son first, “Maulik & Nirali”, and its invitation ends on a third line, “to celebrate”, after the slate’s two; `concept`, `fonts.notes` and the reception’s notes.
- S07, the groom’s parents (C9): the `concept` breaks the line before the ampersand, “son of Smt. Falguniben / & Shri Kamleshbhai Trivedi”, as the art director ruled for S03; the words are unchanged.
- S07, the Mehndi (C8): the undyed ties are a pale green #dfe6c8 (4.97:1 on the green), not white, beside the turmeric ties #d9921c, dyed by tie; `concept`, `palette.notes` and the Mehndi’s mood.
- S07, the red (build check): `palette.notes` names every line in the Panetar red, the invocation and શુભ લગ્ન, and on the function cards the title and its transliteration.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### S09 Kinkhab Swatchbook

- S09 Kinkhab Swatchbook, slate as built (S09-verify.md V2, approved by the art director): the wedding’s invocation is Eczar at 34 px (ink y 145–178), not 44 px (y 150–200), in `concept` and `fonts.notes`, inside brief §4.3’s 28–36 px for a one-line invocation; the ladder is 104 / 80 / 44 / 34.
- S09, the catalogue voice (approved): EB Garamond at 34 px for the hosts, the invitation, the parents and each function card’s last line, with the time and the place at 44 px and the date in Eczar at 44 px; at 40 px the reception’s date would pass y 1300. `fonts.notes` says so, with people’s names in roman and “son of” and the invitation in italic (C5).
- S09, the groom’s parents (C5): the `concept` sets “son of” over “Smt. Archana & Shri Devendra Tripathi”, as the card does; the words are unchanged.
- S09, the Reception (approved): its names read “Utkarsh & Ishita”, the Tripathi family’s son first (brief §3.0), in `concept` and `fonts.notes`; its invitation adds a line, “at the reception of”, so the English names the function, in `concept` and `events[4].notes`.
- S09, the function cards’ last line: the `concept` now lists it, “Wear yellow” on the Haldi, the dress code on the Sangeet and #IshitaWedsUtkarsh on the Mehendi and the Reception (the slate gives the Mehendi no note).
- S09, the Haldi swatch (C7, approved): `art_source` gives the crop as built, (885,176)-(2325,1616), 1440 px square, shown at 0.417×, inside the slate’s 0.38–0.44× (the old crop gave 0.375×).
- S09, the Sangeet’s mount (C2, approved): `craft_system` says the mount lies square to the board and only the cloth is turned, 1.1°, on it.
- S09, the swatch (approved): `craft_system` says each card’s turn is fixed, 0.8°, −1.0°, 0.6°, 1.1° and −0.7°, not drawn from Craft.rng; the pinking is seeded 79 on the wedding and 80–83 on the function cards, and the valley either side of a corner is half as deep, so each corner is a real tooth (C1).
- S09, old gold (approved): the tapes are left unstitched, so #b48a3c leaves `palette.others` and `palette.notes` says it is not used.
- S09, the wedding swatch’s levels: `art_source` drops “from the crop’s 0.5th and 99.5th percentiles”, which measure 0 and 226 on the master; the levels themselves, black 10, white 225, gamma 1.0, are as built.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### S10 Marine Drive Deco

- S10 Marine Drive Deco, slate as built (art director, 7 December; S10-verify.md V3): the wedding’s request reads “request the honour of your presence / at the marriage of”, as the card has since C12; `concept`.
- S10, the Reception (the art director’s lean, accepted): the families’ request ends on a third line, “to celebrate”, after the slate’s two, and the plate stands over the families’ line and that request; `concept` and the reception’s notes.
- S10, the function cards’ last line (W2): the `concept` now lists it, the dress code on the Haldi and the Sangeet and #ZenobiaWedsNeil on the Reception (the slate gives the Mehendi no dress code).
- S10, the sea line (C1): 3 px, in the terrazzo’s rose #b0736a, across the wall at y 1530 below the text; in brass on the plate’s baseline it read as an underline; `concept`.
- S10, the grooves: 9 px apart edge to edge on a 12 px pitch, 24% darker than the wall (on the night wall, the cream mixed in at 16%), never brass; `craft_system`.
- S10, the terrazzo (C3): grey #9c8f86 and rose #b0736a, with black only in the smallest sieve; `craft_system` and `palette.notes`.
- S10, the Sangeet’s plinth (C2) and the Reception’s white terrazzo: the night plinth mixed halfway to the night plaster (cement #838792; chips #5d5d67, #674f59, #1d2333), and the white terrazzo in #f7f4ee, #9c8f86, #c9c2b8 and black chips, the black up to 16 px; `palette.notes`.
- S10, `palette.others`: adds the rose #b0736a and the rails’ darker brass #6a4419, as design.json lists them.
- S10, the portholes (W1): each glazed with one upright 3 px brass bar and no cross; `craft_system`.
- S10, the plaster float (C9): under 3% on the light walls (the cloud 2.2–2.4% peak to peak) and at 0.4 of that strength on the night wall; `craft_system`.
- S10, the type weights (C10, W2; the art director’s ruling on the Haldi): the dress codes, the Reception’s hosts and the hashtag in Jost; the request, the wedding’s “and” and every function card’s invitation line, the Haldi’s included, in Jost Light; `fonts.notes`.
- S10, Limelight in Canva: the Haldi’s import shows Canva has it, so `fonts.notes` no longer asks to confirm or upload it; it is still outside brief §4.1’s approved list (end report), and Italiana stays the fallback.
- S10, events[1] and events[2] (Haldi, Mehendi), art director’s ruling on the facts mismatch (the lean in ad-rulings S10 V3(b)): venue “Sea Breeze Court”, address “The terrace, Marine Drive, Mumbai” and “The verandah, Marine Drive, Mumbai”, as the cards print them. Same words in the same order; no card change.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### D11 Shagun Thaal

- D11 Shagun Thaal, slate as built (the sixteen slate issues the D11 verification recorded and the departures reported in D11-fixes.md): the chooda is two sets of four ivory and four red bangles, one ring each, lying as stacks that have slid so the silver shows through, each topped by a gold kangan whose edge is cut into the 4 px gota scallops, not concentric rings, which read as plates (`craft_system`, `art_source.notes`). It is the only object of more than four shapes, and `craft_system`, `why_not_ai` and risk (1) say so.
- D11, the kalire: two, one tied to each set’s kangan, not three, which crowded the tray at phone size; each is a gold dome with an ivory band and seven strings of punched beads ending in pipal leaves (`craft_system`, `art_source.notes`).
- D11, the cut, the shadow and the fibre (C3, C9): every piece casts a 2 px shadow at 35% (2.5 px at 30% under the thaal, 1.4 px under the kalire’s beads and leaves, 1 px at 18% under the varq and the chhuhare’s creases) in place of 1.5–2 px at 15%, which did not show; the cuts of the cloth, the chunni and the coconut’s shell add a ±1.4 px drift at 50–90 px wavelengths to the ±0.6 px waver; the thaal carries 2% fibre, not 4%, which read as scratches on the silver (`craft_system`).
- D11, the Roka tray (C6, W3): three chhuhare, the Punjabi Roka’s dried dates, lie beside the coconut, cut from its browns, #714528 with #93613a for the coir and the chhuhare’s creases. The betel leaves are gone, so leaf green #7fa36b leaves `palette.others` and `palette.notes` and the two browns take its place (`concept`, `signature_device`, `craft_system`, `art_source.notes`).
- D11, the type: the Roka’s “&” is Spectral italic at 44 px, as the wedding’s “with” is Spectral italic (C11), so the ladder stays 130 / 96 / 44 / 40 (`concept`, `fonts.notes`); `fonts.notes` gives the wedding’s names line as built, 793 px, in place of “Mehak” and “Sahil” 693 px, which was the two names with one word space (665 px without it).
- D11, the groom’s parents (C10): the `concept` breaks the line before the ampersand, “son of Mrs. Monika / & Mr. Ashwani Bhatia”, as the card does; the words are unchanged.
- D11, the crop: about 62% of each thaal is in frame, not 65% (`concept`, `craft_system`).
- D11, the wedding’s address (art director, 7 December 2026, AD1): “Chhatarpur, New Delhi”, the locality’s own spelling (its Metro station’s), in `events[0].address` and the `concept`, already in the slate; the card and `design.json` follow.
- D11, slate verifier’s coulds (V4–V6): `craft_system` gives the waver as built, from one Craft.rng stream per object seeded from 113 by its name, and less on the smallest pieces; it says the ink filter is used nowhere, now that the betel leaves are gone; and each kaju katli carries a silver varq laid on top, its edge torn, in place of a cut silver-leaf edge.
- D11, kept: the Roka stays filed as `engagement.html` / ENGAGEMENT (art director: the Roka is the Punjabi family’s betrothal), and `design.json` offers its scene for both ROKA and ENGAGEMENT (`site.functions`). The film block’s parallax (0 as built) and bars are left to film production.
- Verified in round 1 (the verifier’s should and coulds V1–V9 are fixed in round 2); the round-2 verifier did not run (the account’s usage limit stopped it), so round 2 was applied after a dry run and check-slate.

### D12 Kasavu & Cross

- D12 Kasavu & Cross, the cross (C3, approved): the cross on its lotus is 110 px tall, not 90, at y 150–260, and the blessing’s line box starts at y 284, in `concept`, `craft_system` and `art_source.notes`; `craft_system` draws it in pen strokes (the shaft and the arms single strokes, its three ends three-lobed loops), not one continuous line, because a budded cross has three free ends. “Single-line” stays: the cross is one 4 px line weight.
- D12, the kasavu (C1, approved): `craft_system` and `palette.notes` give the cloth as #efe8d8 and its shadow side #e6decb woven one thread to two, printing #e9e1cf about 4 L* under the paper; #efe8d8 alone is under 2 L* from it and does not read, so later designs should not take the single tone. Its edge on the card is a turned hem with an edge line, not a 0.5 px shadow, and the wedding card’s head slice is 76 px, not 64, in `concept`, `craft_system` and `art_source.notes`.
- D12, the Manasammatham (C2, approved): sandal #e9d5c3 is the body of its foot cloth under the same kara, not touches behind the title and under the families’ line, in `concept`, `craft_system`, `palette.notes`, `art_source.notes` and its mood. The full-bleed plate the art director also approved is not on the card (C2 removed it), so the slate does not describe one. `palette.notes` adds that the deeper gold #8e6a2e sets its Malayalam title.
- D12, the type (C4, approved): the invitation is in Cormorant Upright and the two house names are Forum at 36 px; “with” sits at 72 px inside the 120 px names line (about 726 px, not 805). `fonts.notes` now has two ladders, 120 / 72 / 40 / 36 on the wedding card and 120 / 96 / 40 on the Manasammatham.
- D12, the grid (C5): `craft_system` gives the spacing as built, set by eye: the wedding card’s names from y 786 and its date to y 1297, the Manasammatham’s names at y 942–1048 and its date to y 1244. The divider sits optically midway between the line above it and the date (about 53 and 56 px clear on the wedding card, 86 and 88 on the Manasammatham), not 16 px. The approved “names box from y 771 on a 13 px module” is not what the cards do, since C5 moved the names to y 786.
- D12, kept: thirteen lines on the wedding card, the 3 px divider and kara lines, the “&” at the line ends, the venues as samples, the risks and the window-light idea. The film block (84 bpm, the bars, the film paper and gold) is left to film production.
- Not verified: the writer’s patch file is complete (20 edits), but its report and the verifier did not run (an API overload, then the account’s usage limit). Applied after a dry run and check-slate.

### D13 Paithani Shot Silk

- D13 Paithani Shot Silk, slate as built (the slate issues in D13-design.md and D13-fixes.md): the wedding card is eleven lines, not twelve, in `concept` and risk (5); the slate's own list always had eleven.
- D13, the type: the names are Yeseva One at 108 px on one line (845 px), the italic lines 36 px and every date, time, venue and address line 44 px (C5, C6), so the ladder in `concept` and `fonts.notes` is 108 / 80 / 44 / 36. With "and" the names still overflow the 936 px column.
- D13, the event word: `fonts.notes` now says "Sakharpuda" is set in Yeseva One, zari, inside its 36 px italic line (C7).
- D13, the groom's parents: the `concept` now breaks the line before the ampersand, "son of Sau. Manisha / & Shri. Shrikant Patwardhan" (C8); the words are unchanged.
- D13, the Sakharpuda's venue: the `concept` now gives the two built lines, "Swanand Mangal Karyalaya / Karve Road, Pune"; the venue and address facts are unchanged.
- D13, the threads: parrot green #4c9a3c is gone from `palette.others`, `palette.notes` and `craft_system`; the creeper, its leaves and the peacock's wing and train are woven in each card's own warp silk, #24502f or #5c1f45 (C3, C4).
- D13, the hand: `craft_system` and `why_not_ai` no longer ask for weaving faults or an uneven narali edge (C1, a must, A5). The hand shows only in the zari's strength from pick to pick (55–100% over deep zari #cf9f45) and the weft's slubs; the three peacocks are one naksha woven three times.
- D13, the column: `craft_system` and risk (5) start the wedding column at y 203 (C15). Risk (5) now gives the built settings, Latin at line-height 1.3 and the names at 1.1, with 86 and 82 px of air round 80 px of name ink, and the measured ink: names y 666–745, date to y 1030, venue to y 1144.
- D13, kept: "request the honour of your presence" (35 characters, the slate's wording); the Canva note on Yeseva One (still unconfirmed); the mood's "the muhurt time is the main detail" (the muhurt arrives last). The film block's tempo (84 bpm, per the AD log), length, push-free fade and the Devanagari fade-in go to the film pass.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### D14 Kalam & Madder

- D14 Kalam & Madder, slate as built (the art director's ruling on D14-verify's slate record): the wedding card shows the whole tree, the flowering crown at its head and the mound and trunk at its foot, either side of the madder panel; `concept`, `signature_device`, `craft_system`, `art_source` and the wedding's mood now say so, and the mound runs off the foot of both cards (C1).
- D14, the corners: crossed, not knotted (C3, approved). `craft_system` rules the outer line one side at a time, each side running 6–9 px past its corner and the next starting 6–9 px before it, and turns the inner line on a 3.5 px radius; the ornament vocabulary and `art_source.notes` say "crossed corners".
- D14, the wobble: about ±1.1 px over 260–430 px, ±0.4 px over 88–140 px and ±0.2 px over 34–54 px, most of it a drift both lines share (C4, approved); the slate's ±0.5 px was below what the eye sees at 1080 px.
- D14, the wedding grid as built (C2, approved; D14-design §4.2 and §4.8): 108 px margins with every frame on x 108–972; the panel y 391–1455, its rule at y 391–405 and 48 px from the rule to the first and last ink; 36–43 px from ink to ink above each group; the names' ink at y 887–1076 and the date's ending at y 1282. Risk (7) gives the crown's 343 px and drops its estimate for looser settings, which was worked from the old 8 px gaps.
- D14, "with": IM Fell French Canon italic at 88 px on Phanindra's baseline (C7, approved), so "with Phanindra" is 680 px, in `concept` and `fonts.notes`.
- D14, the Nischitartham's venue: `concept` gives it as the card prints it, "Krishnaveni Function Hall" over "Benz Circle, Vijayawada" (approved); the event's venue and address are unchanged.
- D14, the cotton: `palette.notes` no longer says #e3c9a0 is sampled from the palampore; the photograph's ground is #ddae7d at the crown and #ddac78 at the mound, and the crops are levelled per channel onto #e3c9a0 (D14-design §4.1).
- D14, the crops (`art_source`): the crown (500,564)-(2410,1410) and the mound (500,2402)-(2410,3500), both at 0.44× (846 px wide at x 117–963, under the inner line); about 840 × 343 of the crown shows, and of the mound about 840 × 483 on the Nischitartham and 840 × 417 on the wedding card (D14-design §4.3).
- D14, kept as slate: the thirteen-line wedding card and the 110 / 88 / 44 / 40 ladder (P19, P11 and P16 stay known departures from the brief); no honorifics on the Subhalekha and no groom's family on the Nischitartham (culture review; no ruling, facts unchanged). The film items (the designer's bars, close_full, the film's paper) go to film production.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### D15 Two Scripts

- D15 Two Scripts, slate as built (the art director's ruling on D15-verify's slate record): the names are 132 px on both cards, so the pair has two ladders, the wedding 132 / 120 / 40 px (and 44 px with the opt-in உ) and the Nischayathartham 132 / 110 / 44 / 40 px; `concept` and `fonts.notes` say so, and the stacked names would be about 1236 px on one line.
- D15, the grid: 90 px margins and a 900 px measure (x 90–990), so the colophon's columns are x 90–516 and x 564–990, 426 px each; the Malayalam word's advance is about 901 px and its ink, about 892 px, fills the measure (`concept`, `craft_system`, `fonts.notes`, risks 1 and 5).
- D15, the rules (C1 and C3): 3 px terracotta rules on sixth baselines at the head and the foot only. Each specimen word stands on a rule under a top line 96 px above it (y 240 and 336, and on the wedding 432 and 528), one rule closes the wedding under the colophon (y 1728), and the Nischayathartham's welcome is set between two (y 1632 and 1728). `concept`, `craft_system`, `art_source.notes` and risk 3 no longer say a rule every 48 px.
- D15, the registration targets: centred at (54, 96), (1026, 96), (54, 1824) and (1026, 1824), 36 px outside the 900 × 1656 type area, and printed by both plates, the pine copy 1 px left of and above the terracotta (C7; `craft_system`, `palette.notes`).
- D15, the tints: sage #9bb5a9 and blush #e8b49a were tested as tints for ruled bands and are not on the cards. `palette.others` drops sage, which nothing uses, and keeps blush, the website's photo-placeholder colour (accent2).
- D15, kept as slate: the two honorific systems and the Nischayathartham without the groom's parents (already kept as built after review); உ as the wedding card's opt-in only, at the head of the specimen column; நிச்சயதார்த்தம் at 110 px (2.75:1 to the details, a known departure from P11). The film items (the poster's specimen words, the plate shown twice going into the close, the scripts fading in under E27, and design.json's bars, paper and gold) go to film production.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### D16 Postmark Edition

- D16 Postmark Edition, slate as built (the eleven slate issues in D16-design.md and the departures in D16-fixes.md, rounds 1 and 2): the wedding card’s sheetlet is one se-tenant strip, 936 × 354 px at x 72–1008, y 110–464, of four 220 × 340 px stamps that share one row of holes between neighbours, its outer edge torn through its holes and each frame 18 px inside the paper (`concept`, `craft_system`). The perforation pitch is about 22 px, cut per side so a true hole falls at every corner: 21.27 × 22.13 px on the strip, 21.84 × 21.83 px on the save-the-date.
- D16, the column: both cards range left at x 80, flush with the notch line (x 79) of the strip and of the stamp, and the killer bars start there too (`concept`, `craft_system`); this replaces S9’s x 72.
- D16, the type: four sizes a card, 120 / 60 / 40 / 36 px on the wedding card and 120 / 100 / 60 / 40 px on the save-the-date (V1). The stamp labels and the cancel’s JAISALMER and 2028 are Outfit SemiBold 36 px on the wedding card, the cancel in the ring’s ink; the weekend line is Regular; the wedding date is Gloock 60 px; the save-the-date’s “5 February 2028” is Gloock 120 px and its cancel 40 px (`concept`, `craft_system`, `fonts.notes`, risk (4)).
- D16, the postmark: the ring is 276 px across (the outer 4 px ring on a 272 px circle, the inner 3 px ring on a 248 px circle, about 8 px of paper between them); JAISALMER’s corners are about 25 px clear of the inner ring on the wedding card and 14 px on the save-the-date; the starved ink is a seeded speckle of voids, not Craft.dots (`concept`, `craft_system`).
- D16, the engraving: the save-the-date’s picture is 456 × 565 px, its 10 px hatching on the dunes’ slip faces swelling from 3 to 6 px, with no cross-hatching (`craft_system`, `why_not_ai`). The 10 px rule now names the line work, which keeps it; the small vignettes’ twig ends, merlons and tassels (flat tints) run finer (`craft_system`, found at this pass).
- D16, the save-the-date: the stamp is 546 × 655 px at x 72–618, y 144–799, the names at y 869–969 and “Saturday” over “5 February 2028” at y 1088–1287; the gum shadow on the stone is 1.5 px (`concept`, `craft_system`, risk (2)).
- D16, the wedding column as built: the weekend line from y 492, the bars at y 556–609, the names at y 1042–1162 with 87 px clear round their ink, the date ending at y 1298 and the time and venue as a footer at y 1420–1580 (`concept`, `craft_system`); the estimate for usual settings is dropped.
- D16, kept: the two lines over 34 characters (the slate’s wording); the fort’s bastions (three since C4); 16 px round the bars (17 and 16 px measured); the hosts’ “and” in Outfit; the Canva note; a Muslim couple’s camel (an art-director question for other versions). The tempo (84 bpm, AD1), the treatment’s “never move” and frame 0’s empty ring (E12, E2) and the unbuilt postmark strike go to the film pass.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### D17 Two Inks

- D17 Two Inks, slate as built (D17-verify accepts the finisher’s departures from the craft text; ad-rulings D17: 9 slate issues): the wedding pair sits 20 px higher, the vermilion 640 px at (436, 700) and the indigo 540 px at (694, 780), discs y 380–1050 (`concept`, `craft_system`); the lens date is on x 580, ink y 634–925; the names’ ink is y 1134–1216; the venue ends at y 1689 at Latin line-height 1.2.
- D17, the grain: `craft_system` drops “a 3% stipple (Craft.dots)” (Craft.dots is the bead-frame helper) for TI.riso’s pinholes, about 0.05–0.14% of each solid and none beside the knocked-out type.
- D17, the parents’ columns (C10): flush right to x 492 and flush left from x 588, a 96 px gutter centred on x 540, not x 72–528 and x 552–1008.
- D17, type (C8, C9): शुभ विवाह Bold and “Wedding” SemiBold in the lockup (about 469 px); the names Medium on the wedding (770 px) and SemiBold on the save-the-date (792 px); the lens words’ ink 173, 194 and 88 px; each middle dot on the wedding card has a 0.18em right margin, since Anek sets U+00B7 with no advance (`fonts.notes`).
- D17, kept as slate: the 200 / 120 / 56 / 44 ladder (C5’s 40 px tier), the disc sizes (C6 option b) and “invite you to their wedding” (C11). The film items (design.json’s bars and paper, the fade’s zoom, the disc slide’s wording) go to film production.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### D18 Godhuli Bela

- D18 Godhuli Bela, slate as built (D18-fixes rounds 1–3 and AD, accepted by D18-verify; ad-rulings D18: 22 slate issues): the herd frieze is x 1000–2840, y 2079–2824 of the master, 1840 × 745 px shown 1080 × 437 px, its foot the pond band’s edge traced per column (y 2805–2823) with the rosettes the band cuts masked out whole; both cards place it from y 1505, bleeding 22 px, so the save-the-date’s centre-low y 1330–1756 is gone (craft C1) (`concept`, `art_source`).
- D18, the border (craft C7): the vine strip starts at y 285, below the upper gold rule (whose rule-length gold ends at y 279), and ends on the lower rule’s traced edge (y 487–499), so the vine runs off the card’s top and the band ends at y 87 (`concept`, `craft_system`, `art_source`).
- D18, type and colour (craft C2, C3, C5): four sizes per card, 120 / 88 / 56 / 40 on the wedding (the date at 56 px; the invocation and time lines at 40 px) and 120 / 88 / 44 / 40 on the save-the-date (“Save the Date” at 44 px); शुभ विवाह in Medium (331 px), शुभ विवाह की तिथि 604 px; godhuli ochre #cfa871 (6.44:1); the concept’s line positions are the measured ink (`concept`, `fonts.notes`, `palette`).
- D18, Vesper Libre’s figures: 86–91% of the cap height and no lnum; 3, 4, 5, 7 and 9 dip 1–2 px at 40 px, 2–3 px at 56 px and 3–4 px at 88 px (`fonts.notes`).
- D18, kept as slate: the levels move and its #262324 anchor, the hornless silver cow, the 3 px rule, the x 1000–2840 window (C9), Vesper Libre for the dates (C2’s and C6’s Gilda options), and the culture review’s verdicts on risks (3), (4) and (7) and the invocation. The film items (`order: []`, design.json’s bars and paper, E27’s fade for the Devanagari, the evening light) go to film production.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### D19 Calendar Leaf

- D19 Calendar Leaf, slate as built (D19-verify.md V4, approved by the art director): the small print ends by y 1700, not 1680, the venue’s ink ending at 1695 (`concept`, `events[0].notes`); the stubs and staples fill y 250–580, with the chipboard above y 250 (`concept`, `craft_system`); each staple has two 3 × 5 px leg bites in #5e5d5a instead of a 2 px shadow along its lower edge (`craft_system`, `palette.notes`); one stub ends in a rip and another in a tongue that drops to about y 594, the two with a lighter fibre margin of 2.75 px instead of a 0.5 px fringe (`craft_system`); “Save the date” is Hind SemiBold at 64 px, with the city and “Invitation to follow” at 40 px in Regular (`concept`, `fonts.notes`); the weekday’s joint is • (U+2022), not · (U+00B7) (`concept`), and the time line keeps its ·.
- D19, the date unit as built (D19-design.md §5): the band is y 596–676, the weekday’s ink y 693–752, the numeral’s y 774–1146 and the names’ y 1182–1279; the numeral’s 358 px is its advance, with 326 px of ink (`concept`, `craft_system`, `fonts.notes`). The band’s blue starts 4 px above y 600, so `craft_system` and risk (5) keep the month, not the band, inside y 600–1300.
- D19, the print as built: the perforation’s slots are 6 × 3 px (6 px along the line, 3 px across), and the red plate’s fixed pixel is a CSS translate(1px, 1px) on the red type, since Craft.misregister wraps SVG (`craft_system`). `palette.others` and `palette.notes` add the stubs’ tones #dcd6c8, #e4dfd4, #e9e5db and #eeebe3, the under-sheets #e4e1d8 and #dbd8ce and the fibre white #fcfbf7, all art only.
- D19, kept as slate: 13 June 2027 (risk 6, kept by the art director); the 3 px staple crown (C6’s 4 px declined); the names directly under the numeral, against P16. The save-the-date’s order and the Canva font check were already true. The film items (the numeral’s re-rise and the line-by-line wording on the current engine, design.json’s bars, paper and gold) go to film production.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.

### D20 Goan Azulejo

- D20 Goan Azulejo, slate as built: the cross tile is painted in the two washes alone, with no line (the verifier’s V1 took the painter’s line off it: along a straight bar it read as shading, a 3-D cross), and the plinth is a plaster coping at y 1700–1710 over laterite #a0533a to y 1920 (`craft_system`).
- D20, palette: the save-the-date’s ground is the lime wall #f1efe9, as on the wedding card, not the glaze #f4f3ee, which is the 3 × 3 panel’s and joins `palette.others` (`palette.per_function`); “Save the date” and the save-the-date’s “8” are cobalt #2051a3 with the blessing, and every other word is the line ink #1b2d5a (`palette.notes`).
- D20, kept as slate: the 37-character request line (the slate’s wording, accepted by slate-verify and the culture review). The art director’s rulings and S1 were already in the slate (the 3 × 3 panel, “Save the date” first, the two ladders, the 140 px names, the 56 px date, “son of” over the groom’s parents, the mood and the panel’s glaze). The film items (design.json’s bars, paper and gold; the one-card main film rebuilt in each scene; the 16.3 s cut; the cut’s frame 0 without “Save the date”; the morning light, an idea) go to film production.
- Not verified: the slate verifier did not run (the account’s usage limit stopped it). Applied after a dry run and check-slate; the art director read the facts mismatches.
