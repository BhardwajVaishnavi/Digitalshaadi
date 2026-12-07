# D14 Kalam & Madder: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). 6 December 2026.
Scope: every word on `wedding.html` (Subhalekha) and `engagement.html` (Nischitartham), the five Telugu runs, the
tradition (Telugu Hindu, coastal Andhra and Hyderabad), and `design.json` (headlines, `concept`, the film block's order
and particles, credits).
Checked against `slate.json` id D14 and `SLATE.md` § D14 (facts and `script_lines` verbatim), PRODUCTION.md ("The words"),
`research/notes/culture-type.md` (§2.2, §3.1, §3.3, §3.7, §3.10, §4.1–4.3, §5.2–5.3, §6.1), `research/notes/copy-deck.json`
(`invocations[11]`, `functions.WEDDING.te`, `functions.ENGAGEMENT.en`, `names.telugu`, `fonts`, `avoid_fonts`,
`date_time`), `research/brief.md` §3 (3.0, 3.3, 3.8, 3.14) and §6.5, `research/notes/calendar-2027.md` (Telugu),
`research/museum/catalog.json` (met:446817), and the slate-level culture review (`slate-review-culture-part1.md`, D14-1
applied: "Subhalekha").

Renders: `wedding.html`, `engagement.html` and `assets/kalam.js` are 00:23:48 and `design.json` 00:17:25; `out/wedding.*`
(00:25:02–00:25:15), `out/engagement.*` (00:25:19–00:25:36), the film's exported layers (00:26:13–00:26:38) and
`films/14-kalam-and-madder/out/contact.png` (00:27:00) are all newer. All times 7 December UTC. I judged the current
renders.

## Verdict

**Ship after the shoulds.** Every fact on both cards is the slate's, character for character. Both weekdays are right,
and both dates are on the Telugu consensus list. All five Telugu runs match the slate's `script_lines` code point for
code point. Each carries `lang="te"` and is set untracked in Ramaraja at line-height 1.65, and they shape correctly at
2–4× in the card renders and in the film's exported text. The English is the slate's own wording: natural, short, and
"at" on both ceremony times. There is no "onwards", no cliché and no exclamation mark. The figures are lining, the small
caps come from a real SC cut, and the italic ampersand is a good one. The Andhra invocation appears once, as the first
line of each card. Nothing figurative appears. The functions carry the community's own names (Subhalekha, Nischitartham,
Jeelakarra Bellam), and the film shows them in the community's order.

There is one should, W1: the groom's honorific on the Nischitartham sits over "with Phanindra" and not over his name.
The craft review found the same thing independently (C5), so fix it once. W2 is a could that applies only if the craft
fixes C1, C3 or C4 are made: it keeps the client-facing `concept` and the credits true.

## Findings

### W1 · should · Nischitartham · the groom's honorific చి॥ above "with Phanindra" (same as craft C5)

- **Where:** `engagement.html`, the first `[data-role="groom"]` element (చి॥, `top:949.2px`), above the line
  "*with* Phanindra". In the render its box is x 518–563 (`out/engagement.qa.json`).
- **Problem:** చి॥ is centred on the card's axis (x 540), which is the centre of the whole line "with Phanindra". The
  name "Phanindra" spans x 404–900, centred at about x 652, so the honorific hangs over the "Ph" and not over the name.
  Read top to bottom, the stack runs "చి॥ల॥సౌ॥ / Bhavya / చి॥ / with Phanindra", that is "Chi. with Phanindra". The
  honorific belongs to the name (చి॥ = Chiranjeevi, culture-type §3.1), and the slate says the honorifics are "each set
  above its name". The bride's చి॥ల॥సౌ॥ is centred on "Bhavya", so the two honorifics also relate to their names
  differently.
- **Fix:** centre చి॥ over "Phanindra", using the widths `Kalam.pair` already measures. In `engagement.html`, replace
  the `K.pair(...)` entry in `window.ready` with:
  ```js
  K.pair(document.querySelector('[data-role="connector"]'), document.querySelectorAll('[data-role="groom"]')[1])
    .then(({ x0, wc, sp, wn }) => {
      const chi = document.querySelectorAll('[data-role="groom"]')[0];   // చి॥
      chi.style.right = 'auto';
      chi.style.left = (x0 + wc + sp).toFixed(1) + 'px';                 // the left edge of "Phanindra"
      chi.style.width = wn.toFixed(1) + 'px';                            // .tx's text-align:center centres it on the name
    }),
  ```
  Keep its `top` (949.2 px), its size (44 px), `lang="te"` and its data-group 3. The stack then reads
  "with + చి॥ Phanindra". Check after the render: in a 1:1 crop, the ink centre of చి॥ is within 3 px of the ink centre
  of "Phanindra" (about x 652). Re-run `--contact-only` so the film's exported `T5-groom.png` moves with it.

