# Pinterest style research: the main WEDDING invitation card (all traditions and regions)

Prepared 6 Dec 2026 for DigitalShaadi (digitalshaadicards.com). Function in scope: the main **wedding** card
(Vivah / Shaadi / Kalyanam / Biye / Lagna / Nikah / Anand Karaj / Holy Matrimony). Style research only: everything
below is a trend or a principle drawn from many pins, never a recipe for one image. Names printed on reference cards
are replaced with placeholders ([Bride], [Groom], [House name] ...). All paths are relative to
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/` unless absolute.

---

## 0. Method, limits and the AI share per query

**Method.** 13 logged-out Pinterest searches (the 10 assigned plus 3 extras for gaps: Kerala Christian, Gujarati
kankotri, Islamic geometric). For each: 2 board screenshots plus a crop of the lower board, 12 pins saved at 736 px,
a contact sheet (`sheet.png`), at least 6 pins opened at full size, and zoom crops of suspect detail (`crops/`).
Palettes were measured with k-means on the pin images (`tools/wed/palette.cjs`). Photos of real stationery read
greyer than the actual ink.

**Limits.**
- Logged-out Pinterest stops loading after about 20 to 23 results (the page will not scroll past 260 to 640 px).
  Each query therefore covers only the top ~20 results, and that is all I saw.
- The shared `tools/pin-board.cjs` mouse-wheel scroll did not move the page (its 3 screenshots were identical). The
  variant `tools/wed/pin-board-scroll.cjs` adds a `window.scrollBy` fallback and was used for queries 2 to 13.
- Two queries ("sikh anand karaj...", "watercolor indian...") first returned a blank page, then worked on a single
  retry.
- The "Less AI" chip showed on some boards (e.g. watercolor) but was "not offered" on the Islamic-geometric run that
  asked for it. It was not tested further because of the query budget.
- The same pins turn up under different queries: one Tamil card appears in Q1 and Q4, and one die-cut arch
  letterpress in Q6 and X3.
- Classification was by eye, with zoom crops: (a) human-designed and premium, (b) human-designed but
  cheap/cluttered, (c) AI-generated. A card with an AI background and human typesetting counts as (c). "AI-likely"
  is counted as (c).

| # | Query | Folder `research/pinterest/` | Pins seen | Top-12 a / b / c | Est. AI share of board | What the board is |
|---|---|---|---|---|---|---|
| 1 | indian wedding invitation card design | `wed-indian-card` | 22 | 0 / 1 / 11 | 85–90% | AI "blank" palace/temple arches, maroon velvet + fake gold emboss, couples from behind |
| 2 | royal rajasthani wedding invitation card | `wed-rajasthani-royal` | 21 | 0 / 2 / 10 | 75–80% | AI palace streets, 3D figurines in niches, Hindi "Mayra" cards; human clip-art collages |
| 3 | minimalist indian wedding invitation | `wed-minimalist` | 22 | **9** / 1 / 2 | 15–20% | The best query: real stationery, diaspora suites, line art, two-colour flats |
| 4 | south indian wedding invitation design | `wed-south-indian` | 23 | 0 / 1 / 11 | ~90% | AI sepia temple pillars + brass lamps + jasmine, sold as text-free "backgrounds" |
| 5 | pichwai wedding invitation | `wed-pichwai` | 21 | 4 / 2 / 5 (+1 mood board) | 40–45% | Pichwai revival: real textile/art, Canva-tier vector, AI cows and lotus ponds |
| 6 | luxury indian wedding invitation letterpress | `wed-letterpress-luxury` | 21 | 6 / 1 / 5 | 40–45% | Real letterpress and die-cut work vs. AI "premium flatlay" mock-ups |
| 7 | nikah invitation card design | `wed-nikah` | 23 | 0 / 1 / 11 | ~90% | One AI formula: white roses, gypsophila, glowing lanterns, drapes, Bismillah |
| 8 | sikh anand karaj wedding invitation | `wed-anand-karaj` | 22 | 0 / 2 / 10 | 75–85% | AI Golden Temple vignettes, palki couples from behind, Gurmukhi over AI art |
| 9 | bengali wedding invitation card design | `wed-bengali` | 20 | 1 / 7 / 4 | 30–35% | Human chibi-cartoon vectors on alta red; one witty Kolkata illustration |
| 10 | watercolor indian wedding invitation | `wed-watercolor` | 22 | 2 / 2 / 8 | ~65% | AI pastel baraat and bougainvillea scenes; reused watercolour "feet"; one lotus frame |
| X1 | kerala christian wedding invitation card | `wed-x-christian` | 20 | 0 / 4 / 8 | ~60% | Canva-tier rose corners vs. AI lily + church + dove; very consistent Kerala wording |
| X2 | gujarati kankotri wedding card design | `wed-x-kankotri` | 22 | 0 / 8 / 4 | 30–35% | Dense Gujarati-language cards by local studios; backgrounds increasingly AI |
| X3 | islamic geometric wedding invitation card | `wed-x-islamic-geo` | 23 | 2 / 2 / 7 (+1 fragment) | 55–60% | AI teal/green "zellige" that fails to tessellate vs. real die-cut and laser-cut work |

**Totals.** Of 154 downloaded pins that could be classified: **(c) AI 96 (62%), (b) human-cheap 34 (22%), (a)
human-premium 24 (16%)**. On the 10 assigned queries alone the AI share is 77 of 119 (65%). Premium human work is
concentrated in "minimalist", "letterpress" and "pichwai". Seven queries had **zero** premium human pins in their top
12: indian card, Rajasthani, South Indian, Nikah, Anand Karaj, Kerala Christian and kankotri. Those traditions are
exactly where a premium, non-AI design stands out.

**Format finding.** Only 36% of the 156 downloaded pins are 9:16 (e-invite frames). 64% are print-shaped: 2:3 is
29%, 5:7 is 18%, and 4:5 or squarer is 16%. Most of the good references must be **re-composed** for our 1080×1920
card, not stretched. 9:16 gives 25–45% more height: spend it on larger type and air, not on more ornament.

---

## 1. Style families (wedding card)

Frequency is relative to the ~285 pins seen. Families overlap.

| # | Family | What it looks like (specific) | How common | Mostly | Who it suits | Verdict for us |
|---|---|---|---|---|---|---|
| 1 | **AI pastel palace** | Peach/blush haze, lake palace, chhatris, peacock pairs, elephant with umbrella, bougainvillea, faceless couple in jaimala or seen from behind, gold cusped-arch hairline | Very common (Q1, Q2, Q10) | (c) | Hindu North / Rajasthani, 25–35, mid budget | Avoid: this *is* the 2025–26 generic look |
| 2 | **AI temple sepia** | Carved pillars, gopuram, brass kuthuvilakku, hanging deepam on chains, jasmine strings, banana leaves, mango-leaf thoran, brass urli; one cream-to-brown ramp | Very common (Q4) | (c) | Tamil/Telugu/Kannada/Kerala Hindu, all ages | Avoid; replace with line-drawn architecture or kolam geometry |
| 3 | **Champagne formula** (Nikah / lily-church) | White roses + gypsophila in two corners, glowing brass lanterns, gold arch keyline, sheer gold-embroidered drapes, pearl strings, Bismillah or cross + dove, mosque dome or church vignette | Very common (Q7, X1, X3) | (c) | Muslim (heavy Pakistani/diaspora skew), Kerala Christian | Avoid; the most saturated look on Pinterest |
| 4 | **Red-and-gold "Shubh Vivah"** | Maroon/red damask or velvet, gold emboss frames, Ganesha line-icon, kalash, swastika, marigold toran, dense centred text | Common (Q1, Q2, Q9, X2) | (b) local studios, (c) AI velvet | Traditional families, elders, Hindi/Gujarati/Bangla-language cards, budget | Keep the colours and the respect; remove the clutter |
| 5 | **Chibi/caricature couple** | Big-eyed couple in regional dress (topor, kasavu, turban), flat vector or AI 3D/Pixar | Common (Q9, Q8, Q4, X2) | (b), (c) | Young couples, Bengal/Punjab/Gujarat, budget | Off-brief (no people); reads cheap |
| 6 | **AI premium flatlay** | Wax seals, vellum wrap, jasmine buds, brass bowl of rose petals, silk ribbon, hard window shadows, "concept design" captions | Rising (Q6, X3, Q7) | (c) | Imitates luxury print | Avoid its props on flat cards (wax seal, tassel, silk) |
| 7 | **Pichwai revival** | Lotus ponds, cows with red handprints, banded trees, peacocks, cusped arches, butti dots; navy, bottle green, maroon, turmeric, rose | Common (Q5, Q3, Q10) | mixed (a)/(b)/(c) | Vaishnav, Gujarati, Marwari, Rajasthani; pan-Indian modern; NRI; mid–high | Use, but through CC0 museum art or our own construction; no deities |
| 8 | **Mughal chintz / botanical frame** | Gold-foil chintz blooms on mint, ivory cusped cartouche; painted lotuses climbing all four corners | Occasional (Q3, Q10) | (a) | Diaspora, Paperless-Post buyers, universal/Hindu/Muslim, premium | Good; avoid the Rococo scroll add-ons |
| 9 | **Architectural line drawing** | Pencil/ink elevations (carved pillar, gopuram tier) cropped by the card edge, a climbing vine, one linocut-style seal, toned paper | Rare (1 strong example, Q3) | (a) | South Indian (works for any), design-literate couples, premium | Big opportunity |
| 10 | **Modern two-colour / Indo-deco** | Flat red + saffron line frames; ochre paper + sage border + mauve folk florals; monoline caps | Occasional (Q3) | (a) | Urban and diaspora, 25–35, low–mid budget, universal | Opportunity; easy to build in SVG |
| 11 | **Block print & textile** | Sanganeri/Bagru-style floral lattice band with a cusped skyline edge; indigo block borders; a single ink; letterpress | Occasional (Q6, Q3) | (a) | Rajasthani heritage, diaspora, universal, premium | Opportunity (true repeats are an anti-AI signal) |
| 12 | **Watercolour storytelling** | Ink + watercolour crop of the couple's feet with the gathbandhan knot, marigold strings, banana leaves; baraat scenes | Occasional (Q3, Q9, Q10) | (a) originals, (b) reuse | Universal Hindu, young, mid | Avoid: one feet illustration recurs across 3+ unrelated sellers; people are off-brief |
| 13 | **Folk/city narrative** | Bold-outline, flat gouache collage of a city (bridge, memorial, temple, taxi); Kalighat-pat style scenes | Rare (Q9) | (a) | Bengali, young, witty, custom budget | Opportunity as place-type art *without* people |
| 14 | **Text-led regional patrika** | Gujarati/Hindi/Bangla-language card, 20–40 lines, boxed ritual schedule, family lists, red + cream, dotted stitched borders | Common in regional queries (X2, Q2, Q9) | (b) | Traditional families and elders, Gujarat/Rajasthan/Bengal, budget–mid | Under-served at premium level |
| 15 | **Tactile die-cut / blind emboss** | Layered arch panel on a blind-embossed lattice, debossed monogram, laser-cut gold board, flock lattice doors | Occasional (Q6, X3), mostly non-Indian weddings | (a) | Luxury | Translate as flat layered planes; links to the print upsell |
| 16 | **Canva-tier floral corners** | Watercolour rose/eucalyptus PNG clusters in 2 corners, script names, centred serif/sans body, torn-paper panel | Common (X1, Q8, Q7) | (b) | Kerala Christian, Sikh, Muslim, budget | The baseline we must clearly beat |

---

## 2. Layout archetypes and proportions

Proportions are measured or estimated on the pins (mostly 5:7 and 2:3), then mapped to our 1080×1920 card.

- **A. Arch window in a frame.** The most common archetype, in about 45% of cards. Cusped/multifoil, onion or ogee
  arch.
  - Inner arch width is 62–80% of the card width. The apex sits 6–12% from the top and the springline at about
    25–30% of the height.
  - Text runs in a 45–65%-wide column inside the arch. Ornament clusters sit at two diagonal corners (top-left +
    bottom-right) or all four. A 18–25%-high vignette fills the bottom: palace, temple, church or lotus pond.
  - On 9:16 this maps naturally onto our required text zone of 70% width × 60% height.
- **B. Full-bleed scene with sky text.** Text sits in the top 40–55% of a painted scene and the scene fills the bottom
  45–60% (Q10-004 leaves 55% empty sky). This is the AI favourite. It only reads with a soft panel or glow.
- **C. Paper field with a light frame (stationery layout).** 70–100% plain field and a hairline or double-rule frame
  inset 4–6%. Ornament is one small top motif, small corner sprigs, or a seal. The text column is 42–65% wide, and the
  first line starts 12–18% from the top. Premium.
- **D. Ornament band.** The lower 25–40% is filled with a pattern or landscape band: a block-print lattice with a
  cusped skyline edge (Q6-004), a lotus pond (Q5-011), or a procession frieze (Q9-009). Text sits in the clean upper
  55–65%. Ideal for 9:16, where the band can be ~25% of the height.
- **E. Hanging top (toran).** Garlands, bells or lamps hang 15–25% down from the top edge, with text below. Common.
  It becomes a cliché when bells, lamps and marigolds all appear together.
- **F. Side rail.** One vertical band 12–20% of the width (velvet band, ribbon + gypsophila + wax seal, or a pattern
  strip), with the text column pushed to the other side (Q8-005, X1). Mostly AI/Canva.
- **G. Vignette crop.** A 30–35%-high illustration at the top (feet, hands, the couple), with text below.
- **H. Info row.** A "Date | Time | Venue" row of three columns between vertical hairlines, or a "MONTH | DD | YYYY"
  bar with a big numeral. Appears on about 60% of cards. AI/Canva templates add calendar, clock and pin icons.
- **I. Two-family layout.** "BRIDE'S FAMILY | GROOM'S FAMILY" columns, or the two names flanking an ampersand on one
  line (Christian, Sikh, NRI).
- **J. Programme list.** 3–6 lines of "time – ritual" (Gujarati, Sikh, Gujarati pichwai), or boxed cells in a row
  (kankotri).
- **K. Suite with a vertical function name.** The function word is set vertically up the left edge, with details to
  the right (Q3-005).
- **L. Monogram crest.** Initials in a small arch or crest at top centre; common on premium cards.

**Typical vertical order on a 9:16 wedding card** (synthesised; % of card height):

| Element | Position |
|---|---|
| Invocation | 4–8% |
| Host / blessing lines | 10–25% |
| Couple's names (centred) | 35–45% |
| Date block | 55–65% |
| Venue | 65–75% |
| Reception / RSVP / sign-off | 75–88% |
| Bottom ornament band | 88–100% |

Premium cards keep at least one name-height of air above and below the names.

---

## 3. Typography patterns

**Measured sizes** (as % of card width, on full-size pins):

| Element | Range seen | Notes |
|---|---|---|
| Names, serif caps | cap height 4.3–6.8%; line 25–62% of width | Letterpress, chintz, ochre folk-deco and AI Nikah-geo cards |
| Names, script | cap height 5.4–10% | Heavy AI/Canva scripts sit at the top of the range |
| Names, big old-style upper/lower case | cap height ~12–13%, line ~87% of width | Indigo pichwai card (Q5-011): bold and modern |
| Day numeral in a date bar | 5–7% | "JUNE \| 15 \| 2025" style |
| Body caps (print-derived cards) | cap height 1.4–2.4%; tracking ~0.08–0.2 em | 1.4% of 1080 px is a 15 px cap, ≈21 px type: too small on a phone |

Recommendation for our 9:16 phone card:

| Element | Cap height, % of width | At 1080 px wide |
|---|---|---|
| Body text | ≥ 2% | ≥ 22 px cap, i.e. 30–34 px type |
| Names | 6–10% | |
| Date numerals | 6–9% | |

**Patterns seen**
- **Script names dominate (~65–70% of cards).** These are copperplate types (Great Vibes / Pinyon / Allura-like) and
  heavy brush scripts. AI and Canva versions add heart-shaped swash tails and loops that collide with the next line.
  Premium alternatives seen:
  - rust-red high-contrast transitional/Didone serif in upper/lower case (Q3-011);
  - classical roman caps from a single family (Q6-004, Q6-003);
  - big old-style serif in upper/lower case on a dark ground (Q5-011);
  - display serif with swash R/L/M and a ligature monogram (X3-004);
  - wide-tracked high-contrast Didone caps with a monoline script "the" (Q5-001);
  - a heavy soft serif (Cooper-like) for a witty card (Q9-007).
- **The expert system** is one serif family in three styles:
  - roman caps tracked +80 to +150 for hosts, venue and date;
  - italic lowercase for connectives ("together with their families", "and", "to", "son of", "reception to follow");
  - small caps for labels.
  At most one extra script or display face, used once. Two families maximum.
- **Amateur tells:**
  - 4+ typefaces (bold geometric sans + script + Times + Cinzel); bold sans for parents' names;
  - drop shadows or outlines on Devanagari (Q2-005); script set in all caps or letter-spaced;
  - every line a different size; gold-gradient text;
  - centred 10-line addresses;
  - scripture set in small script (unreadable, X1-008);
  - text laid over busy art with no panel;
  - three date formats on one card; icon rows.
- **Date styling:**

  | Style | Example | Reads as |
  |---|---|---|
  | Bar with big numeral and hairlines | "JUNE \| 15 \| 2025" | Most common; expert when the numeral is from the text family |
  | Spelled out | "Saturday, the fifth of May / two thousand twenty-six", "Muhurat at six in the evening" | Formal, premium |
  | Compact | "14.11.25" | Modern |
  | Three columns | Date \| Time \| Venue | Common |
  | Ritual timing | "MUHURTHAM: 07:45 AM – 08:35 AM", "during Godhuli Lagna" | Indian-specific |
  | Bengali calendar + Gregorian | "১২ই ফাল্গুন, ১৪৩২ (২৫শে ফেব্রুয়ারি, ২০২৬)" | Bengali |
  | Vikram Samvat | "સંવત ૨૦૮૨ ના માગશર સુદ ૧૦" | Gujarati |
  | Kerala time | "10.30 AM" (with a dot) | Kerala |
  | Native numerals | Devanagari, Bengali, Gujarati digits | Regional-language cards |

- **Indic scripts on cards:**
  - Devanagari: Hindi blessings, "|| श्री गणेशाय नमः ||", "शुभ विवाह", the Rajasthani "पधारो सा", Mayra cards,
    Sanskrit shlokas on Gujarati cards.
  - Gurmukhi: "ੴ ਸਤਿਨਾਮੁ ਵਾਹਿਗੁਰੂ / ਸਰਬੱਤ ਦਾ ਭਲਾ" and closing lines.
  - Bangla: display headline lettering such as "শুভ বিবাহ", "শুভ পরিণয়", "বিয়ের নিমন্ত্রণ", plus fully Bangla cards.
  - Gujarati: full-text kankotris. Malayalam: scripture and "മംഗല്യം". Arabic: Bismillah and Quran verses.
  - Urdu Nastaliq did not appear in any pin seen. That is a gap.

  Failures seen: clip-art calligraphy pasted in a different colour or weight; Devanagari with fake bold and a drop
  shadow; garbled Arabic (see section 7); a Latin-script "Bismillah" swash used as an ornament. Premium practice seen:
  the Indic headline as the hero, set in a real display face; Devanagari initials as a monogram ("ने | स", Q3
  board); bilingual lines matched in weight and colour.

---

## 4. Colour palettes (hex) and what colour signals

**Measured palettes (k-means), by family.** Percentages are the share of the image.

| Family | Measured palette | Character |
|---|---|---|
| Architectural line drawing (Q3-011) | paper `#e8d9c9` 64%, `#e0d0bd`, line taupe `#ccac94`, accent rust `#b24222` ~1%, terracotta `#c0694b` ~1% (+ ochre bar ≈`#9a7b3a`) | One flat field, two tiny warm accents |
| Pichwai textile ground (Q5-011) | indigo-black `#081a30` 50%, olive textile `#53482a` / `#625838`, gold type `#b09275` / `#a28065` | Dark ground, one metallic-ish accent |
| Pichwai dusk painting (Q5-007) | teal `#596d70`, deep teal `#3f5154`, cream panel `#e2e0d2`, olive `#626245` | Cool muted ground, cream text field |
| Pichwai mood board (Q5-010) | cream `#f6e6c8`, navy ≈`#1d2f4f` / `#252e38`, bottle green ≈`#1e6b4a`, maroon ≈`#7a1f2a`, turmeric ≈`#d8a31f`, rose ≈`#e9a2b4`, olive `#6a674c` | Classic pichwai set |
| Pichwai green/ivory vector (Q5-001) | ivory `#fdf5eb`, deep green `#4c6455`, olive `#727955`, sage `#94a283`, line gold | Calm, Canva-premium |
| Two-colour minimal (Q3-002) | red `#ae1f23` 62% + saffron line art ≈`#f2a81d` | Flat, poster-like |
| Ochre folk-deco (Q3-009) | ochre paper `#d3be6b`, sage border `#9ca379`, mauve lotus ≈`#a8707c`, dark green text ≈`#2f4a2c` | Unusual and warm |
| Suite colour-coding (Q3-005) | cream `#e1cfbe`, brick `#b15753`, mustard `#c58b3f`, sage `#8b9981`, mauve-taupe `#8c7068` | One colour per function |
| Chintz cartouche (Q3-008) | ivory `#f8f4e7`, mint `#cfd5b6`, foil gold `#dac389` / `#cfb276`, deep green text ≈`#1f4a33` | Light, premium |
| Block-print band letterpress (Q6-004) | white cotton, black text, red ink (photo `#a15e5e`, real ink ≈`#c24a50`) | One ink plus black |
| Indigo block suite (Q6-011) | white, indigo block border ≈`#2e4c8c`, orange keyline `#b25405`, gold-foil icon | Two inks plus foil |
| One-ink save-the-date (Q6-003) | ivory, coral-red `#ce5d53` | Single ink + blind emboss |
| Die-cut arch (X3-004) | sage panel `#7b9075`, ivory embossed card `#ded5c3`, dusty pink `#be9787`, gold foil | Pastel trio |
| Kolkata illustration (Q9-007) | sand sky `#f1d9b0`, olive `#828343`, ochre `#d7ab71`, umber line `#5b4e3c`, brick `#a8524c`, slate `#4e6a75` | Earthy poster palette |
| Lotus watercolour frame (Q10-003) | cream `#f0eada`, powder blue `#96b4c7`, lotus pink `#d78582`, leaf `#6d8456`, gold script | Soft heritage |

