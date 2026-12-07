# S03 Lal Mejhe: culture-and-words review

Reviewer: culture and words. This review is independent: I did not make this design. Written 7 December 2026; the
file times below are UTC.

## Scope and sources

The review covers:

- every word on the five cards: `wedding.html` (শুভ বিবাহ, the Biye), `haldi.html` (গায়ে হলুদ), `mehendi.html` (Mehendi),
  `sangeet.html` (Sangeet Sondhya) and `reception.html` (বৌভাত);
- the seven Bengali runs;
- the tradition, for a Bengali Hindu family in Kolkata: the Basus of Ballygunge and the Ghoshes of Behala;
- `design.json`: the headlines, the published concept, the film block's order and particles, and the credits.

I checked it against these sources:

- `slate.json` id S03 and `SLATE.md` § S03, with facts and `script_lines` verbatim.
- PRODUCTION.md: "The words", "The cards", "The film" and "Review severity".
- STUDIO.md: Typography.
- `research/notes/culture-type.md`:
  - §0;
  - §2, for placement;
  - §2.2, for the Bengali invocation;
  - §2.7, for the Tagore line;
  - §3.1 and §3.4 to §3.10;
  - §4.1 and §4.3;
  - §5.2 to §5.4;
  - §6.1 and §6.4.
- `research/notes/copy-deck.json`: `invocations[8]` (bengali-prajapati), `invocations[44]` (universal-tagore),
  `functions.WEDDING.bn`, `functions.HALDI.bn`, `functions.RECEPTION.bn`, `names.bengali` and `sensitivities`.
- `research/brief.md` §3: 3.0, 3.4 to 3.6, 3.8, 3.9 and 3.14.
- `research/notes/calendar-2027.md`: Bengal.
- The slate-level culture review, `slate-review-culture-part1.md` S03-1 to S03-3, which the slate has applied.

**The renders and film are current.**

- The card renders in `out/*` date from 01:36:05 to 01:36:47. They are newer than all of these:
  - the cards: `wedding.html` 00:25:49, `mehendi.html` 01:12:33, `haldi.html` 01:26:00, and `sangeet.html` and
    `reception.html` 01:35:49;
  - `assets/lalmejhe.js`, 01:22:39;
  - `design.json`, 01:26:18.
- `out/check.json` has 0 problems and 0 warnings.
- The film contact sheet (01:37:47) and the `film.json` it was made from (01:37:37) are newer than all of the above.
- `film.json` carries `design.json`'s film block: mandala, particles `none` on every scene, the slate's order,
  parallax 0, vignette 0, grain 0.035 and shimmer 0.

## Verdict

**Ship as it is.** There is no must and no should. There are two coulds:

- W1, one English line on the Bou Bhaat;
- W2, the concept text in `design.json` that the client gallery prints.

The words are right where it matters.

**Facts.**

- Every name, honorific, date, time, venue and address is the slate's, character for character.
- The hosts and parents are `people.bride_parents` and `groom_parents`, written "Smt. … & Sri …" as the slate-level
  fix S03-1 requires.
- The wedding card puts "Kadambini Banquets, Kolkata" on one line and leaves Southern Avenue for the message. That is
  the slate's own instruction.
- Nothing is invented. The three notes are the slate's notes, shortened: "Family and close friends / Wear yellow",
  "Henna for the bride and her friends" and "Rabindrasangeet and dance".

**Weekdays.** I computed every one myself, and all are right: Wednesday 10, Thursday 11, Friday 12 and Sunday
14 February 2027.

- 12 February is 28 Magh 1433, one of the Bengal dates every panjika agrees on in `calendar-2027.md`.
- The Bou Bhaat on the 14th follows Kalratri on the 13th and falls on 1 Falgun.

**Bengali.**

- All seven runs match the slate's `script_lines` code point for code point. Both sides are NFC: য় is U+09AF U+09BC,
  বৌ uses U+09CC, ভো uses U+09CB, the visarga is U+0983 and the danda is U+0964.
- Each run has `lang="bn"`, line-height 1.6 and no tracking, and sits in its slate role.
- Tiro Bangla sets the four 44 px lines. Galada sets only the three headlines: শুভ বিবাহ at 100 px, and গায়ে হলুদ and
  বৌভাত at 130 px.
- The QA marks every run as font loaded, tagged, untracked and unclipped.
- Every line shapes correctly at 3× for Tiro Bangla and 1.5× for Galada, and so do the film's exported text layers.
- There is no fallback face, no dotted circle and no colon in place of a visarga.

