# S03 Lal Mejhe: culture-and-words review

Reviewer: culture and words (independent: I did not make this design, and I did not read the craft review). 6 December
2026 (the file times below are 7 December UTC).

Scope: every word on the five cards, `wedding.html` (শুভ বিবাহ, the Biye), `haldi.html` (গায়ে হলুদ), `mehendi.html`
(Mehendi), `sangeet.html` (Sangeet Sondhya) and `reception.html` (বৌভাত); the seven Bengali runs; the tradition (a
Bengali Hindu family in Kolkata: the Basus of Ballygunge and the Ghoshes of Behala); and `design.json` (headlines, the
published concept, the film block's order and particles, credits).

Checked against `slate.json` id S03 and `SLATE.md` § S03 (facts and `script_lines` verbatim), PRODUCTION.md ("The
words", "The cards", "The film"), STUDIO.md (Typography), `research/notes/culture-type.md` (§0, §2 placement, §2.2
Bengal, §2.7 Tagore, §3.1, §3.4–3.7, §3.9, §3.10, §4.1, §4.3, §5.2–5.4, §6.1, §6.4), `research/notes/copy-deck.json`
(`invocations[8]`, `invocations[44]`, `functions.WEDDING.bn`, `functions.HALDI.bn`, `functions.RECEPTION.bn`, the
Bengali sample family, `sensitivities`), `research/brief.md` §3 (3.0, 3.4–3.6, 3.8, 3.9, 3.14),
`research/notes/calendar-2027.md` (Bengal), and the slate-level culture review (`slate-review-culture-part1.md`,
S03-1 to S03-3, applied as `slate-changes.md` records).

Renders: `out/*` (01:36:05–01:36:47) are newer than every card (`wedding.html` 00:25:49, `mehendi.html` 01:12:33,
`haldi.html` 01:26:00, `sangeet.html` and `reception.html` 01:35:49), `assets/lalmejhe.js` (01:22:39) and `design.json`
(01:26:18); `out/check.json` has 0 problems and 0 warnings. The film contact sheet (01:37:47) and the `film.json` it was
made from (01:37:37) are newer than all of them, and `film.json` carries `design.json`'s film block (mandala, particles
none on every scene, the slate's order, parallax 0, vignette 0, grain 0.035, shimmer 0). I judged both as current.

## Verdict

**Ship as it is.** There is no must and no should. There are two coulds: W1, one English line on the Bou Bhaat, and
W2, the concept text in `design.json` that the client gallery prints. The words are right where it matters:

- **Facts.** Every name, honorific, date, time, venue and address is the slate's, character for character. The hosts
  and parents are `people.bride_parents` and `groom_parents` ("Smt. … & Sri …", the slate-level fix S03-1). The wedding
  card's "Kadambini Banquets, Kolkata" on one line, with Southern Avenue left for the message, is the slate's own
  instruction. Nothing is invented: the three notes ("Family and close friends / Wear yellow", "Henna for the bride and
  her friends", "Rabindrasangeet and dance") are the slate's notes, shortened.
- **Weekdays.** I computed all of them myself: Wednesday 10, Thursday 11, Friday 12 and Sunday 14 February 2027 are
  right. 12 February is 28 Magh 1433, on the Bengal consensus list in `calendar-2027.md`. The Bou Bhaat on the 14th
  follows Kalratri on the 13th and falls on 1 Falgun, not in Chaitra.
- **Bengali.** All seven runs match the slate's `script_lines` code point for code point (both NFC: য় as U+09AF U+09BC,
  বৌ with U+09CC, ভো with U+09CB, the visarga U+0983 and the danda U+0964). Each has `lang="bn"`, line-height 1.6 and no
  tracking, and each sits in its slate role. Tiro Bangla sets the four 44 px lines. Galada sets only the three
  headlines, শুভ বিবাহ at 100 px and গায়ে হলুদ and বৌভাত at 130 px. Every line shapes correctly at 3× (Tiro Bangla) and
  1.5× (Galada), and so do the film's exported text layers. There is no fallback, no dotted circle and no colon.
- **English.** The lines are short and natural Indian English. "honour" for the Biye, "pleasure" for the Bou Bhaat; "at"
  for the lagna and the Gaye Holud, "from" for the Mehendi, "onwards" only on the Bou Bhaat feast. There is no cliché and
  no exclamation mark. Every figure is lining (checked at 2×), the middle dot is U+00B7, and the italic is Fraunces's
  true italic with its own ampersand. Nothing needs an apostrophe, quote or dash, and no small caps are used, real or
  faked.
- **Tradition.** ওঁ প্রজাপতয়ে নমঃ appears once, at the head of the wedding card. The functions carry the community's own
  names (শুভ বিবাহ, গায়ে হলুদ, Sangeet Sondhya, বৌভাত with প্রীতিভোজ) and run in this family's order. Every motif
  is Bengali auspicious vocabulary: the prajapati, paddy, betel leaves, the tattwa's fish, the shankha, alta and the
  fish pair. There is no deity, person or face, and no black ground. Red and white is the Bengali bridal pair.
- **design.json and the film.** The headlines are the slate's. The film order is mehendi → sangeet → haldi → wedding
  → reception (10, 11, the morning of 12, the evening of 12, then 14 February). Particles are `none` everywhere, as the
  slate sets. `credits` is empty, and the design uses no museum art (`assets/` holds only `lalmejhe.js`). Frame 0 is the
  wedding poster, with the names, the butterfly and the date.

## Findings

### W1 · could · reception (Bou Bhaat) · the invitation's second line runs 37 characters and never names the Bou Bhaat

- **Where:** `reception.html`, `data-role="invite"` (top 463 px), the second line, "to celebrate the wedding of their
  son".
- **Problem:** At 37 characters it is the longest line in the suite. The handbook sets about 34 characters a line
  (PRODUCTION.md, "The words", Length). It is the designer's line: the slate fixes only "request the pleasure of your
  company". It is also brief §3.9's generic reception wording, so the card's English never names its own function. For
  a guest who cannot read Bengali, the card names the Bou Bhaat only in the Galada headline. The wedding card does the
  opposite: শুভ বিবাহ above, and "at the wedding of their daughter" in the English.
- **Fix:** Replace the second line with **"at the Bou Bhaat of their son"** (29 characters). The element becomes
  `request the pleasure of your company<br>at the Bou Bhaat of their son`. Kolkata families speak of a son's Bou Bhaat
  (ছেলের বৌভাত), so this is their own idiom. It keeps "of their son / Anirban" parallel to the wedding card's "of their
  daughter / Srijita", and it spells the function the way the slate and `design.json` do ("Bou Bhaat"). The line gets
  narrower, so nothing else moves. This is an English Latin line, not new non-Latin text.

### W2 · could · design.json (not a card) · `concept` describes Galada and the butterfly as they were at stage 1

- **Where:** `design.json` → `concept`, the text that `tools/make-gallery.cjs` puts on the client gallery.
- **Problem:** Three passages no longer match the cards.
  - "Galada only for the headline at 100 px": Galada now sets three headlines, শুভ বিবাহ at 100 px and গায়ে হলুদ and
    বৌভাত at 130 px, as the slate specifies.
  - The prajapati "sitting between the names": that is true only on the Biye and the Bou Bhaat. On the Gaye Holud,
    Mehendi and Sangeet Sondhya it sits under the headline.
  - The wing list: the Mehendi's wings now carry an open curl and a henna leaf, and the Sangeet's a small shankha
    (`lalmejhe.js`, the prajapati's fillings).
- **Fix:** Make these three replacements in `concept`, each string as it stands now:
  1. "and the prajapati butterfly that every Bengali wedding card carries, sitting between the names." →
     "and the prajapati butterfly that every Bengali wedding card carries, between the names on the Biye and the Bou
     Bhaat and under the headline on the other three."
  2. "(paddy loops for the Biye, fish and betel leaves for the Gaye Holud, a creeper for the Mehendi, conch spirals for
     the Sangeet Sondhya, a fish pair for the Bou Bhaat)" → "(paddy loops for the Biye, fish and betel leaves for the
     Gaye Holud, a creeper curl and a henna leaf for the Mehendi, a small conch for the Sangeet Sondhya, a fish pair for
     the Bou Bhaat)".
  3. "(Tiro Bangla for text, Galada only for the headline at 100 px)" → "(Tiro Bangla for the Bengali lines, Galada only
     for the three Bengali headlines, never below 100 px)".