**Mass-market and AI palettes (to avoid).**

| Look | Measured palette | Character |
|---|---|---|
| Champagne Nikah (Q7-006) | `#f3e0d4` → `#e7cfbb` → `#dbbea3` → `#d0ab86` → `#b79369` → `#947447` | One warm ramp, no accent hue |
| Maroon velvet (Q1-001) | `#360308` / `#461413` + bronze ramp `#775139` → `#b7985b` | Dark ramp |
| South temple sepia (Q4-006) | `#f9ebd0` → `#d7bd94` → `#a37e4a` → `#493710` | Ramp |
| Kerala Christian AI (X1-010) | `#f1ece2` → `#d5c7ac` → `#a49872` → `#6a663f` | Ramp |
| Sikh AI (Q8-004) | cream `#f1e0c8` + maroon `#89241e` + rust `#b55c38` | Cream ramp with a dark accent |
| Teal "zellige" AI (X3-001) | teal `#2a5150`, `#28362e`, bronze `#9f8259`, cream `#e8e2d8` | |
| Bougainvillea AI (Q10-007) | magenta `#ba3263`, wine `#8e1333`, blush `#e5d2cd` | |
| Bengali vector (Q9-004) | red `#920603` / `#9f2a21` / `#bd4848`, orange `#e06b2d`, marigold `#eeaa67`, leaf `#5d7e34`, cream `#f7e2c0` | Saturated, human |
| Kankotri (X2-005) | cream `#fbf1e2`, red `#a01d28`, deep red `#691010` | |
| Rajasthani video vector (Q2-006) | sage `#a7ad93` / `#88967a`, ivory `#e4cda8`, brick `#ae5142` | |

