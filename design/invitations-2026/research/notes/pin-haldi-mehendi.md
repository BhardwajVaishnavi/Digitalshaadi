# Pinterest style research: Haldi and Mehendi cards

Prepared 6 Dec 2026 for DigitalShaadi. This is style research only. Findings are written as trends and
principles. No section describes a single pin in enough detail to recreate it, and nothing here is to be
traced, copied or closely imitated. Personal names, and event details that could identify a real family, are
left out. Wording examples are generic, with names replaced by [Bride], [Groom], [Surname].

Companion files:
- `research/notes/pin-haldi-mehendi-refs.png`: contact sheet of the shortlist in section 9 (labelled tiles).
- `research/notes/market.md` §9: generic AI-versus-premium findings. This file adds Haldi and Mehendi specifics
  and does not repeat that section.
- `research/notes/cc0-art.md`: museum art picks for Haldi and Mehendi, used in section 7.

---

## 0. Method, sample and limits

- **Searches.** 11 public Pinterest searches (the 8 assigned plus 3 of my own), logged out, run one at a time
  on 6 Dec 2026.
- **Per query.** I captured board screenshots and downloaded every pin in the visible grid (201 files). I made a
  contact sheet, opened at least 6 pins at full size, and zoom-cropped hands, ornament and small type.
- **Grid size.** Logged-out Pinterest shows only about 20–25 pins per query before the grid ends.
- **Tool fix.** The shared tool's scroll did not move the page: query 1's board-02 and board-03 match its first
  screen. For queries 2–11 I used a copy that moves the pointer over the grid first
  (`scratchpad/hm-tools/pin-board-hm.cjs`). The grid still ends at about 23 pins.
- **Coverage.** Queries 6–11 saved every visible pin: for query 6 I fetched the rest from its `pins.json`, and
  from query 7 on I raised the download limit. Queries 2–5 saved 14 of 20–25. Query 1 saved 12 of 23, and I did
  not re-run it, to save the query budget. Unsaved pins were still judged on the board screenshots.
- **Classes.** (a) human-designed and premium; (b) human-designed but cheap or cluttered: vendor frames, Canva
  clip-art, photo collage; (c) AI-generated: art from an image model, including AI art with hand-set type and
  human cards shown in AI mockups. Authorship cannot be proven from a pin, so the shares are estimates (±10
  points).
- **Colour.** Palettes were measured by k-means on 80×80 downsamples (`scratchpad/hm-tools/palette.cjs`). Text
  colours are estimated (marked "e") because anti-aliasing blends them; "m" marks measured values.
- **Layout.** Proportions were read off 10% grids (`scratchpad/hm-work/grid-a.png`, `grid-b.png`).
- **"Less AI" chip.** Pinterest offered it on 7 of the 11 queries; it was absent on the hand-drawn, "mehendi
  invite design", modern-minimalist and henna line-art queries. I clicked it once (query X2) and nothing
  visibly changed, as market.md also found. Many AI pins recur across 4–6 queries.
- **Pinterest's suggestion chips show what people search for.** "Template background", "Background indian",
  "Template blank printable", "Blank", "Card background", "Wording", "Video", "Groom", "Muslim", "3d",
  "Qawali", "Marathi design", "Sangeet invitation". Demand for blank, text-free backgrounds and for wording help
  matches our product: text-free art plus app-set wording.
- **Aspect ratios** of the 201 downloads: 9:16 41%, 2:3 24%, 3:4 to 5:7 23%, 4:5 7%, square or landscape 5%.
  The vertical story format is the norm for e-invites.

### AI share per query

| # | Query | Folder (`research/pinterest/…`) | Seen / saved | (a) premium | (b) cheap human | (c) AI | AI share |
|---|---|---|---|---|---|---|---|
| 1 | haldi ceremony invitation card | `hm-haldi-card` | 23 / 12 | 0 | 1 (hybrid) | 11 | ~95% |
| 2 | haldi invite minimal | `hm-haldi-minimal` | 23 / 14 | 1 | 2 | 11 | ~80% |
| 3 | haldi invitation illustration hand drawn | `hm-haldi-handdrawn` | 25 / 14 | 2 | 5 | 7 | ~50–55% |
| 4 | mehndi ceremony invitation card | `hm-mehndi-card` | 21 / 14 | 0 | 2 | 12 | ~85–90% |
| 5 | mehendi invite design | `hm-mehendi-design` | 20 / 14 | 1* | 4 | 9 | ~65–70% |
| 6 | mehndi night invitation | `hm-mehndi-night` | 21 / 21 | 0 | 5 | 16 | ~75–80% |
| 7 | haldi mehendi e invite | `hm-haldi-mehendi-einvite` | 23 / 23 | 0 | 4 | 19 | ~83% |
| 8 | pithi ceremony invitation | `hm-pithi` | 21 / 21 | 1 | 4 | 16 | ~75% |
| X1 | mehndi party invitation modern minimalist | `hm-x-mehndi-modern` | 22 / 22 | 7 | 5 | 10 | ~40–45% |
| X2 | haldi invitation designer illustrated stationery | `hm-x-haldi-designer` | 23 / 23 | 0 | 3 | 20 | ~85% |
| X3 | mehndi invitation henna pattern line art | `hm-x-henna-lineart` | 23 / 23 | 1 | 4 (+10 henna design sheets, not cards) | 8 | ~35% of all; ~60% of the invitations |

\* The card's art authorship is unverified, and it is shown in an AI-style flatlay mockup.

**Reading the table.** Plain function queries return 75–95% AI. Naming a design style ("modern minimalist")
cut the AI share roughly in half for mehndi, but not for haldi: "designer illustrated stationery" was still
about 85% AI. Adding "hand drawn" helped haldi most (about 50%). "Henna line art" mostly returns henna
tutorials and stock border sheets.

---

## 1. Headline findings

1. **Haldi on Pinterest is one AI picture repeated.**
   - A painted bride or couple in yellow, eyes closed, with two neat turmeric ovals on the cheeks.
   - A monochrome saffron wash, about 97% warm-yellow pixels on the measured card.
   - Marigold curtains, brass bowls and lanterns.
   - A gold script "Haldi" with a heart swash.
   - Hand-designed haldi work is under 10% of the results.
2. **Mehndi results skew Pakistani and Muslim.**
   - The spelling **"Mehndi"** pulls Bismillah headers, the Qur'an 78:8 line "And We created you in pairs",
     and Lahore, Islamabad and Gulf venues.
   - **"Mehendi"** pulls Indian studio work (Goa, Jaipur, Kerala, Agra venues).
   - **"Mehandi"** appears on one West Indian (Ahmedabad) card.
   - **"Henna Night"** marks Arab, Turkish and diaspora cards.
   - So the spelling itself signals region and community.
3. **The premium human end is small but consistent.**
   - Textile-border bands, block-print buti fields, single Mughal botanical sprays and regional ritual objects.
   - 1–2 type families, 2–4 inks, and 35–55% empty paper.
4. **Regional variants are almost absent, which is an opening for us.**
   - One Gujarati "Mandvo & Pithi" card.
   - One Marwari multi-event card (Haldaat, Ratjaga, dinner).
   - One South Indian haldi with kolam and a ritual-bath scene (it surfaced twice).
   - "Maiyan" and "Mayoon" titles appear only on AI cards.
   - No Bengali gaye holud, Tamil manjal neerattu or Punjabi vatna card surfaced at all.
