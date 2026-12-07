# D11 Shagun Thaal: culture-and-words review

Reviewer: culture and words, independent of the designer. 7 December 2026.
Cards: `wedding.html` (WEDDING, शुभ विवाह) and `engagement.html` (ENGAGEMENT, the Roka), Punjabi Hindu, Delhi NCR.

Read against: `slate.json` D11 and `SLATE.md` §D11; `PRODUCTION.md` ("The words", "The cards", "The film");
`studio/STUDIO.md` (Typography); `research/notes/culture-type.md` §2.1, §3.1, §3.3, §3.7, §4.3, §5, §6;
`research/notes/copy-deck.json` (invocations[0], functions.WEDDING, functions.ROKA, functions.ENGAGEMENT,
names.punjabi_hindu, sensitivities); `research/brief.md` §3.0, §3.2, §3.3, §3.8, §3.14; `research/notes/calendar-2027.md`.

**Freshness.** The renders in `out/` (00:33:16–00:33:30) are newer than `wedding.html` (00:32:24),
`engagement.html` (00:30:36) and `assets/thaal.js` (00:21:18), and the film contact sheet (00:32:57) is newer than
both cards. Everything below was judged on current renders.

## Verdict

**Ship after the shoulds.** The words are clean:
- Every fact and all four Devanagari lines match the slate exactly, code point by code point.
- Both weekdays are right.
- The English is natural and in the right register.
- The Devanagari is correctly shaped in its own face.
- The art shows only the family's own objects.

Both shoulds come from the slate. The designer was right to use the slate as written and could not change either one alone:
- **W1:** a misspelt locality in the wedding address.
- **W2:** the Roka is filed as ENGAGEMENT, so on the website a customer's Roka would get the wedding's chooda art.

There is one could (W3).

## Findings

### W1 · should · wedding.html · the address line (`data-role="address"`, top 1187.5 px)

**Problem.** The card reads "Chhattarpur, New Delhi". The South Delhi locality is spelt "Chhatarpur" in its official form: the Delhi Metro station (CHTP), the Wikipedia article and the map listings all use it. "Chattarpur" is the common informal spelling. "Chhattarpur" mixes the two and matches neither. A Delhi family or guest would spot it on a farmhouse address.

The spelling comes from the slate (`events[0].address`), and the card uses it as written, as the handbook requires.

**Fix.** The art director corrects `slate.json` D11 `events[0].address` to "Chhatarpur, New Delhi" and regenerates `SLATE.md`. The finisher then:
- sets the address line to `Chhatarpur, New Delhi`;
- sets `design.json` `events[0].address` to the same text;
- re-renders the wedding card.

The line gets one character shorter, so nothing else moves.

### W2 · should · engagement.html and design.json · the card's function

**Problem.** The card is a Roka: रोका as the hero, "invite you to celebrate the Roka of", and "Lunch to follow". But it is filed as `data-function="ENGAGEMENT"`, and `design.json` `cards[1]` is `ENGAGEMENT` / `engagement.html`, as the slate set it.

The product has a ROKA function:
- `copy-deck.json` has `functions.ROKA`.
- brief §3.14 maps Roka, Shagun and Tilak to `ROKA`.
- `docs/template-packs.md` lists `ROKA` among the functions.

