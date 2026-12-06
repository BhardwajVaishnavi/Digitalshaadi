# Slate verify

## Round 1 · 6 December 2026

This is the adversarial verify pass on the slate after round 1. It follows `slate-review-design.md`, `slate-review-culture-part1.md`, `slate-review-culture-part2.md` and `slate-changes.md`.

**Inputs**
- `art-direction/slate.json`, sha1 `85b610b5e159ba6d158cbfb1bd372b2bd1ee2d00`. It was the same at the start and at the end of the pass.
- `SLATE.md`.
- The four notes above.

**Held against**
- `PRODUCTION.md`
- `studio/STUDIO.md`
- `SLATE-SPEC.md`
- `research/brief.md` §4.1 and §6.4
- `research/notes/culture-type.md`
- `research/notes/copy-deck.json`
- `research/notes/calendar-2027.json`
- the museum catalogue

I did not edit `slate.json` or `SLATE.md`. My scratch tools and outputs are under the session scratchpad, in `slate-verify-r1/`.

### Verdict

**Fail.** One must and five shoulds remain.

**What remains**

| Issue | Severity | Design | Problem |
|---|---|---|---|
| V1 | must | D15 | The colophon is at 32 px. That is under the studio's 34 px floor for short lines. It came from the design review's M1 table, and it also makes risk (5) and the "thirteen rows" count false. |
| V2 | should | S02 | On the reception card, आशीर्वाद समारोह at 150 px is 958 px wide, in an 840 px column. "Saurabh & Pragya" at 140 px is 1148 px, and the slate gives no stack for it. |
| V3 | should | S05 | The construction circle is still 360 px, but S05-1 made the star 320 px. |
| V4 | should | S05 | The committed film item shows 1.5 px silver hairlines. The film's floor for lines is 3 px. |
| V5 | should | D14 | The slate calls the wedding card's vertical budget tight, but gives no line-heights or gaps. At usual settings the date ends at y 1333. |
| V6 | should | D16 | The postmark's inner ring and the placement of its text are not given. The usual layout does not fit inside 260 px. |
| V7–V13 | could | various | Seven small items. |

**What holds**
- Every must, should and could that `slate-changes.md` marks as fixed or applied is in `slate.json`.
- Every declined or changed item has a reason that holds.
- The checker passes, with one warning, and that warning is answered soundly.
- `SLATE.md` matches a fresh regeneration.
- 76 script lines match their sources. Each is exact or a documented derivation, and every glyph is covered by its face.
- Every weekday is right.
- Every Hindu wedding and engagement date is on its region's list, and none falls in an avoid window.
- Every venue is fictional.

On severity, I followed the round's own calibration. The design review graded overflowing lines as should (D15's hero lines, S06's names), so V2 is a should. V1 is a must because a builder who follows the slate exactly produces a card that breaks a written studio rule.

### Checks run

| Check | Result |
|---|---|
| `node design/invitations-2026/tools/check-slate.cjs`, with the Google Fonts lookups, run twice (the second at the end of the pass) | `ok: true`; 0 problems; 1 warning; exit 0 |
| Warning: "D14: ink #f3e8d2 on paper #93362a is 6.2:1" | Answered in `warning_answers`. I recomputed 6.17:1, and 9.17:1 for the Nischitartham's indigo panel. The answer holds: it is above the 4.5:1 floor, the smallest type on the panel is 40 px, and the panel is M4's fix. |
| `node tools/slate-to-md.cjs` to a scratch file, compared with `SLATE.md` | identical |

**Collection counts, all within the checker's rules**

| Count | Result |
|---|---|
| Styles | ROYAL 5, TRADITIONAL 3, ILLUSTRATED 3, FLORAL 2, MODERN 3, MINIMAL 4 |
| Presets | every one used 1–3 times |
| Script faces | Pinyon Script 1, Corinthia 1 |
| Cormorant | S01 and D12 |
| Museum designs | 4 |
| Prominent Indic designs | 16 |
| Warm light papers | 4 |

**Size ladders (`fonts.notes`)**
- Every design writes one ladder of three or four sizes.
- The ladders match the M1 table.
- D15's ladder, 120 / 110 / 40 / 32, matches the table too, but its 32 is V1.

### Review findings: status

Each row was checked in `slate.json`, field by field, against what the finding asked for. "Fixed" means the text is in the slate and the fix is right. Where a fix is present but not fully right, the row points to the remaining issue.

#### Design review: must

| Finding | Status | Evidence |
|---|---|---|
| M1 size ladders | fixed; D15's ladder is wrong (V1) | One ladder per design, three or four sizes. D15 copied the table's "32", which breaks the 34 px floor. |
| M2 names as hero | fixed | Names are the largest type on every wedding card. The exceptions are D15's specimen words and D17's and D19's dates, which the review accepted on purpose. |
| M3 D17 discs | fixed; the change holds | The discs overlap by 320 px (0.59). The date fits in the lens (measured). |
| M4 D14 one warm hue | fixed | The text panel is flat madder #93362a with cream type. On the Nischitartham it is indigo. |
| M5 S05 one picture | fixed | The Walima is a solid silver sheet (teh-nishan), the negative of the Nikah. The family evenings are poster cards. |
| M6 S08 five motifs | fixed | One grove, kadamb and creeper, cut once and reused. Each card adds one cut object. |
| M7 S03 perturbed mirror | fixed | Mirrored exactly; the hand shows only in each stroke's taper and pooling. |
| M8 D11 ink filter on geometry | fixed | The join and the diamonds are paths; "never the ink filter". |
| M9 S02 specular brass | fixed | The ghungroo and the kalash are flat brass with a darker crescent, "with no highlight". |
| M10 D12 not a kasavu | fixed | met:86139 is dropped. The kasavu is drawn: a plain flat kara, with no motifs. |
| M11 D16 mixed date formats | fixed | "Thursday 3 to Sunday 6 February 2028" in the card's own format. The postmark carries the year only. |
| M12 D16 crescent | fixed | A waxing gibbous moon, about two-thirds lit. On the evening of 4 February 2028 the moon's age is 8.7 days and it is 64% lit (mean-moon calculation). |
| M13 S10 parent's name | fixed | "Mrs. Jyoti & Mr. Haresh Advani". |
| M14 D19 parent's name | fixed | "Smt. Mamta & Shri Satish Dubey". |
| M15 S02 Rozha One floor | fixed; one title overflows (V2) | Rozha One sets only the 150 px titles. The invocation is Tiro Devanagari Sanskrit at 44 px. आशीर्वाद समारोह does not fit at 150 px on one line. |

#### Design review: collection shoulds

| Finding | Status | Evidence |
|---|---|---|
| S1 one film | fixed; the S05 item needs V4 | Five engine items are committed (S03, S04, S05, S08, D17). The divider draws outward on D12, D14, D16 and D17 only. |
| S2 navy for every night | fixed | S02 Sangeet is teal #12454b. S02 Reception is bottle green #1f3b2c. D16 is desert-dusk violet #2e2440. S09's Haldi has left its indigo board. The navies the fix kept on purpose remain: S04 surmai, S10 Marine Drive, D18 pichhwai. |
| S3 no script names | fixed | D12 sets the names in Cormorant Upright at 120 px. D20 sets them in Corinthia at 150 px, which is D20's display face. |
| S4 Canva menu | partly done; the reason holds | All 17 families outside brief §4.1 carry a Canva note with an approved fallback. The menu check itself is central. |
| S5 variable axes | fixed | S03 uses two static Fraunces cuts, and the HTML sets the matching axis values. S02 and S06 use Bodoni Moda at its default instance (opsz 11). I checked that a Google Fonts request without opsz serves no opsz axis, so the measured widths hold. D17 is at wdth 100. |
| S6 repeated textiles | fixed | D13's triangles are on the narali edge only, and its divider is a 3 px zari line. D12's kara is plain. S04's panels bleed. |
| S7 textures too fine | fixed | S06 sheen 3%. D13 stripe 3 px on a 12 px period. D15 grid 3 px every 48 px. D16 flat tints and a 10 px engraving pitch. |
| S8 light edges on metal | fixed | S05, S10 and D19 are flat, with a darker lower edge only. |
| S9 seventeen centred layouts | fixed; the change holds | S09 ranges left at x 144. D16 ranges left at x 72, flush with the 936 px sheetlet the review specified; x 120 would be neither flush nor centred. |
| S10 ornaments between names | fixed | S04 uses "and" in Alegreya italic. S07 uses Rasa's "&". S02's knot and S03's prajapati stay, as the fix allowed. |

#### Design review: shoulds by design

| Finding | Status | Evidence |
|---|---|---|
| S02 knots traced | fixed; the change holds | Built from each knot's crossing sequence. The gap is 3 px, not 2, which is the film's minimum line. |
| S02 gathbandhan path | fixed | — |
| S02 Haldi cord | fixed | Wound round the neck of a drawn brass kalash. |
| S03 Sangeet floor | fixed | Green-black oxide #1d2b25 with #efe7d7, 12.0:1. |
| S03 Gaye Holud ink | fixed | #1f3a22 on #d29a38. |
| S04 floating panels | fixed | The crops run off the card's edges. In my crop, the band holds the triangle column, the bagh lattice, the plain madder diamond at about x 137–180, y 127–162, and the seam band. |
| S06 foil and names | fixed | Bodoni Moda SemiBold at 130 px: 404 and 643 px in the 708 px column. |
| S07 Pithi wash | fixed | — |
| S08 build time | fixed | With M6. |
| S08 text axis | fixed | Centred on x 540, inside x 160–920. |
| S09 Sangeet swatch | fixed (second option) | — |
| D11 stock blush Roka | fixed | Rose #8f4a5e with ivory #f6e9d6, 5.30:1. |
| D11 Figtree | fixed | DM Serif Display, Spectral and Yatra One. |
| D14 crown edge | fixed | Straight-edged panels framed by the kalam rule. My crops show no bird or animal in the crown or the mound. |
| D14 leaf particles | fixed | "none" on every scene. |
| D15 hero overflow | fixed; the change holds | 120 px words of 867 and 901 px. The engagement word is at 110 px (878 px). |
| D16 stamps | fixed | Four 220 × 300 px stamps in a 936 × 320 px sheetlet. The postmark geometry is V6. |
| D17 lines and verse | fixed | The second half of the couplet only. "Together with their families" is dropped. |
| D18 type split | fixed | Vesper Libre sets the details. Gilda Display sets the names. |
| D19 names as caption | fixed | Numeral at 460 px; names at 120 px. |
| D20 fourteen lines | fixed | "Our Lady of the Seven Joys, Siolim" (34 characters). The reception is at home. |

#### Design review: coulds

All six were applied as `slate-changes.md` says:
- the presets
- S03 Fraunces
- D15's registration targets 36 px outside the type area
- D18 flat fills
- D19 chipboard #8a8985
- D20 nameplate 740 × 372 px

#### Culture review, part 1

| Finding | Status | Evidence |
|---|---|---|
| D11-1 (must) | fixed | "Baraat at 5 pm · Pheras at 6:45 pm". The 7 May late-night option stays in the risks, to be confirmed on a second list first. |
| D11-2 | fixed | "Kachnar Greens Farmhouse". I searched it again and found no venue of that name. |
| D12-1 | fixed | Syro-Malabar Catholic, with risk (8). |
| D12-2 | fixed; the change holds | The blessing is set at 40 px, not 32, which follows the 34 px rule and M1. The card goes to thirteen lines, which the critic's own fix allows. |
| D15-1 | fixed | "Muhurtham 8.00 to 9.00 am". |
| S03-1 | fixed | "Smt. Mitali & Sri Prabir Basu" and "Smt. Sharmila & Sri Tapas Ghosh". |
| S05-1 | fixed; one value left stale (V3) | "Insha'Allah" is above the date and the star is 320 px. The construction circle still says 360 px. |
| Coulds: D11-3, S03-2, S03-3, S05-2, S05-3, S06-1, S04-1, D14-1, D15-2, D15-3 | applied | As listed in `slate-changes.md`. |

#### Culture review, part 2

| Finding | Status | Evidence |
|---|---|---|
| S08-1 (must) | fixed | "Baraat at 9 pm · Pheras at 4:30 am" inside 23 April's lagna. The note explains the Hindu day. 25 April is left as an option. |
| S10-1 and D19-1 (musts) | fixed | Same as M13 and M14. |
| D16-1 | fixed | "Pheras at sunset, 6:30 pm". |
| D17-1 | fixed; one part handed on | Kabir's line is on one line, because two would run into the disc; the reason holds. The note on `culture-type.md` §2.7 and copy-deck `invocations[43]` is outside the editor's files and goes to the central team below. |
| D18-1 | fixed | Pichhwai indigo #1f2a44 with #f0e4c7, 11.29:1. |
| S09-1 | partly fixed; the decline holds | The Haldi is a daylight card on leaf-green #dfe3c6. The turmeric board #f3dc9a would be brief A4's generated haldi wash. |
| Coulds: S07-1, S09-2, D18-2, D18-3, D19-2, D19-3 | applied | D19-3: the Ganesh line is at 40 px at y 150–200. The critic's y 76–112 is outside the safe area (y 144), so the change holds. |

#### Declined or changed items

All ten reasons in `slate-changes.md` hold. In particular:
- **D15 engagement word at 110 px instead of about 112 px.** This keeps the ladder at four sizes.
- **Items left open.** The open items in "Left open after this round" are central or build-time, and that is right. Those items are:
  - the Canva menu
  - the measurements made in the build
  - the dates offered but not taken
  - S09 and D15, which have no engine item and were never asked for one

### Independent checks

#### Script lines

I compared all 76 lines in the 16 designs that carry them (every design except S10, D16 and D20) with their cited sources. The source text was resolved from the path in each line's `source` field. Code points were checked for NFC, ZWJ and ZWNJ.

| Status | Lines |
|---|---|
| Exact match to the cited copy-deck path | 56 |
| Contained in the cited string | 11 |
| In `culture-type.md` | 7 |
| Documented derivation | 2 |

- **Contained in the cited string.** S04 ਮਾਈਆਂ; S05 بوقت آٹھ بجے شب; S07's three programme rows and સ્નેહ મિલન; D15 ശുഭമുഹൂർത്തം; D17's half couplet (twice); D19 रविवार (twice).
- **In `culture-type.md`.** These are honorifics and titles: S03, D12, D13 ×2, D14 ×2, D15.
- **Documented derivations.**
  - S07's Pithi line joins programme words [0]–[2] with middle dots.
  - S09's line is "समस्त राय परिवार": the deck's line with the family's surname.
