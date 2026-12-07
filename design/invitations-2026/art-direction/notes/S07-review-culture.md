# S07 Panetar & Gharchola: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). 6 December 2026.
Scope: every word on the five cards (`wedding.html` Shubh Lagna, `haldi.html` Pithi, `mehendi.html` Mehndi,
`sangeet.html` Garba, `reception.html` Sneh Milan), the eight Gujarati runs, the tradition (Gujarati Hindu, Ahmedabad
and Vadodara), and `design.json` (headlines, the film block's order and particles, credits).
Checked against `slate.json` id S07 and `SLATE.md` § S07 (facts and `script_lines` verbatim), PRODUCTION.md ("The
words", "The cards"), `research/notes/culture-type.md` (§2.2, §3.1, §3.4–3.7, §3.9, §3.10, §4.3, §5, §6),
`research/notes/copy-deck.json` (`invocations[7]`, `functions.WEDDING.gu`, `functions.HALDI.gu`, the English blocks of
the five functions, the Gujarati sample family, `fonts` Rasa and Shrikhand, `avoid_fonts`), `research/brief.md` §3
(3.0, 3.4–3.6, 3.8, 3.9, 3.14), and the slate-level culture review (`slate-review-culture-part2.md`: S07-1 and its
calendar row).

Renders: `out/*` (00:42:37–00:43:02) are newer than every card (`wedding.html` 00:07:36, the four function cards
00:42:24), `design.json` (00:40:25) and `assets/` (00:00:23, 00:09:18); the film contact sheet (00:44:05) is newer than
all of them. All times 7 December UTC. I judged the current renders.

## Verdict

**Ship after the shoulds.** Every fact on the five cards is the slate's, character for character, and all five weekdays
are right. The eight Gujarati runs match the slate's `script_lines` code point for code point and carry the slate's
`lang` (`sa` for the invocation, `gu` for the rest). They are set untracked in Rasa or Shrikhand at line-height 1.5
(1.55 in the programme), and they shape correctly at 260–400 %, with Rasa's own dandas and a true visarga. The English
is short and natural: "at" on every ceremony time, "from" on the parties and the meal, no "onwards", no cliché, no
exclamation mark, a real apostrophe and lining figures. The invocation is the Gujarati one, once, at the top of the
wedding card. Nothing is drawn but the cloth's grid, ties and mirror discs. The functions carry the community's own
names, and the film holds them in its order with no particles.

Two lines put the wrong family at the centre of a function. The Pithi card asks guests to bless the groom at the
bride's home (W1), and the Trivedi family's Sneh Milan names the bride first (W2). Both are one-line text changes. Two
coulds polish the Sneh Milan's sentence (W3) and the concept's typography (W4). No must.

## Findings

### W1 · should · haldi.html (Pithi) · the invitation line, top 826 px

- **Where:** `haldi.html`, `data-role="invite"` at top 826 px, "Join us to bless", which leads into "Nirali & Maulik"
  (top 921 px).
- **Problem:** together the two lines ask guests to bless the groom at the Pithi in the bride's home. In a Gujarati
  wedding each family holds Ganesh Sthapan, Mandap Muhurat and the Pithi in its own home: the bride's turmeric is
  applied at hers, the groom's at his. This card's own facts make the morning the Desai family's (the slate: "Ganesh
  Sthapan and Mandap Muhurat open the morning at the Desai home and the Pithi follows"; venue "The Desai home"). So the
  person blessed here is Nirali, and Maulik is at the same rites in the Trivedi home. A Gujarati family would read
  "bless Nirali & Maulik" at the Desai home as written by someone who does not know the custom. brief.md §3.4: "Each
  family often hosts its own, so the bride or groom may appear alone." The designer left this question open
  (S07-design.md §10: "whether the Pithi at the Desai home blesses both of them or the bride").
- **Fix:** change the line to **"Join us before the wedding of"** (29 characters; same element, Rasa italic 40 px, top
  826 px). It still leads into the couple's names but no longer places the groom at the bride's Pithi. "Nirali &
  Maulik" stays, because the slate sets it on every function card. Report to the art director (ground rule 2) that the
  faithful card names the bride alone ("Join us to bless" over "Nirali" at 88 px). That needs a slate change, so it is
  not the fix here.

### W2 · should · reception.html (Sneh Milan) · the names line, top 901 px

- **Where:** `reception.html`, `data-role="names"` at top 901 px, "Nirali & Maulik", under "The Trivedi family /
  request the pleasure of your company".
- **Problem:** the Sneh Milan is the groom's family's card (the slate: "Hosted by the Trivedi family in Vadodara, the
  groom’s city"), and the hosting family lists its own child first. The sources agree: brief.md §3.0 ("Whose card. The
  hosting family lists its own child first"), culture-type.md §3.1 (bride's card versus groom's card), and
  copy-deck.json `functions.RECEPTION.en.slots.couple`, which is "Vihaan & Ananya" under the groom's parents. With the
  bride first, the Trivedis' card reads like the Desais'. The suite's own hashtag, #MaulikNiNirali, already puts the
  groom first. The slate's "Nirali & Maulik at 88 px" sets the size and the line for all four function cards. Changing
  the order changes no fact.
- **Fix:** in that element, change `Nirali &amp; Maulik` to **`Maulik &amp; Nirali`** (same face, size and position;
  the line keeps its width). The Pithi, Mehndi and Garba keep "Nirali & Maulik", because the Desai family hosts or
  co-hosts them. In the film the order then turns on the last function card, where the host changes, which is right
  for a suite that holds both families' functions. Report the change to the art director with W1.

### W3 · could · reception.html (Sneh Milan) · between the invitation line (806 px) and the names (901 px)

- **Where:** "request the pleasure of your company" (top 806 px), then the names (top 901 px).
- **Problem:** the sentence never reaches the couple: "The Trivedi family request the pleasure of your company"
  ends, and the names stand alone after it. Every reception wording in the copy deck links them ("request the pleasure
  of your company at the reception / to celebrate the wedding of their son"). The slate's two lines are used verbatim,
  so the link needs a line of its own.
- **Fix:** add `<div class="tx it" data-role="invite" data-group="2" style="top:858px">to celebrate</div>` (Rasa
  italic 40 px, at the same 52 px step the hosts and invitation lines already use). Move the names and every line below
  them down 52 px (names 953, date 1093, time 1155, venue 1230, address 1282, hashtag 1392), then re-centre the block by
  the designer's own rule (S07-design.md §7). That makes eleven lines, and the names and date stay inside y 600–1300.

### W4 · could · design.json (not a card) · `concept`

- **Where:** `design.json` → `concept`: "within a seeded ±12 %", "a 2 % grain on the dyed cloth", "checked at 400 %".
- **Problem:** a space before the per cent sign is French typography, not English, and the concept is shown to the
  client in the gallery (`tools/make-gallery.cjs` reads `meta.concept`).
- **Fix:** "±12%", "2%" and "400%"; nothing else changes.

## What I checked

### The words on each card (from the HTML, every `data-role`; `out/<card>.qa.json` agrees)

**Wedding** (12 elements, 13 printed lines, as the slate counts them):

| top | role | text | source |
|---|---|---|---|
| 293 | invocation (`lang="sa"`) | ॥ શ્રી ગણેશાય નમઃ ॥ | script_lines |
| 352 | title (`gu`) | શુભ લગ્ન | script_lines |
| 530 | hosts | Smt. Bhavnaben & Shri Hiteshbhai Desai | people.bride_parents |
| 582 | invite | invite you to their daughter’s wedding | slate concept |
| 701 / 821 | bride / groom | Nirali / & Maulik | slate concept |
| 986 | parents | *son of* Smt. Falguniben & / Shri Kamleshbhai Trivedi | slate concept |
| 1140 | date | Sunday, 31 January 2027 | events |
| 1241 | time | જાન આગમન · at 5 pm | events + script_lines |
| 1309 | time | હસ્તમેળાપ · at 7:21 pm | events + script_lines |
| 1377 | time | ભોજન સમારંભ · from 8:30 pm | events + script_lines |
| 1477 | venue | Kanku Party Plot, Ahmedabad | events note |

**Pithi:** પીઠી (title, `gu`) · Pithi (subtitle) · ગણેશ સ્થાપન · મંડપ મુહૂર્ત · પીઠી (note, `gu`) · *Join us to bless*
(designer; W1) · Nirali & Maulik · Friday, 29 January 2027 · Beginning at 9:30 in the morning · The Desai home ·
Satellite, Ahmedabad · *Wear yellow* (slate note). Ten lines.

**Mehndi:** Mehndi · *Songs and henna for* (designer, from the slate's note) · Nirali & Maulik · Wednesday, 27
January 2027 · From 3 in the afternoon · The Desai home · Satellite, Ahmedabad. Seven lines.

**Garba:** Garba · *Dance with us to celebrate* (designer) · Nirali & Maulik · Saturday, 30 January 2027 · Raas-Garba
from 8:30 at night · Dinner · Kanku Party Plot · Sindhu Bhavan Road, Ahmedabad · *Dress code: chaniya choli and
kediyu* (slate note) · #MaulikNiNirali. Nine lines.

**Sneh Milan:** સ્નેહ મિલન (title, `gu`) · Sneh Milan (subtitle) · *The Trivedi family* · *request the pleasure of your
company* (both the slate's) · Nirali & Maulik (W2) · Monday, 1 February 2027 · From 7:30 in the evening · Lehar
Banquets · Alkapuri, Vadodara · #MaulikNiNirali. Ten lines.

### Facts

- **Names, parents, honorifics:** exactly the slate's. One honorific system per card (Smt. and Shri with the -ben and
  -bhai forms, as the Gujarati sample family in the copy deck has them), and the mothers are named first in both
  parents' lines, consistently.
- **Weekdays, computed:** 2027-01-31 Sunday, 01-29 Friday, 01-27 Wednesday, 01-30 Saturday, 02-01 Monday. All five
  date lines match.
- **Times:** verbatim from the slate (the three programme times, "Beginning at 9:30 in the morning", "From 3 in the
  afternoon", "Raas-Garba from 8:30 at night · Dinner", "From 7:30 in the evening").
- **Venues:**
  - The wedding prints "Kanku Party Plot, Ahmedabad" on one line, as the slate's wedding note asks, so the road stays
    for WhatsApp.
  - The Garba prints the slate's address for its own row (Sindhu Bhavan Road, Ahmedabad), which carries no such note.
  - The two home functions print the home, then the area and city.
- **Hashtag:** #MaulikNiNirali appears on the Garba and Sneh Milan only, as the slate says, set in Rasa 40, never
  Shrikhand. It is CamelCase, 15 characters, with no year.
- **Nothing invented:** the only lines not in the slate are the designer's three invitation lines, which PRODUCTION
  gives the designer to write.
- **Nothing missing:**
  - The wedding has the invocation, the title, the hosts, the invitation, both names, the groom's parents, the date,
    the programme with its times, and the venue and city. It has no hashtag, as the slate asks.
  - Each function card has its name, one invitation line, the names, the date, the time and the place.
  - The Pithi adds its programme line and its dress note.
  - The Garba adds its dress code and the hashtag.
  - The Sneh Milan adds its hosts and the hashtag.
- **Calendar:** I did not re-derive it. The slate review found 31 January 2027 a Gujarat consensus date after Kamurta,
  found 7:21 pm inside all four published Hast Melap windows, and called Mehndi → Pithi → Garba → wedding → Sneh Milan
  a Gujarati order.

### The Gujarati

- **Code points:** the eight HTML runs equal the eight `script_lines` code point for code point, checked by script.
  - The visarga is U+0A83 in નમઃ, and the dandas are U+0965 with spaces inside.
  - The middle dots in the Pithi line are U+00B7, with a space on each side.
  - There is no other non-Latin text on any card.
- **`lang`:** each run carries the slate's tag on its own element. The programme rite names sit on their own span,
  and the Latin time beside each stays `en`.
- **Faces:**
  - Rasa sets the invocation, the programme rite names and the Pithi line (all weight 500, 44 px).
  - Shrikhand sets શુભ લગ્ન (88 px), પીઠી and સ્નેહ મિલન (120 px).
  - Both fonts' cmaps (the research copies in `_type-work/ttf/`) carry every character used, including U+0964–0965,
    U+0A83 and U+25CC.
  - Google Fonts' gujarati subset for Rasa 400/500/600 and for Shrikhand includes U+0964–0965 (fetched today). So the
    dandas are Rasa's own, not a fallback's.
- **Setting:**
  - Line-height is 1.5 (`.gu` comes after the size ladder and overrides its 1 and 1.1), and 1.55 on the programme rite
    names. The handbook asks for 1.5–1.6.
  - `letter-spacing` is 0 everywhere.
  - QA reports no tracked, untagged or unloaded run.
- **Shaping:** checked in crops of the renders at 260 % (Rasa) and 140–400 % (Shrikhand).
  - Rasa: the શ્રી ligature; ણે; a true visarga (two round dots); Rasa's own double danda; સ્ત and ળ in હસ્તમેળાપ; ભો; the
    anusvara in મંડપ and સમારંભ; સ્થ; મુ and the હૂ form; the reph in ર્ત.
  - Shrikhand: શુ; ગ્ન formed as half-ga + ન with no virama; પીઠી; સ્ને with its e-matra; મિ with the i-matra's loop.
  - Nowhere a dotted circle, a broken conjunct, a fallback glyph or a colon.

### The English

- **Order:**
  - The wedding follows the slate's kankotri order: invocation, શુભ લગ્ન, hosts, invitation, names, parents, date,
    programme, venue.
  - The function cards are in poster register, title first, as the slate and brief §3.0 set them.
  - The Sneh Milan puts its hosts before the names (brief §3.9).
- **Tone:** short and natural. The three invitation lines are each one plain line, and W1 changes the first. There is
  no cliché from culture-type §3.10, no exclamation mark and no gloss in brackets ("Pithi" under પીઠી is the
  transliteration the slate asks for).
- **Length:** 7 to 13 lines a card. Every line over 34 characters is the slate's verbatim:
  - the wedding's hosts line (38) and invitation (38);
  - the Garba's time line (38) and dress code (36);
  - the Sneh Milan's invitation (36).

  The slate review weighed the 38-character host line (V13) and left it to the art director. None of these is a
  finding.
- **Prepositions:** "at" on every ceremony (Jaan Aagman, Hast Melap, the Pithi morning); "from" on the meal and
  the parties. "Onwards" appears nowhere.
- **Punctuation:**
  - The apostrophe in daughter’s is U+2019, and the middle dot is U+00B7.
  - The hyphen in Raas-Garba joins a compound; it is not a range.
  - There are no straight quotes and no ranges.
- **Figures:** `.tx` sets `lining-nums`, and a crop confirms cap-height figures in every date and time (31, 2027, 5,
  7:21, 8:30, 9:30, 1, 7:30).
- **Small caps and styles:** none, and no `font-variant-caps`. The italics are Rasa's true italic (400 is loaded), and
  weights 500 and 600 are loaded, so nothing is faux.

### The tradition

- **Invocation:** ॥ શ્રી ગણેશાય નમઃ ॥, the Gujarati Hindu line (culture-type §2.2, copy-deck `invocations[7]`). It
  appears once, at the top of the wedding card, in the border red. The function cards carry none, and the slate gives
  them none.
- **Imagery:** nothing figurative. The cards draw the zari grid, the counted ties, the border band and the Garba's
  flat mirror discs. There is no Ganesha, putli, elephant or parrot.
- **Colour:**
  - The wedding has a sindoor Gharchola with white ties under the ivory Panetar. Red and white is bridal for a Gujarati
    bride, and the panel is ivory #f3eee3, not stark white.
  - The function cards are turmeric, henna green, indigo for the night and maroon for the reception. All read
    correctly, and there is no black anywhere.
- **Function names:** all the community's own.
  - The cards: Shubh Lagna (શુભ લગ્ન), Pithi (પીઠી), Mehndi, Garba, Sneh Milan (સ્નેહ મિલન).
  - The programme words: જાન આગમન, હસ્તમેળાપ, ભોજન સમારંભ, ગણેશ સ્થાપન, મંડપ મુહૂર્ત (copy-deck
    `functions.WEDDING.gu.note`).
  - Jaan Aagman, the arrival, is the right word on the bride's card. Mehndi and Garba stay in Latin, as slate risk (5)
    asks.
- **Names and places:** the -ben and -bhai forms, the party plot, Satellite, Alkapuri, and the chaniya choli and
  kediyu are all authentic, and the slate review judged them so.
- **Jain variant:** slate risk (6) does not apply to this Hindu sample.

### design.json and the film

- **Headlines:** Shubh Lagna, Pithi, Mehndi, Garba, Sneh Milan, as the slate gives them.
- **Order:** mehendi, haldi, sangeet, wedding, reception. That is the slate's order and the cards' date order.
  - The contact sheet confirms it: it opens on the wedding poster (the names and the date at 0 s), then Mehndi from
    9 s, Pithi 18 s, Garba 28 s, the wedding 37 s and the Sneh Milan 48 s, and closes on the poster.
  - The film adds no words of its own.
- **Particles:** none in every scene, as the slate sets. That suits a cloth-over-cloth film, and nothing is thrown that
  a Gujarati family would not throw.
- **Credits:** an empty list, which is correct. The art is vector, and the slate names no museum piece.

## The designer's open questions (S07-design.md §10), from the words side

- **Whether the Pithi blesses both of them or the bride:** the bride (W1).
- **The Mehndi's spelling:** "Mehndi" is the slate's headline and the usual English spelling on Gujarati cards
  (culture-type §3.5: let the family choose). Keep it.
- **The Garba's road:** printing it is right. The slate gives "Sindhu Bhavan Road, Ahmedabad" as that row's address
  with no WhatsApp note; the wedding drops it only because the slate's wedding note says so.
- **The Pithi's zari ghost:** a craft question, not mine.

## Outside my remit (for the craft reviewer and the finisher; not findings)

- The film runs 67.6 s (`films/07-panetar-gharchola/film.json`), past brief §6.3's 45–65 s for a suite.

Scratch (not in the repository):
- The scripts are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S07/`:
  `cp-check.cjs` (code points), `lines.cjs` (lines, lengths, weekdays), `cmap.cjs` (font coverage), `crops.cjs` and
  `dj.cjs`.
- The crops are in the same folder: `c1-rasa-gujarati.png`, `c2-shrikhand-gujarati.png`, `c3-conjuncts-4x.png` and
  `c4-figures.png`.