**Measured pattern.** AI cards sit on **one continuous hue ramp** (light-to-dark of the same warm hue, with smooth
mid-tones and no flat field). The premium flat designs are **one flat paper or ink colour over 50–72% of the area,
plus 1–3 saturated accents at 1–5%**. This is a distinction worth designing to deliberately. It is not a reliable
detector on its own, because photographed paper also has gradients.

**What colour signals, by tradition (wedding card).**

| Tradition | Colours seen |
|---|---|
| North Hindu | Red/maroon + gold (traditional); pastel blush/peach (modern, now saturated by AI) |
| Rajasthani | Maroon, saffron, pink + gold |
| South Indian | Cream + temple gold + banana-leaf green + jasmine white; maroon/green kasavu-style borders |
| Bengali | Alta red (measured `#920603`–`#bd4848` on a Bengali vector card) + white (shakha-pola) + marigold orange `#e06b2d` |
| Gujarati | Red/cream with gold; pichwai navy/green for modern families |
| Sikh | Maroon/red + gold with peony florals; also sage and powder blue on Canva-tier cards. Saffron (kesri) and navy were barely used, which is an opening |
| Muslim | Ivory/champagne; emerald and bottle green; cobalt/navy; teal + gold |
| Christian | White/ivory + gold; greenery; blush roses |