- **Encoding.** Every line is NFC, with no ZWJ or ZWNJ. D15's Malayalam uses the atomic chillu ർ (U+0D7C).
- **Glyph coverage.** I downloaded each Indic face's TTF and parsed its cmap (formats 4 and 12). Every code point of every line is covered by the face the slate names. That includes Amiri for the Bismillah's harakat and Noto Nastaliq Urdu for the Urdu lines.
- **Shaping notes.** Every Indic line has:
  - its `lang` tag (sa for the Sanskrit invocations, ar for the Bismillah);
  - "never tracked";
  - a line-height within PRODUCTION's ranges: 1.5–1.6 for Devanagari, Gurmukhi, Bengali and Gujarati; 1.6–1.7 for Tamil, Telugu and Malayalam; 2.0 for Naskh; 2.2 for Nastaliq, which is set at 52 px.

  Tiro Devanagari Marathi sets D13's Marathi.

#### Dates and weekdays

- **Weekdays.**
  - Every `date_line` is right for its `iso`: 65 events.
  - Every other weekday named in the text is right, including the risks' alternatives: S08 25 April, D11 7 May, D18 and D19 19 June, D19 16 May, and D16's 3, 4 and 6 February.
- **Season.** Every event is within 15 January 2027 to 29 February 2028.
- **Hindu wedding and engagement dates against `calendar-2027.json`.** I used my own region mapping:

  | Design | Region | Date | On the list |
  |---|---|---|---|
  | S02 | north | 21 January 2028 | yes |
  | S03 | bengal | 12 February 2027 | yes |
  | S06 | tamil | 5 November 2027 | yes |
  | S07 | gujarat | 31 January 2027 | yes |
  | S08 | north | 23 April 2027 | yes |
  | S09 | north | 12 December 2027 | yes |
  | D11 wedding | north | 9 May 2027 | yes |
  | D11 Roka | north | 3 February 2027 | yes, and on the engagement list |
  | D13 wedding | maharashtra | 22 May 2027 | yes |
  | D13 engagement | maharashtra | 14 March 2027 | yes, on the consensus list, because Maharashtra has no engagement list |
  | D14 wedding | telugu | 10 March 2027 | yes |
  | D14 Nischitartham | telugu | 10 February 2027 | yes |
  | D15 wedding | tamil and kerala | 9 December 2027 | yes, on both lists |
  | D15 engagement | tamil | 20 October 2027 | yes, on the Tamil list; risk (6) says so |
  | D16 | north | 5 February 2028 | yes |
  | D17 | north | 20 November 2027 | yes |
  | D18 | north | 23 May 2027 | yes |
  | D19 | north | 13 June 2027 | yes |

  No Hindu event falls in an avoid window.
- **Other traditions.** The Sikh (S04), Muslim (S05), Christian (D12, D20) and universal (S10) dates clear their calendars' closed windows.

#### Venues

Each named venue is a fictional name at a real locality.

**Searched again in this pass (13):**

| Venue | Design | Result |
|---|---|---|
| Kachnar Greens Farmhouse | D11 | not found |
| Gurdwara Sri Guru Har Rai Sahib, Model Town Extension | S04 | not found; the nearest is Gurdwara Shaheed Baba Deep Singh Ji there |
| St. Ephrem's Church, Changanassery | D12 | not found; Mar Aphrem Church is at Vadavathoor |
| Infant Jesus Church, Thiruvathukkal | D12 | not found; the Infant Jesus churches found are at Cherpunkal, Neezhoor and Vadayar |
| Our Lady of the Seven Joys, Siolim | D20 | not found; Siolim's Marian chapels are Mae de Deus, Our Lady of Sorrows and Our Lady of Consolation |
| Zafraan Gardens, Shaikpet | S05 | not found; the only "Zafraan" is a rooftop restaurant at Exotica, Banjara Hills, a different name and place |
| Krishnaveni Function Hall | D14 | not found |
| Swanand Mangal Karyalaya | D13 | not found; the nearest is Swayamvar Mangal Karyalay, Bibwewadi |
| Sri Valli Kalyana Mandapam | D15 | not found |
| Ratan Bagh Haveli | D18 | not found |
| Sonar Dunes Camp | D16 | not found |
| Thirumagal Kalyana Mandapam | S06 | not found |
| Neelkamal Lawns | D17 | not found; the nearest is Neelkanth Lawn |

The other names were searched by the culture reviewers, and none was found as a real venue.

