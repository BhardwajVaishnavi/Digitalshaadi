# S08 Sanjhi Cutwork: culture-and-words review

Reviewer: culture and words. This review is independent: I did not make this design. Written 7 December 2026; the
file times below are UTC.

## Scope and sources

The review covers:

- every word on the five cards: `wedding.html` (शुभ विवाह), `haldi.html` (हल्दी), `mehendi.html` (मेहंदी),
  `sangeet.html` (संगीत संध्या) and `reception.html` (प्रीतिभोज);
- the six Devanagari runs, on the cards and in the film's exported text layers;
- the tradition, for a Braj Vaishnav family of Mathura (the Goyals of Krishna Nagar, who host the wedding at
  Vrindavan) and the Bansals of Delhi, who host the Pritibhoj in Pitampura;
- the cut objects and colours: the kadamb grove on every card, the lotus pond, the marigold bushes, two parakeets on a
  henna shrub, the full moon over the Yamuna and five diyas on a ghat step, over sindoor, turmeric, henna green, night
  indigo and aubergine;
- `design.json`: the headlines, the published concept, the film block (order, particles, treatment) and the credits;
- the film: its text layers in `films/08-sanjhi-cutwork/cards/` and `out/contact.png`.

I checked it against these sources:

- `slate.json` id S08 (concept, cards, events, people, hashtag, `script_lines`, film, risks), with facts and
  `script_lines` verbatim.
- PRODUCTION.md: "The words", "The cards" (the film reads the cards; `data-group`), "The film" and "Review severity".
- `research/notes/culture-type.md`: §2.1 (the Ganesh invocation and its code points; the Vaishnava mangalam), §3.1
  (register words), §3.4, §3.5, §3.7, §3.9, §3.10 (template tells, English glosses), §5.2, §5.3 and §6.4.
- `research/notes/copy-deck.json`: `functions.HALDI` and `functions.MEHENDI` (both model the bride alone: "…of their
  daughter · Ananya"), `functions.RECEPTION` ("Usually hosted by the groom's family"; couple "Vihaan & Ananya";
  Preetibhoj among the Hindi names).