## The evidence

### Every line, card by card

Taken from the HTML (every element with a `data-role`); the renders and `out/*.qa.json` agree.

| card | lines | text (role) |
|---|---|---|
| wedding | 12 | ওঁ প্রজাপতয়ে নমঃ (invocation, bn) · শুভ বিবাহ (title, bn) · Smt. Mitali & Sri Prabir Basu (hosts) · request the honour of your presence / at the wedding of their daughter (invite) · Srijita (bride) · [prajapati] (connector) · Anirban (groom) · son of Smt. Sharmila & / Sri Tapas Ghosh (parents) · Friday, 12 February 2027 (date) · Lagna at 8:42 in the evening (time) · Kadambini Banquets, Kolkata (venue) |
| haldi | 8 | গায়ে হলুদ (title, bn) · [prajapati] · Srijita · Friday, 12 February 2027 · At 9 in the morning · Basu Bari (venue) · Ballygunge Place, Kolkata (address) · Family and close friends / Wear yellow (note) |
| mehendi | 7 | Mehendi (title) · [prajapati] · Srijita · Wednesday, 10 February 2027 · From 4 in the afternoon · Basu Bari · Ballygunge Place, Kolkata · Henna for the bride and her friends (note) |
| sangeet | 9 | Sangeet / Sondhya (title) · তুমি রবে নীরবে হৃদয়ে মম (subtitle, bn) · [prajapati] · Srijita · Thursday, 11 February 2027 · 7 in the evening · Dinner to follow · Basu Bari, the roof · Ballygunge Place, Kolkata · Rabindrasangeet and dance (note) |
| reception | 12 | বৌভাত (title, bn) · Smt. Sharmila & Sri Tapas Ghosh (hosts) · request the pleasure of your company / to celebrate the wedding of their son (invite) · Anirban (groom) · [prajapati] · Srijita (bride) · প্রীতিভোজ (subtitle, bn) · Sunday, 14 February 2027 · 7:30 in the evening onwards · Sudhamoyee Smriti Bhavan · Behala, Kolkata · পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়। (note, bn) |