**What colour signals, by function** (seen in suite pins Q3-005 and Q8-009; this matters for our matching sets):

| Function | Colours |
|---|---|
| Wedding | Cream/ivory or red + gold |
| Haldi | Mustard/turmeric ≈`#d9a23c`–`#c58b3f` |
| Mehendi | Sage/henna green ≈`#8faa8c`–`#8b9981` |
| Sangeet / Jago | Night navy/teal + warm lights; dhol imagery |
| Reception | Mauve-taupe ≈`#8c7068` (Q3-005); evening darks (merlot, navy) on luxury suites |
| RSVP | Brick ≈`#b15753` |
| Save the date | Lighter, single-ink versions of the wedding palette |

---

## 5. Motif vocabulary (wedding card) and the clichés

| Tradition | Motifs seen | Overused (avoid or reinvent) | Under-used (opportunity) |
|---|---|---|---|
| Hindu North | Ganesha icon, kalash with coconut + mango leaves, swastika, toran, marigold, diyas, bells, elephants with umbrellas, peacock pairs, doli, baraat horse, chhatri, haveli/jharokha, shehnai, dhol | Hanging bells + lamps + marigold strings together; peacock pair facing a centre; elephant with umbrella; "background blank" arches | Mandana floor art, Sanjhi paper-cut stencils, block-print lattices, Phad borders *(general knowledge)* |
| Rajasthani | Palaces, lake palace, elephants, camels, kathputli puppets, bandhani, chhatris, jharokhas, umbrellas | 3D figurine niches; palace streets; puppets | True bandhani dot geometry; Bagru/Dabu prints; Jaipur blue pottery patterns *(general knowledge)* |
| South Indian | Gopuram, temple pillars, kuthuvilakku, hanging deepam, jasmine, banana plant, mango-leaf thoran, kolam/rangoli, coconut kalash, brass urli, veshti/silk-saree borders | Sepia temple + lamp + jasmine scene; feet in veshti | Kolam rule-based line art, Kanjeevaram korvai border geometry, temple-pillar elevations drawn as line art, Chettinad tiles *(general knowledge)* |
| Bengali | Topor, mukut, shola-pith craft, shankha (conch), paan leaves (shubho drishti), alpana, banana tree, kalash, rosogolla, Howrah Bridge, taxi, terracotta temples, Kalighat pat | Chibi couple in topor; red damask | Alpana white-on-red line art; Kantha running stitch; shola-pith silhouettes as flat white cut shapes *(general knowledge)* |
| Gujarati/Marwari | Ganesha line-icon, kuldevi medallion, Shrinathji pichwai (cows, lotus, banded trees), peacock feathers, pearl strings, baraat horse-riders | Pearl strings + peacock feathers + Ganesha; AI cloud skies | Pichwai elements without deities; bandhani; Sankheda lacquer stripes *(general knowledge)* |
| Sikh | Ik Onkar ੴ, Khanda, Golden Temple on water, palki sahib with couple from behind (laavan), phulkari, dhol, chooda | Golden Temple vignette; palki couple; dhol + phulkari corner | Phulkari bagh satin-stitch geometry as a full pattern; Khanda as a small line mark; kesri + navy palette |
| Muslim | Bismillah calligraphy, crescent, lanterns (fanoos), multifoil/ogee/horseshoe arches, girih/jaali, domes, white roses, gypsophila, drapes, pearls; Quran 30:21 / 78:8 | Glowing lanterns; gypsophila + white roses; drapes; non-tessellating "zellige" | **Indian** Muslim heritage: Mughal pietra-dura (parchin kari) floral inlay, Deccani arches, Lucknowi jaali/chikankari. Pinterest Nikah results are Arab/Moroccan/Pakistani, not Indian |
| Christian (Kerala) | Gold cross (often with a glow), dove with olive twig, white lilies, interlocking rings, church facade with coconut palms, Bible, candles | Glow cross; Bible + candles; rings with heart | Mar Thoma (St Thomas) cross with lotus base, Kerala church gables, palm silhouettes, kasavu stripe *(general knowledge; verify with the community)* |

