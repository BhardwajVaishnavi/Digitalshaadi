# S05 Bidri Inlay: culture-and-words review

Reviewer: culture and words, independent of the designer. Reviewed 7 December 2026 against:
- the slate: S05 in `slate.json` and `SLATE.md`;
- PRODUCTION.md (“The words”, “The cards”, “The film”) and STUDIO.md;
- `research/notes/culture-type.md` §0, §2.5, §3.1, §3.4–3.8, §3.10, §4.1–4.3, §5, §6;
- `research/notes/copy-deck.json`: `invocations[23]`, `functions.NIKAH`, `WALIMA`, `MEHENDI`, `HALDI`, `SANGEET`, `names.muslim_hyderabadi`, `sensitivities`;
- `research/brief.md` §3.0, §3.4–3.6, §3.10, §3.11, §3.14 and §6.7.

**Files read.**
- Design: `designs/05-bidri-inlay/wedding.html`, `haldi.html`, `mehendi.html`, `sangeet.html`, `reception.html`, `design.json`, `assets/bidri.css`, `assets/bidri.js` (checked that it adds no text and draws no figure), `out/*.qa.json`, `out/check.json`.
- Film: `films/05-bidri-inlay/film.json`, `beats.json`, and `films/_engine/invite.js` (how each role is revealed, and the arch transition).
- Tools: `tools/render-design.cjs` (how cards are found).
- Notes: the designer’s notes `S05-design.md`, read after my own pass.