- The order of every card is the slate's: the wedding's twelve lines, the poster order on the three poster cards, and
  the Bou Bhaat's sequence of বৌভাত, hosts, invitation, names, প্রীতিভোজ, details and the courtesy line last.
- The longest Latin lines run 37 characters (W1) and 36 ("request the pleasure of your company", the slate's
  phrase). Three run 35: the wedding invitation's first line (the slate's), the Sangeet time line (the slate's) and the
  Mehendi note.

### Bengali, code point by code point (slate = card)

| card · role | text | code points | face, size, line-height |
|---|---|---|---|
| wedding · invocation | ওঁ প্রজাপতয়ে নমঃ | 0993 0981 · 09AA 09CD 09B0 099C 09BE 09AA 09A4 09AF 09BC 09C7 · 09A8 09AE 0983 | Tiro Bangla 44, 1.6 |
| wedding · title | শুভ বিবাহ | 09B6 09C1 09AD · 09AC 09BF 09AC 09BE 09B9 | Galada 100, 1.6 |
| haldi · title | গায়ে হলুদ | 0997 09BE 09AF 09BC 09C7 · 09B9 09B2 09C1 09A6 | Galada 130, 1.6 |
| sangeet · subtitle | তুমি রবে নীরবে হৃদয়ে মম | 09A4 09C1 09AE 09BF · 09B0 09AC 09C7 · 09A8 09C0 09B0 09AC 09C7 · 09B9 09C3 09A6 09AF 09BC 09C7 · 09AE 09AE | Tiro Bangla 44, 1.6 |
| reception · title | বৌভাত | 09AC 09CC 09AD 09BE 09A4 | Galada 130, 1.6 |
| reception · subtitle | প্রীতিভোজ | 09AA 09CD 09B0 09C0 09A4 09BF 09AD 09CB 099C | Tiro Bangla 44, 1.6 |
| reception · note | পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়। | 09AA 09A4 09CD 09B0 · 09A6 09CD 09AC 09BE 09B0 09BE · 09A8 09BF 09AE 09A8 09CD 09A4 09CD 09B0 09A3 09C7 09B0 · 09A4 09CD 09B0 09C1 099F 09BF · 09AE 09BE 09B0 09CD 099C 09A8 09C0 09AF 09BC 0964 | Tiro Bangla 44, 1.6 |

- Each run has `lang="bn"`. The cards hold no other non-Latin text. The QA reports each run as loaded, untracked and
  tagged. The slate's own spellings are standard Bengali (নিমন্ত্রণের, মার্জনীয়, প্রজাপতয়ে, হৃদয়ে).
- **Shaping, checked in crops of the renders.**
  - ওঁ: candrabindu on ও. প্র and প্রী: the ra-phala. য়ে: the e-kar before য়, with its nukta. নমঃ: a true visarga.
  - তু and টি. হৃ: the ri-kar under হ. ভো: the o-kar split round ভ.
  - দ্বা: the ba-phala. ন্ত্র: stacked. ত্রু: its own form. র্জ: the reph. The danda is U+0964.
  - The Galada headlines: শু's u-kar; বি's i-kar loop arched over ব (checked again at full height); গায়ে's nukta;
    লু; and বৌ with its au-kar split round ব.
- The film's exported text layers (`films/03-lal-mejhe/cards/*/T*.png`) show the same shapes in the same faces.

### Times and dates

- Times are the slate's own words: "Lagna at 8:42 in the evening" (a ceremony, "at"); "At 9 in the morning" (the
  ritual); "From 4 in the afternoon"; "7 in the evening · Dinner to follow"; "7:30 in the evening onwards" (the feast).
