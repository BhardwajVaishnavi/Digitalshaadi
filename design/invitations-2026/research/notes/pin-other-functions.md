# Pinterest style research: Sangeet, Cocktail, Reception, Engagement / Ring Ceremony, Roka, Save the Date (plus Walima and regional functions)

Prepared 6 Dec 2026 for DigitalShaadi. Functions in scope: SANGEET, COCKTAIL / AFTER PARTY, RECEPTION,
ENGAGEMENT / RING CEREMONY, ROKA / SHAGUN and SAVE THE DATE, plus the regional and combined functions that showed up
(Walima, Rasm-e-Hina, Maiyan, Jago, Choora, Nischitartham and others). **Style research only.** Everything below is a
trend or a principle drawn from many pins. None of it is a recipe for reproducing one image, and nothing here may be
copied, traced or closely imitated. Names printed on reference cards are replaced with placeholders: [B] bride,
[G] groom, [S1] / [S2] family surnames, [F] parent, [Venue]. Paths are relative to
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/` unless they are absolute.
The wedding card itself is covered in `research/notes/pin-wedding.md`, and Haldi and Mehendi in
`research/notes/pin-haldi-mehendi.md`.

---

## 0. Method, sample and limits

**Method.**
- I ran 11 logged-out Pinterest searches, one at a time: the 8 assigned queries plus 3 extras that tested ways to get
  past the AI pins. The tool was `tools/other/pin-board-scroll.cjs` (the shared board tool plus a `window.scrollBy`
  fallback).
- For each query I kept the board screenshots, downloaded every pin at 736 px (246 pins in all) and made a contact
  sheet (`sheet.png`).
- I opened at least 6 pins per query at full size, counting a pin opened under another query when the two are the
  same image. I zoomed in on suspect detail; the crops are in `research/notes/_oth-work/crops/`.
- Measurements:
  - Palettes: k-means, `tools/other/palette.cjs`.
  - Ink colours: the darkest or lightest few % of the pixels in a region, `tools/other/ink.cjs`.
  - Text line heights: a row-profile scan, `tools/other/rows.cjs`. A line's height runs from the top of its
    ascenders or caps to the bottom of its descenders.
- Classes: **(a)** human-designed and premium; **(b)** human-designed but cheap or cluttered; **(c)** AI-generated.
  - A card with AI art and human typesetting counts as (c).
  - "AI-likely" also counts as (c).
- All per-pin notes and verdicts are in `research/notes/_oth-work/obs.md`.

| # | Query | Folder `research/pinterest/` | Pins | a / b / c | AI share | What the board is |
|---|---|---|---|---|---|---|
| 1 | sangeet night invitation card | `oth-sangeet` | 23 | 0 / 1 / 22 | ~95% | AI night stages: spotlights, disco balls, chandeliers, a couple in a gown twirling; Zazzle mock-ups |
| 2 | cocktail party invitation indian wedding | `oth-cocktail` | 21 | 1 (+1?) / 12 / 7 | ~33% | Vector caricature studios, black-and-gold glam collages, two painted originals |
| 3 | wedding reception invitation card indian | `oth-reception` | 23 | 1 / 2 / 20 | ~87% | Mostly wedding cards: AI roses, chandeliers and stages; one classic foil-on-cotton card |
| 4 | engagement ceremony invitation indian | `oth-engagement` | 21 | 0 / 3 / 18 | ~86% | AI pastel proposals, Ganesha and kalash South Indian cards, icon rows with QR codes |
| 5 | ring ceremony invitation card | `oth-ring` | 23 | 0 / 7 / 16 | ~70% | The same AI pastel set plus Canva clip-art (3D rings, glitter frames, stock couples) |
| 6 | roka ceremony invitation | `oth-roka` | 22 | 2 / 5 / 15 | ~68% | AI roses and fairy lights, glowing Sikh symbols, Canva arch templates, one painted place card |
| 7 | save the date indian wedding | `oth-std` | 22 | 0 / 4 / 18 | ~82% | AI destination scenery, flatlay mock-ups, couples seen from behind |
| 8 | walima invitation card | `oth-walima` | 23 | 0 / 1 / 22 | ~96% | AI ballroom glam, Bismillah headers, faceless couples; mostly Pakistani |
| X1 | sangeet invitation, with Pinterest's "Less AI" chip clicked | `oth-x-sangeet-lessai` | 23 | 0 / 4 / 19 | ~83% | The chip made no visible change; about 14 pins are identical to Q1 |
| X2 | sangeet reception invitation letterpress | `oth-x-letterpress` | 23 | 7 / 6 / 10 | ~43% | Real stationery, the Sangeet + Reception suite pair, an After Party card, diaspora cards |
| X3 | minimal indian engagement invitation | `oth-x-engagement-minimal` | 22 | 5 (+1?) / 6 / 10 | ~45% | Studio save-the-dates, a type-only card, a Warli frame; 10 pins repeat earlier queries |

**Totals.**
- All 246 pins: 16 (a), 2 uncertain (a?), 51 (b) and 177 (c), so **72% are AI**.
- The 8 assigned queries alone: 138 of 178 pins are AI (78%), and only 4 (+1) are premium.
- About 210 of the pins are unique; around 34 repeat across queries.

**Search keywords matter more than the filter.**
- 12 of the 16 premium pins came from the two craft-keyword queries, "letterpress" and "minimal". Those keywords
  roughly halve the AI share (43–45%, against 70–96%).
- Clicking Pinterest's own "Less AI" chip made no visible difference: the tool logged
  "less-ai (no visible change)", and the board was still 83% AI.

**The same AI card is relabelled per function.**
- One image is sold as Engagement, Ring Ceremony and Roka: `oth-engagement/pins/006` = `oth-ring/pins/003` =
  `oth-roka/pins/003`.
- Other identical pairs: eng-009 = ring-009, eng-011 = ring-019, eng-019 = ring-006.
- Only the title word changes. **A function's identity has to come from objects, colour and wording, not from a
  couple in a scene.**

**Format, measured from the pixel sizes of all 246 pins.**

| Shape | Pins | Share |
|---|---|---|
| 9:16 | 123 | 50% |
| 2:3 | 54 | 22% |
| 5:7 | 34 | 14% |
| 4:5 to 1:1 | 23 | 9% |
| Other | 12 | 5% |

Premium human work is print-shaped, so a 9:16 card that reads as fine stationery is almost absent from Pinterest.
That gap is our opening.

| Query | 9:16 pins |
|---|---|
| letterpress (X2) | 5 of 23 |
| minimal (X3) | 4 of 22 |
| Less AI (X1) | 17 of 23 |
| roka | 15 of 22 |

**Limits.**
- Logged-out Pinterest stops loading after about 21–23 results, so each query covers only the top of its board. The
  page stopped at a scroll of roughly 540–730 px, which is why `board-02` and `board-03` are identical.
- Three queries (engagement, ring, letterpress) came back blank the first time and worked on a single retry.
- Classification was by eye, with zoom crops. Polished AI watercolour is hard to call, so `oth-cocktail/pins/003`
  and `oth-x-engagement-minimal/pins/021` are marked "?".
- Mayra (Bhaat), Tilak and Mangni were **not searched** because of the query budget. What these notes say about them
  is general knowledge and is marked as such.
- Photos of real stationery read greyer than the actual ink.

---

## 1. Headline findings (all functions)

1. **These boards are more AI-saturated than the wedding board.**
   - Walima 96%, Sangeet 95%, Reception 87%, Engagement 86%, Save the Date 82%, Ring 70%, Roka 68%.
   - The exception is Cocktail at 33%, because vector caricature studios own that function.
2. **Every function has collapsed into one AI kit.** The kit is a couple (faceless or seen from behind) plus roses
   or arches, chandeliers or lanterns, and glow. It is relabelled per function, and the rituals themselves are
   missing:
   - not one shagun object (thaal, chunni, moli, mithai box) in 22 Roka pins;
   - instruments appear only as props on an AI stage;
   - a Western kneeling proposal stands in for the Indian ring exchange in at least 8 unique engagement pins.

   This absence is the largest originality opportunity.
3. **The best design found is a suite.** One Mughal *butti* border with a Latin + Devanagari monogram is
   recoloured slate for the Sangeet and plum for the Reception (`oth-x-letterpress/pins/017` and `/023`).
   - Each card carries an italic tagline and a dress-code line.
   - Customers already reuse one design across functions by changing the title: `oth-x-letterpress/pins/021`
     carries a typed customer note asking to swap Sangeet for Engagement.
   - This maps directly onto our `scenes` mechanism: one design, one ink pair per function.
4. **Functions have colour codes, and guests read them.**
   - Sangeet: night inks (navy, indigo, teal) with metal and one hot accent.
   - Cocktail: the darkest card (bottle green, teal, black, navy).
   - Reception: jewel darks or champagne with gold.
   - Engagement: pastels or ivory with gold.
   - Roka: crimson with leaf green, or rose.
   - A schedule card dresses the couple in a different colour per function: Mehndi pink, Haldi yellow, Sangeet navy,
     Wedding red, Reception gold (`oth-reception/pins/020`).
5. **There are two wording registers.**
   - **Poster register** (Sangeet, Cocktail, After Party): title first, then a tagline, date, time and venue, then a
     dress code and "followed by dinner".
   - **Formal register** (Reception, Engagement, Roka, Walima): an invocation, hosts, parentage lines (D/o, S/o),
     then a family sign-off.
   - A Save the Date runs to 5–7 lines and ends with "formal invitation to follow".
   - Dress-code lines are now standard on Sangeet and Cocktail cards.
6. **Type sizes measured (as a share of card width).**
   - Expert cards use 2–4 sizes and two families: one serif plus one script or italic.
   - AI and Canva cards use 5–8 sizes, 3–5 fonts, icon rows and QR codes.
   - On 9:16 digital cards, body caps measure **2.0–2.7%**, names in caps 4.3–5.5% and script names 8.6–8.7%.
   - Print premium cards push body caps down to 1.0–1.2%. That is too small on a phone, so the premium look has to
     come from contrast and space, not tiny type.
7. **Asymmetry is a human signal.** The four most "designed" cards in the set are asymmetric or left-aligned, and no
   AI card is: `oth-x-engagement-minimal/pins/013`, `/014`, `/020` and `oth-cocktail/pins/010`. Our manifest already
   supports `align: left/right`.
8. **AI colour is measurable.** AI cards sit on one-hue tonal ramps (light to dark along a single hue line). Premium
   cards use one flat ground covering 65–77% of the card plus 2–3 flat inks (section 9).
9. **Walima is under-served.**
   - The results are mostly Pakistani.
   - 16 of 23 show a couple.
   - Not one is geometry-led.
   - Indian Muslim wording exists but is rare: "Dawat-e-Walima", "With best compliments from...", Hindustani
     Devanagari copy.

   A figure-free Walima built on correct Islamic geometry would be nearly alone on the board.
10. **Indic scripts appear mostly as invocations** at the top of a card: श्री गणेशाय नमः, the Ik Onkar symbol, a
    Bismillah. As a display headline an Indic script is almost absent: one poorly set संगीत and one AI वलीमा. A
    properly lettered Indic headline is an open lane.

---

## 2. SANGEET (also Ladies Sangeet, Sangeet Sandhya, Sangeet & Mehfil, DJ night)

**Sample.** Q1 (23), X1 (23, about 14 of them identical to Q1) and the Sangeet half of X2: about 44 unique Sangeet
pins. The AI share is 83–95% on the plain queries and 43% with "letterpress".

### 2.1 Style families

| Family | Share (of ~44) | What it looks like | Examples | Who it suits |
|---|---|---|---|---|
| AI night stage | ~45% | Navy, teal or purple night; spotlight cones; chandeliers; disco balls; string lights; checkerboard floor; a couple in gown and tuxedo twirling; crowd silhouettes | `oth-x-sangeet-lessai/pins/002`, `/003`, `/010`; `oth-sangeet/pins/003`; `oth-x-letterpress/pins/016` | Mass market, 22–32, every region. This is the default we must not resemble |
| AI daytime stage with drapes | ~10% | Blush drapes, a dhol and a vintage microphone as props, florals | `oth-x-sangeet-lessai/pins/007`, `/016`, `/022` | Same buyers, with pastel taste |
| Theme poster | ~10% (overlaps the first row) | A film or Bollywood theme, marquee bulb letters, a neon sign, a gramophone collage, "Midnight Soirée" | `oth-x-letterpress/pins/013`, `/014`; `oth-x-sangeet-lessai/pins/011`, `/017` | Friends-led, playful couples aged 24–32; wants poster lettering |
| Ivory and gold soirée | ~7% | Ivory ground with gold disco balls or chandeliers as corner ornaments; restrained gold caps or a bold Didone | `oth-x-sangeet-lessai/pins/001`, `/005`; `oth-sangeet/pins/021` | Urban, fashion-led couples; destination weddings; mid to high budget |
| Clip-art collage (Canva, Zazzle, vector packs) | ~20% | Stock dholak, peacock, chhatri and elephant vectors; a Bollywood twirl vector couple; a Devanagari title inside an arch | `oth-sangeet/pins/002`; `oth-x-sangeet-lessai/pins/013`, `/015`; `oth-x-letterpress/pins/009`, `/021` | Family-led orders, tier-2 and tier-3 cities, older parents; low budget |
| Rajasthani mela painting (human) | ~5% | Textured cream paper; hanging Rajasthani parasols across the top; women in lehengas, dhols and marigold pots along the base; the middle left empty | `oth-x-sangeet-lessai/pins/018`, `/020` | North Indian, Marwari and Punjabi families; Ladies Sangeet; families who love colour |
| Stationery suite and letterpress (human, premium) | ~11% | Bordered cards with foil keylines; a bilingual monogram; serif caps title; italic tagline; dress code | `oth-x-letterpress/pins/017`, `/001`, `/002`, `/006` | Urban and NRI couples aged 28–40; heritage venues; high budget |

### 2.2 Layout archetypes
- **Stage poster (~55%).**
  - The art fills the whole card.
  - The text sits in a centred column between 22% and 62% of the card height.
  - The script title line is 15–25% of the card width, swashes included.
  - The couple and props fill the bottom 30–40%, with chandeliers or lanterns in the corners.
  - Date device: the month curved over one large numeral (`oth-x-sangeet-lessai/pins/002`).
- **Bordered suite card** (`oth-x-letterpress/pins/017`). The card is about 2:3; positions are fractions of its
  height, sizes are % of its width.
  - A repeat border is inset about 4–5% of the card width, with an inner double rule.
  - The monogram is centred at about 30% height and is about 15% of the card width tall.
  - The title sits at about 45% height.
  - Date, time, venue and dress code stack between 50% and 67% height.
  - The text column is about 55% of the card width, and roughly 60% of the card is plain paper.
- **Hanging top.** Garlands, parasols or light strings fill the top 15–20% and figures or props the base 30–35%. The
  middle band, about 45% of the height, stays empty for text (`oth-x-sangeet-lessai/pins/018`).
- **Arch panel on a patterned ground.** A cusped or round-top arch panel takes 55–65% of the width, with a lattice or
  tree pattern around it (`oth-x-letterpress/pins/001`, `/021`).
- **Schedule variant.** One card lists the evening's programme, with dinner, Sagai and Sangeet each timed. The Sagai
  and Sangeet can fall on the same night (`oth-x-letterpress/pins/018`).

### 2.3 Typography
- **The title is the headline** on about 80% of Sangeet cards. This matches `emphasis: "event"`.
  - **AI and mass cards:** a connected script ("Sangeet Soirée", "Sangeet Night") at 15–25% of the card width with
    swashes, over tracked caps.
  - **Premium (`oth-x-letterpress/pins/017`, % of card width):**
    - title in high-contrast serif caps, cap height 7.7%, tracked about +100 to +150 (visual estimate), slate ink;
    - italic tagline 3.4% from ascender to descender;
    - date caps 3.2%, venue caps 2.6%, time and city 1.6–1.8%;
    - italic dress-code line 2.6%;
    - monogram 14.8% tall;
    - two families and four sizes in all.
- **Fashion signal:** a bold ultramarine Didone set in lowercase ("sangeet soirée") on ivory
  (`oth-x-sangeet-lessai/pins/001`).
- **Amateur and AI lettering:** marquee bulb letters, neon tubes, chalkboard scripts, 3D text, and 4 or more fonts
  per card.
- **Devanagari.**
  - संगीत appears as a title once, set in a plain blue weight inside an arch (`oth-x-sangeet-lessai/pins/015`, (b)):
    the idea is right but the execution is weak.
  - The premium use of Devanagari is the Latin + Devanagari monogram (`oth-x-letterpress/pins/017`).
- **Dates and times:**
  - caps, as in "SATURDAY, 6TH JUNE 2026 / 7:30 PM ONWARDS";
  - fully spelled out, as in "AT SEVEN O'CLOCK IN THE EVENING" (`oth-sangeet/pins/021`);
  - lowercase italic, as in "thursday, march ten" (`oth-x-letterpress/pins/001`);
  - with pipes, as in "SUNDAY | JUNE 30";
  - the month arched over a large day numeral.

### 2.4 Palettes (hex) and what colour signals

| Family | Ground | Inks and accents | Measured on |
|---|---|---|---|
| AI night | #0d2435 (48%), #273844 (21%), #514c57 (16%) | gold, magenta | `oth-x-sangeet-lessai/pins/002` |
| Suite (premium) | cream #eee1d1 (65%) | slate title #506064, gold monogram #997346 | `oth-x-letterpress/pins/017` |
| Rajasthani mela | cream paper #f8f1e5 (66%) | magenta-rose #c75662, ochre #cd9a5c, coral #d86a4c, teal #4f91a1 / #629ba7 | `oth-x-sangeet-lessai/pins/018` |
| Didone soirée | ivory #f4f0df | ultramarine #4536ad, gold | `oth-x-sangeet-lessai/pins/001` |
| Sand and bougainvillea | sand #e8cdb0 (65%) | title #8e4648, names #765442, pink | `oth-sangeet/pins/021` |
| Diaspora lattice | hot-pink lattice #c46172 | orange arch #d96d3d / #db7040, white type | `oth-x-letterpress/pins/001` |
| Maroon arch panel | maroon #5b0c0d (34%) and cream panel #ebdbc2 (40%) | wine script #5e1620, gold | `oth-x-letterpress/pins/021` |
| Bollywood dark | green #495847 (47%) | gold, cream | `oth-x-letterpress/pins/013` |
| Terracotta theme | #be7d55 | sage #979c62 | `oth-x-letterpress/pins/009` |

**What signals Sangeet.**
- Night: navy, indigo, teal, purple, bottle green or maroon, with metal and one hot accent (magenta, marigold or
  coral). It is the first night card of a suite. The schedule card codes Sangeet as navy.
- The daytime and Ladies Sangeet variant uses Rajasthani brights on cream.
- Starting point from `market.md`: indigo #1F2A44, marigold #F2A93B, brass #C9A15A.

### 2.5 Motif vocabulary and clichés
- **Seen:**
  - instruments and sound: dhol, dholak, harmonium, sitar, a vintage microphone, a gramophone, a harp (a Western
    import);
  - lights and party props: disco balls, crystal chandeliers, string or fairy lights, brass lanterns, rattan pendant
    lamps, fireworks;
  - textile and floral decor: jasmine strings, marigold strings, Rajasthani parasols, palm fans, drapes;
  - stage set: the stage itself, a checkerboard dance floor, spotlights, marquee letters, a neon sign;
  - figures: a couple twirling or dipping, crowd silhouettes, women dancing.
- **Clichés** (5 or more pins each):
  - disco ball, chandelier, twirling couple and spotlight together;
  - blush drapes with a dhol and a microphone;
  - "Bollywood" film props.
- **Absent, so open to us:**
  - instruments drawn accurately;
  - ghungroo;
  - rhythm (taal) as a pattern;
  - regional folk instruments (algoza, chimta, khartal, nagada);
  - the home dholki night, with women singing around a dholak;
  - Indian textiles as the ground (bandhani, leheriya, gota).

### 2.6 Wording and information order (generic)
- **Titles:**
  - "Sangeet Night", "Sangeet Soirée", "Sangeet Sandhya", "Sangeet & Mehfil", "Sangeet Evening", "Sangeet Ceremony";
  - "Ladies Sangeet" / "Sangeet Ladies Night";
  - "Sangeet: the night before", "Midnight Soirée";
  - film-theme titles such as "Lights, Camera, Sangeet!".
- **Taglines:**
  - "An evening of music, dance & celebration"
  - "Join us for music, song and dance"
  - "An evening of music, dancing and memories made under the stars"
  - "Let the music of togetherness fill the air"
  - "Get ready to dance to Bollywood beats"
  - "Dress to impress & get ready to dance your heart out!"
- **Practical lines:**
  - "Followed by dinner" / "dinner to follow";
  - "Lagan follows on [date]" (Maharashtrian);
  - dress-code lines: "Suggested attire: Glitz & Glam", "Dance code: Glitz & Glam", "Dress code: Indian Glamour",
    "Dress code: Dark, royal tones (Bollywood style)";
  - "Theme: Forest, Dreamy, Tropical";
  - a named folk troupe billed as performers (one Madhya Pradesh card).
- **Order:** (monogram) → TITLE → tagline → "Together with their families" / hosts → [B] & [G] → date → time
  ("7:30 PM onwards") → venue, city → dress code → "followed by dinner" → RSVP.
- **Hosting.** A Ladies Sangeet is often hosted by one side; a joint Sangeet by "the [S1] & [S2] families".

### 2.7 Sangeet-specific tells and signals
- **AI tells:**
  - stage lighting on a paper card;
  - a Western ballroom couple;
  - a pile of generic "Bollywood" props;
  - punning rhyme copy ("let the rhythm roll").
- **Premium signals:**
  - a suite border that truly repeats;
  - a serif caps title with an italic tagline;
  - a dress code set as a quiet italic line;
  - one region's visual language, such as the parasol painting, instead of every signifier at once.

---

## 3. COCKTAIL / AFTER PARTY (also DJ Night, "Ring Ceremony & Cocktail", "Mehendi and Cocktail Party")

**Sample.** Q2 (21) plus `oth-x-letterpress/pins/012` (After Party) and the combined-function pins:
- `oth-x-sangeet-lessai/pins/013` and `oth-cocktail/pins/006`: ring ceremony and cocktail;
- `oth-cocktail/pins/014`: Mehendi and cocktail party;
- `oth-cocktail/pins/018`: DJ night and dinner;
- `oth-reception/pins/013`: "Dhol n dance / DJ night".

Cocktail has the lowest AI share in the study (33%). Caricature studios dominate it, and it is the function where
Western codes (champagne, art deco) are fully accepted.

### 3.1 Style families

| Family | Share | What it looks like | Examples | Who it suits |
|---|---|---|---|---|
| Vector caricature (couple illustration) | ~25% | A flat vector couple with friends dancing; disco balls, checkerboard, a pool, a bar drawn on chalkboard; studio credit | `oth-cocktail/pins/007`, `/008`, `/013`, `/017`, `/021` | Friends-led couples aged 24–32 who want humour; North Indian and metro; mid budget |
| Black and gold glam collage (stock 3D) | ~20% | Art-deco patterns, chandeliers, champagne bottles and flutes on marble, pearls, a monogram crest | `oth-cocktail/pins/002`, `/009`, `/012`, `/018` | The 2017–22 hotel-cocktail generation and business families; mid budget |
| AI dark luxe | ~33% | Black-to-green ramp with a photoreal coupe, bow tie and candle; navy with chandeliers and magenta florals; a champagne tower; a DJ console with a crowd | `oth-cocktail/pins/004`, `/006`, `/016`, `/019`, `/020` | Mass market |
| Canva white with watercolour | ~15% | White ground, pink watercolour leaves, cocktail-glass clip-art, a fat Didone title | `oth-cocktail/pins/005`, `/014`, `/015` | Parents ordering for their son; South India and hill towns; low budget |
| Painted place or single object (premium) | ~10% | A painted night view of a historic Chennai club bungalow with a jazz bassist; a watercolour mehndi hand raising a champagne flute; a teal After Party card with a pichwai-like band | `oth-cocktail/pins/010`, `/003`; `oth-x-letterpress/pins/012` | Club and heritage-venue families aged 30–45, and the diaspora; high budget |

### 3.2 Layout archetypes
- **Left-aligned block over a venue painting** (`oth-cocktail/pins/010`).
  - The text sits in the top-left 40% of the width, between 5% and 30% of the height, and the night sky is the quiet
    zone.
  - The scene builds toward the lower right.
  - The title is about 5% of the width; detail lines about 2%.
- **Centred title, big-numeral date and a decorative base band** (`oth-x-letterpress/pins/012`, measured as % of
  card width).
  - The title is 10.9% at about 17% height.
  - The toast lines are 2.4–3.8% between 27% and 40% height.
  - The date row (a large day numeral between two rules) is 5.9% at 48%.
  - Time and venue lines are 2.2–2.4% between 57% and 65%.
  - A mirrored landscape band fills the bottom 25%.
- **Single object with caps beside it** (`oth-cocktail/pins/003`). One watercolour object fills about half the
  card, and right-aligned caps sit beside it.
- **Clutter poster** (`oth-cocktail/pins/004`; avoid). It packs in four amenity icons, a hashtag, a "forecast" panel
  and a chalkboard sign.
- **Caricature.** Figures fill the bottom 40–50%, with the title and details in the top 40%.

### 3.3 Typography
- **Display type:**
  - a display serif with an `ft` ligature and ball terminals (After Party);
  - thin high-waisted display caps (the single-object card);
  - a fat Abril-like Didone in magenta (the Canva card);
  - a connected script "Cocktail Night" on most of the rest.
- **Details:** small tracked caps at 2.2–2.4% of the width; a big date numeral at about 6%.
- **Amateur:** chalk fonts, neon, couple hashtags set in script, jokes set in script.

### 3.4 Palettes and what colour signals

| Family | Ground | Inks and accents | Measured on |
|---|---|---|---|
| After Party (premium) | teal #052d33 (68%), #2a4747 | cream type #e6d3ae, gold #ac9476 | `oth-x-letterpress/pins/012` |
| Club night (premium) | navy #0e112a / #090c24 | cream type #d8d6d0, warm yellow string lights | `oth-cocktail/pins/010` |
| Single object | white #ebebec (69%) | henna brown #925c46 / #4f2824, gold keyline | `oth-cocktail/pins/003` |
| AI green-black | #0a0e08 (63%), ramping to gold #eec887 | none | `oth-cocktail/pins/019` |
| AI black | #0b070f | magenta #712842, bronze #b2703c | `oth-cocktail/pins/004` |
| Chalkboard | #121612 | yellow #e1bc61 | `oth-cocktail/pins/021` |
| Canva | white | magenta Didone, about #9b2a6e | `oth-cocktail/pins/005` |

**What signals Cocktail.**
- It is the darkest card of the suite: teal, bottle green, navy or black with metal, and magenta as the hot accent.
- The premium inverse is a white card carrying one henna-brown object.
- Starting point from `market.md`: bottle green #1F3B2C with brass, or chrome #C9C4B8.

### 3.5 Motif vocabulary and clichés
- **Seen:**
  - drinks: champagne flutes and coupes, a champagne tower, bottles, cocktail glasses;
  - styling and party props: a bow tie, a candle, art-deco fans and geometry, chandeliers, disco balls, a DJ
    console;
  - setting and music: a jazz double bass, a bar counter, a pool, palms, lanterns, string lights;
  - sky: the moon, stars, birds.
- **Indian twists seen:** a mehndi hand holding a flute; Mughal miniature figures in sunglasses at DJ decks (AI); a
  pichwai-like grove with dot lights.
- **Clichés:** the champagne tower; amenity icon rows; an "eat, drink & repeat" sign; a "tonight's forecast" panel.
- **Absent:**
  - India's own drinks and bar culture: old club bars, soda-fountain and sherbet labels;
  - Indian retro print graphics: matchbox labels, hand-bills.

### 3.6 Wording and information order (generic)
- **Titles:** "Cocktail Night", "Cocktail Party", "Cocktails & Dinner", "After Party", "DJ Night & Dinner",
  "Dhol n Dance / DJ Night", "A Night to Remember"; some cards name a single host ("[B]'s Cocktail Night").
- **Hosting:** "In honour of the groom", "the Cocktail Party of our son", "With love, the families", a company
  sign-off on business-family cards.
- **Toast lines:**
  - "Raise a toast to the newlyweds"
  - "A toast to forever, and to a little more fun"
  - "Happily ever after begins on the dance floor"
  - "A toast to love, laughter & happily ever after"
  - "For an evening of laughter, music & cocktails"
  - "Join us for an evening of good drinks, great company and new beginnings"
  - "Put on your party dress & plan to attend"
- **Dress code:** "Dress code: Indo-western", "Dress code: Cocktail".
- **Practical lines:** "10:00 PM onwards", "7 pm onwards", "at our residence", RSVP names and numbers, a couple
  hashtag (often a Punjabi pun).
- **Order:** TITLE → toast line → names or honouree → date → time → venue (club or hotel, locality) → dress code →
  RSVP.

---

## 4. RECEPTION

**Sample.** Q3 (23; many are really wedding cards), plus `oth-x-letterpress/pins/023` and the Walima receptions
covered in section 8. The AI share is 87%.

### 4.1 Style families

| Family | Share | What it looks like | Examples | Who it suits |
|---|---|---|---|---|
| AI glam reception | ~35% | Blush roses and gold frames, wax-seal envelopes, a couple on a lit stage, chandeliers, gold arches on navy or green | `oth-reception/pins/001`, `/002`, `/004`, `/007`, `/008`, `/009`, `/013`, `/022` | Mass market and the diaspora; mid budget |
| AI traditional or regional (really wedding cards) | ~30% | A Ganesha icon, temple pillars, banana leaves and thoran, a palki, the Sikh Khanda; couples seen from behind | `oth-reception/pins/003`, `/005`, `/010`, `/016`, `/018`, `/019`, `/023` | Family-led formal invitations, North and South |
| Tone-on-tone formal with a place mark | ~9% | Navy with navy peonies, gold type, a tiny gold line drawing of the city palace; a flatlay belly band | `oth-reception/pins/015`, `/017` | Rajasthan destination weddings; formal families aged 30–45 |
| Minimal foil on cotton (premium) | ~4%, plus the suite card | White cotton paper, gold-foil script names, tiny tracked gold caps, about 85% empty | `oth-reception/pins/011`; `oth-x-letterpress/pins/023` | Urban elite, every age; high budget in print, cheap to do well digitally |
| Marwari or regional Canva | ~9% | Powder-blue ground, Devanagari invocation, cream cusped cartouche, mirrored elephants; or a burgundy arch on white | `oth-reception/pins/006`, `/014` | Marwari and Hindi-belt families in tier-2 and tier-3 cities; low to mid budget |
| Flex banner | ~4% | Red with a gold rope frame, a yellow 3D bevel title, a photoreal couple | `oth-reception/pins/021` | Lowest budget |
| Function schedule | ~4% | One card listing every function, with outfit colours | `oth-reception/pins/020` | Multi-function weddings |

### 4.2 Layout archetypes
- **Formal centred (most cards).**
  - An invocation or blessing line in the top 3–6%.
  - Then the host line and "invite you to a reception to celebrate the wedding of".
  - Then the names, date, time and venue.
  - The family sign-off sits at 85–92% height.
- **Two-size classic** (`oth-reception/pins/011`, measured).
  - Script names are 17.6% and 18.6% of the card width with their swashes; every caps line is 2.0–2.5%.
  - The text runs from 4% to 90% of the height, and about 85% of the card is white.
  - The only ornament is a gold edge.
- **Cartouche or arch panel** taking 60–70% of the width on a coloured ground (`/006`, `/014`).
- **Place mark.** A small gold line drawing of the city's landmark sits above the venue line (`/015`).
- **Next-day reception on the wedding card.** The muhurtham range comes first, then "Reception, [next day],
  7:00 PM onwards" (`/016`, Tamil).

### 4.3 Typography
- **Usual pairing:** gold script names with caps for everything else.
  - On the premium card both are foil.
  - On AI cards the names are flat gold, with Trajan-like caps (`/003`).
- **Amateur:**
  - dense justified caps blocks (`/007`);
  - everything in script, the full address included, which makes it illegible (`/009`).
- **Devanagari:**
  - the invocation "॥ श्री गणेशाय नमः ॥" centred at the top (`/005`, `/006`);
  - one card is a full Hindustani Walima in Devanagari with a display title वलीमा (`/012`, AI art).
- **Dates:**
  - classic: "WEDNESDAY, 28TH NOVEMBER 2018 / 8.00 PM ONWARDS";
  - pipes: "WEDNESDAY | 25 | DECEMBER 2026";
  - labels: "SATURDAY | 14TH FEBRUARY, 2026 / TIME: 7:00 pm onwards".
- **Start time:** "Muhurat: 7:30 PM onwards" is used loosely for a reception start time.

### 4.4 Palettes and what colour signals

| Family | Ground | Inks and accents | Measured on |
|---|---|---|---|
| Suite in plum (premium) | cream #f2e4d2 (66%) | title #733c3b, border #654031 | `oth-x-letterpress/pins/023` |
| Foil on cotton (premium) | white #f3f2ee (77%) | gold #bea578 / #9d7b49 | `oth-reception/pins/011` |
| Tone-on-tone navy | #051223 / #111f31 / #222b36 | gold | `oth-reception/pins/015` |
| Powder-blue Marwari | #98b7bd to #a9c4d6 | gold #c89e57, cream panel | `oth-reception/pins/006` |
| Burgundy arch | #5f0725 (56%) | cream #fbecd0 | `oth-reception/pins/014` |
| AI ramp | #f7eedf to #6c6339 | none | `oth-reception/pins/003` |
| Devanagari maroon | none | #723736 | `oth-reception/pins/012` |

**What signals Reception.**
- Evening formality: jewel darks (navy, plum, burgundy, emerald), or champagne and ivory with gold.
- The schedule card codes Reception as gold and champagne.
- Starting point from `market.md`: plum #4A1F3D or merlot #6B1E2E with champagne #E9D8B4.

### 4.5 Motif vocabulary and clichés
- **Seen:**
  - glam decor: chandeliers, roses, gold frames, wax seals, arches, a stage, lanterns, mirrored elephants;
  - religious and ritual items (off-brief): a palki, a Ganesha icon (a deity), temple pillars, kuthuvilakku lamps,
    banana leaves and thoran;
  - one city landmark line mark.
- **Clichés:** the couple on a stage; "the beginning of our forever"; an easel welcome sign beside the couple.

### 4.6 Wording and information order (generic)
- **Opening lines:**
  - "Please join us at a reception to celebrate the wedding of"
  - "Together with our families, [we] invite you to our wedding reception"
  - "Mr & Mrs [F] cordially invite you to celebrate the wedding of their beloved daughter"
  - Blessings: "With the blessings of the Almighty and our beloved elders", "With the divine blessings of our elders"
- **Taglines:**
  - "One last evening, one beautiful beginning"
  - "A celebration of love, laughter and forever"
  - "Dinner, dance & happiness await you"
  - "An elegant evening to celebrate a lifetime of togetherness"
- **Dress code:** "Dress code: Evening Elegance".
- **Sign-offs:** "With warm regards, the [S1] & [S2] families", "With hearts full of gratitude", "With love, the
  [S1] & [S2] families". The premium classic lists both families as hosts in small caps at the bottom.
- **Order:** invocation or blessing → hosts → "invite you to celebrate the wedding of" → [B] (D/o ...) and [G]
  (S/o ...) → date → time → venue → city mark → sign-off.
- **Hosting (general knowledge, not measured).** In many North Indian weddings the groom's family hosts the
  reception. Cards should allow either side, or both, as hosts.

---

## 5. ENGAGEMENT / RING CEREMONY (also Sagai, Mangni, Nischitartham, Sakharpuda, Chunni)

**Sample.** Q4 (21), Q5 (23, 4 of them identical to Q4) and X3 (22, 10 of them duplicates): about 52 unique pins.
The AI share is 86%, 70% and 45% respectively.

### 5.1 Style families

| Family | Share (of ~52) | What it looks like | Examples | Who it suits |
|---|---|---|---|---|
| AI pastel proposal | ~35% | Lilac wisteria or pink roses, arches, a couple on a sofa, a man kneeling with a ring, 3D diamond rings, ring boxes, glowing gold frames | `oth-engagement/pins/004`, `/005`, `/012`, `/014`, `/021`; `oth-ring/pins/005`, `/010`, `/017`, `/023` | Mass market, 22–30 |
| AI devotional or regional | ~19% | A Ganesha icon or figure, kalash with coconut, kuthuvilakku, marigold toran, a lotus pond, a lake palace with a "Nimantran" title | `oth-engagement/pins/001`, `/003`, `/007`, `/008`, `/009`, `/010`, `/018`, `/020` | South Indian (Kannada, Tamil) and Rajasthani family-led orders |
| 3D or cartoon couple | ~7% | A Pixar-like couple resting their chins on their hands; rings on a lotus cushion under a marble canopy | `oth-engagement/pins/002`; `oth-ring/pins/022` | Youngest buyers, made for sharing |
| Canva clip-art | ~21% | A Ganesha sketch with Western gown-and-tuxedo clip-art, glitter frames with stock 3D rings, watercolour wreaths, a stock-photo couple | `oth-ring/pins/001`, `/007`, `/008`, `/014`, `/016`; `oth-engagement/pins/015`, `/016` | Parents ordering in tier-2 and tier-3 cities; cards signed "[S] Parivar" or "[S] Family"; low budget |
| Restrained AI with good type | ~4% | AI scenery with thin geometric caps and plenty of air | `oth-engagement/pins/013`; `oth-ring/pins/015` | Urban, mid budget |
| Minimal, folk or type-only (premium) | ~13% | A week-strip calendar card; a monoline vine; a one-ink Warli frame; a blind-debossed card | `oth-x-engagement-minimal/pins/018`, `/014`, `/022`, `/021`, `/013` | Urban and NRI couples aged 26–38; Kerala Muslim families; anyone with minimal taste |

### 5.2 Layout archetypes
- **AI formal with an icon row** (`oth-engagement/pins/009`, measured as % of card width).
  - Invocation caps 1.8–2.2% at the top.
  - Script title 17.8% at about 25% height.
  - Script names 8.6–8.7% between 36% and 48%, with parentage lines (D/o, S/o) at 2.6–2.7%.
  - An icon row (DATE | DAY | TIME), a lunch line and the venue.
  - A QR code at the bottom, and the couple in the bottom 35%.
- **Ring wreath** (`oth-ring/pins/004`). A gold ring-shaped wreath frames the names, florals sit in the corners, and
  a three-column date block with calendar and clock icons sits below. This is the Canva default.
- **Type-only week strip** (`oth-x-engagement-minimal/pins/018`, measured as % of card width).
  - A ring icon at the top: 11.8%.
  - The month in caps: 2.6%.
  - Weekday labels: 2.2%.
  - The date row with a dotted heart around the day: 10.3%.
  - A dotted line drops to a script "save the date": 7.9%.
  - "For the engagement of" in small caps: 1.6%.
  - The names line, ampersand included: 7.5%.
  - Detail lines 2.3–2.6%; footer 1.5%.
  - It is a single centred column, with gaps of 3–8% of the height between groups.
- **Folk frame** (`oth-x-engagement-minimal/pins/022`).
  - A one-ink border 6–8% of the width wide.
  - Top and bottom friezes each take about 15–20% of the height.
  - The centre (about 60%) is empty.
- **Month grid with a heart** around the date (`oth-engagement/pins/011`, `oth-std/pins/021`). This is the amateur
  version of the calendar idea.

### 5.3 Typography
- **AI and Canva:** a burgundy or purple connected script for the title and names, tracked caps for small lines,
  the three-column icon date block, and an italic closing line ("Your presence and blessings will make...").
- **Expert:**
  - transitional or Didone caps with very wide tracking (about +300 on the names, visual estimate);
  - one script phrase used as an accent;
  - a gold italic ampersand as the only ornament (`/018`; ink #8f6e3f);
  - or thin, high-waisted geometric caps with plenty of air (`oth-engagement/pins/013`).
  - One flaw to avoid: on `/018` the names line runs from 4% to 96% of the width, nearly touching the edges.
- **Invocations.**
  - Latin transliterations dominate: "|| Shree Ganeshai Namah ||", "|| Jai Shree Ganesh ||". A lowercase script
    "!!shree ganeshaya namah!!" is an amateur tell.
  - Devanagari "श्री गणेशाय नमः" appears once (`oth-engagement/pins/010`).
  - About 8 pins put a Ganesha line icon at the top. That is a deity, so it is off-brief for our artwork; at most an
    optional app text line.
- **Dates and times:**
  - icon rows: "DATE 15/10/2026 | DAY Thursday | TIME 11:42 am onwards", with an exact muhurat minute;
  - pipes: "MONDAY | 31 AUGUST 2026 | 6:00 PM TO 7:30 PM", where the time is a range;
  - classic: "SUNDAY, 10TH DEC. 2023 / 6:00 PM ONWARDS";
  - amateur: "WEDNESDAY" arched over "APRIL | 14 | 2024", and "on Sunday,12 th nov" with a broken space.

### 5.4 Palettes and what colour signals

| Family | Ground | Inks and accents | Measured on |
|---|---|---|---|
| AI blush | ramp from #f7eadf to #533727 | burgundy script about #8a1f3a | `oth-engagement/pins/009` |
| Lilac watercolour | white | purple script, gold rings | `oth-ring/pins/004` |
| Maroon velvet with a panel | #6c2739 | panel #e0ddcc, pink Ganesha line | `oth-engagement/pins/015` |
| Powder-blue painted | #e5ecef | teal #477369, navy script, crimson names | `oth-ring/pins/008` |
| AI green velvet | ramp from #05160c to #dbb685 | none | `oth-ring/pins/015` |
| Ivory, restrained | #f5f1eb | gold caps | `oth-engagement/pins/013` |
| Type only (premium) | off-white #faf7f2 (89%) | black type, gold ampersand #8f6e3f, drawn rings #b09d80 | `oth-x-engagement-minimal/pins/018` |
| Warli (premium) | cream | one red ink, #8e2320 to #9b1c1c | `oth-x-engagement-minimal/pins/022` |
| Vine (premium) | white linen #f5f5f5 | olive-khaki ink #8c8769, sage vine, pink and orange flower dots | `oth-x-engagement-minimal/pins/014` |

**What signals Engagement.**
- Pastels (blush, lilac, powder blue) or ivory, with gold. The rings are always gold.
- Dark velvets (maroon, bottle green) appear for evening engagements.

### 5.5 Motif vocabulary and clichés
- **Seen:**
  - rings and ring props: interlocked rings (on almost every card), ring boxes, ring cushions, diamonds;
  - flora and fauna: roses, wisteria, lilac wreaths, butterflies, doves, peacocks;
  - setting: balustrades, sofas, a kneeling man;
  - ritual items: Ganesha, kalash with coconut, kuthuvilakku, marigold toran, lotus;
  - the Warli ring offering.
- **Clichés:** the kneeling proposal (a Western custom); 3D rings; "two hearts, one promise".
- **Absent, so open to us.** These ritual objects are general knowledge and need cultural review before use:
  - the families seated around a thaal for the exchange;
  - the South Indian thamboolam plate (betel leaves, areca nut, fruit, flowers);
  - the Punjabi chunni with gota edging;
  - the Gujarati gol-dhana (jaggery and coriander seed);
  - the Maharashtrian sakharpuda (sugar);
  - the Bengali ashirbad (blessing) tray with paddy and durva grass.

### 5.6 Wording and information order (generic)
- **Titles:**
  - "Engagement Ceremony", "Ring Ceremony", "Engagement of", "[G] & [B] are getting engaged!";
  - "Nimantran" (Hindi, "invitation") as a heading;
  - "Sagai", including on a combined Sagai + Sangeet night.
- **Invitations:**
  - "Together with our families, we cordially invite you to the Engagement Ceremony of"
  - "Mr & Mrs [F] cordially invite you to the Ring Ceremony of their daughter [B] with [G]"
  - "The [S] family cordially invites you to attend the Ring Ceremony of"
  - "Please join us to celebrate the engagement of"
  - "For the engagement of"
  - "We would be honoured to have you with us as we celebrate this special moment"
- **Practical lines:**
  - "Lunch 12:30 pm onwards" (daytime South Indian ceremonies);
  - time ranges ("6:00 PM to 7:30 PM") or an exact muhurat ("11:42 am");
  - "Reception to follow";
  - the bride's home as the venue ("[bride's] residence");
  - "Invited by: the [S] family", "[S] Parivar", "Warm regards";
  - D/o and S/o lines;
  - a QR code to the map;
  - a couple's dress note ("Engagement attire: traditional & elegant").
- **Order:** invocation → hosts or families → TITLE → names with parentage → date | day | time → meal line → venue
  → RSVP and phone numbers → (QR code).

---

## 6. ROKA / SHAGUN (also "Shagun & Roka", "Roka & Engagement"; Tilak and Chunni are close relatives)

**Sample.** Q6 (22). The AI share is 68%. Roka is a short, mostly Punjabi and North Indian card for the families'
first formal commitment: either a lunch ("12:30 PM onwards") or an early evening (5 to 7 PM), at home or at a nearby venue.

### 6.1 Style families

| Family | Share | What it looks like | Examples | Who it suits |
|---|---|---|---|---|
| AI romance | ~32% | Pink roses and fairy lights, arches, rings on satin, a couple on a sofa, a carved white arch over water | `oth-roka/pins/001`, `/004`, `/007`, `/016`, `/017`, `/019`, `/022` | Mass market |
| AI Punjabi or Sikh | ~23% | A glowing Ik Onkar on mauve; a 3D Sikh family at the ring exchange; a haveli door with marigold toran; an emerald arch with peacocks and diyas; 3D title on a stage | `oth-roka/pins/008`, `/011`, `/013`, `/015`, `/020` | Punjabi and Sikh families in Delhi NCR and Punjab; mid budget |
| Photoreal or 3D crowd | ~14% | A clapping crowd with the line "It's finally happening"; chibi couples | `oth-roka/pins/006`, `/018` | Youngest buyers |
| Canva arch and monogram templates | ~23% | Rose cusped-arch outlines on white; a monogram whose slash is a flower stem; "Son of Mr and Mrs" in script; a placeholder address; baroque corner scrolls with typos | `oth-roka/pins/005`, `/009`, `/010`, `/014`, `/021` | DIY couples; low budget |
| Painted place card (near-premium) | ~5% | Crimson serif caps names, a green script function name, misty mountains of the venue region, a two-family sign-off | `oth-roka/pins/002` | Punjabi families with hill or destination venues; mid to high budget |

### 6.2 Layout archetypes
- **Centred formal inside an arch** (`oth-roka/pins/016`, measured as % of card width).
  - The arch top sits at about 30% height, and the text block runs from 40% to 79%.
  - Invitation caps 2.3–2.7%.
  - Names in caps 4.8%, with "and" in script at 5.5%.
  - Date 3.3%; address 1.8–2.3%.
- **Names first** (`oth-roka/pins/002`).
  - The names in serif caps come first (20–30% height), then the invitation line, the function name in script, date
    and time, venue, "Awaiting your presence..." and the families.
  - The illustration fills the bottom 35%.
- **Monogram arch template** (`/005`, `/010`). The monogram sits at the top of the arch. The text below reads: "You
  are cordially invited to the / ROKA CEREMONY / of / [G] / Son of... / and / [B] / Daughter of...". Date | time and
  the address follow.

### 6.3 Typography
- **Better cards:**
  - crimson serif caps names (Cormorant-like) paired with a green script (`/002`);
  - olive tracked serif caps with script parentage lines (`/010`);
  - pink caps names #c0626b (`/016`).
- **Amateur:** typos ("codially", "celebraye"), letter-spaced date digits, a 3D blue title on a stage.
- **Dates:** "30TH AUGUST, 2026 | 12:30 PM ONWARDS", "FEBRUARY 14TH | AT 7 PM", "APRIL | 18 | 2024".
- **Scripts:** no Gurmukhi text was seen, only the Ik Onkar symbol, which is sacred and off-limits for decoration.

### 6.4 Palettes and what colour signals

| Family | Ground | Inks and accents | Measured on |
|---|---|---|---|
| Painted place (near-premium) | white or cream | crimson names #93373b, leaf-green script #526243, wildflower brights | `oth-roka/pins/002` |
| Canva rose arch | #f3f0ed | rose arch #8f4a5e to #9a5567 | `oth-roka/pins/005` |
| Canva chamomile | ivory #f3f3e7 (76%) | olive #6f6a45 | `oth-roka/pins/010` |
| AI carved arch | white with turquoise water | pink names #c0626b, gold | `oth-roka/pins/016` |
| AI emerald | #073216 | saffron #facd88 | `oth-roka/pins/013` |
| AI Sikh glow | dark mauve | gold glow | `oth-roka/pins/008` |

**What signals Roka.**
- Crimson with leaf green (the red of the chunni and the green of shagun), rose pink, or ivory with olive.
- Starting point from `market.md`: soft pink #F3D6D8 or sage #CED5B7.

### 6.5 Motif vocabulary and clichés
- **Seen:**
  - rings, roses, fairy lights, lotus;
  - the Ik Onkar (Sikh);
  - flower-stem monograms;
  - mountains (as a place marker);
  - architecture: a haveli door, a carved arch, a stage;
  - festive decor: marigold toran, peacocks, diyas.
- **Clichés:** "Two families, two hearts, one beautiful promise"; rings on satin; the "Rokafied" pun.
- **Missing entirely, the biggest gap in this research:**
  - the shagun thaal;
  - mithai boxes and dry fruit (chhuhare, dried dates, are a Punjabi Roka staple; general knowledge);
  - the red chunni with gota;
  - the moli (kalava) thread;
  - a coconut;
  - the tikka thali with roli and rice.

### 6.6 Wording and information order (generic)
- **Titles:** "Roka Ceremony", "Shagun & Roka Ceremony", "Roka & Engagement", "Celebrating the engagement of".
- **Invitation lines:**
  - "Request your gracious presence as they celebrate their Roka Ceremony"
  - "You are cordially invited to the Roka Ceremony of [G], son of Mr & Mrs [S1], and [B], daughter of..."
  - "Kindly join us for the Roka Ceremony of"
  - "With immense joy and love, we invite you to celebrate the Roka Ceremony of"
- **Closing lines:** "Awaiting your presence...", "the [S1] & [S2] families", "Your presence and blessings will make
  this occasion even more special".
- **RSVP:** two names with phone numbers.
- **Order:** invitation line → TITLE → names with parentage → date | time → venue → "Awaiting your presence" →
  families → RSVP.

---

## 7. SAVE THE DATE

**Sample.** Q7 (22) plus the four save-the-dates from X3 (`oth-x-engagement-minimal/pins/013`, `/014`, `/016`,
`/018`). The AI share is 82% on the plain query, and every premium example came from "minimal".

### 7.1 Style families

| Family | Share | What it looks like | Examples | Who it suits |
|---|---|---|---|---|
| AI destination scenery | ~41% | Udaipur lakes, bougainvillea arches, palaces, ghats, gopurams; couples seen from behind at sunset | `oth-std/pins/005`, `/006`, `/009`, `/012`, `/014`, `/015`, `/016`, `/017`, `/022` | Destination-wedding couples aged 26–35; the diaspora |
| AI flatlay or object mock-ups | ~23% | A card on velvet with elephants; a card on a carved tray; a typewriter; a mandap on parchment over stone; maroon velvet with a 3D Ganesha | `oth-std/pins/001`, `/002`, `/008`, `/011`, `/013` | Mass market and sellers |
| Photoreal couple or props | ~14% | A couple portrait, a scooter, a calendar grid with a heart | `oth-std/pins/007`, `/020`, `/021` | Young buyers |
| Human budget or personal | ~18% | A reused feet illustration (alta and payal); a childhood photo of the couple dressed as bride and groom; banana leaves with a Devanagari shloka; a Canva brush script | `oth-std/pins/003`, `/004`, `/010`, `/018` | Witty or family-led couples; the diaspora |
| Premium minimal (from X3) | not counted | A monoline vine with birds; a painted panel; a type-only week strip; a stepped checkerboard | `oth-x-engagement-minimal/pins/014`, `/016`, `/018`, `/013` | Design-literate urban and NRI couples; mid to high budget |

### 7.2 Layout archetypes
- **Text in the top 30% over full-bleed scenery** (`oth-std/pins/001`, `/009`): "SAVE THE DATE / for the wedding of /
  names / date / city · state / invitation to follow".
- **Stacked big numerals** (`oth-std/pins/002`). Day, month and year are stacked as the hero, each roughly 15–20% of
  the width (estimate), with the names in tracked caps below.
- **Multi-function list** (`oth-std/pins/022`).
  - The Ik Onkar sits at the top, then "Save the dates" and the names.
  - Three date and function pairs follow (Maiyan & Mehndi; Jago & Choora; Wedding) in tracked geometric caps at
    2.2–3.3% of the width.
  - The art fills the bottom 60%.
- **Asymmetric diagonal** (`oth-x-engagement-minimal/pins/014`).
  - The names sit top-left across about 35% of the width; the details sit bottom-right.
  - A vine runs between them, and about 70% of the card is blank.
- **Bottom-left caps block** (`oth-x-engagement-minimal/pins/013`). The text sits in the bottom-left 35% of the width
  and the names in the right column, under a stepped graphic grid.
- **Week strip** (section 5.2).
- **Swash lines running off the canvas** (`oth-std/pins/018`): a Canva habit.

### 7.3 Typography
- **"SAVE the DATE(S)"** with a lowercase italic or script "the" between the caps (`oth-std/pins/019`, `/003`,
  `oth-x-engagement-minimal/pins/014`) is a recurring expert cue.
- **Names:**
  - premium: an old-style display serif with long swash tails (`/014`), tracked geometric caps (`oth-std/pins/022`),
    or gold high-contrast caps (`oth-std/pins/019`);
  - AI tell: swashy hand-lettered "Save the Date" (`oth-std/pins/007`).
- **Numerals as the hero:**
  - stacked day, month and year (`/002`);
  - dotted "06.12.30" (`/007`);
  - several days with the numerals larger than the month ("08, 09 & 10 OCTOBER") (`/014`);
  - middle dots: "SATURDAY · 13 NOVEMBER 2027" (`/001`);
  - pipes: "NOVEMBER | 21 | 2026".
- **Place lines:**
  - "UDAIPUR · RAJASTHAN", "· KANPUR · / UTTAR PRADESH";
  - "JAIPUR, INDIA" (worded for overseas guests);
  - two cities on one card ("7th & 8th January at Surat / 10th January at Mumbai").
- **Indic script:** a Devanagari shloka line at the top (`/010`); the Ik Onkar symbol (`/022`).

### 7.4 Palettes and what colour signals

| Family | Ground | Inks and accents | Measured on |
|---|---|---|---|
| Maroon numerals | cream | #7a1f22 (darkest pixels #6a0202) | `oth-std/pins/002` |
| Gold and maroon type | cream | names #82454b, gold #967753 | `oth-std/pins/019` |
| Cream ramp (AI) | #ecdfcc to #8a805a | warm-grey caps | `oth-std/pins/022` |
| Split cream and maroon | cream #f6efd9 to #fbf0d5; maroon #5c0911 to #6d0a14 | red caps | `oth-std/pins/007` |
| Stepped checkerboard | oxblood #3a241d | olive #584830, cream #d2b392 | `oth-x-engagement-minimal/pins/013` |
| Vine (premium) | white #f5f5f5 | olive ink #8e8a6c / #8c8769 | `oth-x-engagement-minimal/pins/014` |
| Pencil and seal (premium) | paper #e7d8c7 (71%) | rust #b24f2d / #ae4020, names #8a4a2f | `oth-x-engagement-minimal/pins/020` |
| Type only (premium) | #faf7f2 | black and gold #8f6e3f | `oth-x-engagement-minimal/pins/018` |

**What signals Save the Date.**
- There is no fixed colour: the card previews the wedding's palette.
- Premium cards are paper plus one or two inks (olive, rust, oxblood, or black with gold). AI cards are a scenic
  gradient.

### 7.5 Motif vocabulary and clichés
- **Seen:**
  - architecture and settings: palaces, lake pavilions, bougainvillea arches, a palki, a mandap, ghats, gopurams,
    temple pillars;
  - animals and plants: elephants, parakeets, vines, banana plants, lotus;
  - graphic devices: a checkerboard, calendar grids;
  - props: a typewriter, a scooter;
  - bridal feet with alta and payal.
- **Clichés:** the couple from behind at sunset; the bougainvillea arch; Udaipur lake at dusk; "Two souls · one
  journey".

### 7.6 Wording and information order (generic)
- **Headings:** "Save the date", "Save the dates" (for several functions), "For the wedding of", "[G] weds [B]",
  "[B] and [G] are getting married!".
- **Closing:** "Invitation to follow", "Formal invitation(s) to follow", "Formal invite to follow".
- **Witty lines:** "We need you, because our big day needs our people"; "Our wedding is on the horizon".
- **City and state lines;** several dates with function names (Sikh: Maiyan & Mehndi, Jago & Choora, Wedding).
- **Misuse seen:** a full formal invitation printed under "Save the Date" (`/003`).
- **Order:** "Save the date(s)" → (for the wedding of) → names → date(s), with function names when there are several
  → city, state → "formal invitation to follow". Keep to 5–7 lines.

---

## 8. WALIMA, COMBINED AND REGIONAL FUNCTIONS

### 8.1 Walima (Q8 and `oth-reception/pins/012`)
- **The board.** 96% AI, and most of it Pakistani: Lahore and Karachi, "marquee" banquet venues, 03xx phone
  numbers. Indian cards were from Mumbai, Dhanbad and Jaipur (Devanagari). 16 of the 23 pins show a couple.
- **Families:**
  - AI ballroom glam, ~52%: black with gold, white lace damask, chandeliers, drapes, gazebos.
  - AI with Islamic markers, ~26%: a Bismillah header, an Arabic وليمة title, a mosque silhouette with a crescent,
    lanterns.
  - Photoreal couples, ~9%.
  - A Western marble arch, ~4%.
  - A fill-in blank card, (b), ~4%.
  - Best composed: `oth-walima/pins/004`.
    - Sage watercolour ground with a gold filigree cusped arch.
    - Arabic وليمة in gold; "WALIMA RECEPTION" in maroon serif caps; gold script names.
    - "Dinner & Reception to follow • RSVP by [date]".
    - Still AI, and it still has a couple.
- **Layout.**
  - Order: a Bismillah (clip-art calligraphy) in the top 5–10% with an English translation line → hosts → "the
    Walima reception of" → names (script, joined by "&" or "with") → parents → date (with pipes) → a time range →
    venue → "Awaiting to welcome" and RSVP numbers → a programme ("Gathering 6:00 PM / Dinner 7:30 PM").
  - On `/001` a Qur'an verse citation sits at the foot.
- **Typography.**
  - An ornamental "WALIMA" with flourishes takes 23.2% of the width (`/008`).
  - Cheap tells: horizontally squeezed bold caps, thin grey text on lace, five type styles (`/010`).
- **Palettes:**
  - sage #e6e3da to #9d9780 with maroon #593733 and gold (`/004`);
  - black #100d0d with gold #856b44 (`/001`);
  - an AI champagne ramp from #f7ecdc to #76755d (`/008`);
  - white lace with green leaves; navy with gold.
- **Wording (generic):**
  - titles: "Walima Reception", "Walima Ceremony", "Dawat-e-Walima", the spelling "Valima";
  - "With the blessings of our families, we joyfully invite you to the Walima of";
  - "Mr & Mrs [F] request the honour of your presence at the Walima ceremony of their beloved son";
  - "Insha'Allah on [day]";
  - "Kindly grace the occasion with your presence and duas";
  - "Between 7:00 PM and 10:00 PM"; "Dinner & reception to follow";
  - "With best compliments from the [S] family, relatives & friends" (Indian Muslim phrasing);
  - "Awaiting to welcome"; "Awaiting eyes: all family members, relatives and friends";
  - Hindustani Devanagari (`oth-reception/pins/012`): a "दुआओं में याद रखिएगा" closing line and the labels दिनांक /
    समय / स्थान.
- **Rules for us.**
  - No figures.
  - No calligraphy inside the artwork: the brief bans all text in art, and this is sacred text.
  - Any Bismillah, verse or Urdu, Arabic or Devanagari title must be an optional app text line taken from a verified
    source. It goes at the top and is never cropped or used as decoration.
  - Walima maps to `RECEPTION`, just as "Nikah is still a WEDDING" in `docs/template-packs.md`.

### 8.2 Combined functions seen
- "Ring Ceremony & Cocktail" (`oth-x-sangeet-lessai/pins/013`, `oth-cocktail/pins/006`)
- "Mehendi and Cocktail Party" (`oth-cocktail/pins/014`)
- Sagai and Sangeet on the same night, with a timed programme (`oth-x-letterpress/pins/018`)
- "Shagun & Roka" (`oth-roka/pins/015`) and "Roka & Engagement" (`oth-roka/pins/019`)
- "Sangeet & Mehfil" (`oth-x-letterpress/pins/020`)
- "Dhol n Dance / DJ Night" (`oth-reception/pins/013`)
- A Muslim three-event card: Mehndi (Rasm-e-Hina), Barat (Sehra Bandi, "departure from home") and Walima (dinner)
  (`oth-walima/pins/017`)
- The Sikh "save the dates" card: Maiyan & Mehndi, Jago & Choora, Wedding (`oth-std/pins/022`)

### 8.3 Regional names seen, and a suggested mapping to the app's function list
The mapping is a suggestion. Names marked "not seen" are general knowledge and need checking with the team.

| Name on cards | Community or region | Suggested enum |
|---|---|---|
| Sagai, Mangni (not seen), Nischitartham / Nischitartha (Kannada card seen), Sakharpuda (not seen), Chunni Chadhai (not seen) | North, South, Maharashtra, Punjab | `ENGAGEMENT` |
| Roka, Shagun | Punjabi, North Indian | `ROKA` |
| Tilak (not seen) | Hindi belt, where the bride's family visits the groom's | `ROKA` or `OTHER` |
| Maiyan / Vatna | Punjabi and Sikh, the turmeric ritual | `HALDI` |
| Jago, Choora | Punjabi and Sikh | `OTHER` |
| Rasm-e-Hina, Rasm-e-Mehndi ("ladies only") | Muslim | `MEHENDI` |
| Barat, Sehra Bandi | Muslim and North Indian | `WEDDING` or `OTHER` |
| Dawat-e-Walima, Walima, Valima | Muslim | `RECEPTION` |
| Mayra / Bhaat (seen only in the wedding research) | Rajasthani and Haryanvi, from the maternal uncle's side | `OTHER` |
| Cocktail, After Party, DJ Night | All, urban | `OTHER` |
| Lagan ("Lagan follows") | Maharashtrian | `WEDDING` |

---

## 9. AI tells (precise list; every one was observed in this set)

1. **Light that paper cannot have.**
   - Spotlight cones, bokeh, lens glare, a glowing halo behind a script title, a glowing Ik Onkar, glowing rose
     frames.
   - Seen on `oth-x-sangeet-lessai/pins/002` and `/003`, `oth-roka/pins/008`, `oth-engagement/pins/012`.
   - Mostly Sangeet, Roka and Engagement.
2. **A one-hue tonal ramp as the whole palette.** The k-means clusters fall on one hue line, from light to dark:

   | Pin | Ramp |
   |---|---|
   | eng-009 | #f7eadf → #533727 |
   | reception-003 | #f7eedf → #6c6339 |
   | walima-008 | #f7ecdc → #76755d |
   | std-022 | #ecdfcc → #8a805a |
   | cocktail-019 | #0a0e08 → #eec887 |
   | ring-015 | #05160c → #dbb685 |

   Premium cards have one flat ground plus 2–3 unrelated flat inks.
3. **Western tropes in place of the Indian ritual.**
   - A kneeling proposal at a ring ceremony: eng-004, eng-011, eng-016, eng-021, ring-008; it even creeps into the
     Warli frame (emin-022).
   - Gown and tuxedo couples: ring-001, eng-006, walima-003, walima-007, walima-010.
   - Other imports: a swan lake (eng-013); Roman marble arches and Corinthian columns (walima-008, walima-009,
     reception-003); a champagne tower (cocktail-006); a tiered Western fountain (emin-013).
4. **Figures.**
   - Blank or erased faces (eng-006, walima-009, walima-010).
   - Couples seen from behind, on about one pin in four.
   - Identical faces (cocktail-020); 3D or chibi couples (eng-002, ring-022, roka-018, lessai-014).
5. **Ornament that dissolves at zoom.**
   - Carved rosettes that are mushy and uneven (`research/notes/_oth-work/crops/roka-016-arch.png`).
   - Filigree whose lines never connect.
   - Lace and damask with no real repeat (walima-003, walima-010).
6. **Every prop at once.**
   - Dhol, harmonium, sitar, lanterns, jasmine and marigold all on one stage (sangeet-001).
   - Chandeliers hanging in open-air scenes; disco balls next to brass lamps.
7. **One image sold for many functions.** eng-006 = ring-003 = roka-003, and three more identical pairs. Only the
   title word changes.
8. **Template mismatch and leftovers.**
   - Hindu names on a Devanagari Walima (reception-012).
   - Seller placeholders left in: "123 Anywhere St.", "Designed by customized cards", "1234 Park Avenue",
     0300-0000000.
9. **Cliché copy:**
   - "Two hearts, one promise"
   - "Two hearts, one beautiful journey"
   - "Two souls · one journey"
   - "Two families, two hearts, one beautiful promise"
   - "A night of promises, love & forever memories"
   - "Tonight's forecast..."
   - "The beginning of our forever"
   - "One love. One life. One forever."
   - "It's finally happening"
   - "Your presence and blessings will make this special day even more memorable"
10. **Information furniture.**
    - Calendar, clock and map-pin icon rows; the three-column icon date block.
    - QR codes, emoji, hashtags, amenity icons.
    - Seen on eng-009, ring-004, cocktail-004, roka-006 and reception-020.
11. **Type effects:** 3D bevel, glitter, drop shadows, neon, marquee bulbs (ring-011, reception-021, roka-020,
    lessai-017).
12. **Type handling:**
    - script used for everything, addresses included (reception-009);
    - 5 or more type styles on one card;
    - horizontally squeezed caps;
    - thin grey text on a texture (walima-010).
13. **Flatlay mock-up props.**
    - Velvet, carved trays, candles, petals, wax seals.
    - Phone or tablet mock-ups.
    - Seen on std-001, std-002, std-013, reception-017. Even the premium suite photo (xlp-017) looks like an AI
      mock-up.
14. **"Blank background" products** carrying seller watermarks: mentos graphic, TSS, theshaadiscrolls,
    goldenwhisperinvites, "Custom Orders Available".
15. **Pastiche miniatures:** Mughal miniature figures remixed into a rave, with uniform faces and sunglasses
    (cocktail-020). The concept is witty; the execution reads as image-model output.
16. **Sacred elements used as decoration.** A Ganesha on a lotus as a background ornament; deities on party posters;
    a Bismillah beside a ballroom couple. Our brief already excludes deities from artwork.

## 10. Premium human signals (precise list)

1. **True repeats.**
   - A border built from one module repeated at an equal pitch, with mitred corner pieces and an inner double rule
     (`research/notes/_oth-work/crops/xlp-023-border.png`).
   - A real lattice ground (xlp-001).
   - A designed mirrored band (xlp-012).
2. **A suite system.** One frame recoloured per function, with a shared bilingual monogram and a slot for a tagline
   and a dress code (xlp-017 and xlp-023).
3. **Flat-ink economy.** One flat ground covers 65–77% of the card, plus 2–3 flat inks, with the accent at 3% or
   less:
   - xlp-017: cream 65% with slate and gold;
   - emin-020: paper 71% with rust;
   - xlp-012: teal 68% with cream and gold.
4. **70–85% empty paper** on type-led cards (reception-011, emin-014, emin-018).
5. **Few sizes, strong contrast.**
   - 2–4 sizes in all, with a hero-to-body ratio between 3:1 and 9:1.
   - reception-011: names 18% against body 2.0–2.5%. xlp-017: title caps 7.7% against body 2.6%.
   - One serif family plus one script or italic.
6. **Tracked caps with italic connectives.** "and", "the" and taglines are set in italic rather than a third font.
7. **Asymmetry.** Left- or right-aligned blocks, diagonal compositions, a motif that enters from a corner or is
   cropped by the card edge (emin-013, emin-014, emin-020, cocktail-010).
8. **Place-specific art.** The actual venue or city: the club bungalow (cocktail-010), the city-palace mark
   (reception-015), the hills around the venue (roka-002).
9. **Rule-based drawing.** A one-ink Warli frame (emin-022); pencil architecture drawn with varying line weight and
   a linocut seal with irregular edges (emin-020); slightly uneven hand-drawn gold rings (emin-018).
10. **Bilingual marks:** a Latin plus Devanagari monogram (xlp-017); idiomatic Hindustani copy (reception-012
    wording).
11. **Specific wording.** A muhurtham range, "Fiancée residency", "Reception to follow", "Formal invitations to
    follow", a time spelled out, a named folk troupe, and a dress code that states an idea ("Indian Glamour",
    "Evening Elegance").
12. **Calendar as typography:** a week strip with the day ringed (emin-018); a big numeral set between rules
    (xlp-012).
13. **One object carries the function:** a mehndi hand raising a champagne flute (cocktail-003).
14. **Real studio credits.** Black Myth Studio, Radhika Pitti Studio and thepinkinkpaper sign their cards. AI
    products carry seller watermarks instead.

---

## 11. Original directions (principles, not copies)

None of these follows a single reference. Each is a gap that the boards leave open. All of them respect the brief:
1080×1920 artwork, no text, no people, no faces, no deities, no logos, no figurative imagery on Muslim designs, and a
calm text zone of at least 70% × 60%.

1. **Flat-ink nights** (Sangeet, Cocktail, Reception, Walima).
   - **Principle.**
     - Draw night as one flat, lightly textured deep ink covering 65–75% of the card: indigo, bottle green, oxblood,
       teal or plum.
     - Light is drawn, not rendered: strings of gold dots, small flame shapes, star marks in line.
     - One hot accent at 3% or less (marigold, magenta or coral).
     - No glow, no bokeh, no spotlights.
   - **Why it stands out.** Every AI night card is a glow ramp, and the only human nights in the set (xlp-012,
     cocktail-010) are flat.
   - **Manifest:** `backdrop: "none"`; cream ink (about #e6d3ae); brass accent.
   - **Video:** the dot lights twinkle in a slow sequence by changing opacity, never with bloom.
2. **Instruments as specimen plates** (Sangeet).
   - **Principle.**
     - Draw the instruments of the family's region as precise monoline elevations in one consistent stroke, like a
       museum catalogue plate. Examples: dholak with rope tensioners, harmonium bellows, sarangi, shehnai, tabla
       pair, manjira, ghungroo strings, chimta, algoza, nagada; Punjabi, Rajasthani or South Indian sets
       (nadaswaram, thavil, mridangam).
     - Arrange them as a frieze or a border.
     - Optionally set the spacing to a rhythm cycle, for example a 16-beat taal in four groups of four with the
       first beat marked.
     - No dancers, no stage.
   - **Why it stands out.** Not one of about 44 Sangeet pins draws an instrument with any accuracy.
   - **Video:** the instruments light up in beat order.
3. **One frame, function inks** (every function).
   - **Principle.**
     - Each suite has one ornamental system (border, monogram cartouche, corner device).
     - Per function, change only the inks and one small emblem, and add slots for a tagline and a dress code.
   - **Why it stands out.**
     - The xlp-017 / xlp-023 pair is the most premium thing on these boards.
     - Customers already retitle one design across functions (xlp-021).
     - Guests read functions by colour (reception-020).
   - **Manifest:**
     - `scenes` per function, each with its own `palette` and an ink variant of the same background;
     - `emphasis: "event"` for Sangeet and Cocktail;
     - `emphasis: "names"` for Reception, Engagement, Roka and Save the Date.
   - **Starting ink map** (from measurements and `market.md`; to be tuned):

     | Function | Inks |
     |---|---|
     | Save the Date | the suite's base ink |
     | Roka | crimson #93373b with leaf green #526243 on ivory |
     | Engagement | rose #9a5567 with gold on ivory |
     | Sangeet | indigo #1F2A44 with marigold #F2A93B |
     | Cocktail | bottle green #1F3B2C or teal #052d33 with brass #C9A15A |
     | Reception | plum #4A1F3D or #733c3b with champagne #E9D8B4 |
     | Walima | sage #9d9780 with maroon #593733 and gold |
4. **Shagun still-life emblems** (Roka, Engagement, Tilak, Chunni, Sagai).
   - **Principle.**
     - One emblem, 20–30% of the card width, built from the real objects of the ritual:
       - a shagun thaal with a mithai box and dry fruit;
       - a coconut tied with moli;
       - a folded red chunni with a gota edge;
       - a tikka thali;
       - two rings on a betel leaf;
       - a kalash with mango leaves;
       - in the South, a thamboolam plate.
     - Draw it as flat cut paper in 2–3 inks, or as a one-ink block print with a slight registration offset.
     - Objects only: no people, no deities.
   - **Why it stands out.** None of the 22 Roka pins shows a shagun object, and the engagement boards use a Western
     proposal instead.
   - **Video:** the pieces of the cut paper settle into place one by one.
5. **City marks** (Reception, Save the Date, Cocktail, and the Wedding card too).
   - **Principle.**
     - A library of small monoline architectural marks, 8–12% of the card width, placed above the venue line.
     - Each is drawn as architecture, not as a postcard. Examples: a Jaipur lattice façade, an Udaipur lake
       pavilion, Jodhpur ramparts, a Delhi tomb dome, a Mumbai art-deco front, a Kolkata colonial façade, a Chennai
       bungalow veranda, Hyderabad's four minarets, a Lucknow gateway, a Goa house front, a Kerala houseboat roof.
     - Public architecture only: no hotel or brand marks, and no religious sites used as decoration.
   - **Why it stands out.** The place-specific cards (reception-015, cocktail-010, roka-002) read as human and
     personal. One design times a city mark gives many variants cheaply.
6. **Calendar as typography** (Save the Date, Engagement).
   - **Principle.**
     - The hero is a calendar structure: a week strip with the day ringed, one month with one day marked, or a
       multi-function timeline.
     - Because artwork may not contain text, the art supplies only the rules, the ring and the dotted guide. The app
       sets every numeral, which needs a renderer layout (open question 2).
     - Until that exists, give Save the Date art a clean central band for a large date numeral set between two rules.
   - **Why it stands out.** emin-018 and std-022 show the demand; the AI versions are clumsy month grids with
     hearts.
7. **Folk geometry without figures** (Engagement, Roka, Sangeet; also useful for Haldi and Mehendi).
   - **Principle.**
     - Use the construction rules of Indian floor and wall art as borders and corner pieces in one or two inks, built
       on a grid. Examples:
       - Warli triangle and circle bands;
       - Mandana white geometry on red earth;
       - Aipan ochre with rice-paste dots;
       - Kolam dot-grid loops;
       - Alpana flowing white lines;
       - Phulkari diamond satin-stitch bands.
   - **Why it stands out.** The single Warli frame (emin-022) is the most unmistakably human card on the engagement
     boards. Image models cannot keep a dot grid consistent.
   - **Guardrails.** No human stick figures unless the policy question is settled. Leave out the swastika even
     though it is traditional on a kalash.
8. **Indian print ephemera for Cocktail.**
   - **Principle.**
     - Borrow the structure of Indian commercial ephemera: matchbox labels, soda and sherbet bottle labels, cinema
       hand-bills, hotel luggage labels, tea-tin labels.
     - That means two- or three-colour flat printing with slight misregistration, wavy guilloche frames, sunburst
       panels, and small star and dot fillers.
     - The art is the frame only; the app sets every word.
     - No real trademarks.
   - **Why it stands out.** Cocktail cards are the most Westernised on the boards (champagne, art deco), and the
     desi-retro appetite exists (cocktail-020) but only in AI form.
9. **Correct geometry for Walima and other Muslim designs.**
   - **Principle.**
     - Accurate Islamic geometric constructions (8- and 12-fold stars, girih, jaali lattices) with Indo-Islamic
       architectural outlines (a cusped Mughal arch, a chhatri silhouette).
     - Deccani and Awadhi colour: Bidri silver on black, Lucknowi white-on-white texture, Hyderabadi emerald with
       gold and pearl.
     - No figures, and no couples.
     - Any Arabic, Urdu or Devanagari title or blessing is optional app text from a verified source.
   - **Why it stands out.** 22 of the 23 Walima pins are AI, most show couples, and only one uses ornament well
     (walima-004).
10. **Indic script as the headline** (all functions).
    - **Principle.**
      - Set the function name in Devanagari, Gurmukhi, Tamil, Bengali or Urdu as the headline (संगीत, सगाई, रोका,
        वलीमा), with Latin names below.
      - The art leaves a wide band for it, and the app supplies the fonts.
    - **Why it stands out.** On the boards, Indic script appears almost only as invocations, plus one weak संगीत.
    - **Needs:** a lettering option and verified spellings (open question 3).
11. **An edge-cropped subject with a diagonal text block** (Save the Date, Engagement, Reception).
    - **Principle.**
      - One subject drawn in monoline enters from a corner or is cropped by the card edge: a vine with birds, a
        carved pillar, a jharokha window, a banyan branch.
      - The text block sits on the opposite diagonal, left- or right-aligned, and 65–75% of the card stays blank.
    - **Why it stands out.** The four most designed cards in the set do this, and no AI card does.
    - **Manifest:** `align: "left"` or `"right"`, with an offset `textZone`.

---

## 12. Shortlist of instructive references

Contact sheet of all fifteen:
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/notes/pin-other-functions-refs.png`.
The order below matches the sheet, left to right and top to bottom.

1. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-letterpress/pins/017.jpg`. Sangeet: a true mitred butti border, a Latin and Devanagari monogram, a serif caps title, an italic tagline and a dress-code line (the flatlay props are mock-up).
2. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-letterpress/pins/023.jpg`. Reception: the same suite recoloured plum. Proof that one frame with per-function inks works.
3. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-letterpress/pins/012.jpg`. After Party: a flat teal night, a mirrored dot-lit band, a big-numeral date between rules, and no glow.
4. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-cocktail/pins/010.jpg`. Cocktail: the venue painted at night, with a left-aligned serif block in the sky. The place is the subject.
5. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-letterpress/pins/001.jpg`. Sangeet (diaspora): a true lattice repeat with an arch panel in three colours, and a lowercase italic date.
6. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-sangeet-lessai/pins/018.jpg`. Sangeet: a human Rajasthani-mela painting with parasols along the top and an empty middle. The lesson is the colour and composition; the figures are off-brief.
7. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-engagement-minimal/pins/014.jpg`. Save the Date: one monoline vine with parakeets, an asymmetric diagonal, olive ink, about 70% blank, 9:16.
8. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-engagement-minimal/pins/018.jpg`. Engagement save-the-date: type only, a week-strip date with a dotted heart, black and gold, precise wording.
9. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-engagement-minimal/pins/013.jpg`. Save the Date: a stepped checkerboard grid and a bottom-left caps block in oxblood, olive and cream. Take the grid, not the AI-like painting.
10. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-engagement-minimal/pins/022.jpg`. Engagement: a one-ink Warli folk frame drawn by rule. Its stick figures and swastika need a policy decision.
11. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-reception/pins/011.jpg`. Reception: two type sizes, foil script with tiny tracked caps, about 85% empty.
12. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-roka/pins/002.jpg`. Roka: Punjabi two-family wording, landscape of the venue region, crimson serif caps with a green script. The couple is off-brief.
13. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-std/pins/022.jpg`. Save the Date (Sikh): a multi-function "save the dates" list in tracked caps. The structure is the lesson; the art is AI.
14. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-walima/pins/004.jpg`. Walima: the best-composed card on its board (sage, maroon and gold, Arabic title, "Dinner & reception to follow"). It is AI and has a couple: keep the palette and order, drop the figures.
15. **Avoid:** `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/oth-x-sangeet-lessai/pins/002.jpg`. The AI night-stage formula: spotlights, disco balls, a gown couple, glow, a punning tagline.