5. **Faces separate the tiers.** AI cards use full or face-hiding brides. Indian e-invite vendors use faceless
   clip-art figures. Designers use no figures at all, or objects and hands. Our "no people or faces" rule puts
   us with the premium tier.
6. **Weekday errors give AI cards away.** 4 of the 14 AI cards I checked print an impossible weekday. All 6
   human or hybrid cards I checked are correct (section 5).
7. **Unexpected palettes read as premium, and they are rare.** Examples: a dark ochre haldi, cobalt with
   turmeric, bottle green with blush for mehendi, tangerine with black brush line.
8. **Two functions are often sold together.** Haldi and Mehendi go on one card ("Haldi & Mehndi ceremony") or
   side by side ("Pre-wedding celebrations", Haldi | Sangeet). The Haldi is almost always daytime
   (10 AM–12 PM, sometimes 4–5 PM). The Mehendi runs from 11 AM to 8 PM, mostly 4–7 PM ("followed by lunch",
   "followed by Sangeet", "Mehndi Night").
9. **The few video pins (0:10–0:25) are AI scene loops** of drapes, lanterns and arches. Indian vendors sell
   blank "frames" with faceless figures that they animate. Nobody shows craft-based motion.

---

## 2. HALDI

### 2.1 Style families

| # | Family | Share of haldi pins (est.) | What defines it | Who it suits, who makes it | For us |
|---|---|---|---|---|---|
| H-1 | **AI saffron storybook** | ~45% | Painted bride or couple in yellow, glossy skin, eyes closed; turmeric smudges; one-hue saffron wash; 8–15 props; gold script title | Mass market, North Indian Hindu and Muslim ("Mayun") families, any age; free to ₹500 sellers | Avoid |
| H-2 | **AI cartoon**: 3D "Pixar" couple, chibi bride in sunglasses, storybook kids | ~10% | Big heads, toy textures, jokey signs | Gen-Z humour | Avoid |
| H-3 | **AI blank frames** | ~12% | Yellow drapes, marigold strings, jhoola sofa, brass bowls, empty centre | DIY Canva users who add their own text | Avoid the look, but note the demand for editable blanks (our product) |
| H-4 | **AI "premium flatlay"** | ~5% | Card on silk with jasmine buds, a haldi bowl and a hard window shadow | Aspirational buyers | Avoid the staging |
| H-5 | **Vendor faceless-figure frames and photo collages** (human, cheap) | ~10% | Clip-art women in lehengas, tasselled umbrellas, magenta drapes with diamond latkan strings, photo-cut props | Indian e-invite vendors; Punjabi and North Indian middle market; frames for animated videos | (b). Busy; figures are excluded by our rules |
| H-6 | **Flat vector clip-art and Canva** | ~8% | Umbrella, dhol, matka, parrot, bangles and elephant icons on oatmeal paper; Canva placeholders | DIY, low budget, young | (b+). Clean, asymmetric, good palette; generic icons |
| H-7 | **Regional folk-hand** | ~3% | South: kolam dot-loops, mango-leaf thoranam, ritual-bath scene. Gujarati: ogee trellis, fine Pichwai-style line drawing, "Mandvo & Pithi". Marwari: Haldaat and Ratjaga schedule | Specific communities; parents approve of familiar ritual imagery; mid budget | The best cultural fit, but the typography is weak: **our biggest opening** |
| H-8 | **Designer premium** | ~5% | Dark ochre ground with a tree band and display serif; real watercolour garden with specific food props; dry-brush stripes with hand-inked marigolds; a giant event word with figures in front | Urban couples aged 25–35, destination and resort haldi, NRIs; premium budget | (a). The model for us |
| H-9 | **Copy-led renames** (cuts across families) | n/a | "Phoolon ki Haldi" (flower-petal haldi), "Sunehri Rasam" (golden ritual), "Turmeric Tales", "Ubtan Utsav", "Rang aur Rasam" (colour and ritual), a "Forget [haldi], instead call it…" pun, "A Colourful Beginning" | Young, Instagram-native couples | Offer as optional title text in the app |

### 2.2 Layout archetypes (% of card width W and height H)

- **HL-1. Arch window over a prop scene.** The AI default, also used by vendors.
  - A cusped or Mughal arch spans 60–84% W and starts 3–6% from the top.
  - Text sits inside the arch from about 8% to 55% H. The scene or figure fills the bottom 40–45%.
  - Flower or drape columns of 8–12% W run down each side.
  - 9–12 separate text blocks, with icons.
- **HL-2. Text at top, figure lower right.**
  - The title sits at 10–25% H, with details stacked centre-left at 25–65% H.
  - A back-view bride or seated couple takes 35–45% W of the lower 55% and overlaps the text column.
- **HL-3. Proscenium.**
  - Drapes take 8–15% W on each side, full height. A marigold valance or strings fill the top 6–15%.
  - The empty centre is about 70% W × 50% H (15–65% H). Figures or props fill the bottom 25–35%.
- **HL-4. Text at top, band at bottom.** The calmest layout, used on human cards.
  - Text sits in the top 45–60%. A band across the bottom holds the art: a tree grove at 67–100% H, or a ritual
    scene at 55–95% H under a thin top border band at 2–14% H.
  - The text zone is about 70% W × 50% H.
- **HL-5. Giant word poster.**
  - The event word spans about 58% W with a cap height of about 16% H, sitting at 20–38% H.
  - Figures stand in front of the letters, so depth comes from overlap. There is no other text on the first
    frame.
- **HL-6. Bordered stationery card.**
  - Bands of 3–12% frame the card, thicker at top and bottom. There is one motif cluster and a centred column of
    50–60% W.
  - Variant: a cartouche panel (about 70% W × 70% H) on a dry-brush striped field, with flowers breaking the
    panel edge at two corners only.