- Dates are written as the slate writes them. All of them render with lining figures, including the "11" of
  "Thursday, 11 February 2027", which reads as 11 and not II.

### The tradition

- **Invocation.** ওঁ প্রজাপতয়ে নমঃ appears once, top centre of the wedding card, in a Bengali face, as culture-type
  §2.2 gives it. The function cards carry none, because the slate gives it once.
- **Functions.** The community's own names are used, in its order: Gaye Holud on the wedding morning, after the
  groom's (whose turmeric comes from Behala with the tattwa); the Biye that evening; Basi Biye and Kalratri on the 13th,
  off the cards; the Bou Bhaat with প্রীতিভোজ on the 14th, hosted by the Ghosh family. Mehendi and Sangeet Sondhya are
  the borrowed evenings at the bride's home.
- **Motifs.** Each is read correctly by a Bengali family:
  - The prajapati, the blessing of every Bengali wedding card.
  - Paddy (dhaan), for the dhaan-durba blessing.
  - Betel leaves, also used to veil the bride at Shubho Drishti.
  - Red fish in the Gaye Holud's wings: the tattwa's fish.
  - The shankha: blown at dusk, so it fits the Sondhya.
  - The alta line and the fish pair, for the Bou Bhaat where the bride serves rice and fish.
  - No deity, person or face appears anywhere. The fish's eye dab is a fish's, not a figure's.
- **Colours.** Red oxide and rice-paste white are the Bengali bridal pair (culture-type §5.2). The Bou Bhaat's marble
  is a warm #f1eee8 carrying alta red, not a stark white. The Sangeet ground is green-black #1d2b25, not black (S03-3).

### design.json and the film