**Also worth opening (not on the sheet).**
- `.../oth-x-engagement-minimal/pins/020.jpg`: Black Myth Studio. Pencil architecture cropped by the edge, a linocut
  seal and a muhurtham range. Same series as `wed-minimalist/pins/011`.
- `.../oth-reception/pins/015.jpg`: a city-palace line mark above the venue line.
- `.../oth-cocktail/pins/003.jpg`: one object carries the function.
- `.../oth-engagement/pins/009.jpg` and `.../oth-cocktail/pins/004.jpg`: avoid. Icon rows, QR codes, clutter.
- `research/notes/_oth-work/crops/roka-016-arch.png`: AI carving at zoom.

---

## 13. Implications for our templates, and open questions

**Implications.**
- **Win the 9:16 stationery lane.** Premium human cards are print-shaped, while AI and Canva cards are 9:16. Our cards
  should look like composed paper (flat ground, true repeats, two inks) at 1080×1920.
- **Type sizes for 9:16**, as % of the 1080 px width. These come from the 9:16 measurements and the premium contrast
  ratios; they are guidance for checking previews, since the renderer scales type to the text zone.

  | Role | Size |
  |---|---|
  | Body caps | 2.0–2.6% (22–28 px cap height) |
  | Smallest line | at least 1.6% |
  | Names in caps | 4.5–6% |
  | Names in script | 8–10% |
  | Title in caps | 7–11% |
  | Title in script, with swash | up to 18% |

  Do not copy the 1.0–1.2% body size of print cards.