**Sources**
- [Archdiocese of Changanassery](https://en.wikipedia.org/wiki/Archdiocese_of_Changanassery)
- [Knanaya Church of the Infant Jesus, GCatholic](https://gcatholic.org/churches/asia-south/148678)
- [Cherpunkal](https://en.wikipedia.org/wiki/Cherpunkal)
- [Siolim](https://en.wikipedia.org/wiki/Siolim)
- [Goa churches](https://www.goa.gov.in/what_to_see/churches/)
- [Gurdwara Dukhniwaran Sahib](https://www.incredibleindia.gov.in/en/punjab/ludhiana/gurudwara-shri-dukhniwaran-sahib)
- [Exotica Banjara Hills (Zafraan)](https://wanderlog.com/place/details/403330/exotica-banjara-hills-zafraan)
- [Swayamvar Mangal Karyalay](https://www.wedmegood.com/wedding-venues/Swayamvar-Mangal-Karyalay-691653)
- [Kalyana mandapams, Coimbatore](https://www.mandap.com/coimbatore/kalyana-mandapams)
- [Rampuria Haveli](https://www.incredibleindia.gov.in/en/rajasthan/bikaner/rampuria-haveli)
- [Sam dunes camps](https://thrillophilia.com/desert-camps-in-sam-sand-dunes)
- [T. Nagar kalyana mandapams](https://www.venuelook.com/kalyana-mandapam-venues-in-chennai/locality/t-nagar)
- [Vijayawada halls](https://www.weddingbazaar.com/wedding-venues/vijayawada/jogi-ramakrishna-function-hall)

#### Contrast

- I checked all 151 ratio claims in the slate.
- 119 paired with a colour automatically.
- The other 32 are claims such as "Haldi 7.7:1", written without a hex beside them, plus times the parser read as ratios. I paired those with their function's ground and ink by hand.
- Every claim holds to its stated precision.
- One is approximate: S05's "pale type on silver is 1.27:1". The actual pale inks on #c9ccd1 give 1.29–1.39:1. The rule it supports, no word on a sheet, holds either way.

#### Widths

Measured in Chromium with the live Google Fonts.

**S02**

| Line | Size | Width |
|---|---|---|
| आशीर्वाद समारोह | 150 px | 957.8 px |
| महिला संगीत | 150 px | 734.6 px |
| मेहंदी | 150 px | 290.9 px |
| हल्दी | 150 px | 270.0 px |
| "Saurabh & Pragya", Bodoni Moda italic | 140 px | 1147.7 px |
| "Smt. Anita & Shri Pramod Srivastava", italic | 40 px | 652.3 px |
| "Baraat 7:30 pm · Pheras at 11:15 pm" | 40 px | 630.0 px |

**D15 colophon, in Arima 400**

| Line | 32 px | 34 px | 40 px |
|---|---|---|---|
| "Thekkedath House, Palakkad" | 411.5 px | 437.2 px | 514.3 px |
| "Mr. Gopakumar Pillai &" | — | — | 417.0 px |
| "Thiru. N. Sundaram &" | — | — | 390.0 px |

ഏവരെയും സാദരം ക്ഷണിക്കുന്നു is 633.9 px at 40 px and 697.3 px at 44 px.

**Other designs**
- D16: JAISALMER in Outfit SemiBold at 40 px is 214.5 px.
- S06: வரவேற்பு in Tiro Tamil at 130 px is 701 px, in a 708 px column.
- D11: the names are 693 px as claimed; the full line with "with" is about 755 px.
- D17: the lens and save-the-date lines fit.
- D20: narrower than claimed.

#### Vertical budgets

I stacked each card's lines in the slate's faces under three sets of settings:

| Settings | Latin line-height | Names line-height | Inner margin | Gap between groups |
|---|---|---|---|---|
| Tight | 1.2 | 1.0 | 0 | 0 |
| Usual | 1.3 | 1.1 | 24 px | 12 px |
| Loose | 1.4 | 1.15 | 40 px | 20 px |

Where the date ends:

| Card | Tight | Usual | Loose |
|---|---|---|---|
| D14 wedding | y 1199 | y 1333 | y 1428 |
| S05 Nikah | — | y 1314 | — |

For D14, see V5. For S05, the 300 px star fallback gains 10–20 px; see V8.

#### Museum crops

I cut them from the catalogue files and looked at them full size:
- S04: the Anand Karaj band, the Maiyan panel and the Jaggo strip.
- D14: the crown and the mound.

Each matches the slate's description. In D14 there is no bird or animal in either crop.

#### Buildability

I read every `concept`, `signature_device` and `craft_system`. They are concrete enough to build from, except for:
- V2: the reception title and the name stack;
- V3: which star diameter to build;
- V5: the D14 vertical budget;
- V6: the postmark geometry.

### Remaining issues

#### V1 · must · D15 · fonts.notes and concept (colophon) · the colophon is at 32 px, under the studio's 34 px floor

**Where**
- `fonts.notes`: "One ladder of four sizes: 120 / 110 / 40 / 32 px … the colophon at 32 px".
- `concept`: the two-column colophon.
- `risks` (5) and (7).

**Problem**

The colophon breaks a written studio rule.
- **The rule.** PRODUCTION.md line 87 and STUDIO.md line 170 say a lone short line needs 34 px or more. Below that it is hard to read on a phone, and Canva's layer separation can paint it out of the art.
- **The colophon is made of such lines.** "Coimbatore" is a city under the hosts, STUDIO's own example. "Tmt. S. Revathi" and "Mrs. Sreelatha" are short lines too.

The 32 is a copying error.
- The design review's M1 table gave D15 "120 / 110 / 40 / 32".
- M1's own text says hosts go up to 40.
- The editor applied the 34 px rule to D12-2, setting the blessing at 40 px instead of 32, but not here.

At 32 px, two statements in the slate become false.
- "Thekkedath House, Palakkad" fits on one line: 411.5 px of the 444 px column.
- Both columns are then three lines. Risk (5)'s "the left column is one line shorter" is false.
- "thirteen rows", in the concept and in risk (7), is really twelve.

**Fix**
1. Set the colophon at 40 px. The ladder becomes "120 / 110 / 40", or "120 / 110 / 44 / 40" with V12.
2. Break the right column as "Mr. Gopakumar Pillai & / Mrs. Sreelatha / Thekkedath House, / Palakkad" (417, 261, 340 and 165 px).
3. Keep the left column as "Thiru. N. Sundaram & / Tmt. S. Revathi / Coimbatore" (390, 261 and 206 px).

Both columns then fit 444 px. Risk (5) and "thirteen rows" become true. Four rows at 48 px leading (six baselines) put the colophon at about y 1508–1700, and the date stays near y 970.

At minimum, set 34 px. "Thekkedath House, Palakkad" is then 437 of 444 px on one line. Change risk (5) to say both columns are three lines, and change the row count to twelve.

#### V2 · should · S02 · fonts.notes and concept (Aashirwad Samaroh card) · the reception title and names do not fit the column

**Where**
- `fonts.notes`: "Rozha One sets only the titles … आशीर्वाद समारोह at 150 px".
- `concept`: "आशीर्वाद समारोह, Smt. Anita & Shri Pramod Srivastava, … Saurabh & Pragya, then the details".

**Problem**

The title is too wide.
- आशीर्वाद समारोह in Rozha One at 150 px is 957.8 px on one line.
- S02's column is 840 px (x 120–960: "no text closer than 120 px to an edge"). The safe area is 936 px, and the cord runs 64 px inside the trim.
- Set as written, the title runs over the cord.
- The other three titles fit: 735, 291 and 270 px.

The names have no stack.
- "Saurabh & Pragya" in Bodoni Moda italic at 140 px is 1147.7 px on one line.
- `fonts.notes` gives only the wedding's stack, "Pragya over Saurabh". The reception's order is the groom's first.

Both problems come from M15's move of the titles to 150 px.

**Fix**

In both `concept` and `fonts.notes`, set:
- "आशीर्वाद over समारोह, on two lines at 150 px (506 and 420 px), line-height 1.55";
- "Saurabh over & Pragya at 140 px (517 and 596 px)".

The card has the most white space, so the stack fits:

| Element | Height | Ends near |
|---|---|---|
| Title, from y 150 | 465 px | y 615 |
| Hosts and invitation | — | y 800 |
| Names | 280 px | y 1100 |
| Date | — | y 1175, inside y 600–1300 |

#### V3 · should · S05 · craft_system · the construction circle is 360 px; the star is now 320 px

**Where.** `craft_system`: "The star is constructed, not drawn: a 360 px circle divided into twelve". Later in the same field: "the star, 320 px across, centred at y 400".

**Problem**
- S05-1 shrank the star from 360 to 320 px, but left the circle at 360.
- "Every vertex sits on the twelve-fold construction", so the builder has to choose which diameter to build.
- The construction group is shown in the film. A 360 px circle centred at y 400 spans y 220–580. That runs into the Bismillah's line (y 144–224) and comes within 4 px of the cartouche's top rule (y 584).

**Fix.** "a 320 px circle (300 px if the date slips) divided into twelve".

#### V4 · should · S05 · craft_system and film.engine_work · the committed construction lines are 1.5 px

**Where.**
- `craft_system`: "a hidden group with id 'construction' (1.5 px silver hairlines), so the film can fade it out".
- `film.engine_work`: "Committed, built centrally: … the star's construction lines … fade".

**Problem**
- The film shows these lines, but brief 6.4 sets the floor for lines at 3 px.
- They are silver #c9ccd1 on gunmetal #26242a, 9.5:1. That is far above the 5% contrast that S7 exempts.
- At phone scale (0.36×) they are about 0.5 px, and in H.264 they shimmer (A25).
- This came with S1's fix.

**Fix.** "(3 px silver lines at 40% opacity)". The film fades them from there.

#### V5 · should · D14 · craft_system (grid) and risks (7) · a tight vertical budget with no line-heights

**Where**
- `craft_system`: the panel runs "from y 420 to about y 1400, so the stacked names and the date fit inside y 600–1300 (re-measure on the render…)".
- Risk (7): "the wedding card's vertical budget is tight".

**Problem**

The slate gives no Latin or name line-heights, no padding and no gaps. I stacked the panel's lines from y 420:
- the Telugu invocation at 44 px;
- శుభలేఖ at 88 px;
- hosts, two lines;
- invitation, two lines;
- names, two lines at 110 px;
- the groom's parents, two lines;
- the date at 44 px.

The date ends at y 1199 (tight), y 1333 (usual) or y 1428 (loose). A builder who uses the usual settings misses y 1300. The slate says only "re-measure", and risk (7) forbids enlarging the crown or the names, so the builder has to guess what to tighten.

**Fix.** Add to `craft_system`: "Latin at line-height 1.2, the stacked names at 1.0, Telugu at 1.65, text 16 px below the panel's top and 8 px between groups: the date ends near y 1255. If the render still ends below y 1300, shorten the crown panel and raise the text panel by the overrun; never shrink the type." Update risk (7) to match.

#### V6 · should · D16 · craft_system (postmark) · the postmark's inner ring and text placement are not given

**Where**
- `concept`: "a 260 px postmark reading JAISALMER and 2028".
- `craft_system`: "an outer ring of 4 px and an inner ring of 3 px … JAISALMER and 2028 are live Outfit SemiBold text at 40 px set straight inside the ring".

**Problem**
- JAISALMER at 40 px is 214.5 px wide.
- In the usual layout, the two lines are centred as a block, so JAISALMER sits above the centre and its top corners are about 113 px from it.
- The inner ring would then need a diameter of about 243 px to clear them by 8 px. Inside a 260 px outer ring, that leaves almost no gap between the rings.
- The slate gives neither the inner diameter nor the text placement.

**Fix.** Add to `craft_system`:
- "the inner ring 236 px across, about 6 px inside the outer ring";
- "JAISALMER centred on the horizontal diameter, so its corners clear the inner ring by about 8 px, and 2028 under it";
- "for a longer city name, grow the postmark, never the type smaller".

#### V7 · could · S05 · craft_system · the 1 px wire gap cannot be seen

**Problem.** "One deliberate 1 px gap in the wire per card" is about 0.4 px on a phone and nothing in the 480p film. S02's crossing gaps went to 3 px for the same reason.

**Fix.** "One deliberate 3 px gap in the wire per card".

#### V8 · could · S05 · craft_system (vertical plan) · the Nikah's budget depends on unstated line-heights

**Problem**
- At usual settings, the date ends near y 1314.
- The stated fallback, the 300 px star, gains only 10–20 px.

**Fix.** Add "Latin at line-height 1.2, the names at 1.0, the text 16 px below the cartouche rule and 8 px between groups". The date then ends near y 1244.

#### V9 · could · D13 · craft_system · "the same 6 px grid" has no antecedent

**Problem.** S7 changed the stripe to 3 px on a 12 px period. The pallu is still "built cell by cell on the same 6 px grid", and no 6 px grid is defined any more.

**Fix.** "on a 6 px pick grid".

#### V10 · could · D19 · concept and events[wedding].notes · two different end lines

**Problem.** The concept says the small print ends "by y 1690". The event note says "by y 1680".

**Fix.** Use "y 1680" in both.

#### V11 · could · S06 · fonts.notes · the Varaverpu title is 7 px from the column edge

**Problem.** வரவேற்பு in Tiro Tamil at 130 px is 701 px in the 708 px column, and the slate does not list it among its measured lines.

**Fix.** Add "(about 701 px, inside the 708 px column; measure in the build)".

#### V12 · could · D15 · fonts.notes · the Malayalam welcome and உ are at 40 px

**Problem.** Every other design sets Indian-script text at 44 px, M1's rung. Here ഏവരെയും സാദരം ക്ഷണിക്കുന്നു falls under "details at 40 px".

**Fix.** Set the welcome and உ at 44 px; the welcome is then 697 px. With V1, the ladder becomes "120 / 110 / 44 / 40".

#### V13 · could · S07 · concept · 38-character lines

**Problem**
- "Smt. Bhavnaben & Shri Hiteshbhai Desai" is 38 characters (600 of 672 px), while the groom's parents' line is broken.
- "invite you to their daughter's wedding" is also 38.
- PRODUCTION asks for about 34 characters.
- The same 38-character length occurs in S09 ("invite you to their daughter's wedding") and in S10's and D17's time lines.

**Fix.** Break the host line as "Smt. Bhavnaben & / Shri Hiteshbhai Desai", like the groom's side, if the panel keeps the date inside y 600–1300. Measure the others in the build.

### For the central team

1. **Canva font menu (S4).** Confirm the 17 flagged families, upload any missing OFL files to the Brand Kit, and record the result in the slate.
2. **D17-1 research note.** The note for `culture-type.md` §2.7 and copy-deck `invocations[43]` is still to be written. It should say that the doha's first half, पोथी पढ़ि पढ़ि जग मुआ, is not for wedding cards.
3. **Build-time measurements.** Measure the items listed in `slate-changes.md` under "Left open", plus V11's title.
4. **Dates offered but not taken.** D11 7 May, S08 25 April and D19 16 May each need a second list before a family uses them.

## Round 2 · 6 December 2026

This is the second adversarial verify pass. It follows fix round 1 in `slate-changes.md` ("Fix round 1 · 6 December 2026 · the verifier's open items"), which answered round 1 above.

**Inputs**
- `art-direction/slate.json`, sha1 `5555f16b5e8a066bf3abee8719fd82d9f8e59321`. It was the same at the start and at the end of the pass. HEAD (`4f4251b`) still holds the round-1 file (`85b610b5…`). The working-tree change touches 15 fields and nothing else; they are listed under "Checks run".
- `SLATE.md`, sha1 `30caff9c1ef38ac0175432dd8edeae9bf687c333`.
- `slate-changes.md` (fix round 1) and round 1 of this file.

**Held against:** the same sources as round 1: `PRODUCTION.md`, `studio/STUDIO.md`, `SLATE-SPEC.md`, `research/brief.md` (§4.1, §4.3, §6.4 and A25), `culture-type.md`, `copy-deck.json`, `calendar-2027.json` and the museum catalogue. I also used the design review's S1 and S7 as the editor applied them.

I did not edit `slate.json` or `SLATE.md`. My scratch tools and outputs are in the session scratchpad, in `slate-verify-r2/`.

### Verdict

**Fail.** No must remains, but three shoulds do.

All thirteen round-1 items are closed. V1–V12 are fixed as asked, and my measurements confirm each fix. V13 was declined for a reason that holds.

The three shoulds are new in this pass. They were already in the slate at round 1, and I missed them then. Each is a line under the 3 px floor that either sits beside the text or is animated by the film.

**What remains**

| Issue | Severity | Design | Field | Problem |
|---|---|---|---|---|
| R2-1 | should | D12 | craft_system, and four fields that repeat "hairline" | The one divider is a "gold hairline" that the film draws outward. It has no width, length or place. Dividers are 3 px. |
| R2-2 | should | D14 | craft_system | The double kalam rule's lines are "each 2–3 px wide". The rule frames the text panel, and frames round the text are 3 px. |
| R2-3 | should | S04 | craft_system (bagh diamond) | The darn rows are 2.2 px apart on a 3 px grid, far under S7's 10 px period. The committed film item stitches them row by row. |
| R2-4 | could | D14 | film.treatment | "the kalam dividers draw out from their centres", but neither card has a divider. |
| R2-5 | could | S03 | craft_system (grid), risks (6), film.treatment | The wedding column has no start and no settings. The film's paddy-loop divider is not on the card. |
| R2-6 | could | D13 | risks (5), craft_system (divider), film.treatment | "start the column near y 180 so the names begin below y 600" is false. The zari divider has no place. |
| R2-7 | could | S04 | craft_system, risks (3) | No settings are given, and at the usual ones the date ends at y 1306. A clause refers to "the old 374 px panel", which the builder does not have. |
| R2-8 | could | D17 | concept (save-the-date), craft_system | "Melvin" cannot sit on the indigo. The two-colour rule has no length or place. |
| R2-9 | could | D16 | craft_system | The killer-bar divider has no length or place on the wedding card. |
| R2-10 | could | D12 | craft_system (grid) | The column starts under the cross at y 240 with no settings. At Latin line-height 1.2 the names begin at y 568, above y 600. |

**What holds**
- Every fix the editor made for V1–V12 is in `slate.json`, and each one checks out (table below). V13's decline holds.
- The 15 changed fields keep every earlier review fix they carry.
- The checker passes with one warning, which is answered soundly.
- `SLATE.md` matches a fresh regeneration byte for byte.
- All 76 script lines match their sources. I re-checked 21 of them, across 13 designs, by hand.
- All 65 date lines are right, and so are the 96 weekdays in running text. Every Hindu date is on its region's list and outside the avoid windows.
- Every venue is fictional. With round 1's thirteen, I have now searched all 33 named venues myself.

**On severity**

I kept round 1's calibration:
- V4, an animated line under the 3 px floor, was a should. So R2-1 to R2-3 are shoulds.
- V8, a budget with no stated settings that missed y 1300 by a little at the usual ones, was a could. R2-5, R2-7 and R2-10 are the same kind.
- V10, two fields that disagreed, was a could. R2-4, R2-6 and R2-8 are fields that disagree with the card's own layout, so they are coulds too.
- V9, a reference with nothing to point at, was a could. R2-9, a missing place for a line that is already at the floor, is a could too.

### Checks run

| Check | Result |
|---|---|
| `node design/invitations-2026/tools/check-slate.cjs`, with the Google Fonts lookups, at the start and at the end of the pass | `ok: true`; 0 problems; 1 warning; exit 0 both times |
| Warning: "D14: ink #f3e8d2 on paper #93362a is 6.2:1 (aim for 7:1 for small text)" | Answered in `warning_answers`, and the answer holds. I recomputed 6.17:1, and 9.17:1 on the Nischitartham's indigo. That is above the 4.5:1 floor, the smallest type on the panel is 40 px, and the panel is M4's fix. |
| `node tools/slate-to-md.cjs art-direction/slate.json` to a scratch file, compared with `SLATE.md` | identical |
| Field diff of `slate.json` against HEAD | 15 fields changed: S02 concept and fonts.notes; S05 craft_system, film.treatment and film.engine_work; S06 fonts.notes; D13 craft_system; D14 craft_system and risks; D15 concept, fonts.notes and risks; D16 concept and craft_system; D19 concept. Each change maps to a V item, and nothing else moved. |

**Collection counts, all within the checker's rules**
- Site styles: ROYAL 5, TRADITIONAL 3, ILLUSTRATED 3, FLORAL 2, MODERN 3, MINIMAL 4.
- Every preset is used 1–3 times.
- Script faces: Pinyon Script once, Corinthia once.
- Cormorant appears on S01 and D12 only.
- 4 museum designs, 16 designs with prominent Indian script, and 4 warm light papers.

### Round-1 items

The design and culture reviews' musts and shoulds that round 1 found fixed sit in fields this round did not touch, apart from the 15 above. Those 15 keep them (list under the table), so round 1's tables for the reviews stand.

| Item | Status | What I checked |
|---|---|---|
| V1 · must · D15 colophon | fixed | The colophon is now 40 px in fonts.notes, the concept and risk (5). In Arima at 40 px: "Thiru. N. Sundaram &" 390, "Tmt. S. Revathi" 261.4, "Coimbatore" 205.9, "Mr. Gopakumar Pillai &" 417, "Mrs. Sreelatha" 260.9, "Thekkedath House," 339.8 and "Palakkad" 165, all inside the 444 px columns. "Thekkedath House, Palakkad" would be 514.3, so it is broken where the slate breaks it. "Thirteen rows" (nine plus four) is true. |
| V12 · could · D15 | fixed | The welcome and உ are at 44 px. The welcome is 697.3 px in 936. The ladder reads 120 / 110 / 44 / 40. |
| V2 · should · S02 reception | fixed | आशीर्वाद over समारोह at 150 px: 505.5 and 420.0 px (one line would be 957.8). "Saurabh" over "& Pragya" at 140 px: 516.9 and 595.8 px (one line 1147.7). The names run y 783–1063 at the stated settings. The date ends at y 1119 at the stated settings and y 1179 at the usual ones, and the slate says "near y 1180". |
| V3 · should · S05 | fixed | "a 320 px circle (300 px if the date slips)". Centred at y 400, it spans y 240–560, clear of the Bismillah and of the cartouche rule at y 584. |
| V4 · should · S05 | fixed | "3 px silver lines at 40% opacity", in craft_system, film.treatment and film.engine_work. |
| V7 · could · S05 | fixed | "One deliberate 3 px gap". |
| V5 · should · D14 | fixed | The settings are stated in craft_system and risk (7), with the overrun rule. My stack gives names at y 869.8–1089.8 and a date ending at y 1254.6, as the slate says, or y 1333.0 at the usual settings, which risk (7) also states. |
| V6 · should · D16 | fixed | The inner ring is 236 px, about 6 px inside the outer. JAISALMER sits on the horizontal diameter. Its ink is 213.9 × 30 px, so its corners are 108 px from the centre, against the inner ring's inner edge at 116.5 px. 2028's ink is 90.6 px. The rule to grow the postmark is written. |
| V8 · could · S05 | fixed | The settings are stated. The names run y 936.4–1036.4, and the date ends at y 1244.4, or y 1314.4 at the usual settings. |
| V9 · could · D13 | fixed | "on a 6 px pick grid". |
| V10 · could · D19 | fixed | Both fields say "y 1680", and no "1690" is left. |
| V11 · could · S06 | fixed | வரவேற்பு is 701.0 px in the 708 px column, and the slate notes it. |
| V13 · could · S07 | declined; the reason holds | The host line is 600.4 px in a 672 px field. PRODUCTION's 34 characters and 12 lines are both "about", and breaking the line would trade one for the other (thirteen lines become fourteen). The editor leaves the choice to the art director and shows that the budget allows it. |

**Earlier review fixes in the changed fields, still in place**
- D14 keeps M4's madder panel with the ochre channel, and the straight-edged crown.
- S05 keeps S05-1's 320 px star and S8's flat silver.
- D16 keeps S7's flat-tint vignettes and the 10 px hatching pitch.
- D13 keeps S7's 3 px stripe on a 12 px period.
- D15 keeps M1's ladder.
- S02 keeps the 3 px knot gaps.

No `art_source` field changed, so round 1's museum crops stand.

### Independent checks

#### Script lines

I ran round 1's checker again on all 76 lines, and it passed. Each line is exact or a documented derivation, is NFC, and every glyph is in its named face.

By hand, I checked 21 lines across 13 designs against `culture-type.md`, `copy-deck.json` and the shaping rules.

| Line | Text | Source | What I checked |
|---|---|---|---|
| S02[0] | ॥ श्री गणेशाय नमः ॥ | invocations[0] | exact; visarga U+0903; double dandas U+0965 |
| S02[4] | आशीर्वाद समारोह | functions.RECEPTION.hi.headline | exact; the reph in र्वा; set over two lines (V2) |
| S03[0] | ওঁ প্রজাপতয়ে নমঃ | invocations[8] | exact; Bengali visarga U+0983; য় stored as য plus nukta U+09BC, so it stays NFC |
| S03[4] | পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়। | culture-type §3.7 | exact; dari U+0964; ত্র, দ্ব, ন্ত্র and the reph in র্জ, as risk (4) asks |
| S04[1] | ਮਾਈਆਂ | functions.HALDI.pa.headline | exact; bindi U+0A02 on ਆਂ, no addak |
| S04[2] | ਮਹਿੰਦੀ | functions.MEHENDI.pa.headline | exact; sihari U+0A3F stored after ਹ; tippi U+0A70 |
| S05[0] | بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ | invocations[23] | exact; alef wasla U+0671; dagger alef U+0670; full harakat in Amiri |
| S05[4] | دعوتِ ولیمہ | functions.WALIMA.ur.headline | exact; izafat zer; Farsi yeh U+06CC; heh goal U+06C1 |
| S05[5] | بوقت آٹھ بجے شب | functions.WALIMA.ur.lines[4] | exact; tteh U+0679; heh doachashmee U+06BE; yeh barree U+06D2 |
| S06[1] | சுப முகூர்த்தம் | functions.PHERAS.ta.lines[0] | exact; pulli U+0BCD in ர்த்த |
| S07[0] | ॥ શ્રી ગણેશાય નમઃ ॥ | invocations[7] | exact; Gujarati visarga U+0A83; double dandas U+0965, as in the deck; lang sa |
| S07[6] | ગણેશ સ્થાપન · મંડપ મુહૂર્ત · પીઠી | functions.WEDDING.gu.note, programme words 0–2 | the documented join with U+00B7; 445 px at 44 px in a 672 px field |
| S09[3] | समस्त राय परिवार | functions.WEDDING.hi.lines[11] | the template line with the family's surname |
| D12[0] | മനസ്സമ്മതം | culture-type §2.6 | exact; virama U+0D4D in സ്സ and മ്മ |
| D13[2] | चि. सौ. कां. | culture-type §3.1 | exact, periods included |
| D14[0] | శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు | invocations[11] | exact; virama U+0C4D in the conjuncts risk (4) names |
| D14[2] | చి॥ల॥సౌ॥ | culture-type §3.1 | exact; double dandas U+0965 |
| D15[2] | ശുഭമുഹൂർത്തം | functions.WEDDING.ml.lines[1], the label before the colon | the documented derivation; atomic chillu U+0D7C |
| D15[4] | ഏവരെയും സാദരം ക്ഷണിക്കുന്നു | functions.WEDDING.ml.lines[2] | exact; 697.3 px at 44 px (V12) |
| D17[1] | ढाई आखर प्रेम का, पढ़े सो पंडित होय ॥ | invocations[43], line 2 of 2 | the second half only, ending in ॥; the first half stays off the card |
| D19[0] | रविवार | functions.ROKA.hi.lines[4], the weekday | matches 13 June 2027, a Sunday |

#### Dates and weekdays

No event field changed in this round. I ran the round-1 tools again anyway.
- **Date lines.** All 65 have the right weekday for their ISO date (JavaScript Date, UTC).
- **Weekdays in running text.** All 96, in concepts, notes, risks and script lines, are right.
- **Hindu weddings and engagements,** each on its region's list in `calendar-2027.json` and outside the avoid windows:
  - S02, 21 January 2028 (north)
  - S03, 12 February 2027 (Bengal)
  - S06, 5 November 2027 (Tamil)
  - S07, 31 January 2027 (Gujarat)
  - S08, 23 April 2027 (north)
  - S09, 12 December 2027 (north)
  - D11, 9 May 2027 and 3 February 2027 (north; the engagement list too)
  - D13, 22 May and 14 March 2027 (Maharashtra)
  - D14, 10 March and 10 February 2027 (Telugu)
  - D15, 9 December 2027 (Tamil and Kerala) and 20 October 2027 (Tamil, the bride's side)
  - D18, 23 May 2027 (north)
  - D16, D17 and D19: 5 February 2028, 20 November 2027 and 13 June 2027, all on the north list.
- **Other traditions.** S04 (Sikh), S05 (Muslim), S10, D12 and D20 (Christian) are clear of their windows, as round 1 found.

#### Venues

Round 1 searched thirteen names, and I searched the other twenty in this pass. None is a real venue. Each name is fictional, set at a real locality.

| Venue | Design | Result |
|---|---|---|
| Kesariya Vatika Marriage Lawns, Bailey Road, Patna | S02 | not found; the nearest is Rajdhani Vatika, which is Eco Park |
| Amaltas Banquet Hall, Boring Road, Patna | S02 | not found |
| Kadambini Banquets, Southern Avenue, Kolkata | S03 | not found |
| Sudhamoyee Smriti Bhavan, Behala | S03 | not found |
| Bagh-e-Punjab Banquet Lawns, GT Road, Jalandhar | S04 | not found |
| Gulshan-e-Deccan Hall, Tolichowki | S05 | not found; Gauhar Gulshan, Omer Gulshan and Mohi Gulshan function halls are elsewhere in Hyderabad |
| Kalaivani Hall, Alwarpet | S06 | not found; the nearest is Kalaivanar Arangam, a government auditorium |
| Kanku Party Plot, Sindhu Bhavan Road | S07 | not found; the nearest is Kamuba Party Plot |
| Lehar Banquets, Alkapuri | S07 | not found |
| Yamuna Pulin Lawns, Vrindavan | S08 | not found |
| Kesar Kunj Banquets, Pitampura | S08 | not found |
| Resham Bagh Lawns, Sigra | S09 | not found |
| Mrigdav Banquets, Sarnath | S09 | not found; the nearest is Sarnath Marriage Lawn |
| The Seaface Lawns, Marine Drive | S10 | not found |
| Sea Breeze Court, Marine Drive | S10 | not found; there are "Sea Breeze" residential buildings in Bandra, Juhu and elsewhere, none on Marine Drive |
| Neptune Hall, Churchgate | S10 | not found; Neptune Courtyard is a residential project on Marine Drive |
| The Moonstone Room, Worli Sea Face | S10 | not found |
| Shubhada Mangal Karyalaya, Erandwane | D13 | not found; Manohar Mangal Karyalay is in Erandwane, and Shubhechha Mangal Karyalaya in Kothrud |
| Sri Satya Convention, Gunadala | D14 | not found; Sri Satya Bharathi Convention is in Hafeezpet, Hyderabad |
| Aamrai Lawns, Civil Lines, Kanpur | D19 | not found |

Family homes (Sinha Niwas, Basu Bari, the Dhillon home and the rest) are named after the fictional families.

**Sources**
- [Eco Park, Patna](https://en.wikipedia.org/wiki/Eco_Park,_Patna)
- [Gauhar Gulshan Function Hall](https://www.wedmegood.com/wedding-venues/Gauhar-Gulshan-Function-Hall-767081)
- [Gouhar Gulshan Function Hall](https://wedmegood.com/wedding-venues/Gouhar-Gulshan-Function-Hall-3063768)
- [Omer Gulshan Function Hall](https://www.wedmegood.com/wedding-venues/Omer-Gulshan-Function-Hall-1046147)
- [Mohi Gulshan Function Hall](https://www.wedmegood.com/wedding-venues/Mohi-Gulshan-Function-Hall-935922)
- [Kalaivanar Arangam](https://en.wikipedia.org/wiki/Kalaivanar_Arangam)
- [Kamuba Party Plot](https://www.wedmegood.com/wedding-venues/Kamuba-Party-Plot-576395)
- [Sarnath Marriage Lawn](https://www.wedmegood.com/wedding-venues/Sarnath-Marriage-Lawn-3084919)
- [Sea Breeze Apartment, Bandra](https://www.squareyards.com/mumbai-residential-property/sea-breeze-apartment/60077/project)
- [Sea Breeze Building, Juhu](https://www.squareyards.com/mumbai-residential-property/sea-breeze-building-juhu/104540/project)
- [Neptune Courtyard, Marine Drive](https://cityair.in/neptune-courtyard-marine-drive-mumbai_ppc.html)
- [Manohar Mangal Karyalay](https://www.wedmegood.com/wedding-venues/Manohar-Mangal-Karyalay-734770)
- [Shubhechha Mangal Karyalaya](https://www.wedmegood.com/wedding-venues/Shubhechha-Mangal-Karyalaya-2523373)
- [Sri Satya Bharathi Convention](https://www.wedmegood.com/wedding-venues/Sri-Satya-Bharathi-Convention-762949)

#### Widths

Measured in Chromium with the live Google Fonts, using my own script, which is independent of the fix round's tools.

| Line | Face and size | Width | Room |
|---|---|---|---|
| S07 programme, ગણેશ સ્થાપન · મંડપ મુહૂર્ત · પીઠી | Rasa 44 | 445.1 | 672 |
| S07 hosts, "Smt. Bhavnaben & Shri Hiteshbhai Desai" | Rasa italic 40 | 600.4 | 672 |
| S07 "invite you to their daughter's wedding" | Rasa italic 40 | 549.9 | 672 |
| D18 "son of Smt. Manju & Shri Suresh Daga" (36 characters) | Vesper Libre 40 | 663.2 | 936 |
| D18 "Megha & Ankit" | Gilda Display 120 | 821.8 (slate 822) | 936 |
| D13 "Ketaki & Omkar" | Yeseva One 104 | 818.0 | 936 |
| D14 "Bhavya" / "with Phanindra" | IM Fell French Canon 110 | 345.5 / 720.5 (slate "about 735") | 864 |
| D12 "Aleena with Abin" | Cormorant Upright 120 | 799.3 (slate 805) | 936 |
| D12 "Pallathussery House, Changanassery" | Forum 40 | 583.5 | 936 |
| S05 "Areeba with Adnan" | Marcellus 100, Amiri 40 | 713.3 | 856 |
| S04 "Gurleen Kaur" / "Harkirat Singh" | Alegreya SC 96 | 598.8 / 671.9 | 936 |
| D16 weekend line | Outfit SemiBold 40 | 693.9 | 936 |
| D16 "Rhea & Aman" / "5 February 2028" | Gloock 120 / 100 | 759.4 / 729.0 | 936 |
| D17 "Shruti & Melvin" | Anek Devanagari Medium 120 | 769.7 (ink 759.9) | see R2-8 |

Every line fits its room. D18's 36-character line is within PRODUCTION's "about 34", so I did not flag it.

#### Vertical budgets

Each stack is measured line by line. Script lines keep their own line-heights. The four settings are Latin line-height, names line-height, padding and the gap between groups:
- **Stated:** 1.2, 1.0, 16 px, 8 px.
- **Tight:** 1.2, 1.0, 0, 0.
- **Usual:** 1.3, 1.1, 24 px, 12 px.
- **Loose:** 1.4, 1.15, 40 px, 20 px.

Each cell gives where the names begin, then where the date ends.

| Card | Stated | Tight | Usual | Loose | In the slate |
|---|---|---|---|---|---|
| D14 wedding, panel from y 420 | 869.8 / 1254.6 | — | — / 1333.0 | — | stated settings, overrun rule (V5) |
| S05 Nikah | 936.4 / 1244.4 | — | — / 1314.4 | — | stated settings (V8) |
| S02 reception | 783 / 1119 | — | — / 1179 | — | "near y 1180" (V2) |
| S04 Anand Karaj, ੴ from y 356, 96 px of air round the names | 746.8 / 1234.8 | 714.8 / 1194.8 | 778.8 / 1306.0 | 826.8 / 1387.6 | no settings (R2-7) |
| S03 wedding, from y 144 | 550.4 / 1185.2 | 518.4 / 1137.2 | 578.4 / 1259.6 | 622.4 / 1345.0 | no start or settings (R2-5) |
| D13 wedding, from y 180 | 548.2 / 817.0 | 516.2 / 769.0 | 576.2 / 875.8 | 620.2 / 953.0 | "near y 180 … below y 600" (R2-6) |
| D12 wedding, from y 240 | 568 / 896 | 528 / 840 | 612 / 976 | 676 / 1078 | no settings (R2-10) |
| D15 wedding, from y 144 | 560 / 892 | 552 / 868 | 564 / 934 | 572 / 977 | risk (7) asks for y 600–1300; left open by the editor |
| S07 wedding, from y 290 | 616 / 1020.8 | 584 / 972.8 | 640 / 1089.2 | 680 / 1169.6 | fits at the stated, usual and loose settings |

S04 with ordinary group gaps instead of the 96 px of air ends its date at y 1058.8.

D15's names sit near y 552–572 because the specimen words take 408 px. The editor left this open, and risk (7) states the target. One 48 px ruled row before the names meets it, so I did not flag it again.

#### Fine lines

I scanned every field for widths under 3 px and for "hairline".

**Inside the ornament and still,** so brief 6.4 allows them finer:
- S02: the lens edges, the 0.8 px tassel strands and the 1.5 px cord shadow.
- S03: the 2 px fillet.
- S04: the twist line and the contact shadow.
- S05: the 1.5 px incised lines.
- S06: the 2 px korvai gap.
- S07: the 2 px zari rims and the 1% twill.
- S09, D11, D12, D16 and D19: their contact shadows, staple shadows and fringes.
- D15: the misregistration.
- D20: the crackle.

**Lines at 3 px or more,** at the floor:
- S06's and S07's zari.
- S09's label rule.
- S10's grooves.
- D12's kara lines and 4 px cross.
- D13's zari line.
- D15's grid and targets.
- D16's killer bars and rings.
- D17's rule.

**Under the floor where the floor applies:**
- D12's "hairline" divider, beside the text and drawn outward (R2-1).
- D14's 2–3 px kalam rule, which frames the text panel (R2-2).
- S04's darn rows, which a committed film item draws row by row (R2-3).

**S08's moving shadow is not in that class.** It is a 1.5 px offset with a 2 px blur at 22%, a soft tone rather than a line, so it cannot alias as V4's lines would. Whether its swing reads at 480p is a build question (central team, item 5).

#### Buildability

I read the concept, signature_device and craft_system of all 19 designs again, looking for anything a builder would have to guess. Apart from R2-1 to R2-10, they build as written.

S09's rule shows the standard: "One 3 px label rule in the accent, 120 px long and starting at x 144".

### Remaining issues

#### R2-1 · should · D12 · craft_system, film.treatment, palette.notes, art_source.notes and why_not_ai · the one divider is an unspecified "hairline"

**Where**
- `craft_system`: "Ornament vocabulary: the kasavu, the cross on the lotus and one gold hairline divider"; "the rules and the divider are geometry with grain only".
- `film.treatment`: "a gold hairline divider draws outward".
- `palette.notes`, `art_source.notes` and `why_not_ai` repeat "hairline".

**Problem**
- The divider is the only line beside D12's text, and the slate gives it no width, length or place. Every other line on the card is specified: the kara's two 3 px lines and the 4 px cross.
- "Hairline" with no width suggests the "about 1.2 px" that brief 6.4 allows only for hairlines inside the ornament, "because the film shows the art whole". A divider is a rule beside the text, so it is 3 px. Brief §4.3's size table says "Hairlines and foil rules: 3 px minimum", and PRODUCTION says "rules 3 px". S06 shows the project's usage when it says "3 px hairlines".
- At 1.2 px, the divider is 0.4 px on a phone and 0.5 px in the 480p film.
- The film draws it outward. That is V4's case: an animated line under the floor (A25).

**Fix**
- `craft_system`: replace "one gold hairline divider" with: "one gold divider: a 3 px #b8913a rule, 120 px long, centred on the column between the last family line and the date (on the wedding card, between 'Pallathussery House, Changanassery' and 'Saturday, 16 October 2027'), 16 px clear above and below, set in the text layer as a `divider` so the film draws it outward and the site art drops it".
- The divider adds about 27 px. The date then ends near y 923 at Latin line-height 1.2, or near y 999 at 1.3.
- In `film.treatment`, `palette.notes`, `art_source.notes` and `why_not_ai`, change "hairline" to "divider":
  - "a gold divider draws outward";
  - "the kara, the cross, the lotus and the divider only";
  - "the one gold divider";
  - "the kara, the cross and the divider only".

#### R2-2 · should · D14 · craft_system · the double kalam rule's lines go down to 2 px

**Where**
- `craft_system`: "The double kalam rule is two iron-black #2a1f1a lines 7 px apart, each 2–3 px wide". The text panel is "framed by the double kalam rule".
- `film.engine_work` offers the central team "the kalam double lines tracing themselves around the panel, iron line first and madder after".

**Problem**
- The rule frames the text panel. Brief 6.4 sets frames round the text at 3 px. Brief §4.3's size table says thinner lines vanish at phone size.
- A 2 px iron line is 0.7 px on a phone and 0.9 px in the 480p film. The double rule would then read as one ochre or madder band, and lose the two kalam lines that are D14's signature.
- If the central team takes the tracing item, the iron line traces alone first. That is V4's case.

**Fix**
- `craft_system`: "each 3–4 px wide (the kalam's pressure varying along the line, never under 3 px)".
- The rule is then 13–15 px across. Re-check the 16 px between the panel's top and the text against the wider rule.

#### R2-3 · should · S04 · craft_system (the bagh diamond) · darn rows far finer than S7's floor, stitched on screen

**Where**
- `craft_system`: "the bagh diamond (96 px, darn rows 2.2 px apart on a 3 px grid in golds #E3A73A and #F2C46B, the Anand Karaj card's closing mark, its darn rows kept as separate paths in stitching order so the film can stitch it)".
- `film.engine_work`: "Committed, built centrally: … the bagh diamond at its foot stitches itself row by row" (cd-a-03).

**Problem**
- S7, as the editor applied it, says nothing repeats finer than a 10 px period with 3 px lines, unless it stays at 5% contrast or less.
- These rows repeat every 2.2 px. That is 0.8 px on a phone and 1.0 px in the 480p film.
- The two golds differ by about 15% (1.31:1). Nothing says the ground between the rows is gold rather than surmai, so the contrast is at least that.
- The committed film item draws these rows one at a time. That is V4's case: lines under the floor moving on screen, which shimmer in H.264 (A25).
- Neither S7's fix nor round 1 covered this.

**Fix**
- `craft_system`: "the bagh diamond (96 px): a solid #E3A73A diamond with its darn rows laid over it as 3 px #F2C46B floats on a 10 px pitch (nine rows), each row a separate path in stitching order".
- Nothing in it then repeats finer than 10 px, and each row is 1.3 px in the film.
- If denser darning is wanted, keep the rows 3 px wide on a 6 px pitch in two golds no more than 5% apart (for example #E9AF48 over #E3A73A), and have the film stitch them two rows at a time.

#### R2-4 · could · D14 · film.treatment · a divider the cards do not have

**Where.** `film.treatment`: "the kalam dividers draw out from their centres".

**Problem**
- Neither card has a divider:
  - The grid lists the wedding card's groups (the invocation with శుభలేఖ, the hosts, the invitation, the names, the parents and the date), and none is a divider.
  - The ornament vocabulary is "the double rule, the corner knots and the palampore, nothing else".
  - The measured budget (the date near y 1255) counts no divider.
- The double rule frames the panels. A frame tagged `divider` would drop out of the site art, which STUDIO allows only for rules between text lines.
- The central engine item is a different motion: the double lines tracing themselves round the panel.

**Fix**
- Replace the clause with: "the double kalam rule is on the card at frame 0 with the panels (its tracing round the panel is the central team's decision, cd-b-10)".
- If the art director wants D14 to keep one of the four outward-drawn dividers that S1 allowed, define it instead: "a 160 px double kalam rule centred 8 px under శుభలేఖ, set in the text layer as a `divider`". Then restate the date end, about y 1277 at the stated settings.

#### R2-5 · could · S03 · craft_system (grid), risks (6) and film.treatment · the wedding column has no start, and the film's divider is not on the card

**Where**
- `craft_system`: "Grid: 12 columns, 72 px side margins, the text centred in the bare floor".
- Risk (6): "keep it at 300 px across so the names and the date stay inside y 600–1300 (the date ended near y 1245 with the old sizes and moves up with the 100 px headline; re-measure on the render)".
- `film.treatment`: "the details fade up under a paddy-loop divider".

**Problem**
- The slate gives no start and no settings for the wedding card. From y 144, with the 210 px prajapati between the names, the names begin at y 550, 578 or 622 and the date ends at y 1185, 1260 or 1345 (stated, usual or loose).
- The span from the names to the date is then 635, 681 or 723 px, and y 600–1300 leaves 700 px.
- So the card fits at the stated and usual settings only if the column starts lower than y 144, and it does not fit at the loose ones.
- Risk (6)'s "near y 1245 … moves up" gives the builder no start.
- The craft_system has no divider, so the film's paddy-loop divider has no place. Between the names and the date it fits only at the stated settings.

**Fix**
- In the grid, add: "Wedding card: Latin at line-height 1.2, the names at 1.0 with the 210 px prajapati between them, 8 px between groups; the invocation's top near y 194, so the names begin near y 600 and the date ends near y 1235".
- Then either drop "under a paddy-loop divider" from `film.treatment`, or place it: "a paddy-loop divider about 32 px tall in rice-paste white, in the text layer as a `divider`, 8 px under the groom's parents". The date then ends near y 1275.
- Update risk (6) to these numbers.

#### R2-6 · could · D13 · risks (5), craft_system (divider) and film.treatment · a column start that puts the names above y 600, and a divider with no place

**Where**
- Risk (5): "start the column near y 180 so the names begin below y 600".
- `craft_system`: "the one divider is a 3 px zari line 120 px long, drawn into the cloth layer so it stays still in the film".
- `film.treatment`: "the names and the Marathi headline ink in over the zari divider, which is part of the still cloth".

**Problem**
- From y 180, the names begin at y 548 at the stated settings, or y 576 at the usual ones. Either way they are above y 600, so the risk's instruction does not do what it says.
- The divider has no place. The treatment puts it among the text lines, but it is in the cloth layer. The site's text-free art would then keep a 120 px zari line in the middle of the text zone, where STUDIO says a divider must not stay.

**Fix**
- Risk (5): "start the column near y 235, so the names begin near y 600 (y 631 at line-height 1.3) and the date ends near y 870 (y 931)".
- `craft_system`: place the zari line outside the text block, in the cloth, "centred on the column, 32 px above the narali edge".
- `film.treatment`: "the names and the Marathi headline ink in over the still cloth".

#### R2-7 · could · S04 · craft_system and risks (3) · the Anand Karaj budget rests on unstated settings and a reference to an old layout

**Where**
- `craft_system`: "with ੴ below it at the head of the text, which starts about 150 px higher than under the old 374 px panel, so the names get about a name-height (96 px) of air above and below and the date still ends above y 1300".
- Risk (3): "keep the band at 0.5× off the top edge and the bagh diamond at the foot so the names keep their air and the date ends above y 1300, and add nothing".

**Problem**
- "150 px higher than under the old 374 px panel" refers to a layout the builder does not have. The band is now 340 px.
- No settings are given. With ੴ 16 px under the band and 96 px of air above and below the names, the date ends at y 1235 (stated settings), y 1306 (usual) or y 1388 (loose).

**Fix**
- Replace the clause with: "with ੴ 16 px under the band (y 356, at line-height 1.55), Latin at line-height 1.2, the names at 1.0, 8 px between groups and 96 px of air above and below the names: the date ends near y 1235. If it ends below y 1300, take air from round the names (down to 64 px), never the type".
- Match risk (3) to it. At the usual settings, 64 px of air ends the date near y 1242.

#### R2-8 · could · D17 · concept (save-the-date) and craft_system · "Melvin" cannot sit on the indigo, and the rule has no place

**Where**
- `concept`: "'Shruti & Melvin' knocked out in paper across the pair at 120 px (y 620–702), 'Shruti' on the vermilion, the '&' on the plum lens and 'Melvin' on the indigo, each end at least 24 px inside its disc's edge".
- `craft_system`: "One 3 px two-colour rule (vermilion butted to indigo) is the only divider."

**Problem**
- In Anek Devanagari Medium at 120 px, the line is 769.7 px, with 759.9 px of ink.
- With each end 24 px inside its disc across y 620–702, the ink must sit in x 151–931. "Melvin" then begins at x 594–615.
- Its M, 77 px of ink, falls on the plum lens. The lens's right edge runs from x 683 at y 620 to x 665 at y 702, so only "elvin" is on the indigo.
- Moving the line far enough right would break the 24 px rule by about 70 px. "Shruti" and the "&" are where the concept says.
- The two-colour rule has no length or place on the wedding card. The film draws it outward after the discs settle.

**Fix**
- `concept`: "'Shruti' on the vermilion, the '&' on the plum lens and 'Melvin' starting on the lens and running onto the indigo".
- `craft_system`: "a 3 px rule 240 px long, centred at x 540 (vermilion x 420–540, indigo x 540–660), 24 px under 'invite you to their wedding' and above the families' columns, in the text layer as a `divider`".

#### R2-9 · could · D16 · craft_system · the killer-bar divider has no place on the wedding card

**Where**
- `craft_system`: "Five 3 px wavy killer bars are the divider."
- `film.treatment`: "the killer-bar divider draws outward".

**Problem**
- On the save-the-date the bars are placed: they end at the stamp's edge.
- On the wedding card the slate gives them no length, spacing or place. Five wavy bars make a block of real height, which moves every line under it.

**Fix**
- `craft_system`: "on the wedding card, five 3 px wavy killer bars 8 px apart, 240 px long, ranged left at x 72, between the weekend line and 'The Wedding Weekend', 16 px clear above and below, in the text layer as a `divider`".
- Then confirm that the names still fall near the concept's y 980–1100.

#### R2-10 · could · D12 · craft_system (grid) · no settings, and the names can start above y 600

**Where.** `craft_system`: "the cross at y 150–240 with the blessing line under the lotus".

**Problem**
- The column starts under the cross, and the slate gives no settings.
- At Latin line-height 1.2, the names at 1.0 and 8 px gaps, the names begin at y 568, above y 600.
- At 1.3, 1.1 and 12 px, they begin at y 612.
- The other fixed cards now state their settings, so a builder may well reach for 1.2.

**Fix.** Add to the grid: "Latin at line-height 1.3, the names at 1.1 and 12 px between groups, the blessing line 24 px under the lotus: the names begin near y 612, and the date ends near y 999 with the divider (R2-1)".

### For the central team

1. **Canva font menu (S4).** Unchanged from round 1.
2. **D17-1 research note.** Still not written: `culture-type.md` line 178 still gives the doha's two halves together, with no note that पोथी पढ़ि पढ़ि जग मुआ is not for wedding cards.
3. **Build-time measurements.** Unchanged: the "Left open" items in `slate-changes.md`, plus V11's title and D15's names start.
4. **Dates offered but not taken.** Unchanged: D11 7 May, S08 25 April and D19 16 May.
5. **S08's raking light (committed).** The designer's shadow is a 1.5 px offset with a 2 px blur at 22%. In the 480p film that is 0.7 px. It will not alias, but it may not be seen to move. Give the light's swing at least 3–4 px of shadow travel at 1080, and check a 480p render.
6. **S02's latkan sway (a central decision).** The latkans are 40–60 strands at 0.8 px. If the sway is committed, have the strands grouped into locks of 3 px or more first. Otherwise the moving strands will shimmer at 480p (A25).

## Round 3 · 6 December 2026

This is the third adversarial verify pass. It follows fix round 2 in `slate-changes.md` ("Fix round 2 · 6 December 2026 · the verifier's round-2 open items"), which answered round 2 above.

**Inputs**
- `art-direction/slate.json`, sha1 `eb91cbc4a9628f199cfeb6b51e52a7aca0c03d20`, the fix round's "after". It was the same at the start and at the end of the pass. HEAD (`2be1bcc`) still holds the round-1 file (`85b610b5…`). Against round 2's input (`5555f16b…`), 23 fields in seven designs changed and nothing else; they are listed under "Checks run".
- `SLATE.md`, sha1 `d3ad0b5c4ebdb4769a56006cd3ac097639c418ab`.
- `slate-changes.md` (fix round 2) and rounds 1 and 2 of this file.

**Held against:** the same sources as rounds 1 and 2: `PRODUCTION.md`, `studio/STUDIO.md`, `SLATE-SPEC.md`, `research/brief.md` (§4.1, §4.3, §6.4 and A25), `culture-type.md`, `copy-deck.json`, `calendar-2027.json` and the museum catalogue, with the design review's S1 and S7 as the editor applied them. For figures and contrast I also used `tools/CANVA.md` and the contrast thresholds in `tools/render-card.cjs`.

I did not edit `slate.json` or `SLATE.md`. My scratch tools and outputs are in the session scratchpad, in `slate-verify-r3/`.

### Verdict

**Pass.** No must or should remains. Three coulds do.

All ten round-2 items are closed. R2-1 to R2-10 are fixed as asked, or by the first of the options I gave, and my own measurements confirm each fix. Fix round 2 declined nothing, and each of its six departures from my wording is sound. Every earlier decline still holds.

The three coulds are new in this pass:
- R3-1 and R3-3 have been in the slate since round 1, and I missed them in rounds 1 and 2.
- R3-2 opened in fix round 2, when R2-9's fix tied the killer bars' weight and pitch to the wedding card. The editor saw the gap and wrote the answer in `slate-changes.md`, but that file is not part of the designer's brief.

**What remains**

| Issue | Severity | Design | Field | Problem |
|---|---|---|---|---|
| R3-1 | could | S03 | fonts.notes, with the grid in craft_system | "Sangeet Sondhya" at 130 px is 867.4 px in the cut the slate names. It is centred in the bare floor, which the alpana narrows on the left, and the slate gives the floor no width at the headline. "“Anirban” is 402 px" is the width in another cut; the slate's cut gives 409.7 px. |
| R3-2 | could | D16 | craft_system | The save-the-date's five killer bars have no weight, pitch or wave. Fix round 2 tied those to the wedding card. |
| R3-3 | could | D14 | fonts.notes | Sorts Mill Goudy "supplies the lining figures", but its default figures are old-style. They line only with lnum, which the slate states for every other old-style face. |

**What holds**
- Every round-2 fix is in `slate.json`, and each one checks out (table below).
- The 23 changed fields carry only those fixes, and they keep every earlier review fix they hold.
- The checker passes with its live Google Fonts lookups. Its one warning is answered soundly.
- `SLATE.md` matches a fresh regeneration byte for byte.
- All 76 script lines match their sources. This round I checked 28 more by hand, across 15 designs, none of them among round 2's 21. I also rendered round 2's 21 again.
- All 65 date lines are right, and so are the 98 weekday-and-date mentions in running text. Every Hindu wedding and engagement date is on its region's list and outside the avoid windows.
- Every venue is fictional. No venue has changed since HEAD, and I searched 12 of the 33 again myself, choosing the names most likely to match a real place.
- Contrast, figures and the 3 px floor hold. The details are under "Independent checks".

**On severity**

I kept the calibration of rounds 1 and 2:
- R3-1 is a width budget with no stated room. That is the same kind as V8, R2-5 and R2-7 (budgets with no stated settings), so it is a could. It is not V2's should: V2's title was wider than its stated column, while this line fits the stated 936 px measure, and only the unstated alpana can take its room.
- R3-2 is a missing specification for still art lines, like R2-9, so it is a could.
- R3-3 is a note that the face does not bear out. PRODUCTION already sets lining-nums on every date and time, and every figure on D14 is in a date or a time, so it is a could.

### Checks run

| Check | Result |
|---|---|
| `node design/invitations-2026/tools/check-slate.cjs`, with the Google Fonts lookups, at the start, mid-pass and at the end | `ok: true`; 0 problems; 1 warning; exit 0 each time |
| Whether the lookups really run | A scratch copy of the slate with D20's text face misspelt "Crimson Prox" fails with "font "Crimson Prox" (D20) is not on Google Fonts under that exact name". |
| Warning: "D14: ink #f3e8d2 on paper #93362a is 6.2:1 (aim for 7:1 for small text)" | Answered in `warning_answers`, and the answer holds. I recomputed 6.17:1 on the madder panel and 9.17:1 on the Nischitartham's indigo. Both are above the 4.5:1 floor, and the smallest type on the panel is 40 px. Fix round 2 changed D14's rule and grid, not its palette or sizes. |
| `node tools/slate-to-md.cjs art-direction/slate.json` to a scratch file, compared with `SLATE.md` | identical (`cmp`) |
| Field diff of `slate.json` against round 2's input (`5555f16b…`, the fix round's saved "before") | 23 fields changed: S03 craft_system, film.treatment and risks; S04 craft_system, art_source.notes, film.engine_work and risks; D12 craft_system, palette.notes, art_source.notes, film.treatment and why_not_ai; D13 craft_system, palette.notes, art_source.notes, film.treatment and risks; D14 craft_system, film.treatment and risks; D16 craft_system; D17 concept and craft_system. A word diff of each shows only the R2 edits. Nothing outside `designs` changed, `warning_answers` included. |
| Google Fonts CSS API for the 42 families the designs set: the 41 in the five `fonts` fields, and Tiro Bangla, which only S03's `fonts.notes` names | HTTP 200 for each, with the subsets its designs need |
| Every earlier must and should fix, by a presence check on the current file | All present: M1's ladders in all 19 designs, M2–M15, the culture fixes, V1–V6 and R2-1 to R2-3. The script flagged M10, V1 and V4 because its patterns were too strict. I read each in context, and each is fixed. |

**Collection counts, all within the checker's rules**
- Site styles: ROYAL 5, TRADITIONAL 3, ILLUSTRATED 3, FLORAL 2, MODERN 3, MINIMAL 4.
- Every preset is used 1–3 times.
- Script faces: Pinyon Script once, Corinthia once.
- Cormorant appears on S01 and D12 only.
- 4 museum designs, 16 designs with prominent Indian script, and 4 warm light papers.

### Round-2 items

"My stack" is my own line-by-line measurement in Chromium with the live fonts, at the settings the slate now states.

| Item | Status | What I checked |
|---|---|---|
| R2-1 · should · D12 divider | fixed | `craft_system`: "a 3 px #b8913a rule, 120 px long, centred on the column just above the date with 16 px clear above and below", placed on both cards, in the text layer as a divider. No "hairline" is left in D12, and the four other fields say "divider". My stack: on the wedding card the divider at y 928–931 and the date ending at y 999; on the Manasammatham the names at y 718–824, the divider at y 840–843 and the date ending at y 911. "Just above the date" is the right reading of my fix for the Manasammatham, whose families come before the names. |
| R2-2 · should · D14 kalam rule | fixed | "each 3–4 px wide (the kalam's pressure varying along the line, never under 3 px), so the rule is 13–15 px across". When the editor re-checked the 16 px, as I asked, they moved the text to 16 px inside the rule (y 451), which leaves about 22 px to the invocation's ink. My stack: names at y 884.8–1104.8, date ending at y 1269.6 at the stated settings. Risk (7) gives the same, y 1340 at the usual settings, and the overrun rule. |
| R2-3 · should · S04 bagh diamond | fixed | "a solid #E3A73A diamond, kept as its own path, with its darn rows laid over it as 3 px #F2C46B floats on a 10 px pitch, nine rows". Nine rows on a 10 px pitch span 83 px of the 96 px diamond, and nothing repeats finer than S7's 10 px. `art_source.notes` and the committed engine item agree. Keeping the solid diamond as its own path is a sound addition, and leaving out my denser alternative keeps the slate to one instruction. |
| R2-4 · could · D14 film divider | fixed, first option | `film.treatment`: "the double kalam rule is on the card at frame 0 with the panels (its tracing round the panel is the central team's decision, cd-b-10)". Neither D14 film draws a divider. |
| R2-5 · could · S03 wedding column | fixed, first option | The grid states the start (the invocation's top near y 194) and the settings. My stack: names from y 600.4, date ending at y 1235.2. Risk (6) matches, gives y 1310 at the usual settings and says "add no … divider". The paddy-loop divider is gone from `film.treatment`. |
| R2-6 · could · D13 | fixed | Risk (5): the column starts near y 235, at stated settings. My stack: names from y 603.2, date ending at y 872. The zari line is in the cloth, "centred on the column 32 px above the narali edge", about 230–330 px below the last line. `palette.notes`, `art_source.notes` and `film.treatment` no longer call it a divider. |
| R2-7 · could · S04 budget | fixed | "ੴ 16 px under the band … its line box from y 356", with the settings and the 96 px of air. The "374 px panel" is gone. My stack: names at y 746.8–986.8, date ending at y 1234.8, diamond ending at y 1498.8. Risk (3) matches. Its usual-settings figures are 8 px above my round-2 ones because ੴ is now pinned at y 356, and that is right. |
| R2-8 · could · D17 | fixed | `concept`: "“Melvin” starting on the lens and running onto the indigo". The ink is 759.9 px in 780.7 px of room (x 150.7–931.4). `craft_system` places the rule: 240 px, centred at x 540, 24 px clear under "invite you to their wedding" and above the families' columns, in the text layer as a divider. The venue line then ends near y 1615 (y 1660 at 1.3), inside y 1700. |
| R2-9 · could · D16 wedding-card bars | fixed | Five 3 px wavy bars on an 11 px pitch (8 px clear), 240 px long at x 72, waves in step, about 6 px from crest to trough on a 40 px wavelength, 53 px tall, with 16 px clear above and below, in the text layer. The editor read my "8 px apart" as 8 px clear. That was right: an 8 px pitch with 3 px bars would break S7's 10 px floor, so my wording was the error. My stack: bars at y 574–627, names at y 979–1099, date ending at y 1155. The save-the-date's bars are R3-2. |
| R2-10 · could · D12 grid | fixed | "the cross on its lotus at y 150–240 and the blessing line 24 px under the lotus (its line box from y 264); Latin at line-height 1.3, the names at 1.1 and 12 px between groups". The names begin at y 612 (the R2-1 row). "90 px tall from the head of the cross to the foot of the lotus" now agrees with y 150–240. |

**Earlier review fixes in the changed fields, still in place**
- S03 keeps M7's exact mirror, with the hand only in each stroke, and the Gaye Holud's 12% of pixels off the haldi hue (A4).
- S04 keeps the band at 0.5× off the top edge.
- D12 keeps M10's drawn kasavu (no museum art, a plain flat kara) and D12-2's 40 px blessing.
- D13 keeps S7's 3 px stripe on a 12 px period, V9's 6 px pick grid and risk (6), which keeps the family-deity line off the card.
- D14 keeps M4's madder panel with the ochre channel, and V5's stated settings, now 15 px lower.
- D16 keeps V6's 236 px inner ring, S7's flat-tint vignettes and the 10 px hatching pitch.
- D17 keeps M3's discs (640 and 540 px, overlapping by 320 px) and D17-1's one-line Kabir.

**Declines, all rounds**

| Decline | Round | Holds? |
|---|---|---|
| M3 (D17): the discs overlap by 0.59, not a third | review round | Yes. A third leaves a lens too narrow for the date that M3 puts in it, and the date fits the lens at 0.59. |
| S9 (D16): the column at x 72, not x 120 | review round | Yes. "Flush with the sheetlet" is x 72 for the 936 px sheetlet. |
| S4: the Canva font menu | review round | Yes, as a decline from the slate. The check needs the Canva editor, and every design flags its families and names a fallback. It stays open (central team, item 1). |
| S09-1: no turmeric board | review round | Yes. #f3dc9a is brief A4's AI haldi wash, which the client's rule forbids. |
| D17-1: Kabir on one line | review round | Yes. The line is 610.9 px at 44 px, and two lines would run into M3's vermilion disc. |
| D12-2: the blessing at 40 px | review round | Yes. "About 32 px" is under the 34 px floor for a lone short line, and 40 px is on the ladder. |
| D19-3: the Ganesh line at 40 px at y 150–200 | review round | Yes. y 76–112 is above the safe area, which starts at y 144, and 36 px would add a fifth size to a four-size ladder. On the chipboard it is 5.22:1. |
| S02: the 3 px crossing gap | review round | Yes. 3 px is the floor. |
| D15: the engagement word at 110 px | review round | Yes. It keeps the ladder at 120 / 110 / 44 / 40. |
| D17-1's research note | review round | Still open, outside the slate (central team, item 2). |
| V13 (S07): the host line kept on one line | fix round 1 | Yes, as round 2 found. The line is 600.4 px in 672, and breaking it makes fourteen rows. |
| V4, V8 and V6: applied on a narrower ground or with a clarification | fix round 1 | Yes, as round 2 found. |
| Fix round 2: nothing declined, six departures from my wording | fix round 2 | Each is sound (rows above). |

### Independent checks

#### Script lines

I ran my line checker again on all 76 lines. It flags only the two documented derivations, and I read both against their sources:
- Each line is exact against its copy-deck path or `culture-type.md`, or contained in the deck value it cites, or is one of those two derivations. S07[6] joins three of the deck's programme words with U+00B7, and S09[3] puts the Rai surname into the deck's "समस्त शर्मा परिवार" template.
- Every line is NFC, and every character is in its script's block.
- By the deck's status, 24 lines are verified, 24 common practice, 21 draft-native and 7 from `culture-type.md` alone.

By hand, I checked 28 lines across 15 designs that rounds 1 and 2 did not hand-check:
- Each was rendered in its slate face and size in Chromium with the live Google Fonts.
- The DevTools protocol (`CSS.getPlatformFontsForNode`) showed that the named face drew every glyph, with no fallback.
- I inspected the shaping in each render.

| Line | Text | Source | What I checked |
|---|---|---|---|
| S02[1] | हल्दी | functions.HALDI.hi.headline | exact; half-form ल्द (virama U+094D); Rozha One 150 px, 270.0 px in the 840 px column |
| S02[3] | महिला संगीत | functions.SANGEET.hi.alternatives.headline[1] (culture-type §3.6, UP and Rajasthan) | exact; anusvara U+0902; Rozha One 150 px, 734.6 px in 840 |
| S03[1] | শুভ বিবাহ | functions.WEDDING.bn.headline | exact; i-kar U+09BF stored after ব; Galada 100 px, 344.0 px |
| S03[2] | গায়ে হলুদ | functions.HALDI.bn.headline | exact; য় stored as U+09AF U+09BC, so it stays NFC; Galada 130 px, 468.9 px |
| S03[3] | তুমি রবে নীরবে হৃদয়ে মম | invocations[44] (§2.7, Tagore, public domain) | exact; ri-kar U+09C3 in হৃ; Tiro Bangla 44 px, 426.7 px |
| S03[6] | প্রীতিভোজ | functions.RECEPTION.bn.lines[1] | exact; ra-phala in প্র; two-part o-kar U+09CB; Tiro Bangla 44 px, 178.9 px |
| S04[0] | ੴ | invocations[17] (§2.4, the recommended default) | exact; one code point, U+0A74; Tiro Gurmukhi 56 px, 64.9 px |
| S04[3] | ਜਾਗੋ | functions.SANGEET.pa.headline (§3.6) | exact; hora U+0A4B; Tiro Gurmukhi 120 px, 187.9 px in the 832 px column |
| S05[1] | دعوتِ نکاح | functions.NIKAH.ur.headline | exact; izafat zer U+0650; keheh U+06A9, the Urdu kaf; Noto Nastaliq Urdu 52 px, 215.6 px |
| S05[2] | رسمِ حنا | functions.MEHENDI.ur.headline (§3.5) | exact; izafat zer; Noto Nastaliq Urdu 52 px, 144.4 px |
| S06[0] | உ | invocations[9] (§2.2) | exact; U+0B89; Tiro Tamil 48 px, 48.2 px |
| S06[2] | வரவேற்பு | functions.RECEPTION.ta.headline | exact; pulli U+0BCD in ற்ப; Tiro Tamil 130 px, 701.0 px in 708 (V11) |
| S07[1] | શુભ લગ્ન | functions.WEDDING.gu.headline | exact; conjunct ગ્ન; Shrikhand 88 px, 352.3 px (slate 352) |
| S07[3] | હસ્તમેળાપ | functions.WEDDING.gu.note, programme word [4] | contained in the deck's programme; conjunct સ્ત; Rasa 44 px, 144.9 px |
| S07[7] | સ્નેહ મિલન | §3.9 (Gujarati), and programme word [6] | contained; conjunct સ્ન; Shrikhand 120 px, 585.5 px in 672 |
| S08[4] | संगीत संध्या | functions.SANGEET.hi.headline | exact; conjunct ध्य; Rozha One 140 px, 621.9 px in 760 |
| S08[5] | प्रीतिभोज | functions.RECEPTION.hi.alternatives.headline[2] (§3.9) | exact; rakar in प्र; Rozha One 140 px, 468.0 px |
| S09[2] | दर्शनाभिलाषी | functions.WEDDING.hi.alternatives.sectionHeads[0] (§3.1) | exact; reph in र्श; Eczar 44 px, 211.4 px |
| S09[7] | स्वागत समारोह | functions.RECEPTION.hi.alternatives.headline[1] (§3.9) | exact; conjunct स्व; Eczar SemiBold 104 px, 611.7 px in 864 |
| D11[3] | रोका | functions.ROKA.hi.headline (§3.3) | exact; Yatra One 130 px, 236.9 px |
| D13[0] | ॥ श्री गणेश प्रसन्न ॥ | invocations[6] (§2.2, Maharashtra) | exact, with spaces inside the double dandas (U+0965) as the deck has them; श्र and न्न; Tiro Devanagari Marathi 44 px, 317.2 px; lang mr |
| D13[1] | शुभविवाह | functions.WEDDING.mr.headline | exact, one word as in the deck; Tiro Devanagari Marathi 80 px, 292.4 px |
| D14[1] | శుభలేఖ | functions.WEDDING.te.headline | exact; Ramaraja 88 px, 235.6 px (slate 236) |
| D15[1] | சுப முகூர்த்தம் | functions.PHERAS.ta.lines[0] | exact; pulli in ர்த்த and ம்; Arima Medium 120 px, 866.9 px (slate about 867) |
| D15[3] | நிச்சயதார்த்தம் | culture-type §3.3 (Tamil) | exact; pulli in ச்ச, ர்த்த and ம்; Arima Medium 110 px, 877.8 px (slate about 878) |
| D17[0] | शुभ विवाह | functions.WEDDING.hi.headline | exact; Anek Devanagari SemiBold 56 px, 220.8 px, inside the 455.1 px lockup |
| D18[2] | शुभ विवाह की तिथि | functions.SAVE_THE_DATE.hi.alternatives.headline[1] | exact; Vesper Libre 88 px, 603.8 px (slate 606) |
| D19[1] | शुभ विवाह | functions.WEDDING.hi.headline | exact; Hind SemiBold 64 px, 243.3 px |

Round 2's 21 lines, rendered again, are also drawn by their own faces and shape correctly.

The culture checks hold as well:
- Every Indian-script design states its line-heights inside PRODUCTION's ranges and never tracks its script:
  - Devanagari, Gurmukhi, Bengali and Gujarati at 1.5–1.6 (S02, S03, S04, S07, S08, S09, D11, D13, D17, D18 and D19);
  - Tamil, Telugu and Malayalam at 1.65–1.7 (S06, D12, D14 and D15);
  - S05's Nastaliq at 2.2 and its Naskh at 2.0.
- The Indian-script lines that carry a date, a time or a venue are at 44 px or more, and the Nastaliq is at 52 px, as PRODUCTION's film-text rule asks.
- D19's optional Ganesh line is at 40 px. The rule allows that, because the line is none of those three, and it is above the brief's 32–38 px for Indian-script body text.
- ੴ stands alone, as culture-type §2.4 recommends.
- D13 is set in Tiro Devanagari Marathi with lang mr, and its risk (6) keeps the family-deity line off the card.
- S03's Tagore line is public domain (§2.7).

#### Dates and weekdays

No event field has changed since HEAD. I ran my own date tool again, against the repo's `calendar-2027.json`. The checker reads an identical copy (sha1 `67709be0…`) from the session scratchpad.
- **Date lines.** All 65 have the right weekday for their ISO date.
- **Weekdays in running text.** All 98 weekday-and-date mentions in the designs are right. Three of them have no year: D16's event notes give Thursday 3, Friday 4 and Saturday 5 February. Two are new since round 2, in D12's divider sentence. D19's रविवार and SUNDAY match 13 June 2027.
- **Hindu weddings and engagements,** each on its region's list in `calendar-2027.json` and outside the avoid windows:
  - S02, 21 January 2028 (north)
  - S03, 12 February 2027 (Bengal)
  - S06, 5 November 2027 (Tamil)
  - S07, 31 January 2027 (Gujarat)
  - S08, 23 April 2027 (north)
  - S09, 12 December 2027 (north)
  - S10, 12 February 2028 (north)
  - D11, 9 May 2027, and the Roka on 3 February 2027 (north; the engagement list)
  - D13, 22 May 2027, and the engagement on 14 March 2027 (Maharashtra; the wedding list)
  - D14, 10 March 2027, and the Nischitartham on 10 February 2027 (Telugu; the wedding list)
  - D15, 9 December 2027 (Tamil, and on the Kerala list too), and the engagement on 20 October 2027 (Tamil)
  - D16, D17, D18 and D19: 5 February 2028, 20 November 2027, 23 May 2027 and 13 June 2027, all on the north list.
- **Other traditions.**
  - S04 (Sikh): the calendar has no windows for it.
  - S05 (Muslim): 14–19 December 2027 is Rajab 16–21, 1449 AH, clear of Ramadan, Muharram and Safar.
  - D12 and D20 (Christian): Saturdays in September and October 2027 and on 8 January 2028, outside Lent and Advent.

#### Venues

No venue has changed since HEAD, and rounds 1 and 2 searched all 33 between them. I searched 12 again, independently, choosing the names most likely to match a real place: places of worship and common hall names. None is a real venue.

| Venue | Design | Result |
|---|---|---|
| Gurdwara Sri Guru Har Rai Sahib, Model Town Extension, Ludhiana | S04 | not found; the gurdwara found in Model Town Extension is Gurdwara Shaheed Baba Deep Singh Ji, and Ludhiana's best known is Dukhniwaran Sahib |
| Thirumagal Kalyana Mandapam, T. Nagar, Chennai | S06 | not found; T. Nagar's listed mandapams include Sri Rama, Meenakshi and Alamelu Manga |
| Kalaivani Hall, Alwarpet, Chennai | S06 | not found; the nearest name is Kalaivanar Arangam, a government auditorium |
| Amaltas Banquet Hall, Boring Road, Patna | S02 | not found; Patna's listings show Red Carpet Banquet, Royal King Resort and Achal, none called Amaltas |
| Kesar Kunj Banquets, Pitampura, Delhi | S08 | not found; Pitampura's listed halls include Raunak Banquets and The Solitaire |
| St. Ephrem's Church, Changanassery | D12 | not found; Mar Aphrem (St. Ephrem) Church is at Vadavathoor, Kottayam |
| Infant Jesus Church, Thiruvathukkal | D12 | not found; the nearby churches found are at Cherpunkal, Thodanal, Neezhoor, Airode and Vadayar |
| Sri Satya Convention, Gunadala, Vijayawada | D14 | not found; Sri Satya Bharathi Convention is in Hafeezpet, Hyderabad |
| Krishnaveni Function Hall, Benz Circle, Vijayawada | D14 | not found |
| Sri Valli Kalyana Mandapam, R. S. Puram, Coimbatore | D15 | not found; the R. S. Puram hall found is Thevanga Kalyana Mandapam |
| Neelkamal Lawns, Gomti Nagar Extension, Lucknow | D17 | not found |
| Our Lady of the Seven Joys, Siolim, Goa | D20 | not found; Siolim's parish church is St Anthony's, and the chapels found include Mae de Deus and Our Lady of Sorrows |

**Sources**
- [Gurdwara Shri Dukhniwaran Sahib, Incredible India](https://www.incredibleindia.gov.in/en/punjab/ludhiana/gurudwara-shri-dukhniwaran-sahib)
- [Gurdwara Shaheed Baba Deep Singh Ji, Ludhiana](https://trek.zone/en/india/places/499190/gurdwara-shaheed-baba-deep-singh-ji-ludhiana)
- [Kalyana mandapams in T. Nagar](https://www.venuelook.com/kalyana-mandapam-venues-in-chennai/locality/t-nagar)
- [Meenakshi Kalyana Mandapam, T. Nagar](https://weddingz.in/chennai/meenakshi-kalyana-mandapam-t-nagar/)
- [Kalaivanar Arangam](https://en.wikipedia.org/wiki/Kalaivanar_Arangam)
- [Red Carpet Banquet, Patna](https://www.wedmegood.com/wedding-venues/Red-Carpet-Banquet-1259183)
- [Royal King Resort, Boring Road](https://www.bookeventz.com/banquets/patna/boring-road/royal-king-resort)
- [Banquet halls in Pitampura](https://www.venuelook.com/wedding-banquet-halls-venues-in-delhi/locality/pitampura)
- [Raunak Banquets, Pitampura](https://weddingz.in/delhi/raunak-banquets-pitampura/)
- [The Solitaire Banquet, Pitampura](https://bookeventz.com/banquets/delhi/pitam-pura/the-solitaire-banquet)
- [Mar Aphrem Church](https://en.wikipedia.org/wiki/Mar_Aphrem_Church)
- [Archdiocese of Changanassery](https://en.wikipedia.org/wiki/Archdiocese_of_Changanassery)
- [Knanaya Church of the Infant Jesus, GCatholic](https://gcatholic.org/churches/asia-south/148678)
- [Cherpunkal](https://en.wikipedia.org/wiki/Cherpunkal)
- [Sri Satya Bharathi Convention](https://www.wedmegood.com/wedding-venues/Sri-Satya-Bharathi-Convention-762949)
- [Jogi Ramakrishna Function Hall, Vijayawada](https://www.weddingbazaar.com/wedding-venues/vijayawada/jogi-ramakrishna-function-hall)
- [Kalyana mandapams in Coimbatore](https://www.mandap.com/coimbatore/kalyana-mandapams)
- [Thevanga Kalyana Mandapam, R. S. Puram](https://weddingz.in/coimbatore/thevanga-kalyana-mandapam-rs-puram/)
- [Gomti Nagar](https://en.wikipedia.org/wiki/Gomti_Nagar)
- [St Anthony's Church, Siolim](https://www.stanthonychurchsiolim.com/history-of-st-anthony)
- [Siolim](https://en.wikipedia.org/wiki/Siolim)

#### Contrast

With the WCAG formula, I recomputed the ratios that the fixes and declines rest on, and those on the smallest type. Each holds against `render-card.cjs`'s thresholds: for type of 48 px or more, an aim of 3:1 and a floor of 2.5:1; for smaller type, an aim of 4.5:1 and a floor of 3.5:1.
- D14: cream on the madder panel 6.17:1, and on the Nischitartham's indigo 9.17:1, with 40 px the smallest size.
- D17: indigo text 8.84:1 and plum 9.67:1. Vermilion is 3.65:1, and it sets only the 56 px शुभ विवाह and the 120 px "Shruti" knocked out of the disc.
- D19: press black on the chipboard 5.22:1, for the optional 40 px Ganesh line (D19-3's decline).
- D12: ink 10.84:1. Zari gold is 2.56:1 and is art only. The deeper gold, 4.30:1, sets one display word of 48 px or more.
- S03: rice-paste white on red oxide 7.52:1. The Gaye Holud's green on yellow oxide is 4.99:1 at 40 px, and the Sangeet's ivory on green-black 11.99:1.
- S02: the Sangeet's ivory on deep teal 8.81:1.
- D18: cow-white on indigo 11.29:1.

#### Widths

These lines were not measured in rounds 1 and 2. I measured them in Chromium with the live Google Fonts.

I also corrected my own method. My first run put Fraunces's double-quoted axis tags inside a double-quoted `style` attribute. That broke the attribute, so S03's Fraunces lines came out in the wrong cut. I confirmed the cut with a `FontFace` test, fixed the quoting and measured again. The S03 figures below come from the corrected run.

| Line | Face and size | Width | Room |
|---|---|---|---|
| S03 "Sangeet Sondhya" | Fraunces 144pt Soft 130 | 867.4 | 936, less the alpana (R3-1) |
| S03 "Sangeet" / "Sondhya" | Fraunces 144pt Soft 130 | 400.0 / 445.3 | R3-1's fix |
| S03 "Mehendi" | Fraunces 144pt Soft 130 | 440.4 | 936 |
| S03 "Anirban" | Fraunces 144pt Soft 130 | 409.7 (slate 402; the 144pt cut without SOFT gives 401.6) | 936 |
| S03 "Anirban & Srijita" | Fraunces 144pt Soft 100 | 648.0 | 936 |
| S03 "request the pleasure of your company" | Fraunces 9pt Soft italic 40 | 663.9 | 936 |
| S03 বৌভাত | Galada 130 | 338.7 | 936 |
| S04 "Reception" | Alegreya SC 120 | 553.3 | 936 |
| S04 ਮਾਈਆਂ / ਜਾਗੋ | Tiro Gurmukhi 120 | 320.8 / 187.9 | 624 / 832 |
| S05 "Manjha" / "Dholki" | Marcellus 100 | 342.5 / 285.1 | 844 |
| S06 "Kutcheri", "Mehendi", "Mangala", "Snanam" | Bodoni Moda SemiBold 130 | 538.5, 536.6, 539.4, 496.1 | 708 |
| S06 "Janani" / "& Aravind" | Bodoni Moda SemiBold 130 | 411.7 / 648.8 (slate 404 / 643) | 708 |
| S06 the request line | Tiro Tamil italic 40 | 613.7 | 708 |
| S07 સ્નેહ મિલન / પીઠી | Shrikhand 120 | 585.5 / 257.9 | 672 |
| S07 "Mehndi" / "Garba" | Shrikhand 120 | 485.0 / 398.5 | 672 |
| S07 "Nirali & Maulik" | Rasa SemiBold 88 | 544.6 | 672 |
| S08 संगीत संध्या / प्रीतिभोज / मेहंदी | Rozha One 140 | 621.9 / 468.0 / 271.5 | 760 |
| S08 "Vrinda & Keshav" | Libre Caslon Display 96 | 614.6 | 760 |
| S08 the Haldi time on one line | Tiro Devanagari Sanskrit 40 | 749.6 | 760 |
| S09 स्वागत समारोह | Eczar SemiBold 104 | 611.7 | 864 |
| S10 "Reception" / "Mehendi" / "Sangeet" | Limelight 140 | 769.8 / 667.8 / 605.3 | 936 |
| D11 "Mehak & Sahil" | DM Serif Display 96 | 602.1 | 936 |
| D12 മനസ്സമ്മതം | Noto Serif Malayalam 120 | 644.8 | 936 |
| D16 "The Wedding Weekend" | Gloock 60 | 623.3 | 936 |
| D17 the time line | Anek Devanagari 44 | 701.8 | 936 |
| D20 "Leanne" / "& Craig" | Corinthia 150 | 274.5 / 340.7 (slate 300 / 343) | 740 |
| D20 "at the Nuptial Mass of their daughter" | Crimson Pro italic 40 | 549.0 | 936 |

Every line fits its room, apart from R3-1, which depends on geometry the slate does not state. Some notes on the rest:
- S06's two full time lines would be 791.8 and 851.5 px, over the 708 px column, but the event notes stack each on two lines.
- S08's Haldi time would fit on one line, with 10 px to spare. The notes break it in two because it has 42 characters, which is right under PRODUCTION's "about 34" (their "too long for the 760 px column" is not quite the reason).
- Every width the slate gives as a number is within 8 px of mine, or errs wide. D20's "Leanne" is 300 in the slate against 274.5, and its one-line names 652 against 637.2. The two that err narrow, S06's "Janani" and "& Aravind", still leave 296 and 59 px in the 708 px column.
- D20's "at the Nuptial Mass of their daughter" has 37 characters, the same class as V13's line, so I did not flag it.

#### Fine lines and figures

**Lines.** I scanned every field again for "hairline" and for widths under 3 px.
- After fix round 2, every line beside the text or animated by a film is 3 px or more:
  - D12's divider;
  - D14's kalam lines (3–4 px);
  - S04's darn floats (3 px on a 10 px pitch);
  - D16's wedding-card bars (3 px on an 11 px pitch);
  - D17's rule;
  - D13's zari line, now in the cloth.
- No "hairline" is left in D12.
- S06's "zari hairlines" are its zari, which its craft_system defines as "two 3 px lines 4 px apart".
- The lines under 3 px are all inside still ornament or shadow, as round 2 listed them. The save-the-date's killer bars have no stated width (R3-2).

**Figures.** I measured the ink top and bottom of 0–9 in every face that sets figures, at 100 px, with and without `font-variant-numeric: lining-nums`.
- **Lining by default, unchanged by lnum:**
  - Bodoni Moda, Fraunces (both cuts), Amiri, Libre Caslon Display, EB Garamond, Eczar, Jost, Spectral, Forum, Arima, Gloock, Outfit, Anek Devanagari, Big Shoulders Display, Hind, Crimson Pro, Limelight and DM Serif Display.
  - Vesper Libre too, with its 3, 4, 5, 7 and 9 dipping a few per cent, as D18 says. Its figures stand at about 87% of its cap height (59 against 68 px), so D18's "cap-height" is loose. The face has no other figures, so the build does not change.
- **Rasa:** its default figures are even but short (50.7 px against a 57 px cap height), and with lnum they rise to 57.7 px. S07's note says exactly this.
- **Old-style by default, lining with lnum:**
  - Alegreya (S04), Tiro Tamil (S06), Tiro Devanagari Sanskrit (S08) and Tiro Devanagari Marathi (D13). The slate sets each of these with lnum.
  - Sorts Mill Goudy (D14), which the slate does not set with lnum (R3-3). With lnum its 4 and 7 still dip 8% and 6%.
- **No lining figures even with lnum:** IM Fell French Canon and Marcellus. The slate keeps both away from figures.
- **Corinthia:** its figures are small and even, and D20 never sets a figure in it.

#### Buildability

I read the concept, signature_device and craft_system of all 19 designs again. I looked for anything a builder would have to guess, and for any of fix round 2's new sentences that might clash with another field. Each new position falls where the card's other elements leave room:
- D16's bars sit under the weekend line, with the postmark up on the sheetlet.
- D17's rule sits between the invitation and the families.
- D12's divider sits just above the date.
- D13's zari line sits in the cloth, above the pallu at y 1344.
- S04's ੴ sits 16 px under the 340 px band.
- D14's text starts at y 451.

Apart from R3-1 and R3-2, every design builds as written. R3-3 does not stop a build, because PRODUCTION supplies the setting.

### Remaining issues

#### R3-1 · could · S03 · fonts.notes and craft_system (grid) · "Sangeet Sondhya" has no stated room, and "Anirban" is measured in another cut

**Where**
- `fonts.notes`: "Function cards: the headline at 130 px (গায়ে হলুদ and বৌভাত in Galada, “Mehendi” and “Sangeet Sondhya” in Fraunces) and the names at 100 px", with "Fraunces 144pt Soft for the names, the English headlines and the date".
- `craft_system`: "The drawing enters from the top edge and runs down the left side, leaving about 60% of the floor bare", and "Grid: 12 columns, 72 px side margins, the text centred in the bare floor".
- `fonts.notes`: "Srijita over Anirban at 130 px with the prajapati between them (“Anirban” is 402 px)".

**Problem**
- In Fraunces 144pt Soft at 130 px, "Sangeet Sondhya" is 867.4 px. That is by far the widest line in the suite: no other line I measured on the five cards passes 664 px.
- It fits the 936 px measure. But the text is centred in the bare floor, and the alpana takes the left side. The headline leads the card, near the top, and the drawing enters from the top edge. To stay inside x 1008 and clear of the drawing, the floor must be bare from about x 140 at the headline's height. The slate does not say whether it is.
- So the builder has to choose among three bad options: run the line over the alpana, push it off-centre in the floor, or shrink it below the ladder's 130 px.
- "“Anirban” is 402 px" is the width in the 144pt cut without SOFT (401.6 px). In the 144pt Soft cut that the slate names, it is 409.7 px. A builder who checks the render against 402 px may decide the wrong cut has loaded.

**Fix**
- `fonts.notes`: after "“Sangeet Sondhya” in Fraunces", add "(set on two lines, “Sangeet” over “Sondhya”, 400 and 445 px at 130 px, breaking at the space)". Neither line then needs more room than গায়ে হলুদ (468.9 px) already does. The card gains one line and stays well inside twelve.
- Or, if one line is wanted, state the room in `craft_system`: "on the Sangeet card the alpana stays left of x 140 down to the foot of the headline, so the 867 px headline centres in the bare floor".
- `fonts.notes`: change "(“Anirban” is 402 px)" to "(“Anirban” is 410 px)".

#### R3-2 · could · D16 · craft_system · the save-the-date's killer bars have no weight, pitch or wave

**Where**
- `concept`: on the save-the-date, the stamp has "its postmark over the lower right and five wavy killer bars that end at the stamp’s edge".
- `craft_system`: "On the save-the-date the stamp is set square to the card and the killer bars end at its edge."
- `craft_system`: "On the wedding card the divider is five 3 px wavy killer bars on an 11 px pitch (8 px clear between bars), …".

**Problem**
- Before fix round 2, the sentence was "Five 3 px wavy killer bars are the divider", which a builder could read as the bars' weight on both cards (round 2 did). R2-9's fix rewrote it as "On the wedding card the divider is five 3 px wavy killer bars on an 11 px pitch …".
- The save-the-date's bars now have no weight, pitch, wave or length anywhere in the slate.
- The editor saw this and wrote the answer under "Left open" in `slate-changes.md`: "Build them as the wedding card's bars (3 px on an 11 px pitch), cut at the stamp's edge." But PRODUCTION gives the designer only the design's entry in `slate.json` and its section in `SLATE.md`, so the answer does not reach them.
- The bars are a repeating group on the save-the-date's main art, and that card has its own film cut. Drawn finer than 3 px, or closer than S7's 10 px period, they would fall below S7's floor, and brief §4.3 says such lines vanish at phone size.

**Fix.** In `craft_system`, replace "On the save-the-date the stamp is set square to the card and the killer bars end at its edge." with: "On the save-the-date the stamp is set square to the card, and its five killer bars are the wedding card's (3 px wavy bars on an 11 px pitch, waves in step, about 6 px from crest to trough on a 40 px wavelength), running out from the postmark ring and cut at the stamp's edge."

#### R3-3 · could · D14 · fonts.notes · Sorts Mill Goudy's figures are old-style by default

**Where.** `fonts.notes`: "Sorts Mill Goudy supplies the lining figures IM Fell lacks", "details and times in Sorts Mill Goudy with lining figures" and "the date in Sorts Mill Goudy at 44 px".

**Problem**
- Measured in Chromium at 100 px, Sorts Mill Goudy's default figures are old-style:
  - 0, 1 and 2 stand at x-height, 42–43 px against a 71 px cap height;
  - 6 and 8 rise to 69 px;
  - 3, 4, 5, 7 and 9 descend 17–19 px.
- With `font-variant-numeric: lining-nums` they stand at cap height (69–72 px). Only the 4 and the 7 still dip, by 8 and 6 px. That is a pen-made touch like the one D18 states for Vesper Libre.
- PRODUCTION sets lining-nums on every date and time. Every figure on D14 is in a date or a time ("10 March 2027", "10.32 am", "7 pm"), so an HTML build that follows PRODUCTION is right.
- But the note says the face "supplies" lining figures, as if by default. The slate says "(lnum)" for each of the other old-style faces (S04's Alegreya, S06's Tiro Tamil, S08's Tiro Devanagari Sanskrit and D13's Tiro Devanagari Marathi). Only D14's note leaves it out.

**Fix.** In `fonts.notes`, change "details and times in Sorts Mill Goudy with lining figures" to "details and times in Sorts Mill Goudy with lining figures (lnum: its figures are old-style by default; with lnum the 4 and the 7 still dip 6–8% below the baseline, about 3 px at 44 px)".

### For the central team

1. **Canva font menu (S4).** Unchanged from rounds 1 and 2.
2. **D17-1 research note.** Still not written. `culture-type.md` line 178 still gives the doha's two halves together, with no note that पोथी पढ़ि पढ़ि जग मुआ is not for wedding cards.
3. **Build-time measurements.** Unchanged: the "Left open" items in `slate-changes.md`, plus V11's title and D15's names start.
4. **Dates offered but not taken.** Unchanged: D11 7 May, S08 25 April and D19 16 May.
5. **S08's raking light (committed).** Unchanged from round 2.
6. **S02's latkan sway (a central decision).** Unchanged from round 2.
7. **`SLATE.md` and `film.engine_work`.** As fix round 2 notes, `tools/slate-to-md.cjs` prints the film's treatment, preset, transition and particles, but not `film.engine_work`. A designer still has the engine items, because PRODUCTION makes the `slate.json` entry half the brief. A reader of `SLATE.md` alone misses every committed engine item, including S04's nine-row stitch.
8. **Native readers for 21 lines (new).**
   - The deck marks 21 slate lines draft-native: S03[1], S04[1–3], S05[1–5], S06[1], S07[1–4], S07[6], S07[7], D13[1], D14[1], D15[1], D15[2] and D15[4].
   - I checked their code points, their shaping and their match to the deck, not their idiom.
   - `culture-type.md` §8, question 4, asks for a native reader for every draft-native string before release. Nothing in the slate or the change log records one.
9. **The checker's font lookups (new).**
   - `check-slate.cjs` fetches and counts only `fonts.display`, `text`, `indic` and `sc`.
   - Tiro Bangla, S03's Bengali text face, is named only in `fonts.notes`. So the checker neither fetches it nor checks its Bengali coverage.
   - S02's Tiro Devanagari Sanskrit is also named only in its notes, but S08's `text` field brings it in.
   - I fetched both by hand, and Google Fonts serves each with the subset it needs. Counted, each would be its design's third family, so the three-family rule still passes.
   - A field for a second Indian-script face would close the gap.
10. **The checker's calendar (new).**
    - `check-slate.cjs` reads `calendar-2027.json` from this session's scratchpad by default (`IV_CALENDAR` overrides it). If that copy is missing, it falls back to its built-in windows without a warning.
    - Today the copy is identical to `research/notes/calendar-2027.json` (sha1 `67709be0…`), so this pass's date checks stand.
    - Pointing the default at the repo copy, or warning when the file is missing, would stop a later run from passing on the built-in windows alone.
11. **Figures in Canva (for information).**
    - `tools/CANVA.md` already says that lining figures come back old-style in Canva.
    - Six designs set figures in faces whose default figures are old-style or short: S04 (Alegreya), S06 (Tiro Tamil), S07 (Rasa), S08 (Tiro Devanagari Sanskrit), D13 (Tiro Devanagari Marathi) and D14 (Sorts Mill Goudy). Their Canva copies will show those figures.
    - As `CANVA.md` asks, that belongs in each card's `canva.json` `notes`.