`tools/make-site-pack.cjs` picks each card's function from its file name (engagement → ENGAGEMENT). On the website, this shagun-thaal art would therefore become the scene for a customer's Engagement. A customer's Roka would fall back to the main scene: the wedding's chooda-and-kalire tray on bridal red. For a Punjabi family the chooda belongs to the wedding morning (the mama's chooda ceremony), never to the Roka. The design would put the wrong object on the very function it was made for.

**Fix.** This changes the slate, so the art director decides first.

The art director, in `slate.json` D11:
- sets `cards[1]` to `"file": "roka.html", "function": "ROKA"`;
- changes the card key "engagement" to "roka" in `events[1].card`, `script_lines[2].card`, `script_lines[3].card`, `film.particles` and `palette.per_function`;
- regenerates `SLATE.md`.

The finisher then:
- renames `engagement.html` to `roka.html` and sets `<main id="card" data-function="ROKA">`. Nothing else in the file changes.
- mirrors the slate in `design.json`: `cards[1]` gets function "ROKA" and file "roka.html"; `events[1].card` and `script_lines[2–3].card` become "roka"; `palette.per_function.engagement` becomes `palette.per_function.roka`; `film.particles.engagement` becomes `film.particles.roka` = "none"; `film.bars.engagement` becomes `film.bars.roka` = 4.
- deletes `out/engagement.*` and `films/11-shagun-thaal/cards/engagement/`.
- re-renders and re-runs the contact sheet.

The shared tools already support this:
- `render-design.cjs` accepts ROKA.
- `make-film.cjs` puts 'roka' before 'wedding' (its CHRONO list) and keys bars and particles by "roka".
- `make-site-pack.cjs` maps `roka.html` to ROKA.

If the art director keeps ENGAGEMENT (the handbook describes a single's companion as "engagement or save-the-date"), record it as a known limit of the site pack, or have central let a card's scene serve both ENGAGEMENT and ROKA.

### W3 · could · engagement.html · the shagun thaal (`#things` layer)

**Problem.** Brief §3.2 names chhuhare (dried dates) as "a Punjabi Roka staple". The tray carries the slate's objects (chunni, kaju katli, coconut with moli, coin) plus two betel leaves, which are a pan-Hindu puja leaf. Nothing on it is specifically Punjabi.

**Fix (optional).** Add three or five chhuhare on the bare chunni between the coin and the betel leaves, at about x 190–275, y 1735–1800 (measured as bare red on `out/engagement.art.png`, clear of the coin, the katli, the leaves and the gota border):
- each chhuhara is two flat pieces in the coconut's browns (#714528 for the body, #93613a for the highlight);
- give them the same cut and shadow as the other objects;
- keep the betel leaves.

The browns are already on the tray, so the colour count stays the same.

## What I checked, and what passed

**Facts** (script: `scratchpad/work/D11/facts.cjs`)
- Every `data-role` line on both cards is word for word the slate's, in the slate's order:
  - Wedding: the invocation; शुभ विवाह; "Mrs. Rajni & Mr. Vipin Arora"; "request the honour of your presence / at the wedding of their daughter"; "Mehak with Sahil"; "son of Mrs. Monika & / Mr. Ashwani Bhatia"; "Sunday, 9 May 2027"; "Baraat at 5 pm · Pheras at 6:45 pm"; "Kachnar Greens Farmhouse"; "Chhattarpur, New Delhi" (W1).
  - Roka: the invocation; रोका; "The Arora and Bhatia families / invite you to celebrate the Roka of"; "Mehak & Sahil"; "Wednesday, 3 February 2027"; "At 11:30 am · Lunch to follow"; "The Arora home"; "Rajouri Garden, New Delhi".
- The Roka address comes from `events[1].address`. The concept prose shortens it to "Rajouri Garden"; the events field is the right source.
- There is one honorific system (Mrs./Mr.) on both cards, and both mothers are named.
- Nothing is invented and nothing the cards need is missing. The hashtag `#MehakWedsSahil` is in `design.json`, not on the cards. That matches the slate's twelve-line wedding card, and the hashtag goes in the WhatsApp message.
- **Weekdays, computed:** 9 May 2027 is a Sunday and 3 February 2027 is a Wednesday.
- **The research calendar:**
  - 9 May 2027 is a North India consensus wedding date.
  - 3 February 2027 is the one two-source North India engagement date.
  - Both are clear of Kharmas (16 Dec 2026–14 Jan 2027 and 15 Mar–14 Apr 2027) and Holashtak.
  - The Roka's 11:30 am falls before Wednesday's Rahu kaal (the slate's 12:39–2:01 pm). My estimate from Delhi's sunrise of about 7:10 am agrees.
- `design.json` `people`, `events`, `script_lines` and `hashtag` are identical to the slate.

**The Devanagari**
- **Code points.** All four lines are identical to the slate:
  - ॥ श्री गणेशाय नमः ॥ = `0965 0020 0936 094d 0930 0940 0020 0917 0923 0947 0936 093e 092f 0020 0928 092e 0903 0020 0965`, with the visarga U+0903, double dandas U+0965 and spaces inside them, on both cards;
  - शुभ विवाह = `0936 0941 092d 0020 0935 093f 0935 093e 0939`;
  - रोका = `0930 094b 0915 093e`.
- **Language tags.** The invocation has `lang="sa"` and the titles `lang="hi"`, as the slate gives them.
- **Font and spacing.** Yatra One, letter-spacing 0, line-height 1.5. The research glyph audit shows that Yatra One has its own danda, double danda and visarga.
- **Shaping, checked in 300% crops** (`scratchpad/work/D11/deva-300.png`):
  - श्री is the श्र conjunct with its ी;
  - गणेशाय is clean;
  - नमः carries a two-dot visarga, not a colon;
  - the double dandas are the font's own glyphs;
  - शुभ has its u-matra and विवाह its i-matra;
  - रोका has its o-matra.
- No dotted circles, no fallback glyphs and no broken headline bar.

**The English**
- **Order.** Invocation → Devanagari title → hosts → invite line → names → (the groom's parents) → date → time → venue → address. This is the slate's order. The title sits under the invocation, as Hindi cards set शुभ विवाह.
- **Register.**
  - The wedding ceremony takes "request the honour of your presence", with "at" for the baraat and the pheras.
  - The Roka has the culture-type §3.3 / brief §3.2 wording ("invite you to celebrate the Roka of", "Lunch to follow").
  - "onwards" appears nowhere.
- **Tone.** No cliches, no exclamation marks, nothing that reads as translated, and British "honour".
- **Length.** The longest lines are 35 characters ("request the honour of your presence", "invite you to celebrate the Roka of"). The wedding card has 12 lines and the Roka 9.
- **Typography of the words** (`scratchpad/work/D11/figs-200.png`):
  - Lining figures are confirmed in the 200% crops: 9, 2027, 6:45, 3 and 11:30 all read correctly.
  - The separators are real middle dots (U+00B7).
  - No apostrophes, quotes or ranges are needed.
  - There are no small caps and no `font-variant-caps`.
  - The ampersands come from Spectral italic and DM Serif Display.

**The tradition**
- **Invocation.** ॥ श्री गणेशाय नमः ॥ is right for a Punjabi Hindu family in Delhi. It appears once, at the top of each card.
- **The function names are the community's own:** Shubh Vivah / शुभ विवाह, Roka / रोका, Baraat and Pheras. There is no Kanyadaan heading.
- **The art, checked at 1:1** (`scratchpad/work/D11/trays-1x.png`; `assets/thaal.js` draws no lettering or symbols). There are no deities, people or faces. There is no swastika, Om, Ganesha, currency, floral, ring or heart, and the coin is a plain disc.
  - The wedding tray holds a red-and-ivory chooda with gold kalire tied on, and a red cloth with gota. It is right for the bride's family's card, because the chooda comes from the bride's side.
  - The Roka thaal holds the red chunni with gota, the coconut tied with moli, kaju katli with varq, a coin and betel leaves.
  - Each object reads as what it is.
- **Colours.** Bridal red and rose grounds with silver, red, ivory, gold, marigold, leaf green and brown. Neither black nor white is dominant.

**design.json and the film**
- The headlines "Shubh Vivah" and "Roka" are the slate's.
- **Film order.** The Roka (the engagement scene) comes before the wedding. That is this community's order and the engine's default, so no `order` is needed.
- **Film settings.** Particles are "none" on all four scenes, as the slate gives them. There are no `beds`, and the score is `kafi-dholak` (dholak suits a Punjabi wedding).
- `credits` is empty, which is correct because the design uses no museum art. The cultural claims in the concept and in `art_source.notes` are accurate.
- **Contact sheet** (`films/11-shagun-thaal/out/contact.png`):
  - Frame 0 shows "Mehak with Sahil" and "Sunday, 9 May 2027".
  - Every word in the film is the cards' own, and the invocation appears once per card.
  - No Devanagari is revealed letter by letter.
  - The close holds the names and the date.

## Note for the art director (not a finding)

- **The 5 pm baraat in May.** A baraat at 5 pm in Delhi in May is early and hot for a Punjabi farmhouse wedding, which usually runs at night. The slate's risk (7) already gives the alternative: Friday, 7 May 2027 with "Baraat at 9 pm · Pheras at 11:50 pm". The card is right to use the slate's times.

## Sources (for W1)

- [Chhatarpur metro station, Wikipedia](https://en.wikipedia.org/wiki/Chhatarpur_metro_station): the station and locality are spelt Chhatarpur.
- [Chattarpur Metro Station, Square Yards](https://www.squareyards.com/blog/chattarpur-metro-station): gives the official DMRC spelling as Chhatarpur, also written Chattarpur.
