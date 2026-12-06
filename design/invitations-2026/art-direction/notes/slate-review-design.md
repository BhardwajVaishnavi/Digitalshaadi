# Slate review: design

The design critic's review of the art director's slate, 6 December 2026.

**Read:** `art-direction/slate.json` (S02–S10, D11–D20), `SLATE.md`, `selection.md` and the cd-a and cd-b proposals, against `SLATE-SPEC.md`, `research/brief.md` §2 (A1–A25, P1–P25) and §4, `studio/STUDIO.md` and `PRODUCTION.md`. The slate itself was not edited.

**How it was checked**

- **Widths:** measured in Chromium (Playwright) with the live Google Fonts, at the slate's sizes, weights and axes. All widths are in px on the 1080 canvas.
- **Contrast:** the WCAG 2.x ratio.
- **Moon ages:** taken from the mean synodic month (29.53 days from the new moon of 6 January 2000, 18:14 UTC). They are good to about half a day.
- **Museum crops:** cut from the local catalogue files and looked at full size. D14's hue share was measured with sharp, counting pixels with saturation above 0.12.
- **Type sizes:** counted per wedding card from `fonts.notes` and the concept's description of the card.
- **Checker:** `tools/check-slate.cjs` passes.

## Summary

**Concept is the slate's strength.** It has nineteen designs, each built on a named craft or object. None repeats S01's jharokha, and none uses Pinyon Script or Cormorant.

**The type system is the weakness.** Eleven wedding cards use five to eight sizes (A20). On nine of them, the names are not the largest thing on the card. These are the two collection-wide musts, and most of the per-design type fixes follow from them.

**The specs themselves write in eight AI tells:**

- S02's highlighted ghungroo (A2)
- S03's perturbed mirror (A5)
- S05's Nikah and Walima, which are one picture (A24)
- S08's five-motif grove (A10)
- D11's ink filter on geometry (A8)
- D14's one-hue beige (A1, A4)
- D16's mixed date formats (A16)
- D17's discs, which read as the Mastercard mark

**There are four factual errors:**

- In S10 and D19, a parent's name in the concept text disagrees with `people`.
- D16 draws a crescent on a night when the moon is gibbous.
- D12's museum piece is not a kasavu.

**Across the collection, the same choices repeat:**

- navy for every night
- eight high-contrast roman name sets, and no script
- eight textiles
- seventeen centred layouts
- nineteen films that are one film

## What holds

- **No design repeats S01:** no jharokha, no Pinyon Script and no Cormorant anywhere.
- **Dates and contrast are sound.** Every weekday matches its date. The paper-and-ink pairs are high: the lowest, S03's Gaye Holud, is 7.1:1. The low accents are fenced off for display or inlay only: D17's vermilion at 3.65:1 and S05's copper at 4.3:1.
- **The S04, S09 and D18 crops are clean.** They sit inside the cloth and show no figures; D18's herders fall outside x 1000–2840.
- **S08's moon is right:** the full moon over the Sangeet matches 22 April 2027 (about 98% lit).
- **The Indian-script faces shape correctly at size:** Galada, Ramaraja, Anek Devanagari, Vesper Libre, Arima, Yatra One and Hind.

## Must (15)

### M1 · collection · fonts.notes: more than four sizes a card

**Problem.** Eleven wedding cards specify more than four sizes. A20 fails this, and STUDIO says "Three or four sizes per card, no more".

| Design | Sizes (px) |
|---|---|
| S03 | 150 / 120 / 44 / 40 / 36 |
| S05 | 100 / 52 / 40 / 36 / 34 |
| S07 | 130 / 104 / 48 / 44 / 40 / 36 |
| S08 | 150 / 130 / 70 / 48 / 44 / 40 / 36 |
| S09 | 110 / 100 / 48 / 46 / 40 / 38 / 36 |
| S10 | 110 / 96 / 48 / 40 / 36 |
| D11 | 160 / 110 / 44 / 40 / 36 / 34 |
| D14 | 140 / 96 / 44 / 40 / 36 / 34 |
| D16 | 120 / 64 / 56 / 40 / 36 |
| D17 | 200 / 100 / 80 / 60 / 52 / 44 / 40 / 36 |
| D19 | 515 / 96 / 64 / 56 / 40 / 36 |

Several more cards are at the limit or over it:

- S04 (96/56/40/36/34) and S06 (130/56/48/40/36) reach five sizes with the lone ੴ or உ.
- D15 reaches five if its Malayalam word is sized to the Tamil word's x-height.
- Most function cards and companions add a fifth size.

The usual extras are a 34–38 px tier for hosts and requests, and a 46–56 px tier for the date.

**Fix.** Write one ladder of at most four sizes into each design's `fonts.notes`, and hold every card to it:

- names
- one display size
- Indian-script text at 44
- Latin text at 40

Separate the roles within a size by other means:

- Hosts, requests and labels go up to 40, set in italic, small caps or a lighter weight.
- The date goes to 40 or 44, set in the display face or a heavier weight.
- A lone ੴ or உ takes the display or the Indian-script size.