**Universal clichés to retire:** glowing lanterns, fairy lights and bokeh, white roses + gypsophila, a faceless couple
seen from behind, hanging bells, mirrored peacock pairs, an elephant with an umbrella, marigold strings down both
edges, the couple's-feet crop, gold-glitter splatter, wax seals and tassels on a flat card, heart-swash script, a
Cinderella carriage, chandeliers + Corinthian columns ("Indo-Rococo"), the three-icon info row.

---

## 6. Wording and information order (generic phrasing from the pins)

**Standard order:**
1. invocation;
2. blessing or host line;
3. invitation verb;
4. first child's name, their parents, a connector ("with", "weds", "to", "and"), second child's name, their parents;
5. ceremony name (when not obvious);
6. date and weekday, auspicious time;
7. venue and address;
8. other events / programme;
9. "reception to follow";
10. RSVP;
11. dress code;
12. closing line and sign-off.

**Name order follows the host.** The hosting family lists its own child first: groom first on the groom's side (a
Tamil card: "[Groom] son of ... weds [Bride] daughter of ..."), bride first on the bride's side (Sikh:
"[Bride] DAUGHTER OF ... with [Groom] SON OF ..."). This supports our add-on of a second set for the other family:
the template must allow the name order and parent lines to swap.

**Invocation.**

