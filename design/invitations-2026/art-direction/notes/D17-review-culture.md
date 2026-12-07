# D17 Two Inks: culture and words review

Culture-and-words reviewer, independent of the designer, 7 December 2026. Brief: `slate.json` D17 and `SLATE.md` §D17,
checked against PRODUCTION.md "The words", `research/notes/culture-type.md` (§2.7, §3.1–3.2, §3.7, §3.10, §4.3,
§5.2–5.4, §6), `research/notes/copy-deck.json` (invocations[43] `universal-kabir`, `functions.WEDDING`,
`functions.SAVE_THE_DATE`, `sensitivities`), `research/brief.md` §3.0, §3.1, §3.8, §3.13–3.14 and
`research/notes/calendar-2027.md`.

**Looked at:** `wedding.html`, `save-the-date.html`, `design.json`, both `out/*.qa.json`, `out/check.json`,
`out/sheet-phone.png`, 2× crops of every Devanagari line, 1× crops of every English line, both film contact sheets
(`films/17-two-inks/out/contact.png`, `films/17-two-inks-save-the-date/out/contact.png`), `films/17-two-inks/film.json`,
and the Anek Devanagari font tables (cmap, hmtx, GDEF) for the punctuation used.

**Renders are current.** `out/wedding.*` (00:18:57–00:19:03) is newer than `wedding.html` (00:18:56);
`out/save-the-date.*` (00:19:05–00:19:10) is newer than `save-the-date.html` (00:13:03), `design.json` (00:14:53) and
`assets/twoinks.js` (00:11:50); both contact sheets (00:19:57, 00:20) are newer still. I judged the renders.