**Images looked at.**
- `out/sheet.png` and the film contact sheet.
- Crops in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S05/`:
  - `script-lines-3x.png`: the Bismillah on both formal cards, دعوتِ نکاح, دعوتِ ولیمہ, رسمِ حنا and بوقت آٹھ بجے شب;
  - `rasm-6x.png`: the zer of رسمِ;
  - `latin-2x.png`: dates, times and apostrophes;
  - `phone-script-2x.png`: the script lines on the phone renders;
  - `vine-2x.png`: the cartouche vine;
  - `transitions-3x.png`: the contact frames at 0, 1, 33–35 and 53–55 s.
- The code-point check is `cp-check.cjs` in the same folder.

**The renders are current.**
- `out/` was written 00:49:51–00:50:01. Every source is older: `wedding.html` 00:16:44, `haldi.html`, `mehendi.html` and `sangeet.html` 00:49:02, `reception.html` 00:45:04, `bidri.css` 00:49:10, `bidri.js` 00:22:08, `design.json` 00:41:34.
- The contact sheet (00:50:55, `film.json` 00:50:46) is newer than every source.
- `check.json`: 0 problems, 22 warnings. All 22 are text-box overlaps from Amiri’s and Nastaliq’s content areas, which are the craft reviewer’s lane.

## Verdict

**Ship after the shoulds.**

The words are clean:
- Every fact is the slate’s: the names, both sets of parents with Janab and Mohtarma, five dates, five times, venues and city. All five weekdays are right.
- All six Arabic-script lines are the slate’s, code point by code point. Each is in its own face, with the right `lang` and `dir="rtl"`, the right line-height and no tracking, and is correctly shaped at 1:1 and on the phone.
- The English is natural, short and properly typeset.
- The Bismillah is typed, once, at the top of the two formal cards.
- No art is figurative.
- The function names (Nikah, Manjha, Mehndi, Dholki, Dawat-e-Walima) and the film block are this community’s.

Two findings remain, and neither is a wrong word on a card:
- **W2 (should):** the slate’s no-black alternates for the Nikah and the Walima exist only as a code switch. They have never been rendered and are not offered to anyone.
- **W1 (could):** for one frame at each of three exits, the film’s pointed-arch transition slices the outgoing Bismillah. This is a central engine refinement.

No must findings.

## Findings

### W1 · could · film (open poster, Nikah, Walima) · the arch transition cuts the outgoing Bismillah

**Where:**
- The three pointed-arch transitions out of a frame that shows the Bismillah:
  - open poster → Dholki, about 8.29–8.32 s;
  - Nikah → Walima, about 45.43–45.46 s;
  - Walima → close, about 54.00–54.04 s.
- At 30 fps exactly one frame of each window is drawn:
  - frame 249 (8.300 s), where the apex is at y 184, mid-line, so the arch and its rule run through the middle of the Bismillah;
  - frame 1363 (45.433 s), where the rule grazes the foot of the line;
  - frame 1621 (54.033 s), where the arch’s sides graze the two ends of the line.
- The contact frame at 54.00 s shows the arch’s apex arriving at the foot of the Walima’s Bismillah, about 20 px below it.
- The engine code is `films/_engine/invite.js`: the arch branch of `transition()` (lines 432–463), which `seek()` calls (lines 493–497).

**Problem:**
- During a transition the outgoing card is drawn whole. The next scene is clipped into a growing pointed arch, whose edge is stroked with a double rule: 8 px silver, then 3.5 px ground colour.
- I used the engine’s own formulas: w = 120·19.8^inOutSine(p), apex at the box top, y = 1113.6 − 0.735w, spring 0.62w, transition 0.893 s (Craft.arch puts the pointed apex at the box top).
- Against the Bismillah’s ink (x 402–678, y 149–219), counting the rule’s 4 px half-width, the edge reaches the ink at p ≈ 0.685. The arch contains the whole line at p ≈ 0.719. The check is `arch-frames.cjs` in my scratch folder.
- For those 30 ms (one frame per exit at 30 fps), the arch’s edge is inside the line. At 8.300 s a pointed wedge of the next scene, about 236 px wide at the line’s foot, has cut up into the middle of the Bismillah, and the silver rule is drawn across the letters at about 63% opacity. The rest of the line still stands.
- At speed it simply vanishes with the scene, so this is polish, not a defect anyone sees in playback. But a paused frame that lands there shows the sacred line cut by an arch.
- The incoming Bismillah is not affected: `textPlan` starts it only after its scene begins, so it fades up whole, as the slate asks.
- The slate says the Bismillah “fades up first and whole and is never animated otherwise”. The research says sacred words are never cropped or overlapped by art (culture-type §2 placement rules and §5.3; copy-deck `sensitivities`).

**Fix:** a central film-engine change; nothing in the S05 cards can fix it.
- During a transition, draw the outgoing scene’s `invocation` lines with alpha `max(0, 1 − p / 0.6)`, so the Bismillah has faded out before the arch reaches its ink at p ≈ 0.685.
- For example, pass `p` to `drawCard(ga, sc, t)` in `seek()` and apply it in `drawText` for role `invocation` only.
- Then look at frames 249, 1363 and 1621 at 30 fps (8.300, 45.433 and 54.033 s) and the frames either side.
- The finisher records it in `S05-fixes.md` as reported to the central film team (PRODUCTION.md ground rule 1).

### W2 · should · wedding, reception · the no-black alternates the slate asks for are not delivered

**Where:**
- `assets/bidri.js` defines `BD.PATINA = '#173a2e'`. Its comment and the designer’s handover (S05-design.md §4) give it only as a switch: `BD.card({ …, ground: BD.PATINA })`.
- No page, render, `design.json` entry or handover line for Canva or the site carries it.
- The designer’s scratch API test drew silver wire on the patina, which is the Mehndi’s own setting, not the Nikah or the Walima.

**Problem:**
- The slate’s palette notes say: “For a family that keeps black away from a wedding (many South Asian Muslim families do, Shia families above all), the Nikah and the Walima have a ready variant on the Mehndi’s green patina #173a2e (ink #ece8e0 10.2:1, silver inlay).” Risk (8) asks the designer to “offer” it.
- Both formal cards ship only on gunmetal (#1e1d21 and #26242a). The patina version of either card has never been rendered or looked at, and nothing reaches Canva or the website.
- So a family that will not send a black Nikah card has no alternative in this suite. This is the one cultural risk the slate names for this palette.

**Fix:**
- Add two pages in `designs/05-bidri-inlay/`:
  - `wedding-patina.html`: a copy of `wedding.html` whose only change is `window.ready = BD.card({ fn: 'wedding', ground: BD.PATINA });`, with the `<title>` “Bidri Inlay · Nikah (patina)”;
  - `reception-patina.html`: a copy of `reception.html` changed the same way (`fn: 'reception'`), with the `<title>` “Bidri Inlay · Dawat-e-Walima (patina)”.
- Every word stays exactly as on the two cards.
- Keep them out of `design.json` `cards`: the renderer allows only one card per function, and make-film takes its cards from there. An extra `.html` is not a stray file.
- Render each one on its own:
  - `node design/invitations-2026/tools/render-card.cjs design/invitations-2026/designs/05-bidri-inlay/wedding-patina.html --out design/invitations-2026/designs/05-bidri-inlay/out`;
  - the same for `reception-patina.html`.
- Look at the incised channels, the silver wire and the Walima’s silver sheet on #173a2e.
- Confirm 0 problems, the ink at about 10:1 (slate: 10.2:1) and the silver names and Urdu at 4.5:1 or more in the QA.
- List both pages in the S05 notes handover as the no-black alternates for the Canva import (and in `canva.json` when it is imported).

## The record: every line, checked

The text is read from the HTML (every element with a `data-role`) and cross-checked with `out/<card>.qa.json`. Weekdays are computed twice: from `Date.UTC`, and by counting days from Friday, 1 January 2027.

### Nikah (`wedding.html`): 13 lines, as the slate plans

| # | role (group) | on the card | against the slate |
|---|---|---|---|
| 1 | invocation (1) | بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ | `script_lines[0]`, 39 code points identical |
| 2 | subtitle (2) | دعوتِ نکاح | `script_lines[1]`, 10 code points identical |
| 3–4 | hosts (2) | Janab Syed Mujtaba Hussaini & / Mohtarma Shabana Hussaini | `people.bride_parents`, the slate’s own break |
| 5–6 | invite (2) | request the honour of your presence / at the Nikah of their daughter | slate concept, verbatim (“honour of your presence”: the ceremony register) |
| 7 | names (3) | Areeba *with* Adnan | slate concept; the bride’s family lists their daughter first |
| 8–9 | parents (3) | son of Janab Syed Iqbal Quadri & / Mohtarma Farhana Quadri | `people.groom_parents`, verbatim |
| 10–11 | date (4) | Insha’Allah / **Saturday, 18 December 2027** | `date_line`; 18 Dec 2027 is a Saturday; “Insha’Allah” on its own line directly above the date (slate note, brief §3.10) |
| 12 | time (4) | Nikah after Asr prayers, 4:30 pm | `time_line`, verbatim; a prayer-relative ceremony time (PRODUCTION.md’s own example) |
| 13 | venue (4) | Gulshan-e-Deccan Hall, Hyderabad | venue and city on one line, as the slate’s note instructs; Tolichowki goes in the WhatsApp message |

### Manjha (`haldi.html`): 9 lines

| # | role (group) | on the card | against the slate |
|---|---|---|---|
| 1 | invite (2) | *Please join us for the* | the card’s one invitation sentence (designer’s words) |
| 2 | title (3) | MANJHA | headline “Manjha”, typed in capitals |
| 3 | invite (3) | *of our daughter* | the bride’s family’s voice; “The Hussaini residence” names the hosts |
| 4 | bride (3) | Areeba | `people.bride.first` |
| 5 | date (4) | **Wednesday, 15 December 2027** | `date_line`; a Wednesday |
| 6 | time (4) | After Maghrib prayers, 6:30 pm | `time_line`, verbatim |
| 7–8 | venue, address (4) | The Hussaini residence / Banjara Hills, Hyderabad | `venue`, `address`, verbatim |
| 9 | note (4) | *Ladies and family* | the slate’s note, verbatim |

### Mehndi (`mehendi.html`): 10 lines

| # | role (group) | on the card | against the slate |
|---|---|---|---|
| 1 | invite (2) | *Please join us for the* | |
| 2 | title (3) | MEHNDI | headline “Mehndi”, the Muslim spelling (brief §3.5) |
| 3 | subtitle (3) | رسمِ حنا | `script_lines[2]`, 8 code points identical; under the title, as the slate says |
| 4–5 | invite, bride (3) | *of our daughter* / Areeba | |
| 6 | date (4) | **Thursday, 16 December 2027** | a Thursday |
| 7 | time (4) | After Isha prayers, 8:30 pm | verbatim |
| 8–9 | venue, address (4) | The Hussaini residence / Banjara Hills, Hyderabad | verbatim |
| 10 | note (4) | *A ladies’ evening in the courtyard* | the slate’s “In the courtyard; the ladies’ evening”, recast as one line with the same content (34 characters, U+2019) |

### Dholki (`sangeet.html`): 9 lines

| # | role (group) | on the card | against the slate |
|---|---|---|---|
| 1 | invite (2) | *Please join us at a* | (“a Dholki for our daughter”: a party held for her, where the Manjha and the Mehndi are rites “of” her; natural) |
| 2 | title (3) | DHOLKI | headline “Dholki” |
| 3–4 | invite, bride (3) | *for our daughter* / Areeba | |
| 5 | date (4) | **Tuesday, 14 December 2027** | a Tuesday |
| 6 | time (4) | From 8 at night | verbatim (“from”, not “onwards”; a party) |
| 7–8 | venue, address (4) | The Hussaini residence / Banjara Hills, Hyderabad | verbatim |
| 9 | note (4) | *Dholak songs, dinner to follow* | the slate’s “Dholak songs; dinner”, recast; nothing invented |

### Dawat-e-Walima (`reception.html`): 12 lines

| # | role (group) | on the card | against the slate |
|---|---|---|---|
| 1 | invocation (1) | بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ | `script_lines[3]`, 39 code points identical |
| 2 | subtitle (2) | دعوتِ ولیمہ | `script_lines[4]`, 11 code points identical |
| 3–4 | hosts (2) | Janab Syed Iqbal Quadri & / Mohtarma Farhana Quadri | `people.groom_parents`: the Quadri family’s voice, as the slate asks |
| 5–6 | invite (2) | request the pleasure of your company / at the Walima of their son | slate concept, verbatim (the social register for a meal) |
| 7 | names (3) | Adnan *with* Areeba | the groom’s family lists their son first (brief §3.0) |
| 8–9 | date (4) | Insha’Allah / **Sunday, 19 December 2027** | a Sunday; the date’s line box ends at y 1253.5, above 1300, so the slate’s condition for “Insha’Allah” holds |
| 10 | time (4) | From 8 at night | verbatim |
| 11 | time (4) | بوقت آٹھ بجے شب | `script_lines[5]`, 15 code points identical; under its Latin twin, as the slate says |
| 12 | venue (4) | Zafraan Gardens, Hyderabad | venue and city on one line, matching the Nikah; Shaikpet goes in the WhatsApp message (designer’s documented choice) |

Nothing is invented, and nothing the cards need is missing. No hashtag is printed: the slate’s line plans leave it off all five cards, and PRODUCTION.md makes it optional.

## The Arabic-script lines

- **Code points.** All six are identical to `script_lines` (`cp-check.cjs` prints both sequences). Every slate line is present on its card and nowhere else.
- **Urdu letters.** The Urdu uses ک U+06A9, ی U+06CC, ہ U+06C1, ے U+06D2 and ھ U+06BE, with no Arabic ك ي ه. The Bismillah keeps the Arabic code points (ي U+064A), with U+0652 sukun, U+0670 dagger alef and U+0671 alef wasla (culture-type §2.5).
- **`lang` and `dir`.** The Bismillah has `lang="ar"` and the Urdu lines `lang="ur"`, each with `dir="rtl"`; the QA reports no untagged or LTR Arabic.
- **Faces and size.** The Bismillah is in Amiri 400 at 40 px, line-height 2.0, in the ink. The Urdu is in Noto Nastaliq Urdu 400 at 52 px, line-height 2.2: silver for the headings, ink for the Walima’s Urdu time. All fonts are loaded per the QA.
- **No tracking, italic or bold.** None is applied to any Arabic-script line. `.tx`, `.ar` and `.ur` set no letter-spacing, and the QA reports `tracked: false`.
- **The Bismillah’s shaping, at 3×.** It is Amiri’s, with every mark in place: kasra under the ب, sukun over the س, shadda with dagger alef over the lam of ٱللَّٰهِ, fatha with dagger alef on the meem of ٱلرَّحْمَٰنِ, and three alef waslas. There is no dotted circle and no fallback glyph. Both cards render identically.
- **The Nastaliq lines, at 3×.** They are joined and sloped as Nastaliq should be. The zer is under the ت of دعوتِ on both headings and under the م of رسمِ (6×: a separate stroke clear of the meem’s tail). The ٹ carries its small ط, and the do-chashmi ھ and the bari ye of بجے sweep clear. Nothing is clipped or collides.
- **On the phone.** All four lines checked in the phone crops (the Bismillah, دعوتِ نکاح, رسمِ حنا, بوقت آٹھ بجے شب) are legible at 390 px wide, the Bismillah’s harakat included.

## Words and typography

- **Order.** Each card follows PRODUCTION.md and brief §3.10 and §3.11.
  - Formal cards: invocation → Urdu heading → hosts → invitation → names → parents (Nikah) → Insha’Allah and the date → prayer-relative time → venue.
  - Poster cards: invitation → title → Urdu (Mehndi) → name → date → time → residence → locality → note.
- **Tone and length.**
  - Each card has one invitation sentence. There are no exclamation marks, no clichés and nothing that reads as translated.
  - “Janab … & Mohtarma …” is the only honorific system on each card.
  - The lines the designer wrote are 34 characters or fewer. The two longest lines are the slate’s own: “request the pleasure of your company” (36) and “request the honour of your presence” (35).
- **Ceremony and party times.** The ceremony time is tied to its prayer, with “after”, in the slate’s and the handbook’s own phrasing. The party and the meal take “From 8 at night”. “Onwards” appears nowhere.
- **Punctuation.** Curly apostrophes (U+2019) in both “Insha’Allah” and in “ladies’”. There are no straight quotes. The hyphens in “Gulshan-e-Deccan” are the name’s own izafat hyphens. There are no ranges, so no en dash is needed.
- **Figures.** Lining figures in every date and time: `.tx` sets `font-variant-numeric: lining-nums` in Amiri, and the 2× crop confirms it. Marcellus never sets a figure.
- **Real styles.** Real italics (Amiri italic 400) and real bold (Amiri 700) are requested from Google Fonts, so nothing is faked.
- **Small caps and tracking.**
  - No small caps and no `font-variant-caps` anywhere, so no SC cut is needed, as the slate says.
  - Tracking is only on the Latin poster titles (`.cap`, .1em, under the .16em Canva ceiling). The `.label` class is defined but unused.

## The tradition (Deccani and Hyderabadi Muslim)

- **The Bismillah** is typed text in Amiri. It appears once, at the top of the Nikah and the Walima, and is never an image or ornament. The three family evenings carry none: the slate’s poster register, and optional in brief §3.5. There is no 786 (the slate has none).
- **No figurative art.**
  - The ornament is the twelve-point girih star, its interlace, the chamfered cartouche and a leaf-and-tendril vine with lozenge nodes. The vine checked at 2× is plainly vegetal.
  - There are no birds, animals, people, lanterns, crescents or domes, and no Quranic text used as pattern. `bidri.js` adds no text.
- **Function names** are the community’s own: Nikah, Manjha, Mehndi (with رسمِ حنا), Dholki and Dawat-e-Walima (brief §3.4–3.6, §3.14). The page titles use the same names.
- **Whose voice.** The bride’s family speaks on the Nikah and the three evenings at the Hussaini residence. The groom’s family speaks on the Walima, listing their son first.
- **Prayer-relative times** are the Hyderabadi habit, and they are coherent. My own approximate calculation for Hyderabad (17.4° N, 78.5° E) in mid-December:
  - Asr (Hanafi) about 4:10 pm, against the card’s “after Asr, 4:30 pm”;
  - sunset and Maghrib about 5:45 pm, against “after Maghrib, 6:30 pm”;
  - Isha about 7:00 pm, against “after Isha, 8:30 pm”.
  The slate already marks these times as drafts to confirm with the family’s masjid.
- **Dates.** 14–19 December 2027 fall around mid-Rajab 1449 (approximate), clear of Ramadan and Muharram.
- **Alcohol.** There is no cocktail or alcohol wording.
- **Colour.** Green, silver, brass and copper read well. The gunmetal and black grounds of the Nikah and the Walima are the one sensitivity, and the slate’s own remedy for it is missing (W2).

## design.json

- **Headlines** match the slate: Nikah, Manjha, Mehndi, Dholki, Dawat-e-Walima.
- **Metadata.** `traditions` is `["MUSLIM"]`. The region is Hyderabad, with Bidar and Lucknow as adaptations. There are three font families.
- **The film block is the slate’s:**
  - order sangeet → haldi → mehendi → wedding → reception, which is this family’s calendar (14, 15, 16, 18, 19 December): Dholki, Manjha, Mehndi, Nikah, Walima;
  - particles `none` for all seven scenes, as a Muslim design takes;
  - parallax 0, vignette 0, shimmer 0 (the names are silver, not foil);
  - a pointed arch, with no doors;
  - `hijaz-qanun` in D with seed 47, the use brief §6.7 sanctions “once, for a Muslim design”;
  - no `beds`, so `film.json` gets the daf and ambient versions automatically (brief §6.7).
- **Credits** `[]` is correct: there is no museum art, and `assets/` holds only `bidri.js` and `bidri.css`.

## The film (words and sacred text)

- **How each line is revealed** (`invite.js` `drawText`):
  - Every Urdu line here is a `subtitle` or a `time`, and the Bismillah is the `invocation`. All of them use `fadeUp`, so they fade up whole.
  - Only the Latin names and the Latin titles (MANJHA, MEHNDI, DHOLKI) ink in left to right. No right-to-left line is wiped the wrong way.
- **Order within a scene.** In the Nikah and Walima scenes, the Bismillah (group 1) arrives first.
- **The opening and the close.**
  - The opening poster holds “Areeba with Adnan” and “Insha’Allah / Saturday, 18 December 2027” from frame 0.
  - The close holds the same lines.
  - The engine adds no words of its own, and there are no particles.
- **Running time.** The film runs 63 s, within the 45–65 s a suite’s film may run.
- **Transitions.** The exits slice the outgoing Bismillah: W1.

## Considered, no finding

- **The Bismillah at the opening.** The opening poster shows the names and the date at frame 0, and the Bismillah fades up at about 0.5–1.2 s. This is the engine standard for every design, and the slate scopes “fades up first” to the card scenes. It also keeps sacred text out of the WhatsApp preview frame, which gets forwarded and deleted (the caution culture-type §2.5 cites from Deoband). It is left to the art director.
- **The Mehndi’s Urdu line.** رسمِ حنا sits between MEHNDI and “of our daughter”. In the title’s silver and at 52 px it reads as the title’s gloss, as the slate places it, not as a break in the sentence.
- **No “daughter of” on the Walima.** Brief §3.11’s Walima order has none, the slate’s line plan has none, and two more lines would push the date below y 1300 and cost “Insha’Allah”.
- **“Nikah” twice on the Nikah card.** It appears in the invitation and in the time line. Both are the slate’s verbatim text, and the time label keeps the ceremony time apart from the dinner in the WhatsApp message.
- **Thirteen lines on the Nikah,** one over PRODUCTION.md’s “about twelve”, are the slate’s explicit plan.
- **Localities.** The Nikah and the Walima print only the city, while the three evenings print their locality (Banjara Hills). This follows the slate’s instruction for the Nikah and the handbook’s rule that addresses belong in the WhatsApp message.
- **Typed capitals on the poster titles.** “MANJHA”, “MEHNDI” and “DHOLKI” are typed in capitals, which is fine for Canva and the film. Their size, 120 px against the slate’s 100 px, is the craft reviewer’s call.
