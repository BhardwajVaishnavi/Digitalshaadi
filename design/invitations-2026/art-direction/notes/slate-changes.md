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