- **HL-7. Combined card.**
  - Either two columns (Haldi | Sangeet, each with its own date block), or one stacked schedule ("HALDAAT 4 PM /
    RATJAGA 7 PM / DINNER 8 PM").

**Margins.** AI cards run ornament to the edges with almost no margin. Premium cards keep 6–12% clear around the
text and leave at least 30% of the card as empty paper.

### 2.3 Typography (Haldi)

**AI and Canva default** (about 80% of haldi cards):
- A brush or copperplate script "Haldi" at 50–70% W, often with a gold gradient, bevel or glitter and a heart
  swash.
- "CEREMONY" or "CELEBRATION" under it in tracked Trajan-like capitals (about 0.25em) at 3–4% W.
- Names in a second script, in magenta, maroon or green, and body text in an italic serif.
- A handwritten Hinglish side note, then a date "sandwich" or icon row.
- In total, 4–6 type styles and 3–5 ink colours.

**Human premium:**
- One display face plus one text face, or a single family:
  - a high-contrast display serif "Haldi" at about 28% W, cap height about 10% W;
  - flared serif capitals spanning about 58% W;
  - magenta flared-serif capitals at about 45% W.
- Details in small tracked capitals (1.5–2.5% H, about 0.12–0.2em).
- Italics only for connective words ("& love"), and two inks at most.
- **Size ratio:** the event word is 4–6 times the size of the detail type. On amateur cards, sizes step evenly
  and nothing leads.

**Dates and numbers:**
- **Overused:** WEEKDAY | big day numeral | TIME, with the month above, the year below and hairline rules; or an
  icon row (calendar, clock, map pin).
- **Premium:**
  - "FEB 11 2026" on one line, with the day numeral about 2.2 times the month size, between long hairlines;
  - or "20 NOV FROM 10 AM ONWARDS" in tracked capitals;
  - ordinals in the same font as the date.
- **Amateur:**
  - "Date :" and "Venue :" with a space before the colon, in a default Times-like face;
  - "ON" and "AT" stacked on their own lines;
  - "24th" or "05th" in a different font or colour;
  - "20XX" placeholders left in.

**Scripts:**
- Devanagari is almost absent: one AI pun card with a 3D gold "हल्दी", and Latin-plus-Devanagari initial
  monograms on one seller's cards.
- Hindi and Urdu appear as Hinglish in Latin letters, for example "Haldi ke rang, pyaar ki umang…".
- No Gujarati, Gurmukhi, Tamil or Bengali lettering was seen.

**Other amateur markers:**
- One orange used for every body line, so nothing stands out.
- An all-caps venue at the same weight as the title.
- Text set straight onto busy art with no panel or quiet zone.

### 2.4 Colour palettes (Haldi)

| Family / example | Ground | Main | Accents | Ink |
|---|---|---|---|---|
| AI saffron wash (m, `hm-haldi-mehendi-einvite/pins/001`) | #FCE6BB 32%, #ECCA93 18% | #EFA722 19%, #DAA265 13% | #BC7225 15%: about 97% of pixels in one warm hue | #5A3412 |
| Cream and lemon, hybrid (m, `hm-haldi-card/pins/011`) | #F8EBD9 60% | butter #EDCC81, mustard #D8AB3E | maroon monogram #7A2335 (e) | olive #6B6A2A (e) |
| Oatmeal, marigold, magenta (m, `hm-haldi-minimal/pins/013`) | oatmeal #EBE1D7 67% | marigold #EB991B | sage-olive #7E8055 | magenta #C0267F (e) |
| Dry-brush stripe (m, `hm-haldi-minimal/pins/001`) | #F9F1D6, white #FDFDF9 | saffron #EE9A17, butter #F2DAA6 | vermilion outline #E2542A (e) | walnut #76573B |
| Faceless-figure poster (m, `hm-haldi-handdrawn/pins/013`) | #F8F0E5 | marigold #F19125, #F3B137 | sand #E9CEA6 | umber #774627 |
| Watercolour garden (m, `hm-haldi-handdrawn/pins/012`) | white #F9F9F8 | sunflower #E8CB6F, khaki #C2B17E | dusty rose #D98B92 (e) | walnut #5E4D34 |
| South Indian kolam (m, `hm-haldi-handdrawn/pins/003`) | cream #FAF2D7 | ochre #B88A36, #CE913D | olive kolam #6E7A2A (e), kumkum #914029 | brown |
| Dark ochre (m, `hm-x-mehndi-modern/pins/017`) | ochre-brown #9A6B31 36%, #8C612B 19%, #A67639 18% | honey #B98F52, parchment #DBC99E | cream title #F4EBC0 (e) | cream |
| Gujarati trellis (m, `hm-pithi/pins/008`) | handmade paper #E6DAC5 | turmeric #E9B92A | lotus pink #D98FA0 (e), leaf #6B793C, gold #B18A4F | script green #2F4A2A (e) |
| Cobalt and turmeric (palette idea only; the pin is AI; m, `hm-x-haldi-designer/pins/008`) | cream #FCF6E6 | cobalt #526D9E (deeper #2F55A4, e) | marigold #D8BA34, sage #A6AD8B | navy #2E4770 |

**What signals Haldi: daylight and turmeric.**
- A turmeric or marigold yellow-orange (#E9B92A to #EE9A17) appears as a large field or a dominant motif.
- It usually comes with a leaf green and a rani-pink or magenta accent (#C0267F to #D2386C), on white or cream.
- Guests in yellow, men in white kurtas and a morning time reinforce it.
- Fresher alternatives that are rare on Pinterest: cream with turmeric used only as an accent, cobalt or indigo
  with turmeric, and a dark ochre ground.

### 2.5 Motif vocabulary (Haldi)

- **Ritual core.**
  - Turmeric paste in a brass katori or urli, whole turmeric roots, a heap of haldi powder.
  - Mango-leaf toran or thoranam; betel leaves and areca nuts.
  - Lemons or limes, a brass kalash with coconut, a low wooden stool (patla, chowki, bajot).
  - A white mulmul cloth, kumkum and rice, a diya.
- **Flowers.**
  - Marigold strings, loose heads and petal showers ("Phoolon ki Haldi").
  - Jasmine (mogra) strands, amaltas (golden-shower) clusters, sunflowers (a modern touch).
- **Decor.**
  - Tasselled umbrellas in pink, yellow or stripes; latkans and bells; a flower-covered jhoola swing.
  - Floor gaddas and bolsters, dholak or dhol, painted matkas, bangle stands.
  - Parrots, elephants (Rajasthani), cane lampshades.
- **Regional.**
  - South: kolam or muggulu dot-loops, thoranam, nilavilakku lamp, banana leaves, kumkum plates, the ritual-bath
    scene (mangala snanam).
  - Gujarati: mandvo (the mandap post), pithi bowl, ogee jaali trellis, Pichwai-style lotus and cow line
    drawing.
  - Marwari: Haldaat, Ratjaga (the night of women's songs), block-print butis, chhatri domes.
  - Punjabi and Pakistani: vatna or ubtan bowls, Maiyan, phulkari canopy, parandi hair tassels.
  - Bengali gaye holud (fish, shankha-pola bangles): not seen on Pinterest; general knowledge, check before use.
- **Overused clichés. Do not use:**
  - An eyes-closed bride in a yellow lehenga with two turmeric cheek ovals, or a back-view bride with a
    marigold-braided plait (5+ distinct pins).
  - A chibi bride in sunglasses (5+) or a 3D couple (4+).
  - "Haldi Hai!" or "#HALDI VIBES" chalkboards and wooden signposts (9+ across both functions).
  - An embroidery hoop reading "Better Together".
  - Moroccan lanterns on a Hindu haldi, or fairy-light bokeh.
  - Marigold curtains on both sides with a brass bowl front left.
  - A heart swash on "Haldi"; butterflies and peacocks as filler; a disco ball on combined cards.

### 2.6 Wording and information order (Haldi)

Typical order, top to bottom (share of cards is estimated):

1. **Invocation.** Rare on haldi (about 10%): an Om or Ganesh glyph. Muslim "Mayun" cards use a Bismillah
   header.
2. **Opening line.**
   - "Please join us for a (grand) Haldi celebration"
   - "You are invited to the…"
   - "We cordially invite you to the Haldi Ceremony of…"
   - "Join us for a day filled with love, laughter and lots of haldi!"
   - "Together with their families…"
   - "In honour of…"
   - Small capitals at the very top: "Two hearts, one beautiful journey".
3. **Host line** (about 25%).
   - "Mr & Mrs [Surname] cordially invite you to the Haldi Ceremony of their daughter…"
   - "Together with our families, we request your company at the Mandvo & Pithi of…"
4. **Title.** "Haldi", "Haldi Ceremony", "Haldi Celebration", "[Bride]'s Haldi" or "[Bride] ki Haldi", "Pithi",
   "Haldaat", "Mayun" or "Maiyan", plus the renames in section 2.1.
5. **Names.** The bride alone (each family often hosts its own haldi), or "[Bride] & [Groom]", sometimes with a
   two-letter monogram.
6. **Tagline** (about 60% of AI cards, about 30% of human ones).
   - "A little sunshine, a little haldi, and a whole lot of love!" (one seller's haldi; it appears twice, and
     its mehendi sibling reads "An afternoon of intricate henna…")
   - "A morning dipped in sunshine"
   - "Let the yellow glow begin our beautiful journey"
   - "Let's get soaked in love & haldi!"
   - "Let's celebrate love, laughter and beautiful beginnings"
   - "Let's paint the day in shades of love, laughter and haldi!"
   - "A vibrant celebration of colour, togetherness & love"
   - "Good vibes, yellow hues, big smiles & blessings only!"
   - "A traditional beginning to a lifetime of love"
   - A Hinglish couplet in Latin letters.
7. **Date and time.**
   - "Sunday | November 15, 2026 | 10:00 AM onwards", or "11:30 AM onwards".
   - Times seen: 10:00, 10:30, 11:00 and 11:30 AM; 12 PM; 4–5 PM.
8. **Venue.** "At our residence", "Poolside", "The Courtyard, [City]", "[Hotel] lawn", "[Farmstay]".
9. **Dress code** (about 30%; a haldi signature).
   - "Wear yellow and bring your sparkle!", "Dress code: Shades of Sunshine", "Yellows and Oranges", "Green &
     yellow", "Colourful traditional attire", "Shades of green".
10. **RSVP** (about 10%). "Kindly RSVP", "RSVP by [date] to [name]".
11. **Sign-off.** "Your presence will make our day brighter!", "We can't wait to celebrate with you!",
    "With love, the families" or "the Bride & Groom".

**Hashtags** appear only as painted prop signs ("#HALDI VIBES"). Couple hashtags were not seen on haldi cards.

---

## 3. MEHENDI

### 3.1 Style families

| # | Family | Share of mehendi pins (est.) | What defines it | Who it suits, who makes it | For us |
|---|---|---|---|---|---|
| M-1 | **AI "mela" maximal** | ~35% | Mustard field, rani or magenta drapes, emerald accents; mirror-work umbrellas, dhol with pom-poms, floor gaddas and round tasselled cushion, embroidered hand fans, lanterns, string lights; signposts; a bride hiding her face behind hennaed palms | Pakistani and Punjabi Muslim and Sikh families, diaspora; low budget; "colourful" taste | Avoid |
| M-2 | **AI emerald and ivory "Mughal"** | ~10% | Ivory cusped arch, emerald velvet, gold lanterns, white and dark-green roses with baby's breath, hennaed hands with a statement ring, Bismillah at top | Muslim families aiming for "luxury" | The palette is right for Muslim mehndi; the execution is AI |
| M-3 | **AI pastel sage-and-blush pavilion** | ~10% | Sage, blush and ivory; a domed chhatri with jasmine strands; faceless women applying henna | Modern brides, daytime events | The palette direction is useful |
| M-4 | **AI blank frames** | ~8% | Orange damask arch, coral-and-mint jungle with lanterns, pink arch with a carved sofa, emerald night courtyard | DIY users | Avoid |
| M-5 | **Vendor faceless-group frames and collages** | ~12% | A row of faceless women in lehengas across the bottom 30–35%, magenta drapes, diamond latkan strings, arch cut-out; photo-cut dhol, thali and henna cones | Indian e-invite vendors; North Indian and Punjabi; animated videos | (b) |
| M-6 | **Designer textile and miniature** | ~12% (mostly from the "modern minimalist" query) | Textile-border bands; a single Mughal floral spray; block-print buti fields; a miniature-painting arch with fluted columns; a regional still life on sage | Urban and NRI families, aged 25–40; premium; printed-card buyers | (a). The model |
| M-7 | **Canva minimal** | ~8% | Half-mandala bleeding off the top edge; beige arch with a tonal mandala; kraft paper with henna line work; green textile-scan collage with a solid dark arch; boho macramé planters and succulents | DIY, young | (b). Some palettes are worth noting |
| M-8 | **Night and "henna night"** | ~5% | Navy starry sky with marigold-curtain pavilions; a burgundy Arab-style henna night (hookah, dancer); a Turkish kına-night burgundy cartouche; a tangerine poster with Bismillah | Muslim and diaspora families, evening events | The dark-ground opportunity |
| M-9 | **Groom's mehndi** (rare) | ~1% | Faceless men in waistcoats on a sofa, mustard drapes, Urdu title | Pakistani families; the groom's side | The segment exists, with masculine palettes |
| M-10 | **Illustrator, hands only** (rare) | ~1% | Hennaed hands clinking cups of pink noon chai; brocade sleeves; linen texture | Premium, quirky | (a). Telling a story without faces |

### 3.2 Layout archetypes

- **ML-1. Arch window with a bride.** The AI default.
  - The arch spans 8–92% W and 3–60% H, with a script title at about 58% W and an icon row at 44–52% H.
  - The bride is about 50% W and fills the bottom 45%, with props at both sides.
- **ML-2. Title at top, scene in the bottom half.**
  - The title sits at 10–16% H and about 44% W, followed by calm space at 18–42% H.
  - The scene runs 42–92% H across about 70% W.
  - The text area is too small for a full invitation, so this layout suits event-emphasis cards only.
- **ML-3. Proscenium with a faceless band.**
  - Drapes take 0–12% and 88–100% W; a valance fills 0–6% H; the arch spans 12–88% W.
  - Figures occupy 65–100% H, leaving a clear centre of about 70% W × 50% H (15–65% H).
- **ML-4. Bordered textile card.**
  - Stacked bands at 0–6% and 93–100% H, side borders of about 4% W.
  - A motif cluster at 15–85% W and 12–44% H; a text column at 25–75% W and 52–84% H.
- **ML-5. Spray with a right-aligned column.**
  - The spray (17–41% W, 41–70% H) crosses the inner rule; the text is right-aligned in 45–78% W and 33–68% H.
  - Elegant and rare.
- **ML-6. Arch panel on a pattern ground.**
  - A solid-colour arch of about 75% W × 85% H sits on a tonal leaf repeat or a textile patchwork.
  - Flowers overlap only one edge of the arch.
- **ML-7. Ornament bleeding off the edges.**
  - A half-mandala crops off the top edge (radius about 45% W), quarter-mandalas sit in the corners, and a henna
    scallop line runs across the foot.
  - Or henna line work runs down one side and across the bottom corners.

### 3.3 Typography (Mehendi)

- **AI.**
  - A script "Mehndi" at 50–60% W in plum (#6B1E3A, e), magenta or emerald, with a heart swash, and
    "CEREMONY" in tracked capitals.
  - Names in a second script; "Your presence will make…" in italic; a date sandwich or icon row.
  - A Bismillah calligraphy image at the top; 4–6 styles.
- **Premium.**
  - Tracked serif capitals "MEHENDI" (Cormorant- or Trajan-like) at 30–44% W, in gold (#B08A3A, e), rose
    (#B5646A, e) or red (#C8323A, e).
  - Or a single geometric sans in capitals for everything: "MEHENDI" at about 36% W, cap height about 3.5% H;
    body capitals about 1.5% H, tracked about 0.15em, with leading about twice the cap height.
  - Old-style numerals in the body serif; at most one script, used only for names.
- **Other scripts.**
  - About 30% of the "mehndi" and "mehndi night" pins carry a Bismillah header as an image.
  - Two pins have an Urdu title ("[Name] کی مہندی"); one has a big Naskh-like "مہندی" (AI); one is in Turkish.
  - Devanagari appears only as a monogram initial.
- **Dates.**
  - Amateur: "Thursday / 05th February / 2026", or ON/AT on their own lines.
  - Correct but plain: a stacked "13 JANUARY 2027 / WEDNESDAY / 07:00 PM".
  - Premium: "18TH December 2025" with the ordinal in the same font, or a single tracked line "FRIDAY, AUGUST
    2ND AT 4 P.M.".
  - Overused: "FEB / SUNDAY | 8 | AT 12 PM / 2026".

### 3.4 Colour palettes (Mehendi)

| Family / example | Ground | Main | Accents | Ink |
|---|---|---|---|---|
| AI mela (m, `hm-mehndi-card/pins/006`) | mustard #F8A932 38–57% | #FBBB44, brass #AE6B33 | rani #D44249, oxblood #A91E30, emerald #36551E | green #2E5A2E (e), rani script |
| AI emerald and ivory (m, `hm-mehndi-card/pins/004`) | ivory #EDD7C3, beige #D9BEA2 | henna brown #7B4E33, #9F754D | gold #C9A45C (e) | deep emerald #1F3D2B (e) |
| AI pastel pavilion (m, `hm-mehndi-card/pins/011`) | ivory #FCF4E4, #FAEBD3 | sand #D9B892, tan-gold #BF9B75 | sage #8FA88A, blush #E9B7B0 (e) | olive #665D3A |
| Vendor faceless frames (e) | cream #F5E9DC | rani #C2185B | marigold #F2A51F, saffron #E8892A | rani or olive |
| Textile bands (m, `hm-x-mehndi-modern/pins/001`) | cream #F5E4D2 44% | coral #D67C61, rani-red #BF534A | leaf #597F52, olive band #5E5A20 | red title #C8323A (e), grey-brown body |
| Mughal spray and buti (m, `hm-x-mehndi-modern/pins/010`) | oatmeal #DACAB9, #D7C5B6 | carnation #BD8F75, #A77157 | apricot frame #D0A178, rose rule #C25A6E (e) | gold title #B08A3A (e), rose body (e) |
| Kerala sage miniature (m, `hm-mehendi-design/pins/011`) | sage #7B805D (80% of the field) | khaki #9A9976 | pink border #E5A08C, brass #926133 | white or cream |
| Green textile collage (m, `hm-x-henna-lineart/pins/016`) | bottle green #406142 50% | moss #57704D, sage #8B9C73 | olive #42562D | blush #E7B3AA (e) |
| Green and mustard arch (m, `hm-x-mehndi-modern/pins/014`) | green #2E5743 | mustard #E4B65B | cream #F5E8C4, marigold #C75D12 | green #33502E (e) |
| Henna on kraft (m, `hm-x-henna-lineart/pins/001`) | kraft #D9CCB9 59% | henna #A9775E, #945F48 | n/a | n/a |
| Tangerine poster (m, `hm-mehndi-night/pins/016`) | tangerine #FE914B 70% | butter #F0B973 | indigo #58527B, #7A82B3 | black brush line #2B2626 (e) |
| Night (m, `hm-mehndi-night/pins/014`) | navy #010630, #03133A, #072346 | vermilion #C0441E | marigold #D88435 | white, gold |
| Boho garden (e, `hm-x-mehndi-modern/pins/015`) | pale sage #E3EDD9 | leaf greens | terracotta #B5804A, pink #E07A9A | green #2E8B3E |

**What signals Mehendi: green and henna.**
- Green, the henna leaf, appears as a ground or an ink, from sage #7B805D to bottle green #406142 to emerald
  #1F3D2B.
- Henna-stain browns run from fresh orange-rust #C8642A (e) through #945F48 to mature maroon #6E1A1E.
- Rani pink and marigold are the accents. Rani with parrot green is the classic Punjabi pairing.
- Night events move to dark grounds: navy, oxblood, emerald.

### 3.5 Motif vocabulary (Mehendi)

- **Ritual core.**
  - Henna cones, often wrapped in gold, green or red foil; a bowl of green henna paste; henna-leaf sprigs.
  - Hennaed palms; paisley (ambi or kairi); lotus and lotus buds; jasmine strands ending in bud drops; rose
    petals.
  - Glass and lac bangles; for Punjabi families, chooda and kaleere (not seen on Pinterest).
- **Henna construction grammar** (from the design sheets):
  - A central palm medallion with petals and dotted rings; fingertip caps and knuckle bands.
  - Wrist-cuff bands with scallops, spirals, teardrop fringes and bead swags.
  - Net (jaal) infill; paisleys filled with checks or net.
  - A diagonal "Arabic" trail versus full-coverage "Rajasthani" work.
  - One line weight plus dots.
- **Music and party.** Dholki or dholak, dhol with pom-poms, tambourine, harmonium and tabla (Pinterest offers
  a "Qawali" chip), bunting and tassel strings, paper hand fans (pankhi), mirror-work umbrellas, string lights.
- **Seating.** Floor gaddas, round bolsters (masnad), takht, jhoola swing, low tables.
- **Textiles.** Phulkari (Punjabi), Kutch mirror-work, bandhani dots, gota-patti trim, Mughal floral jaal,
  block-print butis, damask.
- **Nature.** Parrots, banana trees (Kerala), sage and eucalyptus leaves, succulents (boho), bougainvillea.
- **Muslim cards.** Mihrab arches, jaali, lanterns and girih geometry. Bismillah appears as calligraphy in the
  art on Pinterest; for us it must be app text.
- **Overused clichés. Do not use:**
  - A bride hiding her face behind hennaed palms (10+ distinct pins), or a faceless bride holding her palms up.
  - A gramophone; a wooden signpost reading "Mehndi Vibes / Music / Dance / Fun"; a chalkboard easel; a
    "Welcome to the Mehndi Ceremony" sign.
  - Lanterns on every card, and mirror-work umbrellas hung along the top edge.
  - White and emerald roses with baby's breath.
  - A hookah or belly dancer for "henna night" (Arab imagery imported into South Asian events).
  - A disco ball, heart swashes, or a "Custom orders available" badge.

### 3.6 Wording and information order (Mehendi)

Typical order, top to bottom:

1. **Invocation** (Muslim cards, about 30% of mehndi pins). Bismillah calligraphy, "Assalamu alaikum", or
   Qur'an 78:8 "And We created you in pairs" in a corner.
2. **Opening line.**
   - "Together with our families, we cordially invite you to the…"
   - "You are cordially invited to…"
   - "We joyfully invite you to the Mehendi ceremony of…"
   - "Please join us for Mehndi Night", "Join us for the Mehndi", "You're invited to…"
   - "Join us in the celebration of love and art at our radiant Mehandi ceremony." This exact boilerplate is on
     2 visually different cards (one says "Haldi & Mehndi"), and a third card uses a variant for haldi. It is
     probably a Canva template's default copy left in place.
3. **Host line.**
   - "[Parents' names] invite you for the Mehendi of their daughter [Bride]"
   - "The [Surname] Family cordially invite you to [Bride]'s Mehndi Ceremony"
   - "Hosted with love by the [Surname] Family"
4. **Title.** "Mehendi", "Mehndi Ceremony", "Mehndi Night", "Mehndi Celebration", "Bridal Mehndi Ceremony",
   "[Name] ki Mehndi", "[Name]'s Mehandi night", "Henna Night", or an Urdu title.
5. **Names.** "of [Bride]", "[Bride] & [Groom]", "In honour of [Bride]", or a monogram with the couple's names
   in small capitals at the foot.
6. **Tagline.**
   - "Henna, laughter & memories — let's celebrate love"
   - "Henna, hues & a little bit of magic"
   - "An afternoon of intricate henna, blooming florals and beautiful beginnings"
   - "An afternoon of henna, music and laughter before the big day"
   - "Tradition, tunes and vibrant hues to celebrate Mehndi night with us"
   - "Let's paint the town with love and mehndi!"
   - "Let's add colours of happiness to our special day!"
   - "May your hands be adorned with henna, and your heart with happiness"
   - "Celebrating love & new beginnings"
   - Bollywood song lines and titles also appear as taglines and signs. Do not use them: they are clichés and
     the lyrics are copyrighted.
7. **Date and time.**
   - "Friday, [Month] 2nd at 4 p.m."; "Poolside, 4:00 PM, followed by Sangeet"; "11:00 AM onwards, followed by
     lunch"; "From 3:00 PM"; "6:00 PM onwards"; "InshaAllah on [date]".
   - Times seen run from 11 AM to 8 PM, with evening more common for "Mehndi Night".
8. **Venue.** "At her residence", "Poolside • [Hotel]", "The Courtyard, [City]", "[Hotel] lawn", or a banquet
   hall.
9. **Dress code** (about 15%). "Garden Festive", "Colourful attire", "Bright hues".
10. **RSVP** (rare). "RSVP at [phone]".
11. **Sign-off.**
    - "Your presence will make our Mehndi celebration more joyful/special" (3+ cards)
    - "With love, [Bride] & [Groom]", "With love, [Bride]'s & [Groom]'s families"
    - "Come celebrate with music, dance & lots of fun!"

---

## 4. Adjacent and combined functions seen (relevant to the app's function labels)

- **Pithi** (Gujarati and Marwari haldi), usually paired with **Mandvo** (raising the mandap post): "Mandvo &
  Pithi" on one card.
- **Haldaat** (Marwari haldi) and **Ratjaga** (a night of women's songs) on a single schedule card.
- **Mayun / Maiyan / Mayoon** (Punjabi and Pakistani turmeric-ubtan days), **Ubtan** and **Vatna**.
- **Dholki** and **Qawwali night**: Pinterest offers a "Qawali" chip on "mehndi night".
- **Henna Night** (Arab and Turkish): a competitor's web-invite demo, and one Turkish card.
- **Groom's mehndi**, and "dulha haldi" (photoreal groom with turmeric on his face; market.md reports Pinterest
  searches for it up 1,473%).
- **Combined.** "Haldi & Mehndi" on the same day; "Pre-wedding celebrations" with Haldi | Sangeet columns;
  "Mehendi followed by Sangeet".
- **Competitor and seller marks seen on pins** (business names, not people):
  - wedvitation.net: an interactive web invite with a phone mockup and a "henna night" demo.
  - invitest.in: watermark on an AI haldi card.
  - "Little Desi", @goldenwhisperinvites, "mentos graphic", AVAHAH, mansiyandesigns: AI art or AI flatlays.
  - "The Sibling Script": a watercolour haldi.
  - "Ever After by The Sunday Project": the Kerala mehendi; its sister cards are in market.md.
  - Several "PREVIEW"-watermarked vendor frames, and "DM For Order" or "Custom Orders Available" badges painted
    into the art.

---

## 5. AI tells, specific to Haldi and Mehendi

Section 9 of market.md covers the generic tells. These add detail for these two functions and are listed from
most to least visible:

1. **One face model and a few poses.**
   - Porcelain skin, symmetrical brows, eyes closed in bliss or a coy smile.
   - On haldi, turmeric as two tidy cheek ovals.
   - On mehendi, the bride hides her face behind hennaed palms (10+ pins), or a "faceless" bride has a blank skin
     oval but perfectly rendered jewellery.
   - The same face recurs across "different" sellers.
2. **Henna that breaks henna's own rules.** At thumbnail size it reads as fine filigree. When zoomed:
   - motifs neither repeat nor mirror, and lines melt into blots;
   - there are no knuckle bands, fingertip caps or palm medallion;
   - the stain is one flat maroon (about #7B4E33) with no orange-to-maroon variation;
   - fingers are elongated, with identical glossy nails;
   - rings fuse into the skin and stacked bangles merge into one coil (`hm-mehndi-card/pins/004.jpg`, crop at
     `scratchpad/hm-work/z-ai-hands.png`).
3. **One-hue colour or uncontrolled clash.**
   - Haldi: about 97% of pixels in one warm hue (`hm-haldi-mehendi-einvite/pins/001`).
   - Mehndi: mustard at 57–78%, plus rani and emerald, with no neutral ground at all.
4. **Glow everywhere.** Golden-hour bloom, fairy-light bokeh discs, every lantern glowing equally, haze in the
   corners, plastic-smooth velvet and evenly glowing zari.
5. **Prop piles at equal sharpness.**
   - AI cards carry 8–15 prop types; I counted about 12 on `hm-haldi-card/pins/006` and about 10 on
     `hm-mehndi-card/pins/006`. Premium cards carry 1–3.
   - Props spill into the text column, and figures take 35–50% of the width.
6. **Novelty props.** Signposts, chalkboards, embroidery hoops with slogans, gramophones and disco balls.
7. **Cultural mash-ups.**
   - Moroccan lanterns on Hindu haldi cards.
   - Bismillah above a Rajasthani-style pavilion.
   - A hookah and belly dancer for a South Asian "henna night".
   - Ganesha on a blank haldi frame, which is also against our no-deities rule.
   - Kerala lamps beside Mughal lanterns.
8. **Text baked into the image.**
   - Haloed letter edges and uneven tracking; 4–6 styles; glitter or bevelled gold script.
   - Garbled placeholders ("Wnywhere Place" on `hm-x-mehndi-modern/pins/005`).
   - Near-miss Hinglish.
   - Boilerplate repeated across sellers (sections 2.6 and 3.6).
9. **Impossible weekdays.** I checked 14 AI cards and 4 were wrong (the 2028 card is the same pin market.md
   reported):
   - "Tuesday 9 Jan 2028" falls on a Sunday.
   - "Saturday 17 May 2027" falls on a Monday.
   - "18 Nov 2025 Monday" falls on a Tuesday.
   - "Friday 12th March 2030" falls on a Tuesday.
   - All 6 human or hybrid cards checked were correct.
10. **Ornament without construction.**
    - Jasmine strands of random lengths; lanterns hanging from nothing.
    - Arch tracery that does not mirror; borders that do not tile or meet at the corners.
    - Cushions merging into each other; dhol lacing that does not connect.
11. **Seller artefacts inside the art.** "Custom Orders Available", "DM For Order", a "Tap to open your
    invitation" button, or the seller's handle painted onto the card.
12. **The same AI flatlay staging under different brands.** Silk, jasmine buds, a brass diya, henna cones, rose
    petals, a hard window or palm-leaf shadow.

## 6. Premium human-design signals, specific to Haldi and Mehendi

1. **One idea and a lot of paper.**
   - One motif cluster, one band or one spray, with 35–55% of the card as empty ground.
   - Example: a bloom cluster of about 70% W × 32% H plus a text block of about 50% W × 32% H, and nothing else
     but borders.
2. **Craft logic in the ornament.**
   - Borders built from 2–4 stacked repeat bands, each 3–6% H, like a sari pallu.
   - Butis on a half-drop grid; an ogee trellis with one motif per cell; kolam drawn from a dot grid.
   - Repeats tile exactly and corners resolve cleanly.
3. **Intentional hand irregularity.** Dry-brush stripe edges, ink outlines slightly off their flat fills
   (block-print misregistration), watercolour blooms with hard edges, visible paper grain.
4. **A restricted palette.** 2–4 inks plus paper, with one hot accent kept for the event word or the date
   numeral (for example, red "MEHENDI" on cream with coral and leaf).
5. **Typographic restraint.**
   - 1–2 families; one big word at 28–58% W over small tracked capitals at 1.5–2.5% H.
   - Italic connective words; ordinals in the same font.
   - A right-aligned column beside a botanical spray reads as editorial, not template.
6. **Specificity.** Regional ritual objects (kolam, thoranam, nilavilakku, banana tree, ogee jaali, buti),
   regional event names (Pithi, Mandvo, Haldaat, Ratjaga), and real logistics ("followed by lunch", "poolside",
   "at our residence").
7. **No faces.** Designers avoid figures, tell the story through objects or hands, or use stylised faceless
   figures with a consistent line.
8. **One deliberate frame-break.** A single element crosses a border: a spray over the inner rule, a flower over
   a cartouche edge, or figures in front of the title letters. It happens in one place only, which creates
   depth.
9. **Correct, plain data.** The weekday matches the date, the time is given once, and there is no "20XX".
10. **Suite logic.** The same frame and date block carry across functions while the colours change per function.
    One seller's haldi and mehendi pair shows this on the boards, as does the "Ever After" set in market.md.

---

## 7. Original directions that would stand out from Pinterest (principles, not copies)

Each direction uses a different visual language from the 75–95% AI majority and stays within our rules: no text,
people, faces or deities in the art, and a calm text zone. Hex values are starting points.

1. **"Turmeric as ink, not wallpaper"** (Haldi; all traditions).
   - A daylight paper card where turmeric appears only as printed ink: a hand-carved block-print repeat or one
     large stamp, with slight misregistration and uneven ink density. The second ink is indigo or leaf green.
     No bowls, brides or curtains.
   - Palette: paper #FBF6EA, turmeric #E9B92A, deep turmeric #D99A1E, indigo #283A6B or leaf #4F6B2E, and a
     touch of rani #C2185B.
   - Layout: print bands at 0–15% and 86–100% H; text zone at 14–84% H across 76% W.
   - Video: stamps land one by one at a stop-motion rhythm, then the ink settles. The last frame equals the
     first.
2. **"One botanical plate per function"** (Haldi and Mehendi as a pair, which suits a suite).
   - A single CC0 Mughal or Company-school plant rises from the bottom edge on a flat paper colour inside a
     hairline miniature-style rule border.
   - Haldi: the Lucknow or Murshidabad Flowering Marigold (`cleveland/170892` in cc0-art.md).
   - Mehendi: a dianthus or poppy study (`met/838375`, `met/455300`) or a henna-plant study, if a CC0 one is
     found.
   - Layout: the plant takes the bottom 35–40%; text in the top 55%.
   - Video: a slow raking light across the paper. Nothing falls or sparkles.
3. **"Henna grammar as architecture"** (Mehendi; also Muslim-safe).
   - Build the frame from henna's construction: a palm-medallion half-circle bleeding off the top edge (radius
     about 45% W), finger-band scallops as side bands (6–8% W), and a wrist-cuff band with a teardrop fringe
     along the bottom (10–12% H).
   - Draw it as single-weight vector line (about 3–4 px at 1080 wide) in henna-stain colour, on kraft #D9CCB9
     or pale sage #DDE3CF. No hands, no bride.
   - Video: the line draws on like a cone, then shifts from fresh orange #C8642A to mature maroon #6E1A1E as the
     stain develops. No one on Pinterest uses this motion, and AI cannot fake it convincingly.
4. **"Sari-pallu bands: a textile per tradition"** (suite system; maps to the printed-card upsell).
   - Each card is framed by 2–4 stacked woven-border bands at top and bottom, drawn originally in the logic of
     one named textile:
     - Haldi: Bagru or Sanganeri buti in turmeric and indigo on ivory.
     - Mehendi: Kutch mirror dots with bandhani dots in parrot green and rani.
     - Punjabi Mayian or Mehendi: phulkari geometric satin-stitch in mustard and magenta on madder red.
     - Kerala: a kasavu gold stripe on off-white, with a sage Mehendi variant.
     - Muslim mehndi: a Mughal floral jaal in emerald, ivory and gold, with no figures.
5. **"Night mehendi, drawn flat"** (evening Mehendi; Muslim, Punjabi, diaspora).
   - A dark ground: oxblood #3E0E12, bottle green #1E3A2B or ink navy #0E1A36.
   - Along the top 15–20%, one row of 7–11 small lamp or lantern silhouettes, or a string of
     marigold-and-mirror latkans. Tiny flat gold dots like mukaish work.
   - No bokeh or glow. Light ink text #F3E6C8 with a gold accent #C9A45C.
   - Video: 3–5 flames flicker independently, and the mirror dots catch light in one slow sweep.
6. **"Paper-cut poster"** (Haldi or Mehendi for young couples).
   - One saturated field (tangerine #F6873C, parrot green #4E9A3A, rani #D2386C or indigo #2B3A7A) with an
     off-white border cut like a sanjhi paper stencil: botanical, birds and dots only. No deities, and only
     geometric or floral cuts on Muslim cards.
   - Pair with `emphasis: event` and a heavy or decorative headline.
   - Video: the stencil layers slide in a few pixels each, with paper shadows.
7. **"The function name in its own script"** (typography, applied by the app).
   - Set the headline large and correctly in its script, with a small English line below:
     - हल्दी and मेहंदी (Devanagari)
     - પીઠી (Gujarati)
     - ਮਹਿੰਦੀ and ਮਾਈਆਂ (Gurmukhi)
     - மஞ்சள் நீராட்டு (Tamil)
     - গায়ে হলুদ (Bengali)
     - مہندی (Nastaliq)
   - Image generators garble Indic scripts, so correct shaping is a strong human signal. This needs real Indic
     fonts and a native-speaker check of every spelling, which come from general knowledge, not from pins.
8. **"Ritual still life, seen from above"** (Haldi; regional variants).
   - A flat, top-down band of the actual ritual objects, laid out on a strict grid like a museum catalogue plate
     across the bottom 22–28%, with the rest empty paper:
     - Pan-Indian: a brass katori of paste, turmeric roots, mango and betel leaves, lemons, a folded mulmul
       cloth.
     - South Indian: plantain leaf, coconut, kumkum plate, kolam dots.
     - Gujarati: pithi bowl, kalash, lotus.
     - Punjabi: vatna bowl, chooda bangles.
   - No people.
9. **"Dark haldi" and "cobalt and turmeric"** (premium colour options).
   - Invert the cliché with a deep turmeric-brown ground (#8C612B to #9A6B31), cream display type and one
     botanical or tree band.
   - Or use a daylight Jaipur-blue palette: cobalt #2F55A4 with marigold #F5B921 on cream #FBF4E3.
   - Both are almost absent from Pinterest and read as premium.

---

## 8. Practical implications for our templates and videos

- **Emphasis.** Default Haldi and Mehendi to `emphasis: "event"`, with HALDI or MEHENDI as the headline. Both
  AI and human posters work this way.
  - Text zone: at least 70% W × 45–55% H in the upper or central area.
  - Ornament mainly in a top band (8–15% H) and a bottom band (25–35% H), following the HL-4 and ML-4 layouts.
    Avoid crowded side columns.
- **Variants.** Offer day (cream or white) and night (dark ground) Mehendi variants. Haldi should be daylight,
  plus one dark-ochre option.
- **Lettering.**
  - `royal` (decorative capitals) for the textile and Mughal directions.
  - `serif` for botanical and minimal.
  - `bold` or `playful` for poster directions.
  - Avoid scripts with heart swashes.
- **Fields worth supporting**, since they are common on real cards:
  - an optional dress-code line;
  - a "followed by lunch" or "followed by Sangeet" note;
  - a mini schedule for combined days;
  - spelling choices for the function label: Mehendi, Mehndi, Mehandi or Henna Night; Haldi, Pithi, Mayun,
    Maiyan, Haldaat, Ubtan, Gaye Holud or Manjal Neerattu;
  - an invocation line rendered as text (Bismillah, Shri Ganeshaya Namah), never painted into the art.
- **Weekday.** Always derive the weekday from the date. This is correct and avoids the AI tell.
- **Copy.** Do not use Bollywood lyric lines as default taglines (copyright and cliché). Do not reuse the
  boilerplate lines listed in sections 2.6 and 3.6 word for word. Write our own short lines.
- **Video motion grounded in craft.**
  - Henna line draw-on with the stain deepening; block-print stamps landing; a kolam drawn in one continuous
    line; flames flickering on 3–5 lamps; a marigold string swaying ±2°.
  - No bokeh, lens flares or glitter sweeps.

---

## 9. Shortlist: the 15 most instructive references

The contact sheet is `research/notes/pin-haldi-mehendi-refs.png`; its tile labels follow this numbering.
Learn the principle from each; do not copy the image.

1. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-x-mehndi-modern/pins/017.jpg`
   A dark-ground haldi with one tree band in the bottom third, birds as rhythm, and one display serif over
   small capitals. Proof that haldi does not have to be yellow on yellow.
2. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-x-mehndi-modern/pins/010.jpg`
   A block-print buti field and one Mughal floral spray crossing the inner rule, with a right-aligned text
   column. Letterpress restraint.
3. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-x-mehndi-modern/pins/001.jpg`
   Stacked textile-border bands, one embroidered bloom cluster, and a single typeface in tracked capitals with
   one red accent word.
4. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-mehendi-design/pins/011.jpg`
   Regional specificity (Kerala ritual objects, banana tree, parrots) on a sage field with a miniature-painting
   border. Ignore the AI-style flatlay mockup.
5. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-pithi/pins/008.jpg`
   Gujarati "Mandvo & Pithi": an ogee trellis with one motif per cell, a cusped window and a fine gold line
   drawing. Regional naming done well.
6. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-haldi-handdrawn/pins/003.jpg`
   South Indian haldi vocabulary (kolam loops, mango-leaf thoranam, the ritual-bath scene). Strong motifs,
   default type: exactly the gap we can fill.
7. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-haldi-handdrawn/pins/013.jpg`
   The event word as architecture: a huge serif HALDI with flat figures standing in front of it. Depth from
   overlap and flat colour.
8. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-haldi-handdrawn/pins/012.jpg`
   Real watercolour (blooms, hard edges, paper) with specific props (paan, sweets, potted sunflowers, a swing)
   instead of generic bowls.
9. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-haldi-minimal/pins/013.jpg`
   Oatmeal paper with marigold and magenta, an asymmetric cluster at top right and plenty of air. Flat vector
   done cleanly (the icons are generic).
10. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-haldi-minimal/pins/001.jpg`
    Dry-brush awning stripes and ink-outlined marigolds with off-register fills give a handmade feel. The
    typography is the weak part.
11. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-mehndi-night/pins/016.jpg`
    One saturated field, a loose black brush line and bunting give a bold poster mood. Judge the layout and
    colour, not the AI-looking figure or the calligraphy in the art.
12. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-x-henna-lineart/pins/013.jpg`
    A story told through hands and objects (henna, bangles, pink chai cups) with no faces. A culturally
    specific gesture. Hands are people: use this idea only for illustrated sets, and only if the owner allows
    it.
13. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-x-henna-lineart/pins/001.jpg`
    Henna-brown line ornament on kraft paper, bleeding off the edges: the true henna palette, with stock-level
    drawing to surpass.
14. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-mehndi-card/pins/006.jpg`
    **AVOID.** The AI mehndi archetype: mustard wash, rani drapes, lanterns, fans, cushions, a faceless bride,
    an icon row and 5 type styles.
15. `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/pinterest/hm-haldi-card/pins/006.jpg`
    **AVOID.** The AI haldi prop pile: signboards, slogan hoop, tasselled umbrella, a sepia-gold cast,
    boilerplate copy and a fake address and phone number.

Also worth a look:
- `hm-x-henna-lineart/pins/016.jpg` (bottle green with blush), `hm-x-mehndi-modern/pins/014.jpg` (green with
  mustard) and `hm-x-haldi-designer/pins/011.jpg` (a Marwari multi-event schedule card).
- `hm-x-henna-lineart/pins/018.jpg`, a stock sheet showing the henna border grammar (envato-watermarked; study
  only).

## 10. Files

- Boards and pins: `research/pinterest/hm-*/` (each folder has `board-NN.png`, `pins.json`, `pins/NNN.jpg`).
- Working contact sheets: `scratchpad/hm-work/q1-sheet.png` to `q8-sheet.png` and `x1-sheet.png` to
  `x3-sheet.png`. Measurement grids: `scratchpad/hm-work/grid-a.png`, `grid-b.png`.
- Helpers: `scratchpad/hm-tools/pin-board-hm.cjs` (the Pinterest tool with the scroll fix),
  `scratchpad/hm-tools/palette.cjs` (k-means palette), `scratchpad/hm-tools/grid.cjs` (10% grid overlay).