**English.**

- The lines are short and in natural Indian English.
- The register is right (culture-type §3.1): "honour" for the Biye, "pleasure" for the Bou Bhaat.
- The time words are right: "at" for the lagna and the Gaye Holud, "from" for the Mehendi, and "onwards" only for the
  Bou Bhaat feast.
- There is no cliché and no exclamation mark.
- Every figure is lining, checked at 2×. The middle dot is U+00B7. The italic is Fraunces's true italic, with its own
  ampersand.
- Nothing needs an apostrophe, quote or dash. There are no small caps, real or faked.

**Tradition.**

- ওঁ প্রজাপতয়ে নমঃ appears once, at the head of the wedding card.
- The functions carry the community's own names: শুভ বিবাহ, গায়ে হলুদ, Sangeet Sondhya, and বৌভাত with প্রীতিভোজ. They run
  in this family's order.
- Every motif belongs to the Bengali auspicious vocabulary: the prajapati, paddy, betel leaves, the tattwa's fish, the
  shankha, alta and the fish pair.
- There is no deity, person or face. Red and white is the Bengali bridal pair.

**design.json and the film.**

- The headlines are the slate's.
- The film runs Mehendi, Sangeet, Gaye Holud, the wedding and the Bou Bhaat: 10, 11, the morning of 12, the evening of
  12, then 14 February.
- Particles are `none` everywhere, as the slate sets.
- `credits` is empty, which is right: the design uses no museum art, and `assets/` holds only `lalmejhe.js`.
- Frame 0 is the wedding poster: the names, the butterfly and the date.

## Findings

### W1 · could · reception (Bou Bhaat) · the second invitation line runs 37 characters and never names the Bou Bhaat

- **Where:** `reception.html`, `data-role="invite"` (top 463 px), second line: "to celebrate the wedding of their son".
- **Problem:**
  - At 37 characters it is the longest line in the suite. The handbook allows about 34 characters a line
    (PRODUCTION.md, "The words", Length).
  - It is the designer's line. The slate fixes only "request the pleasure of your company".
  - It is culture-type §3.9's generic reception wording ("…at the reception to celebrate the wedding of their son"). As
    a result the card's English never names its own function.
  - A guest who cannot read Bengali sees the Bou Bhaat named only in the Galada headline. The wedding card does both:
    শুভ বিবাহ above, and "at the wedding of their daughter" in the English.
- **Fix:** Replace the second line with **"at the Bou Bhaat of their son"** (29 characters). The element then reads
  `request the pleasure of your company<br>at the Bou Bhaat of their son`.
  - Kolkata families speak of a son's Bou Bhaat (ছেলের বৌভাত), so this is their own idiom.
  - "of their son / Anirban" stays parallel to the wedding card's "of their daughter / Srijita".
  - It spells the function the way the slate and `design.json` do: "Bou Bhaat".
  - The research's own model for the groom's family's feast has the same shape: "request the pleasure of your company
    at the Walima of their son" (culture-type §3.8).
  - The line gets narrower, so nothing else moves. Only English changes; no Bengali text is added.

### W2 · could · design.json (not a card) · `concept` describes the wedding card, not the suite

- **Where:** `design.json` → `concept`. `tools/make-gallery.cjs` prints this text on the client gallery.
- **Problem:** Two passages describe the wedding card alone.
  - "(Tiro Bangla for text, Galada only for the headline at 100 px)": Galada sets three headlines, as the slate
    specifies ("never below 100 px"): শুভ বিবাহ at 100 px, and গায়ে হলুদ and বৌভাত at 130 px.
  - The prajapati is described as "sitting between the names". Only the Biye and the Bou Bhaat carry two names. On the
    Gaye Holud, Mehendi and Sangeet Sondhya, it sits between the headline and Srijita.
- **Fix:** Make these two replacements in `concept`. Each old string is quoted exactly as it stands now.
  1. Replace "and the prajapati butterfly that every Bengali wedding card carries, sitting between the names." with "and
     the prajapati butterfly that every Bengali wedding card carries, between the names on the Biye and the Bou Bhaat
     and under the headline on the other three."
  2. Replace "(Tiro Bangla for text, Galada only for the headline at 100 px)" with "(Tiro Bangla for the Bengali lines,
     Galada only for the three Bengali headlines, never below 100 px)".

## The evidence

### Every line, card by card