### W2 · could · design.json (not a card) · `concept` and the mound credit, only if craft C1, C3 or C4 is applied

- **Where:** `design.json` → `concept`, and `credits[1].crop`. `tools/make-gallery.cjs` shows both to the client
  (`meta.concept`, `meta.credits`).
- **Problem:** the concept describes the card as built today. Three craft fixes would make parts of it untrue: C4
  (a wobble of about ±1.2 px), C3 (crossed corners instead of loops) and C1 (the mound at the wedding card's foot).
- **Fix:** apply only the parts whose craft fix is made.
  - If C4 is made: "the pen lines wobble half a pixel," → "the pen lines wobble as a steady hand does,".
  - If C3 is made: "and loop once at every corner as the pen turned;" → "and cross at every corner, where the pen
    lifted and came down again;".
  - If C1 is made: "The wedding card hangs the palampore's flowering crown at its head over a madder panel; the
    Nischitartham card turns it over, the mound and trunk at its foot under an indigo panel." → "The wedding card shows
    the whole tree, the flowering crown at its head and the mound at its foot, with a madder panel between; the
    Nischitartham card keeps only the mound and trunk, at its foot under an indigo panel."
  - Also for C1, end `credits[1].crop` with "Nischitartham card, the mound and trunk; wedding card, the same file at its
    foot, shown at 840 × H", where H is the visible height the finisher sets.

No must.

## What I checked, and passed

### Facts, line by line

| Card | Role | Slate | On the card | Result |
|---|---|---|---|---|
| Wedding | invocation | శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు | same | identical, 30 code points |
| Wedding | title | శుభలేఖ | same | identical, 6 code points |
| Wedding | hosts | Sri Kandukuri Ramesh Babu & Smt. Padmavathi | "Sri Kandukuri Ramesh Babu & / Smt. Padmavathi" | verbatim, with the slate's own break |
| Wedding | invite | "request the honour of your presence / at the wedding of their daughter" | same | verbatim |
| Wedding | bride / connector / groom | "Bhavya" over "with Phanindra" | same, "with" in IM Fell italic | verbatim |
| Wedding | parents | son of Sri Vemuri Venkata Rao & Smt. Sujatha | "son of Sri Vemuri Venkata Rao & / Smt. Sujatha" | verbatim |
| Wedding | date | Wednesday, 10 March 2027 | same | verbatim |
| Wedding | time | Jeelakarra Bellam at 10.32 am | same, the rite's name in IM Fell French Canon SC | verbatim |
| Wedding | venue | "Sri Satya Convention, Vijayawada" on one line (event notes) | same | verbatim; Gunadala and lunch are left to the WhatsApp message, as the slate says |
| Nischitartham | invocation | శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు | same | identical |
| Nischitartham | hosts | as on the wedding card | same | verbatim |
| Nischitartham | invite | "invite you to the Nischitartham of" | same, "Nischitartham" in SC | verbatim |
| Nischitartham | bride honorific / bride | చి॥ల॥సౌ॥ over "Bhavya" | same | identical, 8 code points |
| Nischitartham | groom honorific / connector / groom | చి॥ over "with Phanindra" | same (placement: W1) | identical, 3 code points |
| Nischitartham | date | Wednesday, 10 February 2027 | same | verbatim |
| Nischitartham | time | At 7 pm · Dinner to follow | same (U+00B7) | verbatim |
| Nischitartham | venue / address | Krishnaveni Function Hall / Benz Circle, Vijayawada | same | the slate's venue and address fields, so the card carries its city |

- Nothing is invented. The hashtag #BhavyaWedsPhanindra (20 characters, CamelCase, no year) is on neither card, which
  is allowed: the handbook makes it one optional line.
- Line counts: wedding 13 (the slate's "thirteen lines with the names stacked"), Nischitartham 12. The longest line is
  "request the honour of your presence" at 35 characters, verbatim from the slate. Every other line is 32 or fewer.

### Weekdays and dates

- Computed with Node `Intl` (en-IN and te-IN): 2027-03-10 is a Wednesday (బుధవారం), and 2027-02-10 is a Wednesday.
- `calendar-2027.md` (Telugu): both dates are on the consensus list. 10 March falls in Phalguna, inside Eenadu's Phalguna
  window (10 March to 2 April). 10 February falls after Pushya masam (8 January to 6 February). The slate-level culture
  review found 10.32 am clear of Rahu kalam, Yamagandam and the Wednesday durmuhurtham.

### The Telugu runs

| Card | Role | Code points | lang | Face | Line-height | Tracking |
|---|---|---|---|---|---|---|
| both | invocation | 0c36 0c4d 0c30 0c40 0c30 0c38 0c4d 0c24 0c41 0020 0c36 0c41 0c2d 0c2e 0c38 0c4d 0c24 0c41 0020 0c05 0c35 0c3f 0c18 0c4d 0c28 0c2e 0c38 0c4d 0c24 0c41 | te | Ramaraja 44 px | 1.65 | 0 |
| wedding | title | 0c36 0c41 0c2d 0c32 0c47 0c16 | te | Ramaraja 88 px | 1.65 | 0 |
| Nischitartham | bride | 0c1a 0c3f 0965 0c32 0965 0c38 0c4c 0965 | te | Ramaraja 44 px | 1.65 | 0 |
| Nischitartham | groom | 0c1a 0c3f 0965 | te | Ramaraja 44 px | 1.65 | 0 |

- All the runs are NFC and identical to the slate's lines. Nothing else on either card is non-Latin.
- Coverage: Ramaraja's own file maps every code point used, including ॥ U+0965, ◌ U+25CC and ZWJ/ZWNJ (I read its cmap).
  Google's `telugu` subset for Ramaraja covers U+0964–0965 and U+0C00–0C7F, so no danda falls back to another face.
  Ramaraja is not on the research's no-danda or no-dotted-circle lists.
- Shaping, in zoomed crops of the renders:
  - శ్రీ takes its ra-vattu below and the dheergam above.
  - All three స్తు take the ta-vattu and the u-matra.
  - ఘ్న in అవిఘ్నమస్తు takes the na-vattu, with no visible virama.
  - In శుభలేఖ, ల carries the e-matra.
  - సౌ carries the au-matra.
  - All four dandas are drawn in Ramaraja's own design.
  - There is no dotted circle, no fallback glyph, no colon and no pipe.
  - The film's exported text images (`cards/wedding/T0`, `T1`; `cards/engagement/T3`, `T5`) shape the same.
- At phone width (`*.phone.png`) the invocation and both honorifics stay legible.

### The English

- **Order.** Wedding: invocation → శుభలేఖ → hosts → invitation → names → parents → date → time → venue and city.
  Nischitartham: invocation → hosts → invitation with the function's name → honorific and name, twice → date →
  time and meal → venue → locality and city. Both follow the handbook and brief §3.0, §3.3 and §3.8.
- **Tone.** These are the slate's own lines. Nothing from culture-type §3.10, no exclamation mark, and nothing reads as
  translated. "request the honour of your presence" goes with the religious ceremony, and "invite you to" is the deck's
  engagement wording.
- **"at" and "onwards".** "Jeelakarra Bellam at 10.32 am" and "At 7 pm" are ceremony times, and "onwards" appears
  nowhere. "10.32" is written with the South Indian full stop, as the slate and copy-deck `date_time` write it.
- **Punctuation.**
  - There are no apostrophes or quotes on the cards, so there are no straight quotes.
  - There are no ranges, so no en dash is needed.
  - The middle dot is U+00B7.
  - The ampersands are Sorts Mill Goudy italic.
- **Figures.** Sorts Mill Goudy with `lining-nums` (its `lnum` is in the file). At 150 %, 10, 2027, 10.32 and 7 are all
  lining. The 7's small descent belongs to the face, as the slate notes.
- **Small caps.** IM Fell French Canon SC, typed in mixed case ("Jeelakarra Bellam", "Nischitartham"), at 40 px.
  `font-variant-caps` appears in neither file.
- **Honorifics.** One system throughout, Sri and Smt.:
  - The fathers are named family name first, as in `names.telugu`.
  - The mothers are named by first name, as Telugu cards print them.
  - The couple takes చి॥ల॥సౌ॥ and చి॥ on the Nischitartham.

### The tradition

- **Invocation.** It is the Andhra one (culture-type §2.2; copy-deck `invocations[11]`, status verified). It appears
  once, as the first line of each card. On the wedding card the palampore crown above it is art, not text.
- **Card words.** శుభలేఖ is the card's own name (copy-deck `WEDDING.te`). The muhurtham is given to the minute at the
  Jeelakarra Bellam (culture-type §3.7, brief §3.8). The function names are the community's own: Subhalekha,
  Nischitartham, Jeelakarra Bellam (brief §3.14).
- **No deity, person or face.** I looked at both palampore assets at full size. They hold branches, blossoms, the
  trunk and the rock mound: no figure, no bird and no animal.
- **Colour** (culture-type §5.2):
  - Madder red, cream and ochre are auspicious.
  - The indigo panel is a kalamkari dye. It is on the evening Nischitartham, where brief §3.3 allows dark tones.
  - Iron black appears only as the pen line, never as a dominant field.
  - No symbol on either card would be read wrongly.
- **Craft and region.** Kalamkari is the painted cotton of the Coromandel coast, the craft of coastal Andhra, so it is a
  natural fit for a Vijayawada family.

### design.json and the film

- **Headlines.** "Subhalekha" and "Nischitartham" are the slate's own, after D14-1.
- **Film block.** It is the slate's: hamsadhwani-veena in G (a Carnatic raga on a South Indian instrument, right for
  a Telugu wedding), seed 103, fade, `particles` "none" on all four scenes, parallax 0, vignette 0, shimmer 0,
  text_blur 4, grain 0.025.
- **Order.** There is no `order` field, so the film runs open → Nischitartham → wedding → close. That is the
  community's own order (10 February, then 10 March), and the contact sheet confirms it: the Nischitartham runs
  10–20 s and the wedding 21–30 s. Frame 0 is the wedding card with the names and the date.
- **Particles.** "none" is right for a cloth that stays still. Nothing in the engine's set is what a Telugu family
  showers, which is rice: akshintalu and talambralu.
- **Credits.** There are two entries, one per asset. Each gives The Metropolitan Museum of Art, id 446817, accession
  15.101, "Bed Cover (Palampore)", early 18th century, Chennai (Madras), `isPublicDomain` true, the URL and the credit
  line, all matching `catalog.json`. The crops are described as built. Both lie inside the slate's windows, and the
  designer reported the change (D14-design.md §4.3).
- **Roles.** The duplicated roles on the Nischitartham (two `bride`, two `groom`) follow the slate's `script_lines`.
  The engine treats both as name lines, and the site-pack tool does not read roles, so nothing breaks.

## For the art director (not findings; no action for the finisher)

1. **The Subhalekha has no honorifics; the Nischitartham does.** Telugu wedding cards nearly always print చి॥ల॥సౌ॥
   before the bride's name and చి॥ before the groom's (copy-deck `WEDDING.te`, lines 3–4). Here the lighter companion
   carries them and the formal card does not. The slate gives no wedding script lines for them, so the designer was
   right to leave them off. The wedding card is also at 13 lines, with the date's ink near y 1287 against the y 1300
   limit. If they are wanted in a later slate revision:
   - add two `script_lines`: wedding, bride, చి॥ల॥సౌ॥; wedding, groom, చి॥;
   - set them above the names as on the Nischitartham;
   - pay for the space with a shorter crown, which the slate already allows.
2. **The Nischitartham never names the groom's family.** It gives no surname and no parents for him, although Telugu
   engagement cards usually do ("Chi. Phanindra, son of …"). The slate's lighter companion leaves this out on purpose.
   Adding "son of Sri Vemuri Venkata Rao & / Smt. Sujatha" (slate facts) would take the card to 14 lines.
3. **The engine's ink wipe also falls on శుభలేఖ and the honorifics.** The designer flagged this for the central team.
   It is a soft left-to-right wipe of each whole word, in the script's own direction. Brief §6.5 rule 2 allows a reveal
   "by line or word, never by letter", so I agree with the craft review's A25 judgment: no action.

## Cross-check with the craft review (read after my own findings were written down)

- **C5** is W1. Fix it once; the two fixes are the same.
- **C1** (the mound at the wedding card's foot): no cultural objection. The mound crop is clean, and the whole tree is
  how a palampore is composed. The words that follow from it are in W2.
- **C3** (crossed corners) and **C4** (a stronger wobble): no cultural objection. The concept text that follows from
  them is in W2.
- **C7** ("with" at 88 px): no cultural objection. "with" is the connector, not part of a name, and Indian cards often
  set it smaller than the names.
- **C2, C6, C8, C9, C10, C11:** no effect on the words or the tradition. If C11's Canva fallback is used, the Telugu
  stays in Ramaraja.

Scratch crops for this review are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D14/`
(`telugu-zoom.png`, `avighna-zoom.png`, `latin-zoom.png`, `eng-names.png`, `phone-text.png`, `film-telugu.png`,
`crops.jpg`, and the code-point check `cp-check.cjs`).