- **Suggested manifest settings per function:**

  | Function | Enum | `emphasis` | `lettering` | Ground | Extra lines |
  |---|---|---|---|---|---|
  | Sangeet | `SANGEET` | event | royal (serif caps title) or bold for posters | night ink or cream | tagline, dress code, "followed by dinner" |
  | Cocktail / After Party | `OTHER` | event | serif or royal | the suite's darkest ink | dress code, "onwards" time |
  | Reception | `RECEPTION` | names | script names with serif caps | jewel dark, or ivory with gold | family sign-off |
  | Engagement / Ring | `ENGAGEMENT` | names | serif caps (wide tracking) or script | pastel or ivory with gold | parentage, meal line |
  | Roka / Shagun | `ROKA` | names | serif caps with a script function name | crimson and green, or rose on ivory | two-family sign-off |
  | Save the Date | `SAVE_THE_DATE` | names (event for multi-date cards) | serif with an italic "the" | the suite's base ink | city line, "formal invitation to follow" |
  | Walima | `RECEPTION` | names | serif or royal with script | sage, champagne or black with gold | no figures |

- **Align and backdrop.** `align: left/right` already exists; use it for the asymmetric directions (11, 5). Flat-ink
  designs need `backdrop: "none"`.
- **Avoid on our side:** couples, deities, glow, tonal ramps, icon rows, QR codes inside the artwork. Leave sacred
  text out of the artwork altogether.