| Tradition | Invocation seen |
|---|---|
| Hindu | "\|\| Shri Ganeshaya Namah \|\|" (also in Devanagari); the Sanskrit "वक्रतुण्ड महाकाय..." shloka on Gujarati cards; "With the kind blessings of Lord Shrinathji" |
| Bengali | "যদিদং হৃদয়ং মম তদিদং হৃদয়ং তব" |
| Sikh | "ੴ ਸਤਿਨਾਮੁ ਵਾਹਿਗੁਰੂ / ਸਰਬੱਤ ਦਾ ਭਲਾ", "\|\| SATNAM WAHEGURU \|\|", "Nanak Naam Chardi Kala, Tere Bhaane Sarbat Da Bhala" |
| Muslim | Bismillah (Arabic, or transliterated "Bismillahir Rahmanir Raheem"); Quran 30:21 / 78:8 ("And We created you in pairs") |
| Christian | Scripture with its reference: Ps 126:3 ("The Lord has done great things for us, and we are filled with joy"), Jer 29:11, Eccl 3:11 ("He has made everything beautiful in its time"), Eccl 4:12 ("A cord of three strands is not easily broken"), Matt 19:6 (in Malayalam), Mark 10:9, 1 Cor 13:8 ("Love never fails") |

**Host / blessing lines.**
- "With the blessings of our parents and elders" / "With the divine blessings of our families" / "With the kind
  blessings of [deity/Guru] and the love of our families".
- "Together with their families" / "Together with our families and God's blessings".
- "[Mr & Mrs Surname] request the pleasure of your company at the marriage of their daughter".
- "Shri [Father] & Smt. [Mother] cordially invite you to grace the wedding ceremony of their son".
- Kerala Christian: "Mrs. [Mother] & Mr. [Father], [House name], [Town] request your prayers and blessings on the
  occasion of the marriage of their son".