These ladders fit the hero fixes in M2:

| Design | Ladder (px) | Notes |
|---|---|---|
| S03 | 130 / 100 / 44 / 40 | |
| S04 | 96 / 56 / 40 | |
| S05 | 100 / 52 / 40 | Every Urdu line at 52. |
| S06 | 130 / 48 / 40 | |
| S07 | 120 / 88 / 44 / 40 | |
| S08 | 140 / 96 / 44 / 40 | Move the invocation out of Rozha One into Tiro Devanagari Sanskrit at 44. Its Latin replaces Libre Caslon Text, so the card stays at three families. |
| S09 | 104 / 80 / 44 / 40 | |
| S10 | 140 / 80 / 40 | |
| D11 | 130 / 96 / 44 / 40 | |
| D14 | 110 / 88 / 44 / 40 | |
| D15 | 120 / 110 / 40 / 32 | Both specimen words at one size; the names stacked at 110. |
| D16 | 120 / 60 / 40 | |
| D17 | 200 / 120 / 56 / 44 | |
| D19 | 460 / 120 / 64 / 40 | |

### M2 · collection · fonts.notes and concept: the names are not the hero

**Problem.** STUDIO's first typography rule is that the names are the hero. On nine wedding cards, something else is as large or larger.

| Design | What competes with the names |
|---|---|
| S03 | Galada at 150 over names at 120 |
| S07 | Shrikhand at 130 over names at 104 |
| S08 | Rozha One at 150 over names at 130 |
| S09 | Eczar at 110 over names at 100 |
| D11 | Yatra One at 160 over names at 110 |
| D14 | Ramaraja at 140 over names at 96 |
| D13 | Headline and names equal, at 120 |
| D18 | Headline and names equal, at 120 |
| S10 | The plate “The Wedding” (Limelight 96, 665 px wide, on a band) outweighs “Zenobia / & Neil” (110 px, 481 px wide). |

Three of these also overflow their measures as written:

- D13's “Ketaki & Omkar” is 944 px in a 936 px column.
- D14's “Bhavya with Phanindra” is 963 px in an 864 px panel.
- S07's names are about 670 px, with the flower and gaps, in a 672 px field (x 204–876).

**Fix.** Make the names at least 1.25 times the headline on every wedding card. Widths are measured.

| Design | Names | Headline | Other changes |
|---|---|---|---|
| S03 | 130 (“Anirban” 402 px) | Galada 100 (344 px) | Lower the slate's own 120 px floor for Galada. |
| S07 | Stacked at 120 (“Nirali” 279 px over “& Maulik” 440 px) | શુભ લગ્ન at 88 (352 px) | |
| S08 | 140 (Vrinda 341 px, Keshav 373 px) | शुभ विवाह at 96 (363 px) | |
| S09 | 104 on one line (791 px) | शुभ विवाह at 80 (331 px) | |
| D11 | 130 (693 px plus “with”) | शुभ विवाह at 96 | |
| D13 | 104 with an ampersand (818 px) | शुभविवाह at 80 | Hosts at 40. With “and”, the names are 943 px and still overflow. |
| D14 | Stacked “Bhavya” over “with Phanindra” at 110 (345 and 735 px) | శుభలేఖ at 88 (236 px) | Check that the date still ends above y 1300. |
| D18 | 120 (822 px) | शुभ विवाह at 88 (319 px) | Invocation and date at 44; request at 40. |
| S10 | Stacked at 140 (613 and 426 px) | Plate at 80 (554 px) | |

D15 leads with its specimen words on purpose, and D17 and D19 with the date; see their own findings.

### M3 · D17 · signature_device: the discs read as the Mastercard mark

**Problem.** The wedding card has two equal 620 px discs side by side on one horizontal axis, at (410, 780) and (670, 780): a red one and a dark one, with a third colour in the lens. That is the structure of the Mastercard mark. The save-the-date repeats it with two equal 520 px discs that only just overlap. A client will see a card logo, or a Venn diagram, before they see two families.

**Fix.**

- Make the discs unequal and off-axis: vermilion at 640 px and indigo at 540 px, with their centres about 60–100 px apart vertically, overlapping by about a third of the smaller diameter.
- Re-fit the date in the new lens at wdth 100. At 56 px, “Saturday” is 213 px and “November” 242 px. Check that every line clears the lens edge by 24 px.
- On the save-the-date, use the same unequal pair, smaller, overlapping by at least 30% of a diameter rather than a 140 px sliver.

### M4 · D14 · palette: one warm hue (A1, A4)

**Problem.** The wedding card is one warm hue:

- the cotton ground #e3c9a0 (h37 s54 l76), a near-twin of A4's AI haldi wash #E9CB9B
- the cream panel #f3e8d2 (h40)
- ochre #c9963f and brown #6b4a2b (h31–37)
- a palampore crop whose own ground is the same beige

The slate's own target cannot be met. It asks for 12% of the card's pixels outside hue 20–60°, from “the palampore's reds, blues and greens”. Measured on the crown crop:

- 10% of saturated pixels fall outside hue 20–60°, all of them red.
- 0% are blue or green.

The crop is about a fifth of the card, so it adds about 2%, and the madder rules add a few per cent more.

**Fix.** Give the card one flat field of an unrelated ink:

- Make the wedding text panel madder #93362a with cream type #f3e8d2 (6.17:1), inside the double kalam rule. Where the rule frames the madder, turn its channel to ochre #c9963f.
- Make the Nischitartham panel indigo #2d3b5a with cream type (9.17:1).
- Re-measure the share of pixels outside hue 20–60° on the rendered card, and aim for 25% or more.

### M5 · S05 · concept and cards: the Nikah and the Walima are one picture (A24)

**Problem.** The slate says “The other cards keep the star and the cartouche and change only the inlay metal and the patina.”

- The Nikah (silver wire on #1e1d21) and the Walima (silver with pearl #e8e4da on #26242a) are both formal, and both open with the typed Bismillah. Their grounds differ by 1.09:1 and their accents are both pale grey. That is the same picture with the title changed.
- The Manjha (brass on #1e1d21) and the Dholki (copper on #231e1d, 1.02:1 apart) are nearly as close.

**Fix.** Vary the Bidri technique as well as the metal, so each card changes a deliberate variable:

| Card | Treatment |
|---|---|
| Nikah | Silver tarkashi (wire), as now. |
| Walima | The same star as a solid silver sheet (teh-nishan), with the interlace cut back to the black: a negative of the Nikah. |
| Manjha | Brass wire. |
| Dholki | A copper-sheet star. |
| Mehndi | Silver wire on the green patina. |

Keep every word off the silver sheet: pearl type on silver is 1.27:1.

### M6 · S08 · concept: five motif types in the grove (A10)

**Problem.** Every card is “a garden of Braj cut from it (kadamb, marigold, creepers, lotus, a pond)”. That is five motif types on the wedding card, over A10's limit of three, and the function cards add marigold bushes, parrots, a moon or diyas on top of it.

**Fix.** Fix the grove at two motifs, kadamb and creeper, cut once for the whole suite. Give each card one cut object of its own:

| Card | Cut object |
|---|---|
| Wedding | Lotus pond |
| Haldi | Marigold bushes |
| Mehendi | Two parrots |
| Sangeet | Moon |
| Pritibhoj | Row of diyas |

That makes three motif types a card (see also the S08 build note).

### M7 · S03 · craft_system: a perturbed mirror (A5)

**Problem.** The prajapati “is laid out on a polar grid, mirrored, then perturbed 1–2% per wing so the halves differ”. A5 fails “a ‘mirrored’ composition [that] differs left to right”. A 1–2% warp of a mirrored half is 3–6 px on a 300 px butterfly. That is the near-symmetry of generated ornament. An alpana painter's hand shows in the stroke, not in geometric drift.

**Fix.** Mirror the construction exactly. Let the hand show where alpana shows it: in each stroke's own seeded taper, pool and lift point, using the 9–14 px width variation, 30 px taper and 1.4× pool the slate already specifies, drawn stroke by stroke on both wings. Apply no geometric perturbation.

### M8 · D11 · craft_system: the ink filter on geometry (A8)

**Problem.** The slate says “Every object is built from 2–4 flat paper shapes … each shape's edge given Craft's organic filter at 0.8”. That puts the ink filter on the rings, the thaal rim, the coin and the diamonds. A8 fails this and STUDIO forbids it: on geometry, the filter renders as 1 px stair-steps.

**Fix.** Draw the scissor waver into the paths instead:

- Move each point by ±0.6 px along the normal, from `Craft.rng(seed)`, at intervals of 8–12 px.
- Keep the circles as paths, so the rim reads as cut rather than filtered.
- Use the ink filter only on leaves and petals, if at all.

### M9 · S02 · craft_system: a specular highlight on brass (A2)

**Problem.** “the ghungroo are brass #b8913a domes 26 px across with a 1 px slit and one 2 px highlight”. That is a specular highlight on gold, which A2 fails. On 26 px bells, it is the clip-art sign for a bell.

**Fix.** Use two flat brass tones and no highlight: the dome in #b8913a with a darker #8a6a2a crescent along its lower edge, plus the 1 px slit.

### M10 · D12 · art_source and concept: the museum piece is not a kasavu

**Problem.** The design is called “Kasavu & Cross”, but met:86139 is not a kasavu.

- The crop (84,990)-(2016,1457) shows two lozenge-patterned zari bands, with eight gold tree butas between them and stripes below. That is a Banaras-style border.
- A kasavu is an off-white cloth with a plain gold kara. A Kerala family would not take this border for their kasavu, and “never called one” does not help when the title calls it one.
- The crop also catches a corner fragment of the next spray at its top right, and the right selvedge slants across the edge.

**Fix.** Draw the kasavu:

- a flat zari band in #b8913a, 44 px tall, with 4% grain
- two 3 px zari lines, 8 px outside it
- on an off-white cloth field with a faint weave
- at the foot of the card, and as a 64 px slice at the head
- no motifs in the band

Drop met:86139. The museum designs then number four (S04, S09, D14, D18), which still meets the minimum.

### M11 · D16 · events and concept: mixed date formats (A16)

**Problem.** The wedding card prints “Saturday, 5 February 2028”, and its four stamp labels read “Thu 3 Feb”, “Fri 4 Feb”, “Sat 5 Feb” and “Sun 6 Feb”. That is two date formats on one card, which A16 fails. The slate limits the postmark to the city and the year for exactly this reason (“so the card never mixes date formats”), then mixes them on the stamps.

**Fix.**

- Label each stamp with its function only: Mehendi, Sangeet, Wedding, Brunch.
- Under the sheetlet, give the weekend as one line in the card's own format: “Thursday 3 to Sunday 6 February 2028”.
- Put each function's day in the WhatsApp message.

### M12 · D16 · concept: a crescent on a gibbous night

**Problem.** The Sangeet stamp draws “fort bastions under a crescent moon” for Friday 4 February 2028. That evening the moon is about 8.8 days old and about 64% lit: a waxing gibbous, not a crescent. The S01 culture review (W1, must) took the same kind of decorative moon out of the pilot.

**Fix.** Draw a gibbous moon about two-thirds lit, lit on the side facing the sunset (west). Or leave the sky to stars, with no moon.

### M13 · S10 · concept: wrong parent's name

**Problem.** The concept prints “Mrs. Kavita & Mr. Haresh Advani”, but `people.groom_parents` is “Mrs. Jyoti & Mr. Haresh Advani”. Kavita is the mother of S02's bride.

**Fix.** Change the concept's line to “Mrs. Jyoti & Mr. Haresh Advani”.

### M14 · D19 · concept: wrong parent's name

**Problem.** The concept prints “Smt. Mamta & Shri Ramesh Dubey”, but `people.groom_parents` is “Smt. Mamta & Shri Satish Dubey”.

**Fix.** Change the concept's line to “Smt. Mamta & Shri Satish Dubey”.

### M15 · S02 · fonts.notes: Rozha One under its 70 px floor

**Problem.** ॥ श्री गणेशाय नमः ॥ is set in Rozha One at 64 px, and risk 5 says to “hold the invocation at 64 px”. This breaks the brief twice:

- §4.1 approves Rozha One as a display face at 70 px and up only.
- §4.3 sets a one-line invocation at 28–36 px.

So the invocation is under the face's floor and also about twice the size an invocation should be.

**Fix.** Set the invocation in Tiro Devanagari Sanskrit at 44 px (`lang sa`). That makes a third family, within the limit of three. Keep Rozha One for the 150 px function titles only.

## Should, collection (10)

### S1 · collection · film: nineteen films that are one film

**Problem.** Across the nineteen treatments:

- 18 say the art is “complete at frame 0 and never moves”.
- 12 “ink in” the text.
- 9 draw a divider outward: S02, S04, S07, S10, D12, D13, D14, D16 and D17.
- 14 use fade.
- Every engine item is deferred as a “Central decision, not for the designer”, and S09 and D15 have none.

Side by side on the site, they read as one template in nineteen skins.

**Fix.** Commit five engine items now, each drawn from the design's own material:

- **S03:** the alpana drawing itself at an uneven hand speed.
- **S04:** the bagh diamond stitching itself row by row.
- **S05:** the construction lines fading as the silver settles.
- **S08:** a raking light moving the shadows of the cut edges.
- **D17:** the two discs sliding in and stopping in register.

Keep “divider draws outward” on four films at most (D12, D14, D16 and D17), and drop it from S02, S04, S07, S10 and D13.

### S2 · collection · palette: navy for every night, and S02 copies the pilot's colour script

**Problem.** Navy is the default ground for night. It is used by:

- the weddings of S04 (#29324a), D16 (#1e2b42) and D18 (#1b1f2d)
- the Sangeets of S01 (#1a1f3c), S02 (#1f2a44), S04 (#1b1e2b) and S10 (#1d2a48)
- S09's Haldi board (#24324f)

S02's Sangeet and Reception (#1f2a44 and #5a1b2b) also repeat the pilot's navy Sangeet and maroon Reception (#1a1f3c and #43101d).

Deep red repeats too: three weddings are deep red (S03 #8b2a1e, S06 #7a1b25, D11 #8e1b2c), and with the pilot's sindoor that makes four.

**Fix.**

| Card | New ground | Contrast |
|---|---|---|
| S02 Sangeet | Teal #12454b, with ivory #f3e9d6 | 8.81:1. Brass on teal is 3.61:1, so ornament only. |
| S02 Reception | Bottle green #1f3b2c, with champagne #f1e3c8 | 9.63:1. Brass is 4.16:1. |
| D16 wedding | Desert-dusk violet #2e2440, with ink #f3ebdd | 12.30:1. The vermilion frames are 2.90:1 there, against 2.83:1 on the navy. |

Keep the navies that a concept names: S04's surmai, D18's pichhwai indigo and S10's Marine Drive night. Add no more red wedding grounds.

### S3 · collection · fonts: eight high-contrast roman name sets, and no script

**Problem.** Eight designs set the names in a high-contrast roman:

- S02 and S06: Bodoni Moda
- D11: DM Serif Display
- D12 and D18: Gilda Display
- D13: Yeseva One
- D16 and D20: Gloock

No design after the pilot sets names in a script or a calligraphic face. Brief §5.4 planned four name scripts (Corinthia, Imperial Script twice, Mrs Saint Delafield), plus Cormorant Upright for D12. In the gallery the names will read as one voice, and a buyer who wants a script has only S01.

**Fix.**

- **D12:** set the names in Cormorant Upright at 120 px; “Aleena with Abin” is about 805 px. It is the brief's own choice for Christian names, and the Cormorant budget allows it.
- **D20:** set the names in Corinthia at 150 px on the nameplate, painted in cobalt: “Leanne” (275 px) over “& Craig” (341 px).

### S4 · collection · fonts: seventeen families outside the approved list

**Problem.** Seventeen families are outside brief §4.1's approved list:

- Fraunces
- Marcellus
- Limelight
- DM Serif Display
- Figtree
- Yatra One
- Forum
- Yeseva One
- IM Fell French Canon, with its SC
- Sorts Mill Goudy
- Gloock
- Outfit
- Anek Devanagari
- Vesper Libre
- Big Shoulders Display
- Hind
- Crimson Pro

§4.1 requires each family's Canva availability to be confirmed before a design commits to it. Their shaping and figures did render correctly in Chromium.

**Fix.** Before production:

1. Check each family in Canva's font menu.
2. Upload any that are missing (the OFL file) to the Brand Kit.
3. Record the result in the slate.

If a family cannot be had, swap it for an approved face in the same role.

### S5 · collection · fonts: variable-axis settings that Canva cannot reproduce

**Problem.** Several faces are specified by axis values that a Canva text box will not keep:

- **S03:** Fraunces at SOFT 50, WONK 0 and opsz 144 for the names, and at its text optical size for the details.
- **S02 and S06:** Bodoni Moda at opsz 96, for 130–140 px names; S06's are foil.
- **D17:** Anek Devanagari at wdth 87.5 for the date.

After import, the editable text falls back to the default instance, and its weight and width change.

**Fix.** Either specify static cuts and upload them to the Brand Kit (Fraunces ships 9pt, 72pt and 144pt cuts in Soft and SuperSoft; use one static optical size of Bodoni Moda), or design at the defaults. D17's date fits at wdth 100: at 56 px, “November” is 242 px, in a lens about 300 px wide at that height.

### S6 · collection · concept: eight textiles, three sari borders, two triangle joins

**Problem.**

- Eight of the nineteen designs are built on a textile: S04 (phulkari), S06 (korvai silk), S07 (gharchola), S09 (brocade), D12 (sari border), D13 (paithani), D14 (palampore) and D18 (pichhwai).
- Three of them end on a sari-border band: S06, D12 and D13.
- Two join with triangles: S06's korvai teeth and D13's narali edge, which D13 also uses as its divider.
- S04 and S09 share the same device: a photographed cloth rectangle mounted on plain card.

**Fix.** Keep the textiles, but separate them:

- D13 replaces the narali-triangle divider with a 3 px zari line 120 px long, and keeps the triangles on the pallu edge only.
- D12's band becomes a plain kasavu kara, with no triangles (M10).
- S04's panels bleed off the card edges (see S04).

### S7 · collection · craft_system: textures finer than a phone can show

**Problem.** These textures are finer than a phone or the 480p film can carry:

- S06's 4 px warp grid
- D13's 2 px shot-silk stripe
- D15's 1 px hairlines on an 8 px baseline grid
- D16's 7 px engraving hatch on 210 px stamps

At 390 px wide (0.36×), their periods shrink to 0.4–2.5 px, where they moiré or turn grey. In H.264 they shimmer from frame to frame, which reads as ornament that boils (A25).

**Fix.** Nothing on the 1080 canvas should repeat finer than a 10 px period with 3 px lines, unless it stays at 5% contrast or less, so it is felt rather than seen.

- **S06:** keep the warp as the 3% sheen band only.
- **D13:** set the stripe at 3 px on a 12 px period, at 8% contrast.
- **D15:** draw the grid as 3 px terracotta lines every 48 px (every sixth baseline).
- **D16:** draw the small vignettes in flat tints (see D16).

### S8 · collection · craft_system: light edges on flat metal (A2, A3)

**Problem.** Three designs give flat metal a 1 px light edge:

- S05's silver has “1 px lighter top edge for the polish”.
- S10's brass rails have “each rail with a 1 px lighter top line”.
- D19's staples have “a 1 px highlight”.

It is a bevel cue. It disappears on a phone, where it is 0.36 px, and it flickers in the film.

**Fix.** Use one flat tone per metal. Where depth is wanted, add a darker shadow tone, 2–3 px, along the lower edge. Never use a lighter top line.

### S9 · collection · concept: seventeen centred layouts

**Problem.** Seventeen of the nineteen designs are centred; only S06 and D15 range left. Brief §4.3 calls a ranged-left layout a premium signal, and a gallery of centred columns reads as one template.

**Fix.** Range two more designs left:

- **D16:** an itinerary reads as a list. Set the column at x 120, flush with the sheetlet.
- **S09:** a sample-book page carries its label flush left under the swatch. Align the label to the swatch's left edge.

### S10 · collection · concept: ornaments between the names

**Problem.** Four designs put an ornament between the names: S02 the gathbandhan knot, S03 the butterfly, S04 a short kesri stitch, and S07 a flower. On S02 and S03 the ornament is the signature. On S04 and S07 it is the template habit of a heart or a flourish between names.

**Fix.** Keep S02's knot and S03's prajapati. Set the connector as type on S04 (Alegreya italic “and” at 40 px) and on S07 (Rasa “&” at the names' size).

## Should, by design (21)

### S02 · craft_system: knots “traced from a photograph”

**Problem.** “each knot is traced from a photograph of a real kalava tied for that job”. No such photographs exist for the team to trace, and tracing someone else's photograph would make the drawing a derivative of it. As written, the device cannot be built.

**Fix.** Construct each knot from its crossing sequence (over and under), and draw the cord as the lens chain along that path. At every crossing, break the strand that passes under with a 2 px gap. Check each knot at 300%.

### S02 · signature_device: the gathbandhan has no path

**Problem.** The cord “runs round each card 64 px inside the trim” and “ties a gathbandhan between the names”, but nothing says how a border cord reaches the middle of the card. Drawn literally, it is a knot floating between the names (A9).

**Fix.** Specify the path. On the wedding card, the cord leaves the left and right borders at the line between the stacked names (about y 800) and runs level to the knot at the centre. The names sit above and below the tied cord, and the border is continuous everywhere else.

### S02 · concept: the Haldi cord winds round nothing

**Problem.** The Haldi cord is “wound five times round an unseen wrist”. Five coils around nothing read as a spring in mid-air (A9), and a wrist cannot be drawn.

**Fix.** Wind the five turns round the neck of a drawn brass kalash, where kalava is tied in the puja. Tuck the mango leaves and the doob under the cord at the rim.

### S03 · palette: the Sangeet floor is black

**Problem.** The Sangeet floor is near-black #211f1c. The slate's own risk 7 says that some Bengali families avoid black at a wedding, and keeps #1d2b25 as a fallback. A template should not ship a choice that some buyers must undo.

**Fix.** Make #1d2b25 the Sangeet floor (ink #efe7d7 is 11.99:1 on it), and drop the fallback.

### S03 · palette: the Gaye Holud ink is on the ground's hue

**Problem.** The Gaye Holud card is yellow oxide #d29a38 with ink #24140a, a dark brown of the same hue. Type and ground sit on one hue line (A1), which is the risk the slate itself flags.

**Fix.** Set the ink in betel-leaf green #1f3a22 (4.99:1 on #d29a38), and draw the fish in red oxide #8b2a1e, so the text itself carries the off-hue share.

### S04 · signature_device and art_source: floating panels, and an Anand Karaj card with no air

**Problem.** Two problems, with one cause.

- S04's panels float on the card the way S09's swatches do: the Anand Karaj panel is centred at y 240, Maiyan sits at x 72, Mehndi at y 200, and Jaggo 56 px from the edge. The two museum suites end up sharing one device.
- The Anand Karaj card has 13 lines under a 374 px panel. If the date is to end above y 1300, there is no air around the names.

**Fix.** Make every S04 panel bleed off at least one card edge, tacked with the kesri stitch along its inner edges only:

| Card | Panel |
|---|---|
| Anand Karaj | A full-width band off the top edge, cropped wider from the same lattice: (392,420)-(2552,1100) at 0.5×, 1080 × 340. This keeps the triangle column and the nazar diamond at the left. ੴ goes below the band, at the head of the text. |
| Maiyan | Off the left edge. |
| Mehndi | Off the top edge. |
| Jaggo | Off the left edge. |

On the Anand Karaj card, the text then starts about 150 px higher. That gives the names 96 px (a name-height) of air above and below, with the date still above y 1300.

### S06 · fonts.notes: foil hairlines, and names that cannot fit

**Problem.**

- “Janani and Aravind” are set in Bodoni Moda at opsz 96, 130 px, as foil. At opsz 96 the family's hairlines are at their thinnest. They fall under 1 px on a phone, leaving the foil grain on broken strokes.
- On one line, the names (about 1028 px) cannot fit the 708 px ranged-left column.
- The venue, “Thirumagal Kalyana Mandapam, Chennai”, is 36 characters, over the 34-character line.

**Fix.**

- Stack “Janani” over “& Aravind” (404 and 643 px at 130 px).
- Set the names in Bodoni Moda SemiBold at the default optical size, so every foil stroke is at least 3 px wide. Check the thinnest stroke at 300%.
- Set the venue on two lines: “Thirumagal Kalyana Mandapam” over “Chennai”.

### S07 · palette: the Pithi panel is the AI haldi wash

**Problem.** The Pithi panel is #f6e7b8, which is A4's AI haldi wash #FCE7BB to within 1.01:1.

**Fix.** Keep the Pithi card on the suite's paper, #f3eee3. Let turmeric appear only in the cloth (the gharchola's yellow and the bandhani dots), so the card cannot become a one-hue wash.

### S08 · craft_system: too much to build in a day

**Problem.** Each of the five cards has its own grove, and each grove is a bridged single-sheet stencil that must pass a connectivity test. Five full stencils over five underlays is more than one agent can draw, validate and finish in a day.

**Fix.** Cut one grove of kadamb and creeper, rising from the bottom-left corner and down the right edge. Reuse it on all five cards, and add one cut object per card (M6). That leaves one stencil to validate, plus five small objects bridged into it.

### S08 · craft_system: a text axis 40 px off centre

**Problem.** The text axis sits at x 500 (field x 120–880), 40 px left of the card's centre. It is neither centred nor ranged left, so at phone size it will read as a mistake.

**Fix.** Centre the text field on x 540 (x 160–920), keeping the grove 40 px clear. Or range the text left at x 120.

### S09 · palette: the Sangeet swatch disappears into its board

**Problem.** The Sangeet's peacock-blue swatch (cleveland:108099, blues #244762 to #355b77) sits on a charcoal board, #262629, at 1.55–2.09:1. The swatch is the design's hero, and it disappears into the board.

**Fix.** Either put the Sangeet on a stone board, #cfc8bb (the swatch is 4.33–5.87:1 against it, and ink #262629 is 9.08:1), or keep the charcoal and mount the swatch in a 14 px ivory #efe9dd window mat.

### D11 · palette: a stock blush Roka

**Problem.** The Roka card is blush #f3d6d8 with plum type. It is the stock “blush” engagement ground of Western Pinterest boards and Canva templates, and the one palette in D11 that a Delhi family's roka tray would not suggest.

**Fix.** Use rose #8f4a5e with ivory type #f6e9d6 (5.30:1), which keeps the pair in D11's red family. Or use ivory #f3f3e7 with olive type #6f6a45 (4.91:1).

### D11 · fonts: Figtree makes three unrelated voices

**Problem.** Figtree is a geometric sans. Beside DM Serif Display and the sign-painter's Yatra One, it makes three unrelated voices. DM Serif Display with a geometric sans is also the commonest Canva wedding pairing.

**Fix.** Set the details in Spectral, an approved text serif with lining figures, at 40 px, and “with” in Spectral italic.

### D14 · art_source: the crown has no clean edge

**Problem.** The crown crop is hand-masked where it meets the outer border and the red dotted frame (top and left), and left straight on the right, about 16 px inside the right-hand frame line. On all three sides, the palampore's mottled, stained cotton meets the card's flat #e3c9a0. The crown therefore sits in a faint rectangle of different texture, with one straight edge and two masked ones. Masking the top and left by hand along hundreds of leaf tips is also the slowest job in the slate, and the one most likely to leave halos (A21).

**Fix.** Frame the crop instead. Set it as a straight-edged panel inside the double kalam rule, cropped just inside the dotted frame line (x 500–2410 of the source). The kalam rule is the signature device anyway. Failing that, mask all three outer sides along the branches, and take the card ground from the cloth itself rather than from a flat sample.

### D14 · film: leaf particles over a textile

**Problem.** `film.particles.wedding` is “leaf”. The engine's leaf is a green linear gradient with a white midrib (#6f8f3a to #a7b86a). The card's tree has no green, and the card is a textile, which brief §6.5 keeps at parallax 0. Gradient green leaves drifting over painted cotton read as an effect, not as the cloth.

**Fix.** Set particles to “none” on every scene.

### D15 · fonts.notes: every hero line overflows the measure

**Problem.** The slate sizes the specimen at “about 140 px” to keep சுப முகூர்த்தம் inside the 936 px measure. Measured in Arima 500, all four hero lines overflow:

| Line | Size | Width |
|---|---|---|
| சுப முகூர்த்தம் | 140 px | 1011 px |
| ശുഭമുഹൂർത്തം | 140 px | 1051 px |
| நிச்சயதார்த்தம் | 140 px | 1117 px |
| “Keerthana and Nikhil” | 110 px | about 1030 px |

**Fix.**

- Set both wedding words at about 120 px (Malayalam 901 px, Tamil 867 px).
- Set the engagement word at about 112 px (about 894 px).
- Stack “Keerthana” over “and Nikhil” at 110 px.
- Measure each line in the build.

### D16 · concept: stamps too small to read, and a stock genre

**Problem.**

- **The stamps are too small.** Four 210 × 290 px stamps with two-line labels at 40 px leave vignettes of about 170 × 150 px. On a phone that is 60 × 55 px, where 7 px hatching turns to grey mush (A7).
- **The engraving is too much work.** Five hatched landscape vignettes are more engraving than one agent can draw in a day.
- **The genre is stock.** The stamp-and-postmark save-the-date is a stock Etsy and Canva genre, alongside boarding passes and passports. A tilted stamp with killer bars running off the edge is its template furniture.

**Fix.**

- Keep the row, but give the vignettes room: four 220 × 300 px stamps with 12 px gutters in the 936 px sheetlet (y 150–470), and one-word labels on one line.
- Draw the four small vignettes in three flat tints of engraving blue, not 7 px hatching. Keep the line engraving for the save-the-date's 600 px stamp.
- On the save-the-date, set the stamp square to the card, and end the killer bars at the stamp's edge.

### D17 · concept: too many lines, and a verse that mentions death

**Problem.**

- The wedding card carries about fifteen lines, not the “eleven rows and the date unit” the slate claims, and so is over the brief's twelve. The lines are:
  - the lockup
  - two Kabir lines
  - the four-line date unit
  - “Together with their families”
  - the names
  - “invite you to their wedding”
  - three rows of parents
  - the time
  - the venue
- The first half of the couplet, पोथी पढ़ि पढ़ि जग मुआ, puts “the world died” on a wedding card.

**Fix.** Use the second line alone, ढाई आखर प्रेम का, पढ़े सो पंडित होय ॥ (611 px at 44 px), as the save-the-date already does. Drop “Together with their families”: the parents' columns say it.

### D18 · fonts.notes: the type split rests on a false claim

**Problem.** The slate says “Vesper Libre sets the Devanagari and the Latin words only, because its 3, 4, 5, 7 and 9 drop below the baseline and it has no lnum (checked in the font)”. Rendered from Google Fonts, Vesper Libre's figures are lining: all of 0 to 9 sit on the baseline, with and without lnum. So Gilda Display is on the card only to set figures, and every detail line switches face at its numbers.

**Fix.** Set the date, the times and all the details in Vesper Libre at 40–44 px. Keep Gilda Display for the names alone.

### D19 · fonts.notes: the names read as a caption

**Problem.** On the wedding card, the numeral is about 515 px (401 px wide) and the names are 96 px (520 px wide). The names read as a caption under the date, and a buyer's first glance gets “13”, not the couple.

**Fix.**

- Set the names at 120 px (650 px), directly under the numeral.
- Set the numeral at about 460 px (358 px wide, about 375 px tall).
- Keep the whole unit inside y 600–1300.

### D20 · concept: fourteen lines, and a line too long

**Problem.**

- “twelve lines and the nameplate” is fourteen lines, because the nameplate holds two.
- “Church of Our Lady of the Seven Joys” is 36 characters, over the 34-character line.

**Fix.** Merge lines down to twelve:

- “Our Lady of the Seven Joys, Siolim” (34 characters), with “Bardez, Goa” in the WhatsApp message.
- “Reception at home from 7:30 pm”, with the garden in the message.

## Could (6)

### collection · film.preset

**Problem.** yaman-sitar is the pilot's preset, and S09 and D17 use it as well, so three of the twenty films share the pilot's score.

**Fix.** Move D17 to khamaj-bansuri, which only S03 uses. That leaves yaman-sitar on S01 and S09.

### S03 · fonts.text

**Problem.** `fonts.text` names Tiro Bangla, but the English details are set in Fraunces at its text size. Anything that reads `fonts.text`, such as the site or the Canva log, will pick the wrong face.

**Fix.** Set `fonts.text` to Fraunces. Name Tiro Bangla in `fonts.notes` as the Bengali text face, alongside Galada for the headlines.

### D15 · craft_system: crop marks a print shop could trim to

**Problem.** The printer's crop marks are drawn 12 px outside the corners of the 936 × 1656 type area. If the card is printed (P24), a print shop will read them as trim marks.

**Fix.** Draw registration targets (a circle and cross) at the four corners instead. They say “proof sheet” without telling anyone where to cut.

### D18 · art_source: flat fills inside the painting

**Problem.** Cows cut by the crop's edges are masked out whole, and flat #1b1f2d fills the space. Beside the painting's brushed ground, the fill will read as a flat cut-out patch, most of all at the left and right edges.

**Fix.** Sample each fill from the levelled ground beside that mask, and give it the painting's own grain: a 2–3% noise matched to a clear patch of ground. The fill then reads as the same paint. Check each seam at 300%.

### D19 · craft_system: no ground stated outside the leaf

**Problem.** The slate puts the torn stubs on grey chipboard #8a8985, but does not say whether the chipboard fills the whole card outside the leaf (x 0–90, x 990–1080, y 1800–1920). Meanwhile `palette.paper` is the leaf's #f3f1eb.

**Fix.** State it: the chipboard #8a8985 fills the card around the leaf, with a 2% fibre grain.

### D20 · craft_system: the nameplate does not add up

**Problem.** “4 × 2 tiles (736 × 372 px)” does not add up on a 180 px module with 4 px grout. The 372 px height implies grout on the outer edges too (2 × 180 + 3 × 4). That makes the width 740 px (4 × 180 + 5 × 4), not 736.

**Fix.** Use 740 × 372 px, at x 170–910 and y 590–962.