**Open questions for the team.**
1. Do Warli or other folk stick figures count as "people" under the brief? It decides whether direction 7 may use
   human figures.
2. Can the renderer take optional extra lines and layouts?
   - a tagline and a dress-code line;
   - a "followed by dinner" line;
   - a multi-function schedule ("Save the dates", Sagai + Sangeet);
   - a calendar or week-strip date layout.

   Directions 3 and 6 need them.
3. Should the app offer Devanagari, Gurmukhi, Tamil or Urdu function titles and invocations? If so, who verifies the
   spellings, and which fonts?
4. Which regional function names should the "OTHER" picker offer (Cocktail, After Party, Jago, Choora, Maiyan, Tilak,
   Mayra / Bhaat, Chunni, Sakharpuda, Nischitartham, Rasm-e-Hina, Dawat-e-Walima)? Mayra, Tilak and Mangni were not
   searched here.
5. Is a city-mark variant set wanted? It means one design times N city marks: more SKUs, more QA.
6. Kalash swastikas, the Ik Onkar, the Khanda and the Bismillah are sacred. Confirm they stay out of artwork entirely,
   and are offered at most as optional verified app text or icons.

---

## 14. Files
- Per-pin observations and verdicts: `research/notes/_oth-work/obs.md`.
- Zoom crops: `research/notes/_oth-work/crops/`.
- Working sheets: `research/notes/_oth-work/tmp/`.
- Labelled links used for the sheets: `research/notes/_oth-work/links/`.
- Per query, in `research/pinterest/oth-*/`: board screenshots (`board-01..03.png`), `pins.json`, `pins/NNN.jpg` and
  `sheet.png`. For `oth-sangeet` and `oth-cocktail`, `sheet.png` holds pins 001–016 only; the rest are in
  `_oth-work/tmp/oth-*-rest.png`.
- Tools in `tools/other/`:
  - `pin-board-scroll.cjs` (board capture);
  - `palette.cjs` (k-means palettes);
  - `ink.cjs` (ink colour);
  - `rows.cjs` (line heights);
  - `fetch-rest.cjs` (downloads pins beyond the first 16);
  - `sheet.sh` (contact sheets);
  - plus the shared `tools/contact-sheet.cjs`.
- Memory: no stored memory notes existed for this repository, and none were used.