These lines come from the HTML: every element with a `data-role`. The renders and `out/*.qa.json` agree with them.

| card | lines | text (role) |
|---|---|---|
| wedding | 12 | ওঁ প্রজাপতয়ে নমঃ (invocation, bn) · শুভ বিবাহ (title, bn) · Smt. Mitali & Sri Prabir Basu (hosts) · request the honour of your presence / at the wedding of their daughter (invite) · Srijita (bride) · [prajapati] (connector) · Anirban (groom) · son of Smt. Sharmila & / Sri Tapas Ghosh (parents) · Friday, 12 February 2027 (date) · Lagna at 8:42 in the evening (time) · Kadambini Banquets, Kolkata (venue) |
| haldi | 8 | গায়ে হলুদ (title, bn) · [prajapati] · Srijita · Friday, 12 February 2027 · At 9 in the morning · Basu Bari (venue) · Ballygunge Place, Kolkata (address) · Family and close friends / Wear yellow (note) |
| mehendi | 7 | Mehendi (title) · [prajapati] · Srijita · Wednesday, 10 February 2027 · From 4 in the afternoon · Basu Bari · Ballygunge Place, Kolkata · Henna for the bride and her friends (note) |
| sangeet | 9 | Sangeet / Sondhya (title) · তুমি রবে নীরবে হৃদয়ে মম (subtitle, bn) · [prajapati] · Srijita · Thursday, 11 February 2027 · 7 in the evening · Dinner to follow · Basu Bari, the roof · Ballygunge Place, Kolkata · Rabindrasangeet and dance (note) |
| reception | 12 | বৌভাত (title, bn) · Smt. Sharmila & Sri Tapas Ghosh (hosts) · request the pleasure of your company / to celebrate the wedding of their son (invite) · Anirban (groom) · [prajapati] · Srijita (bride) · প্রীতিভোজ (subtitle, bn) · Sunday, 14 February 2027 · 7:30 in the evening onwards · Sudhamoyee Smriti Bhavan · Behala, Kolkata · পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়। (note, bn) |

Every card follows the slate's order:

- the wedding card's twelve lines, which the slate quotes;
- the poster order on the three poster cards;
- the Bou Bhaat's sequence: বৌভাত, the hosts, the invitation, the names, প্রীতিভোজ, the details, and the courtesy line
  last.

The longest Latin lines:

- 37 characters: "to celebrate the wedding of their son" (W1).
- 36 characters: "request the pleasure of your company", the slate's phrase.
- 35 characters, three lines:
  - the wedding invitation's first line, which the slate quotes;
  - the Sangeet time line, which is the slate's;
  - the Mehendi note.

### Bengali, code point by code point (the slate and the card are identical)

| card · role | text | code points | face, size, line-height |
|---|---|---|---|
| wedding · invocation | ওঁ প্রজাপতয়ে নমঃ | 0993 0981 · 09AA 09CD 09B0 099C 09BE 09AA 09A4 09AF 09BC 09C7 · 09A8 09AE 0983 | Tiro Bangla 44, 1.6 |
| wedding · title | শুভ বিবাহ | 09B6 09C1 09AD · 09AC 09BF 09AC 09BE 09B9 | Galada 100, 1.6 |
| haldi · title | গায়ে হলুদ | 0997 09BE 09AF 09BC 09C7 · 09B9 09B2 09C1 09A6 | Galada 130, 1.6 |
| sangeet · subtitle | তুমি রবে নীরবে হৃদয়ে মম | 09A4 09C1 09AE 09BF · 09B0 09AC 09C7 · 09A8 09C0 09B0 09AC 09C7 · 09B9 09C3 09A6 09AF 09BC 09C7 · 09AE 09AE | Tiro Bangla 44, 1.6 |
| reception · title | বৌভাত | 09AC 09CC 09AD 09BE 09A4 | Galada 130, 1.6 |
| reception · subtitle | প্রীতিভোজ | 09AA 09CD 09B0 09C0 09A4 09BF 09AD 09CB 099C | Tiro Bangla 44, 1.6 |
| reception · note | পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়। | 09AA 09A4 09CD 09B0 · 09A6 09CD 09AC 09BE 09B0 09BE · 09A8 09BF 09AE 09A8 09CD 09A4 09CD 09B0 09A3 09C7 09B0 · 09A4 09CD 09B0 09C1 099F 09BF · 09AE 09BE 09B0 09CD 099C 09A8 09C0 09AF 09BC 0964 | Tiro Bangla 44, 1.6 |