Crops and scripts: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D17/`:
`deva-crops.png` (lockup and both Kabir lines, 2×), `latin-crops.png` (lens date, save-the-date date block, parents,
time, venue, knocked-out names, foot), `cp.cjs` (code-point comparison with the slate), `adv.cjs` (cmap and advance
widths), `gdef.cjs` (GDEF glyph classes).

## Verdict

**Ship as it is**, on culture and words. Every fact matches the slate character for character. Both Devanagari lines
match the slate code point for code point and shape correctly. The weekday is right, the date suits both families,
and nothing on either card would read wrongly to a Hindu family from Lucknow or a Mangalorean Catholic family. There
are no findings at any severity. The craft review's findings (`D17-review-craft.md`) stand on their own. Only one of
them changes a word, C11, and this review declines it (see "The craft review's proposals" below).

## The words, card by card

Every element with a `data-role`, as set in the HTML (and as `innerText` gives it in `qa.json`):

**Wedding**

| role (group) | text | source | check |
|---|---|---|---|
| title (1) | शुभ विवाह · Wedding | slate lockup; script_lines `title` | exact; Devanagari in a `lang="hi"` span |
| note (1) | ढाई आखर प्रेम का, पढ़े सो पंडित होय ॥ | script_lines `note` | exact (below) |
| date (4) | Saturday / 20 / November / 2027 | events[0].date_line | exact; stacked unit drops the comma as the slate's own unit does |
| names (3) | Shruti & Melvin | people | exact |
| invite (3) | invite you to their wedding | slate concept | as written |
| divider (2) | (3 px two-colour rule, no text) | craft system | no words |
| parents (3) | daughter of / Mrs. Nandini & / Mr. Alok Saxena | bride_parents | exact, slate's breaks |
| parents (3) | son of / Mrs. Flavia & / Mr. Wilfred D’Souza | groom_parents | exact; ’ is U+2019 |
| time (4) | Ceremony at 6:30 pm · Dinner to follow | events[0].time_line | exact |
| venue (4) | Neelkamal Lawns, Lucknow | events[0] notes | exact; Gomti Nagar Extension left to the WhatsApp message, as the slate says |

**Save-the-date**

| role (group) | text | source | check |
|---|---|---|---|
| subtitle (1) | ढाई आखर प्रेम का, पढ़े सो पंडित होय ॥ | script_lines `subtitle` | exact |
| names (3) | Shruti & Melvin | people | exact |
| title (3) | SAVE THE DATE | slate concept (SemiBold capitals, 0.1em) | typed capitals, so Canva receives capitals |
| date (4) | Saturday / 20 / November 2027 | events[1].date_line | exact |
| venue (4) | Lucknow | events[1].venue | exact; "Uttar Pradesh" not printed, as the slate says |
| note (4) | Invitation to follow | events[1].time_line | exact |

Nothing is invented, and nothing either card needs is missing: the wedding card has the couple, both sets of parents,
the date, time and venue; the save-the-date has the names, the label, the date, the city and the promise of an
invitation. The hashtag #ShrutiWedsMelvin is on neither card. That follows the slate, which lists the rows of both
cards without one, and the handbook makes the hashtag optional.

**Weekday, computed:** 20 November 2027 is a Saturday. It is also a North India consensus date in
`calendar-2027.md` (the first Saturday after Chaturmas closes on 9–10 November), and that file's Christian window marks
it as the last Saturday before Advent (28 November 2027). Slate risk (7) is right on both counts.

## The non-Latin lines

| line | code points (HTML = slate) |
|---|---|
| शुभ विवाह (wedding title) | 0936 0941 092d 0020 0935 093f 0935 093e 0939 |
| Kabir (wedding note; save-the-date subtitle, identical) | 0922 093e 0908 0020 0906 0916 0930 0020 092a 094d 0930 0947 092e 0020 0915 093e 002c 0020 092a 0922 093c 0947 0020 0938 094b 0020 092a 0902 0921 093f 0924 0020 0939 094b 092f 0020 0965 |

- Identical to `script_lines`, code point for code point, on both cards. पढ़े is U+0922 U+093C (the NFC form;
  U+095D is a composition exclusion), the line ends in a space and ॥ U+0965 (slate risk 5), and there is no pipe and
  no colon anywhere. No other non-Latin text appears on either card.
- `lang="hi"` on the lockup's Devanagari span and on both Kabir elements; the rest inherits `lang="en"`.
- No letter-spacing on any Devanagari (the only tracking is SAVE THE DATE's 0.1em, Latin; the names' 4 px
  word-spacing is Latin). `qa.json` reports `tracked: false` and `untagged: false` throughout.
- Face: Anek Devanagari, designed for Devanagari; the rendered widths (Kabir 611 px, lockup 465 px) match the slate's
  Anek measurements, so no fallback face is setting the line.
- Line-height: 1.5 on the lockup, 1.55 on Kabir (the handbook's 1.5–1.6).
- Shaping, in `deva-crops.png` at 2×: शु (the u-matra under श), वि, वा, ढा, ई, प्रे (the र conjunct with its e-matra), पढ़े
  (nukta under ढ, matra above), सो, पं (anusvara), डि (i-matra before ड), हो, and the double danda in Anek's own drawing.
  No dotted circle, no broken conjunct, no fallback glyph. The glyph audit confirms Anek has U+0964 and U+0965.

## The English

- **Order.** Wedding: title, verse, the date in the lens (the slate's concept puts it above the names), names, invite,
  rule, the two families, time, venue. Save-the-date: verse, names, SAVE THE DATE, date, city, "Invitation to follow",
  the handbook's order exactly.
- **Tone.** Short, warm, natural Indian English. No cliché from culture-type.md §3.10, no exclamation mark, nothing
  translated-sounding. Couple-hosted ("invite you to their wedding") with both families named is the interfaith
  convention of §5.4. The parents' columns do the work of "together with their families", as the slate notes.
- **Register.** "Ceremony at 6:30 pm" takes "at"; "Dinner to follow" is right for the meal; "onwards" is not used.
- **Honorifics.** One system on the card: Mrs./Mr. for both families, the mother named first, both parents by first
  name, never "Mr. & Mrs. Alok Saxena" (brief §3.0).
- **Length.** Every line is 34 characters or fewer except the time line (38). That line is the slate's time_line
  verbatim, set on one row about 710 px wide (`qa.json`). The wedding card shows 13 visual lines if the four-line date unit and the
  three-line columns are counted line by line. That is the slate's "nine rows and the four-line date unit", which reads
  as ten blocks. Neither is a finding.
- **Typography of the words.** D’Souza takes U+2019 (no straight quote anywhere). Figures are lining in both dates and
  in 6:30 (Anek's defaults are lining, and `lining-nums` is set). There are no small caps and no `font-variant-caps`.
  The separators are U+00B7 as the slate writes them.

## The tradition

- **Invocation.** None, as culture-type.md §5.4 and slate risk (1) ask for an interfaith card. Kabir's line is the
  only verse, once per card: under the title on the wedding card, at the top of the save-the-date. The slate uses the
  doha's second line alone. That is a good choice for these two families: the first line (पोथी पढ़ि पढ़ि जग मुआ) dismisses
  scripture-reading, which the elders of either family might take amiss; the second line alone is a blessing.
- **Nothing drawn that is faith-bound.** No deity, cross, Ganesha, figure or face, and nothing inside the discs.
- **Colour and motif.** Vermilion (sindoor) for the Hindu bride's family is auspicious and bridal. Indigo for the
  Catholic groom's family carries nothing negative for either side (it is not the black that §5.2 warns of, and the
  designer measures the paper at about 76% of the card). Plum is neutral. The overlap is not a symmetric vesica, so it reads as no
  religious sign. The ground is an off-white, not the stark white of §5.2.
- **Function names.** शुभ विवाह (the copy-deck's Hindi headline) paired with "Wedding", and a neutral "Ceremony" that
  claims neither rite. That is right for a lawn venue where the form of the ceremony is the families' to state.
- **Place and date.** The wedding is in the bride's city, which suits both traditions (a Hindu wedding is customarily
  at the bride's home; a Catholic wedding in the bride's parish). The date avoids Chaturmas and Advent.

## design.json and the film

- **Headlines** "Shubh Vivah · Wedding" and "Save the Date": the slate's.
- **Film block** matches the slate exactly: khamaj-bansuri in G, seed 143, fade, `arch` null, particles `none` on
  open, wedding, save-the-date and close, parallax 0, vignette 0, shimmer 0, grain 0.015. No `order`, rightly: a single
  with a save-the-date has the wedding card alone as its film. `none` is the right particle for a Hindu and Catholic
  wedding (no rose petals or marigolds the Catholic side would not throw, and none of the floating gold the handbook
  bans).
- **Credits** `[]`, rightly: no museum piece is used (`art_source.kind` "type").
- **Film contact sheets.** The engine adds no words of its own. The names and the date are on the poster from frame 0.
  The verse and title arrive first (group 1) and the details after. The close holds the names, the date and "invite
  you to their wedding", a whole sentence. The save-the-date cut adds no text either. `film.json`'s `arch: "pointed"`
  is the engine's default and is unused under `fade`.

## Findings

None at any severity.

## The craft review's proposals that touch the words

- **C11 (invite line): declined; keep "invite you to their wedding".** It is the slate's line. Repeating the
  headline's word in the invitation sentence is the convention of the research's own verified wording
  (`copy-deck.json` WEDDING: headline "Wedding" over "request the honour of your presence at the wedding of their
  daughter"). Neither alternative is better:
  - "request the pleasure of your company" is the social register (brief §3.0, culture-type.md §3.1). Indian families
    read it as the reception's wording, and this card invites guests to the ceremony itself.
  - "invite you to celebrate with them" drops what is being celebrated from the only sentence on the card.
  The film's close already shows a whole sentence under the names (C11's last point).
- **C3 (save-the-date foot):** no objection from the words. "Lucknow / Invitation to follow" as a two-line foot keeps
  the handbook's order (date, city, "Invitation to follow").
- **C8 (शुभ विवाह in Bold 700):** no objection. If it is taken, re-crop the lockup at 2× to confirm the u-matra under श
  stays clear of भ at the heavier weight, and keep `lang="hi"` on the span.
- **C10 (gutter):** agreed from the words side. At 72 px the columns can be read across ("Mrs. Nandini & Mrs. Flavia
  &"), and a wider gutter removes that reading.
- C4, C5, C9 and C12 change no word.

## Seen and passed (not findings)

- **The middle dot.** The designer's note that Anek's U+00B7 has no advance width is right in effect, and this is the
  cause: the font's GDEF table puts the dot (gid 1156) in the mark class (3). HarfBuzz-based engines therefore set it
  to zero width, although the static files give it an advance of 0.185–0.211 em (Regular 370, Medium 387, SemiBold 423
  per 2000). This happens with any copy of the font, so the `.dot{margin-right:.18em}` span is the right repair in the
  HTML, and the character stays the slate's. The designer's Canva note (add a space after each dot by hand) is right
  for the importer, because Canva shapes text the same way. Rendered, both dots sit evenly between their words.
- The stacked date units reach Canva and the film with their line breaks: the tools read `innerText`, not
  `textContent`.

## For the art director (outside this design's brief)

- **Kabir's line has no gloss or attribution.** Most of the D’Souza family's guests in Mangaluru will not read
  Devanagari. When the couple's WhatsApp message is written, it can carry the line in English: "Whoever reads the two
  and a half letters of love is wise." — Kabir. It does not belong on the card: the slate fixes the rows, and the
  wedding card has no room above the discs.
- **The hashtag** #ShrutiWedsMelvin lives only in the slate. If the couple want it, the WhatsApp message is its home.
- **Which family gets which ink and which disc size** is the families' choice (slate risk 2). The template should
  offer the swap, so that a family that reads the smaller disc as the lesser family can reverse it.
- **A Konkani counterpart to शुभ विवाह** for the D’Souza side (slate risk 6) would need a native writer and the
  Kannada script Mangalorean Catholics use for Konkani. None is set, rightly.
- **The score** (Khamaj on bansuri) reads as light classical, not devotional. That suits both families.