- `research/brief.md` §3: 3.0 (the order, the two registers, "Whose card"), 3.4 ("Each family often hosts its own, so
  the bride or groom may appear alone"), 3.5, and AD16 Sanjhi Paper-Cut.
- The slate-level culture review, `slate-review-culture-part2.md`: S08-1 (pheras moved to 4:30 am, inside the published
  4:22–6:09 am window), the ruling to keep the name "Sanjhi Cutwork", and "Pritibhoj and Sangeet Sandhya are right".
- The designer's notes, `S08-design.md`; and, for one standard across suites, `S02-review-culture.md` (W3, "henna")
  and `S07-review-culture.md` (W1, the bride's Pithi; W2, the groom's family's card).

**The renders and film are current.**

- The card renders in `out/*` date from 02:22:43 to 02:23:31. They are newer than all of these:
  - the cards: `wedding.html` 00:58:23; `haldi.html`, `mehendi.html`, `sangeet.html` and `reception.html` 02:03:37;
  - `design.json`, 02:18:32; `assets/sanjhi.js`, 02:22:32.
- `out/check.json` has 0 problems and 0 warnings.
- The film: `film.json` 02:15:41 (five card scenes, 66 s), the text layers in `films/08-sanjhi-cutwork/cards/` 02:15:10
  to 02:15:30, and `out/contact.png` 02:15:51, all newer than every card. `design.json` and `sanjhi.js` changed after the
  contact sheet, but `git diff` against the 02:12:52 snapshot shows text only: `film.treatment` (a description) and the
  header comment of `sanjhi.js` (10 lines added, 5 removed, all comment). Nothing the film draws has changed.

## Verdict

**Ship after the musts and shoulds.** There is no must. There is one should and one could:

- W1 (should): on the haldi and the mehendi, the Goyals' own functions at Goyal Niwas, "Turmeric and blessings for" and
  "An afternoon of henna and songs for" lead into "Vrinda & Keshav" and place the groom at the bride's rites. Needs the
  AD's ruling, because the slate sets both names on every function card.
- W2 (could): the reception's invitation line is 37 characters against "about 34".

The words are right where it matters. Every fact is the slate's and every weekday is right; all six Devanagari runs are
the slate's code points, shape correctly at 300–400% and carry their `lang`; the invocation is the slate's and appears
once, at the top of the wedding card; nothing figurative or misread is drawn; the reception already puts the hosts'
son first; and the suite and the film run in this family's order.

## Findings

### W1 · should · haldi and mehendi · "for Vrinda & Keshav" puts the groom at the bride's haldi and mehendi

- **Where:**
  - `haldi.html`: `data-role="invite"` (top 558 px), "Turmeric and blessings for", leading into
    `data-role="names"` (top 672 px), "Vrinda & Keshav";
  - `mehendi.html`: `data-role="invite"` (top 558 px), "An afternoon of henna and songs for", leading into
    `data-role="names"` (top 672 px), "Vrinda & Keshav";
  - the same words are in the film's text layers (`cards/haldi` and `cards/mehendi`, `T2-invite` and `T3-names`) and in
    the contact sheet's mehendi (9–18 s) and haldi (18–27 s) scenes.
- **Problem:**
  - Both functions are the Goyals', at their own home (slate events): the mehendi in "Goyal Niwas, the garden" on
    Wednesday afternoon, and the haldi at Goyal Niwas, Krishna Nagar, Mathura, on Thursday morning. The Bansals are a
    Delhi family (the slate's concept: the Pritibhoj is "hosted by the Bansal family in Delhi"), and the baraat comes
    on Friday night.
  - In a Braj family, as across the Hindi belt, each family holds its own haldi, and the mehendi is the bride's. So the
    turmeric and the henna at Goyal Niwas are Vrinda's; Keshav's haldi, if the Bansals hold one, is at their home.
  - Read together, "Turmeric and blessings for / Vrinda & Keshav" and "An afternoon of henna and songs for / Vrinda &
    Keshav" tell the Goyals' guests that the groom will be at Goyal Niwas to receive turmeric and henna. A Braj family
    would read it as written by someone who does not know the custom. The word that does it is "for": it makes the
    couple the receivers of the rite. The sangeet's "Music and dance to celebrate" does not have the problem, and the
    sangeet is a joint evening at the lawns anyway.
  - The sources agree on the bride alone: brief.md §3.4 ("Each family often hosts its own, so the bride or groom may
    appear alone") and the model lines in brief.md §3.4 and §3.5 and `copy-deck.json` `functions.HALDI` and
    `functions.MEHENDI` ("invite you to the Haldi / Mehendi of their daughter · Ananya").
  - Five of the other nine suites (S02 to S06) name the bride alone on these two cards. Where a slate keeps both names,
    S07's haldi (after its review) and S09 word the invitation so that the couple is the occasion: "Join us before the
    wedding of" and "Please join us for the Haldi".
  - The names line is the slate's ("Vrinda & Keshav at 96 px" on every function card); the invitation lines are the
    designer's. This is the same reading as S07-review-culture W1 (the Pithi at the Desai home). The slate's
    both-names pattern has now met a bride-side function twice, so the AD may want one rule for the slate.
- **Fix:** the AD rules; the finisher changes nothing until then.
  - **Recommended (a slate change):** name the bride alone on both cards. In `haldi.html` and `mehendi.html` set
    `data-role="names"` to **"Vrinda"** (same face, size and position) and keep both invitation lines as they are:
    "Turmeric and blessings for / Vrinda" and "An afternoon of henna and songs for / Vrinda". The mehendi's
    #VrindaWedsKeshav still ties the card to the couple.
  - **If the AD keeps the slate's "Vrinda & Keshav":** change only the invitation lines, so the couple is the occasion
    rather than the receivers, in the construction the sangeet already uses ("Music and dance to celebrate"): haldi
    **"Turmeric and blessings to celebrate"** (35 characters, as long as the wedding's "request the honour of your
    presence"); mehendi **"Henna and songs to celebrate"** (28 characters). Same element, italic 40 px, top 558 px.
    No fact changes.
  - Either way, re-export the film's text layers and the contact sheet.

### W2 · could · reception · the invitation line is 37 characters

- **Where:** `reception.html`, `data-role="invite"` (top 558 px): "The Bansal family invite you to bless".
- **Problem:** 37 characters against the handbook's "at most about 34 characters per line" (PRODUCTION.md, "The
  words": Length). It is the only line in the suite over 35. It fits: its text box in the film's layers (x 203–877) is
  no wider than the mehendi's 35-character line (x 203–876). So this is the letter of the rule, not a collision.
- **Fix:** **"The Bansals invite you to bless"** (31 characters; same element, italic 40 px, top 558 px). It keeps the hosts
  and the blessing that a Pritibhoj asks for, and the plural "invite" then reads without a second thought. If the AD
  prefers the slate note's "the Bansal family", leave the line as it is.

## Checked and accepted

### Facts

- Every name, honorific, date, time, venue, address and the hashtag match `slate.json` S08 verbatim: the Goyals and
  Bansals with Smt./Shri, both parents by first name, mother first (brief §3.0); #VrindaWedsKeshav.
- Weekdays, computed with Node: Wednesday 21, Thursday 22, Friday 23 and Saturday 24 April 2027. All four are right.
- The slate's notes are followed: the wedding prints "Yamuna Pulin Lawns, Vrindavan" on one line, with Mathura-Vrindavan
  Marg left for the WhatsApp message; the haldi's time is on two lines ("At 10:30 in the morning" / "Brunch to
  follow"); "Wear yellow" on the haldi, "Dress code: Indo-western" on the sangeet, and "Hosted by the Bansal family"
  as the reception's invitation line.
- Nothing is invented and nothing is missing.

### Devanagari

- All six runs are identical to the slate's `script_lines`, code point by code point, on the cards and in the film's
  text layers:
  - the invocation `॥ श्री गणेशाय नमः ॥`: 0965 0020 0936 094d 0930 0940 0020 0917 0923 0947 0936 093e 092f 0020 0928
    092e 0903 0020 0965 (visarga U+0903, never a colon; double dandas U+0965 with a space inside each);
  - शुभ विवाह, हल्दी, मेहंदी, संगीत संध्या, and प्रीतिभोज (092a 094d 0930 0940 0924 093f 092d 094b 091c).
- `lang="sa"` on the invocation and `lang="hi"` on the five titles.
- Faces designed for the script: Tiro Devanagari Sanskrit for the invocation, Rozha One for the titles (96 and 140 px,
  above the slate's 70 px floor). `.deva` line-height 1.55. No letter-spacing on any Devanagari run (the `.sub`
  tracking of .14em is on the Latin names only, within Canva's 0.16em).
- Shaping in zoomed crops at 300–400%: the reph of श्री, the visarga, ल्द in हल्दी, ध्य in संध्या (no visible
  virama, no dotted circle), प्र in प्रीतिभोज, and the anusvaras of मेहंदी, संगीत and संध्या. The two dandas sit
  alike. The `margin-right:-.27em` on नमः falls between words, not inside one, and evens the visarga's side bearing
  (the designer's P14), so the shirorekha is untouched.
- The invocation is 40 px against the slate's 44 (the designer's round 4). That is a size, not a fact; I leave it to
  the craft review.

### English

- **Order:** the wedding follows the formal order (invocation, title, hosts, invitation, names, the groom's
  parentage, date, time, venue); the four function cards follow the poster order (title, Latin name, one invitation
  line, names, date, time, venue, one optional line). Both are brief §3.0's and the handbook's.
- **Register:** "request the honour of your presence" for the pheras (culture-type §3.1; brief §3, register words).
  "at" for the Baraat, the Pheras and the Haldi; "From" for the mehendi, the sangeet and the reception. "onwards"
  appears nowhere.
- **Tone:** no clichés, no exclamation marks, nothing that reads as a translation. "Turmeric" and "henna" are accepted
  here, unlike S02 W3. S08 already prints HALDI and MEHENDI in Latin capitals directly above, so the family's word in
  the invitation line would print the function's name three times in three lines. "Turmeric" and "henna" name the
  paste, as the copy deck's own haldi line does ("something you don't mind getting turmeric on").
- **Length:** every line is 35 characters or fewer except W2. The wedding has 13 lines: the slate's "twelve lines and
  the connector". The others have 8 to 10 lines.
- **Line breaks:** "son of Smt. Seema &" / "Shri Vinod Bansal" is the slate's own break.
- **Typography:**
  - no apostrophes, quotes or ranges on any card;
  - `font-variant-numeric: lining-nums` is set, and the figures are lining in both Tiro and Caslon;
  - the Latin names are typed in capitals, with no `font-variant-caps` and no faux small caps;
  - the middle dots are U+00B7, and the ampersands are italic.

### Names and whose card

- The wedding card is the Goyals'. It reads "their daughter / Vrinda / with / Keshav / son of…" (brief §3.0, bride's
  card).
- The reception is the Bansals'. It reads "Keshav & Vrinda", their son first, which is right:
  - by brief §3.0 ("The hosting family lists its own child first") and `copy-deck.json` `functions.RECEPTION`
    ("Vihaan & Ananya");
  - it is the same correction S07-review-culture W2 asked for.

  The slate's concept still writes "Vrinda & Keshav" on every function card. The designer's report to the AD should
  stand, and the slate's text should be updated. The card needs no change.
- The sangeet is at the wedding venue, the night before. It keeps both names with "to celebrate", which is right for a
  joint evening.

### The pheras under Friday's date

- "Baraat at 9 pm · Pheras at 4:30 am" under "Friday, 23 April 2027" is accepted.
- 4:30 am on 24 April falls inside the published 4:22–6:09 am window (slate-review-culture-part2 S08-1).
- It is also before sunrise: about 5:46 am IST in Mathura by my calculation, and 5:47 am by the slate. So by the Hindu
  day, which runs from sunrise, the pheras still belong to Friday. North Indian cards keep the date this way.
- The line remains a draft until the family's panchang confirms it (the slate's note).
- App note, not a card change: the WhatsApp message can tell out-of-town guests that the pheras fall in the early hours
  of Saturday.

### Tradition

- **The invocation:** the slate's Ganesh invocation appears once, at the top of the wedding card. A Braj Vaishnav
  family invokes Ganesh first, like every Hindu family. App note: some Vaishnav families will ask for the Vishnu
  mangalam, which culture-type §2.1 calls a "Vaishnava/Marwari favourite"; it is too long for this slot. The app
  should offer it; this card should not change.
- **No deities, people or faces:**
  - nothing is drawn but the grove and its one cut object per card;
  - the moon shows its seas, not a face;
  - Krishna, Radha and the Pitru Paksha context of Sanjhi are kept out, as the slate's risk 1 and the slate review
    require.
- **The name "Sanjhi":** it is kept, by the slate-level ruling. It is never printed on a card, and the gallery concept
  names the craft and says "never a deity or a person".
- **Symbols:** nothing is misread.
  - the lotus pond (wedding), the marigolds (haldi), the parakeet pair on a henna shrub (mehendi), the full moon over
    the Yamuna (sangeet) and five diyas on a ghat step (reception) are all auspicious, or at home on that function;
  - the kadamb and the Yamuna are Braj's own landscape, with no figure in it.
- **Colours:**
  - sindoor for the wedding, turmeric for the haldi, henna green for the mehendi, night indigo for the sangeet,
    aubergine for the reception;
  - no black;
  - no stark white: the sheet is #f3f1ea, a warm paper tone (the brief's AD16 gives #f6f1e6), and the underlay's
    colour shows through every cut.
- **The community's own names:** Shubh Vivah, Haldi, Mehendi (the North Indian Hindu spelling, brief §3.5), Sangeet
  Sandhya and Pritibhoj. The Latin names match their Devanagari.

### design.json and the film

- **Headlines:** Shubh Vivah, Haldi, Mehendi, Sangeet Sandhya and Pritibhoj, as in the slate.
- **Text:** the concept and the treatment have curly apostrophes only.
- **Site emphasis:** "names" on the wedding and "event" on the function cards (brief §3.0: the hero).
- **Order:** `film.order` is mehendi, haldi, sangeet, wedding, reception. That matches the slate and the dates (Wed
  21; Thu 22 morning; Thu 22 evening; Fri 23; Sat 24). Setting `order` is right here because the Goyals hold the
  mehendi before the haldi.
- **Particles:** "none" for all seven scenes, as the slate says. The flowers are cut paper.
- **Credits:** `credits` is `[]`, which is right. All the art is cut by `sanjhi.js`, so there is no third-party image.
- **The contact sheet:**
  - 66 s, with scenes starting at 0 (the open), 9 (mehendi), 18 (haldi), 27 (sangeet), 36 (wedding), 48
    (reception) and 57 s (the close);
  - frame 0 is the wedding poster with the names and the date;
  - the invocation is solid by 1 s, once, at the top, while शुभ विवाह is still inking;
  - the close holds "Vrinda with Keshav" and the date;
  - the film's text layers carry the cards' words exactly.

## Scratch files

In `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S08/`:

- `words.cjs`, which lists every line and compares it with the slate;
- `crops.cjs`;
- `deva.png` and `conj.png`, the Devanagari shaping;
- `latin.png`, the figures, dots and ampersands;
- `contact-small.png`, the film;
- `film-inv.png`, the invocation in the film.