- Each run has `lang="bn"`. The cards hold no other non-Latin text.
- In `out/*.qa.json`, every run reads `fontLoaded: true`, `tracked: false`, `untagged: false` and `clipped: false`.
- The slate's spellings are standard Bengali: নিমন্ত্রণের, মার্জনীয়, প্রজাপতয়ে, হৃদয়ে.

**Shaping, checked in crops of the renders.**

- ওঁ: the candrabindu sits on ও.
- প্র and প্রী: the ra-phala is correct.
- য়ে: the e-kar comes before য়, with its nukta.
- নমঃ: a true visarga.
- তু, টি and হৃ: the u-kar and i-kar are correct, and the ri-kar sits under হ.
- ভো: the o-kar is split round ভ.
- দ্বা: the ba-phala is correct.
- ন্ত্র: stacked correctly.
- ত্রু: its own ligature form.
- র্জ: the reph is correct.
- The danda is U+0964.
- The Galada headlines:
  - শু: the u-kar is correct.
  - বি: the i-kar loop arches over ব. I checked it again in a crop at full height.
  - গায়ে: the nukta is present.
  - লু: correct.
  - বৌ: the au-kar is split round ব.
- The film's exported text layers (`films/03-lal-mejhe/cards/*/T*.png`) show the same shapes in the same faces.

### Times and dates

- The times are the slate's own words:
  - "Lagna at 8:42 in the evening": a ceremony, so "at".
  - "At 9 in the morning": the ritual.
  - "From 4 in the afternoon".
  - "7 in the evening · Dinner to follow".
  - "7:30 in the evening onwards": the feast.
- The dates are written as the slate writes them.
- Every date renders with lining figures. That includes the "11" of "Thursday, 11 February 2027", which reads as 11,
  not II.

### The tradition

**Invocation.**

- ওঁ প্রজাপতয়ে নমঃ appears once, top centre of the wedding card, in a Bengali face, as culture-type §2.2 gives it.
- The function cards carry none, because the slate gives it once.

**Functions.** The suite uses the community's own names and follows its order.

- **Gaye Holud:** on the wedding morning, after the groom's own. His turmeric comes from Behala with the tattwa.
- **Biye:** that evening.
- **Basi Biye and Kalratri:** on the 13th. They have no cards.
- **Bou Bhaat with প্রীতিভোজ:** on the 14th, hosted by the Ghosh family.
- **Mehendi and Sangeet Sondhya:** the borrowed functions, an afternoon and an evening at the bride's home.

**Motifs.** A Bengali family reads each one correctly.

- The prajapati, the blessing on every Bengali wedding card.
- Paddy (dhaan), for the dhaan-durba blessing.
- Betel leaves. The bride also veils her face with them before Shubho Drishti.
- Red fish in the Gaye Holud's wings: the fish of the tattwa.
- The shankha, which is blown at dusk, so it suits the Sondhya.
- The alta line and the fish pair, the Bengali sign of plenty, for the Bou Bhaat. That is the feast at which the new
  bride first serves rice to her husband's family.
- No deity, person or face appears anywhere. The fish's eye is a single dab, a fish's eye and not a face.

**Colours.**

- Red oxide and rice-paste white are the Bengali bridal pair (culture-type §5.2).
- The Bou Bhaat's marble is a warm #f1eee8 carrying alta red, not a stark white.
- The Sangeet ground is green-black #1d2b25, not black, as S03-3 asked.
- On the Gaye Holud, the details are set in betel-leaf green #1f3a22 as the slate asks, and the headline in red oxide.
  Both colours are auspicious on turmeric yellow.

### design.json and the film

- **Headlines.** Shubho Bibaho, Gaye Holud, Mehendi, Sangeet Sondhya and Bou Bhaat, as `slate.json`
  `cards[].headline` gives them.
- **Film block.** It is identical to the slate's:
  - music: khamaj-bansuri in G, seed 23;
  - transition: mandala;
  - `order`: mehendi, sangeet, haldi, wedding, reception;
  - particles: `none` on all seven scenes;
  - parallax 0, vignette 0, shimmer 0 and grain 0.035;
  - gold #f7efe2 and paper #8b2a1e.

  The order is needed, because in this family's calendar the Gaye Holud follows the Sangeet.