- **Headlines.** Shubho Bibaho, Gaye Holud, Mehendi, Sangeet Sondhya and Bou Bhaat, as `slate.json` `cards[].headline`
  gives them.
- **Film block.** Identical to the slate's: khamaj-bansuri in G, seed 23, mandala, `order` mehendi, sangeet, haldi,
  wedding, reception, particles `none` on all seven scenes, parallax 0, vignette 0, shimmer 0, grain 0.035, gold
  #f7efe2, paper #8b2a1e. The order is needed, because the Gaye Holud follows the Sangeet in this family's calendar.
- **Credits.** Empty, and correctly so: there is no museum piece.
- **Contact sheet.** The film runs open (0–9 s), Mehendi, Sangeet Sondhya, Gaye Holud, the Biye, the Bou Bhaat, and the
  close (63–72 s). Every scene shows its own card's words and nothing else. No particles fall, and nothing figurative
  appears.

## Considered and not raised

- **The bride's parentage on the Bou Bhaat.** Brief §3.9 orders a reception's names "with 'daughter of' and 'son of'",
  and a Bengali Bou Bhaat card often names the bride's father's family. The slate lists this card's lines without it,
  and the card is already at the handbook's twelve lines; "daughter of Smt. Mitali & / Sri Prabir Basu" would make
  fourteen. This is for the art director, not the finisher. The prajapati between "their son / Anirban" and "Srijita"
  reads as "with", so nothing is misread without it.
- **The hashtag** (#SrijitaWedsAnirban) is on no card. It is optional ("one optional line"). The wedding card is at the
  slate's twelve lines, and each poster card already carries its one note, so the hashtag belongs in the WhatsApp
  message.
- **The poster cards have no host or invitation line.** The slate fixes their poster order (headline, Srijita's name,
  date, time, place, one note), and brief §3.0's poster register needs none. "One invitation sentence per function card,
  no more" is a ceiling.
- **The Gaye Holud names its function only in Bengali script.** culture-type §3.10 advises against English glosses by
  default. "Wear yellow" and the morning hour carry the meaning for a non-Bengali reader.
- **"Lagna at 8:42 in the evening."** This is the slate's fact and the handbook's ceremony "at", and the slate-level
  review kept the time as the family's draft. Common practice, which I have not verified: Bengali panjikas often give a
  lagna as a window opening at a time ("… গতে", after). When the family's panjika is to hand, a native reader should
  confirm whether 8:42 is a moment or a start.
- **Saraswati Puja (Vasant Panchami) on Thursday 11 February,** the Sangeet's evening. The slate-level review settled
  this as no clash, and an evening of song on Saraswati's day is apt.
- **The black-oxide skirting band** (64 px) on every card is the slate's concept. Risk (7)'s black-avoidance concerns
  the ground, and the slate has already applied it to the Sangeet.
- **"Basu Bari, the roof"** is the slate's venue, verbatim, and natural Kolkata English for the chhad.
- **A Bengali date** (28 Magh 1433), which real Bengali cards often add, is not in the slate. It would also break the
  wedding card's twelve lines.
- **Tiro Bangla's danda** sits a little apart from মার্জনীয়. That is the font's spacing: the code points run U+09AF
  U+09BC U+0964, with no space.
- **`wedding.html`'s `<title>`** reads "Lal Mejhe · Wedding", where the other four cards use the community's names. It
  shows only as the browser or PDF title. "Lal Mejhe · Shubho Bibaho" would match, if anyone touches the file.

## Scratch files

Crops are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S03/`:

- `crop-bn44-3x.png`, `crop-galada-1.5x.png` and `crop-wedding-title.png`: Bengali shaping.
- `crop-dates-2x.png`: figures and the middle dot.
- `crop-italics-1.5x.png`: hosts and ampersands.
- `film-bn-layers.png`: the film's Bengali layers.
- `contact-1500.png`: the film contact sheet.
- `cards-text.json`, `extract.cjs` and `cp.cjs`: the text listing, the weekdays and the code points.