- Gujarati: "સહર્ષ ખુશાલી સાથે જણાવવાનું કે ... કુળદેવી ... ની અસીમ કૃપાથી" ("With great joy we announce that, by
  the boundless grace of our kuldevi...").

**Connectors and honorifics.**
- Connectors: "with" (North, Sikh, Kerala), "weds" (South, Gujarati), "to" / "and" (Western formal), "ના શુભ લગ્ન" (Gujarati).
- Family lines: "Son of / Daughter of", "S/O / D/O", "Grandson of" (Kerala names the grandparents).
- Honorifics: "S. / Smt." (Sikh: Sardar/Shrimati), "Chi." (Gujarati ચિ.), "અ.સૌ." (Gujarati, for a married woman).
- Kerala uses a house-name line, e.g. "[House name] (H), [Post office] (PO)".

**Ceremony words:** "Muhurtham / Muhurat", "Anand Karaj", "Nikah ceremony", "Holy Matrimony",
"Shubh Vivah / Shubho Bibaho / Shubho Porinoy", "Kalyanam", "Lagna".

**Date and time phrasing:**
- "SATURDAY, THE EIGHTH OF APRIL / two thousand twenty-three / five o'clock in the evening";
- "MUHURAT AT SIX IN THE EVENING";
- "MUHURTHAM : 07:45 AM – 08:35 AM";
- "AT 6:00 PM IN THE EVENING DURING GODHULI LAGNA";
- "which will, by the grace of God, be solemnised at [Church]" / "which will Deo Volente be solemnized on".

**Programme lines.**
- Gujarati pichwai card: "7.30 am – Mandap Muhurat / 9.00 am – Graham Shanti / 11.00 am – Wedding Ceremony / 12 noon – Lunch".
- Sikh: "BARAT / MILNI / BREAKFAST / ANAND KARAJ / LUNCH"; "Path Shri Sukhmani Sahib Ji / Kirtan / Guru Ka Langar /
  Ladies Sangeet & Jaggo".
- Kankotri: Mandap muhurat, Dandiya raas, Jaan prasthan (baraat departs), Hast melap, Bhojan samarambh (feast).

**Follow-ups:** "Reception to follow" / "Dinner & celebrations to follow" / "Dinner and dancing to follow" /
"Walima reception to follow" / "Followed by Reception at [Parish hall]" / "RECEPTION 6:00 PM ONWARDS" /
"Formal invitation to follow" (save-the-date).

**RSVP and dress code:**
- "KINDLY RSVP +91 …" / "Kindly RSVP by [date]" with two contact names; QR codes and wedding websites on NRI suites.
- "FORMAL ATTIRE", "Black Tie", "DRESS CODE: TRADITIONAL & ELEGANT", "BRING YOUR DANCING SHOES!", "HOSTED VALET PARKING".
- One diaspora suite includes a "So, you're about to attend an Indian wedding" guide insert.

**Closings and sign-offs:**
- "Your presence will make our day complete", "Kindly grace the occasion with your presence".
- "Your blessings are earnestly requested as we begin our new journey together".
- Punjabi "ਤੁਹਾਡੇ ਆਉਣ ਨਾਲ ਸਾਡਾ ਪਰਿਵਾਰ ..."; Bengali "আপনাদের আগমন ও আশীর্বাদ একান্তভাবে কাম্য".
- "With Love, The [Surname] Family"; "With best compliments from [children]"; "Compliments: [name]" and
  "Sharing our joy, [names]" (Kerala).
- Gujarati: "|| લિ. સ્નેહાધીન ||" (a list of elders, with "સ્વ." for late members) and "|| ટહુકો ||" (a rhyming note
  from the children).
- **Hashtags** were rare: about 2 cards, set in small caps under a monogram.

**AI-copy clichés to avoid:** "Two hearts, one journey", "Two souls, one beautiful beginning", "bound by faith and
love", "Together in faith", "Your presence will make our day more special", "TWO HEARTS. ONE JOURNEY. FOREVER.",
"CEREMONY • DINNER • CELEBRATION", "We can't wait to celebrate with you!". One human line with charm: "We need you,
because our big day needs our people" (save-the-date).

---

## 7. AI-generated tells vs premium human signals

### AI tells (precise, all observed in this set)
1. **Ornament that almost repeats.** Border units and paisleys each differ slightly. Corners are not mitred. "Mirrored"
   compositions differ left to right in small details (Q1-001, Q4-006).
2. **Geometric patterns that do not tessellate.** Star rosettes start correctly and then break apart, lines wander or
   end in blobs, and tile scale changes inside one panel. Zoom crops: `wed-x-islamic-geo/crops/001-tiles.png`,
   `wed-x-islamic-geo/crops/002-girih.png`.
3. **Physically impossible light on a "paper" card.** Glowing lanterns, bokeh, fairy lights, god rays, specular
   highlights on flowers and gold; bevelled fake emboss and fake velvet noise over everything.
4. **Objects hanging from nowhere.** Lamps and bells on chains that end in the sky, and garland strings that pass
   both in front of and behind things.
5. **One-hue tonal ramp** (measured, section 4). No flat field, no second hue, smooth gradients everywhere.
6. **People.** Faceless or blank-faced couples; couples seen from behind (the dominant pose); doll-like 3D/Pixar or
   chibi faces; repeated faces in crowds; merged hands and feet; textiles whose motifs melt.
7. **Cultural mismatch.**
   - Tuscan cypresses in a baraat (Q10-004); hummingbirds in a pichwai (Q4-007).
   - A golden Cinderella carriage on a Nikah card (Q7-007).
   - Chandelier + Corinthian columns in an "Indian palace" (Q1-006).
   - Marigolds rendered like oranges (Q2-002).
8. **Motif soup without hierarchy.** Toran + bells + lamps + lotus + peacock + elephant + palace + rangoli + kalash on
   one card. Uniform micro-detail everywhere, with no focal point.
9. **Mushy detail at zoom.** Temple-pillar carvings that read as noise; smeared chandelier crystals; architecture
   whose windows, cusps and domes do not line up; elephant-to-palace scale drift.
10. **Garbled sacred and Indic text.** X3-002 shows a "Quran" line that stitches 78:8 onto the ending of 30:21 and
    misspells the first word (خفلنكم for خلقناكم), under an English gloss labelled "(QURAN 78:8)". Other examples: a
    Latin-script "Bismillah" used as ornament; pseudo-scripts. Crop: `wed-x-islamic-geo/crops/002-verse.png`.
11. **Copy tells.** The cliché lines in section 6; typos such as "MUTHURTHAM", "DAUGTHER", "eequest", "JOFFULLY";
    nonsense placeholders (a "THE DOME" label where a name should be, X3-010).
12. **Template tells that come with AI art:**
    - script names with heart-swash tails;
    - a three-column calendar/clock/pin icon row;
    - "With Love, [Couple]" in a cartouche;
    - everything centred;
    - 3–4 fonts.
13. **"Background blank" product.** An empty glowing arch in the middle, with seller watermarks of AI-background
    shops. This is the single most common item in the South, Rajasthani, pichwai and Sikh results.
14. **AI flatlay mock-up.** Wax seal + vellum wrap + jasmine buds + brass bowl of rose petals + silk ribbon + hard
    window-light shadows, often labelled "concept design" (Q6-001/002, X3-005).

### Premium human signals (precise)
1. **One idea per card.** 50–72% of the surface is one flat paper or ink colour, with 1–3 accents at 1–5% (measured on
   the architectural, indigo-pichwai and red-minimal cards).
2. **Ornament with construction logic.** True repeats (block print), consistent stroke weight (one pen), mitred
   corners, exact symmetry where symmetric, deliberate asymmetry and **cropping by the card edge** where not (a
   pillar on the left and a gopuram on the right, both cut off).
3. **A limited ink set like real print.** One ink + blind emboss (letterpress), two flat colours (red + saffron), or
   indigo + orange keyline + a single foil icon.
4. **Typography from one family in 2–3 styles.** Tracked caps, italic connectives, small-caps labels. Generous
   margins: the text column takes 45–65% of the width. Hierarchy comes from size and space, not colour or weight
   mixing.
5. **Restrained metallic.** Foil on a few elements only (names or one icon), never gradients.
6. **Cultural precision.** Correct muhurtham ranges, Godhuli lagna, Bengali and Vikram Samvat dates, house names,
   ritual programmes, correctly typeset Indic scripts. Specificity reads as expertise.
7. **A visible hand that stays consistent.** Linocut seal edges, pencil construction lines left in, watercolour
   blooms and hard edges, ink pressure variation, all "one hand" across the card and the suite.
8. **Honest materials.** A flat print or a real photo of real paper. No glow, bokeh or fake 3D.
9. **Suite logic.** The same structure across functions, with a colour per function (Q3-005) and a shared motif
   system.
10. **Place and wit.** A city or venue reference (the Kolkata collage, Q9-007) instead of a generic palace.
11. **A heritage source used faithfully.** An actual pichwai textile as a ground (Q5-011); a real block-print lattice
    (Q6-004), not pastiche.
12. **Date set as a typographic unit.** A spelled-out date, or one "MONTH | DD | YYYY" bar whose numeral comes from
    the same family.
13. **Air around the names** of at least one name-height above and below.
14. **Complete practical information.** RSVP-by date, attire, "reception to follow", a guest guide for mixed families.

---

## 8. Original directions that would stand out (principles, not copies)

1. **Measured elevations.** Monoline architectural fragments by region rather than landmarks: a Chettinad pillar, a
   jharokha, a gopuram tier, a Deccani arch, a Kerala church gable, a gurdwara-style fluted dome. Drawn with real
   construction (repeating modules, true verticals), cropped by the card edge, on toned paper with one seal colour.
   This is the most AI-proof illustration style seen: AI cannot keep the geometry straight at zoom.
2. **True pattern.** Full-bleed or band-width textile repeats built geometrically in SVG, one textile per tradition:
   Bagru/Dabu or Sanganeri lattice (Rajasthani), Kanjeevaram korvai and temple-border bands (South), Kantha running
   stitch and alpana (Bengali), Phulkari bagh satin-stitch diamonds (Sikh), parchin-kari inlay and Deccani jaali
   (Indian Muslim), kasavu stripe (Kerala), bandhani dot grids (Gujarati/Marwari). Each sits under a calm inset text
   panel. A perfect repeat is the opposite of the AI tell.
3. **Ritual geometry generated by rule.** Kolam (sikku/pulli dot grids with continuous loops), alpana, mandana and
   aripan borders built with their real rules. They are authentic, impossible to fake correctly, and they animate
   beautifully as a self-drawing line in the e-invite video.
4. **Type and script as the hero.** The artwork is almost nothing (paper, a hairline frame, one stamped motif); the
   typography carries the design. That means large Indic-script headlines or initials (Devanagari, Gurmukhi, Bangla,
   Tamil, Malayalam, Gujarati, Nastaliq) paired with one Latin serif, and big old-style or Didone names. *Depends on
   the renderer:* per-template font choice and a monogram/initials slot (see open questions).
5. **Museum fragments.** CC0 museum textiles, miniature-painting borders and pichwai fragments cropped as deep grounds
   (indigo, black, oxblood), keeping the real cloth or paper texture rather than regenerating it. Credit the source
   in the manifest. No deities or figures.
6. **Indian print heritage.** Matchbox-label and calendar-print graphics: 2–3 flat inks, a slight misregistration
   offset, bold frames and ornamental rules, no deities. Young, rooted and very unlike AI gloss.
7. **Cut-paper planes.** Layered arch and window shapes in 2–3 flat tones with at most a 1–2 px honest shadow. Draw on
   Sanjhi (Mathura paper-cut) stencil logic and on die-cut letterpress. It prints directly as laser-cut for the print
   upsell.
8. **Tradition emblems done right.** One small, correct emblem per tradition instead of scenes:
   - Kerala Christian: the Mar Thoma cross with its lotus base;
   - Sikh: a Khanda line mark on phulkari geometry, in kesri + navy;
   - Indian Muslim: parchin-kari flowers in a Mughal arch, in emerald + ivory;
   - Bengali: the topor and shola silhouette as a pure white cut shape on alta red;
   - South: a temple lamp in elevation inside kolam.
   Verify every emblem with the community before release.
9. **Suite colour-coding.** For the matching set: the same layout and motif system for every function, with the
   ground colour changing per function (wedding ivory/red, haldi turmeric, mehendi henna-green, sangeet night-indigo,
   reception merlot) and a vertical function name as the anchor.

---

## 9. Shortlist of instructive references (contact sheet: `research/notes/pin-wedding-refs.png`)

Absolute folder: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/`

| # | File | What to learn |
|---|---|---|
| 1 | `wed-minimalist/pins/011.jpg` | Architectural line drawing cropped by the edges, a linocut seal, rust serif names, muhurtham range; 64% flat paper |
| 2 | `wed-pichwai/pins/011.jpg` | A heritage textile used as a dark ground with only a gold old-style serif: restraint as luxury; giant names |
| 3 | `wed-letterpress-luxury/pins/004.jpg` | One serif family + a single-ink block-print band with a cusped skyline edge (layout D) |
| 4 | `wed-letterpress-luxury/pins/011.jpg` | Indian/Western mixed-family suite: date in words, attire/valet lines, RSVP, guide insert, foil Ganesha line icon |
| 5 | `wed-x-islamic-geo/pins/004.jpg` | One die-cut arch shape + blind-embossed lattice + debossed monogram: tactile luxury with almost no ink |
| 6 | `wed-minimalist/pins/002.jpg` | Two flat colours and Indo-deco line geometry: the simplest premium system, easy in SVG (needs a better typeface) |
| 7 | `wed-minimalist/pins/009.jpg` | Unusual ochre/sage/mauve palette, mirrored folk florals, monoline caps, "Muhurat at 6 p.m." |
| 8 | `wed-minimalist/pins/005.jpg` | Suite colour-coding per function and vertical function names |
| 9 | `wed-pichwai/pins/007.jpg` | Pichwai dusk illustration with a cream cartouche; Gujarati programme wording (ritual times) |
| 10 | `wed-bengali/pins/007.jpg` | Place-specific wit and a bold poster palette (learn the "place" idea, not the people) |
| 11 | `wed-minimalist/pins/008.jpg` | Chintz foil on mint + ivory cusped cartouche + deep green classical caps; date in words |
| 12 | `wed-x-christian/pins/004.jpg` | Kerala Christian information structure: house names, grandparents, "Deo Volente", "Sharing our joy" (weak design) |
| 13 | `wed-x-kankotri/pins/005.jpg` | Gujarati kankotri information architecture: ritual boxes, family lists, Tahuko (cluttered design) |
| 14 | `wed-x-islamic-geo/pins/001.jpg` | **AVOID:** AI zellige that breaks at zoom, glowing lanterns, gold-flake splatter, Latin "Bismillah" |
| 15 | `wed-letterpress-luxury/pins/002.jpg` | **AVOID:** the AI "premium flatlay" (wax seal, vellum, brass bowl, silk, cliché copy) |

Also useful: `wed-x-islamic-geo/crops/` (proof of non-tessellating AI pattern and the garbled verse),
`wed-watercolor/pins/010.jpg` (watercolour + ink craft, but a saturated motif), `wed-pichwai/pins/010.jpg` (pichwai
palette board), `wed-anand-karaj/pins/004.jpg` (Gurmukhi opening and Sikh wording over AI art; no premium Sikh
reference exists in this set).

---

## 10. Implications for our templates (short) and open questions

- **Text slots the wedding card needs beyond the current list:**
  - an invocation line in the tradition's script;
  - two family blocks that can swap order (bride's side vs groom's side);
  - an optional grandparents / house-name line (Kerala);
  - a 3–6 line ritual programme (Gujarati, Sikh);
  - a sign-off / compliments line.
  Regional-language cards carry 20–40 lines, so a "patrika" layout with a tall, narrow text zone is worth one
  template family.
- **Phone legibility:** body cap height ≥ 2% of width (section 3). Most Pinterest print cards would fail this at 9:16.
- **Sacred text** (Quran verses, Gurbani, shlokas, scripture) must come from verified sources and be checked by a
  native reader. The AI cards prove how easily it goes wrong.
- **Open questions.** Can the renderer take per-template font families and a monogram/initials slot (direction 4)?
  Which Indic display fonts are licensed (OFL) for Gurmukhi, Bangla, Gujarati, Malayalam and Nastaliq? Which
  community reviewers can check the emblems and wording in direction 8?

*Memory:* no user memory notes existed for this task; none were used.