- **Credits.** Empty, and correctly so: there is no museum piece.
- **Contact sheet.** The film runs at 72 bpm, 3.33 s to a bar:

  | Scene | Time |
  |---|---|
  | Open | 0–10 s |
  | Mehendi | 10–20 s |
  | Sangeet Sondhya | 20–30 s |
  | Gaye Holud | 30–40 s |
  | Biye | 40–53.3 s |
  | Bou Bhaat | 53.3–63.3 s |
  | Close | from 63.3 s |

  The music ends at 70 s, and the film at 73 s.
  - Every scene shows its own card's words and nothing else.
  - No particles fall.
  - Nothing figurative appears.

## Considered and not raised

**The bride's parentage on the Bou Bhaat.**

- Brief §3.9 orders a reception's names "with 'daughter of' and 'son of'". A Bengali Bou Bhaat card often names the
  bride's father's family too.
- The slate lists this card's lines without it, and the card is already at the handbook's twelve lines. "daughter of
  Smt. Mitali & / Sri Prabir Basu" would make fourteen.
- This is a question for the art director, not the finisher.
- The prajapati between "their son / Anirban" and "Srijita" reads as "with", so the card is not misread without it.

**The hashtag.**

- #SrijitaWedsAnirban is on no card.
- It is optional: the handbook allows "one optional line".
- The wedding card is at the slate's twelve lines, and each poster card already carries its one note. The hashtag
  belongs in the WhatsApp message.

**The poster cards have no host or invitation line.**

- The slate fixes their poster order: headline, Srijita's name, date, time, place, one note.
- Brief §3.0's poster register needs neither line.
- "One invitation sentence per function card, no more" is a ceiling, not a requirement.

**The Gaye Holud's note runs to two lines** ("Family and close friends / Wear yellow").

- The handbook asks for "one optional line".
- It is the slate's single note, "Family and close friends; wear yellow…". Set on one line it would run 37 characters,
  so it breaks at the semicolon.
- The card has eight lines in all.

**The Gaye Holud names its function only in Bengali script.**

- Culture-type §3.10 advises against English glosses by default.
- "Wear yellow" and the morning hour carry the meaning for a reader who does not know Bengali.

**"Lagna at 8:42 in the evening."**

- This is the slate's fact, with the handbook's "at" for a ceremony. The slate-level review kept the time as the
  family's draft.
- Bengali panjikas often give a lagna as a window that opens at a time ("… গতে", "after"). This is common practice, and
  I have not verified it.
- A native reader should check with the family's panjika whether 8:42 is a moment or a start.

**Saraswati Puja (Vasant Panchami) on Thursday 11 February**, the evening of the Sangeet.

- The slate-level review found no clash.
- An evening of song on Saraswati's day is apt.

**The black-oxide skirting band.**

- The band is #1d1b19 and 64 px tall, on every card, and is part of the slate's concept ("a black skirting band at the
  foot").
- Risk (7)'s advice to avoid black concerns the ground. The slate has already applied it to the Sangeet.

**"Basu Bari, the roof".**

- This is the slate's venue, verbatim.
- It is natural Kolkata English for the chhad.

**A Bengali date.**

- Real Bengali cards often add one (28 Magh 1433).
- It is not in the slate, and it would push the wedding card past twelve lines.

**The concept's wing list** ("a creeper for the Mehendi, conch spirals for the Sangeet Sondhya").

- The wording is loose but fair. `lalmejhe.js` names those fills `creeper` and `conch`.
- The creeper fill draws the creeper's open curl and a henna leaf. The conch fill draws a small shankha that rolls into
  a spiral.

**Tiro Bangla's danda.**

- It sits a little apart from মার্জনীয়.
- That is the font's spacing. The code points run U+09AF U+09BC U+0964, with no space between them.

**The title of `wedding.html`.**

- Its `<title>` reads "Lal Mejhe · Wedding". The other four cards use the community's names.
- It shows only as the browser or PDF title.
- "Lal Mejhe · Shubho Bibaho" would match, if anyone edits the file.

## Scratch files

Crops are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S03/`:

- `crop-bn44-3x.png`, `crop-galada-1.5x.png` and `crop-wedding-title.png`: Bengali shaping.
- `crop-dates-2x.png`: figures and the middle dot.
- `crop-italics-1.5x.png`: hosts and ampersands.
- `film-bn-layers.png`: the film's Bengali layers.
- `contact-1500.png`: the film contact sheet.
- `cards-text.json`, `extract.cjs` and `cp.cjs`: the text listing, the weekdays and the code points.
