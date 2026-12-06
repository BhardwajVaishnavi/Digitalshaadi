# S01 Rajwada Dusk: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). 6 December 2026.
Scope: every word on the five cards (wedding, haldi, mehendi, sangeet, reception), the one non-Latin line,
the tradition (North Indian Hindu, Rajasthan), and design.json (headlines, film order, particles, credits).
The pilot has no slate entry, so its own cards are the record of its facts. I checked them for consistency
across the cards and against `research/notes/calendar-2027.json` (region north), `culture-type.md`,
`copy-deck.json`, `brief.md` §3 (and the word items of §2: A16, A17, P13, P14, P17, P19) and the handbook's
"The words".

Renders: every `out/*.full.png` (14:20) and `*.pdf` is newer than its HTML (14:01–14:05), and the film
contact sheet (15:14) is newer than design.json (13:55). I judged the current renders.

## Verdict

**Ship after the musts and shoulds.** The facts are clean: names, parents, dates, weekdays, venues and the
hashtag agree across all five cards; 27 February 2027 is a north consensus muhurat date (and one of the
calendar's recommended dates); the invocation matches the research text code point for code point and
shapes correctly. Three musts remain: a crescent emblem on the Reception card that reads as the wrong
community's symbol, banned floating gold in the film block, and the colon-for-visarga still live in the
Canva wedding template. Then three word fixes a professional would make before release.

Cards that change (wedding, haldi, reception) are re-imported to Canva centrally; W3 must be checked again
after that re-import.

## Findings

### W1 · must · reception · the moon in the crown of the arch

- **Where:** `reception.html`, the `#moon` layer:
  `<path transform="translate(540 488) rotate(-28)" … d="${RD.crescent(33, 0.82, 0.34)}"/>`, drawn at about
  x 507–573, y 455–521, centred under the apex of the ogee arch. It is also on screen through the whole
  reception scene of the film (46–53 s on the contact sheet).
- **Problem:** a lone crescent, horns opening up and to the right, centred under the point of an ogee arch
  beneath onion domes, is the hilal-in-a-mihrab emblem of Muslim and Eid cards. With no sky or stars round
  it, it does not read as the moon over the lake; it reads as an emblem. On a North Indian Hindu card that
  is a symbol the family would read as another community's (handbook: no symbol this community would read
  wrongly).
- **Fix:** draw a full moon instead: replace that path with
  `<circle cx="540" cy="488" r="27" fill="${P.moon}"/>` inside the same `m-grain` group (r 27 keeps about the
  crescent's visual weight). A full moon over Pichola is the Udaipur picture, carries no sectarian reading,
  and matches the moon's path already drawn on the water. (Removing the moon layer is the other
  acceptable fix.) In design.json `concept`, change "the lake palace under a crescent moon" to "the lake
  palace under a full moon".

### W2 · must · film (design.json) · particles

- **Where:** `design.json` → `film.particles` = `{ "wedding": "rose", "sangeet": "flakes", "reception": "none" }`.
- **Problem:** `"sangeet": "flakes"` is floating gold, which the handbook and brief 6.5/6.8 ban (make-film
  warns about it); nothing is showered at a sangeet and nothing on that card could shed flakes. The block
  also leaves four of the seven scenes unset (open, haldi, mehendi, close); the handbook asks for every scene.
- **Fix:**
  `"particles": { "open": "none", "haldi": "marigold", "mehendi": "none", "sangeet": "none", "wedding": "rose", "reception": "none", "close": "none" }`.
  Rose at the wedding stays: a North Indian family showers rose petals at the jaimala and the pheras, and the
  card's five-petal butis are its drawn flowers. Marigold at the haldi is what the family has there and its
  drawn marigold toran is the cause; that makes two moving scenes, the most allowed. If the art director
  wants one moving scene only, set haldi to "none".

### W3 · must · wedding (Canva design DAHc9RGeoAk) · the invocation

- **Where:** `canva.json` → `wedding`: `text_ok: false`, `fix_in_canva: ["invocation: नम: should be नमः …"]`.
  The HTML is right; the live Canva template is not.
- **Problem:** the Canva wedding template carries नम: with a colon (U+003A) instead of the visarga (U+0903),
  the commonest amateur error on these cards (culture-type §2.1, brief P14). Canva's layer separation read the
  visarga as a colon on both imports, so every re-import will bring it back.
- **Fix (central Canva step, after any re-import of the wedding card):** in the invocation text box, replace
  the colon with ः U+0903, or paste the whole line from `wedding.html`:
  `॥ श्री गणेशाय नमः ॥` = 0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965.
  Keep the box in Tiro Devanagari Hindi (Brand Kit upload if Canva lacks it), check in a zoom that श्री still
  forms its conjunct and the visarga is the font's own, then set `text_ok: true` and clear `fix_in_canva`.

### W4 · should · wedding · the invite line (top 670 px)

- **Problem:** "request the pleasure of your company" is the social register. This card invites guests to the
  wedding itself, Baraat and Pheras, a religious ceremony, which takes "request the honour of your presence"
  (brief §3.0 and §3.8, culture-type §3.1 and §3.7). The copy deck's WEDDING block cites this pilot as its
  source and already corrects it to "honour". The handbook's example ("pleasure of your company" for a home
  or hotel function) is about social functions; the pheras are a ceremony wherever they are held. The line
  is also 36 characters, over the 34 guide.
- **Fix:** `request the honour of your presence` (35 characters). Keep `at the wedding of their daughter`.

### W5 · should · reception · the note under the title (top 960 px)

- **Problem:** the Reception card names no host. "Join us to celebrate the newlyweds" has no "us" when the card travels
  alone, and receptions are often sent alone, to a wider list (colleagues, neighbours). The brief puts the
  Reception in the formal register, with hosts (§3.0, §3.9).
- **Fix:** replace the two lines with `The Sharma and Rathore families<br>invite you to bless the newlyweds`
  (31 + 33 characters; same element, same two lines, no layout change). Both families come from the wedding
  card, so nothing is invented. "Bless the newlyweds" is how a North Indian family describes the evening
  (आशीर्वाद समारोह; the deck's नवदंपति को आशीर्वाद देने अवश्य पधारें), and dinner at an 8 pm reception
  "onwards" is understood. If the art director wants to keep the dinner, `invite you to dinner under the stars`
  (36 characters) is the alternative second line.

### W6 · should · haldi · the note under the title, second line (top 960 px block)

- **Problem:** "turmeric, marigolds and laughter" ends a list of real things with a stock abstract noun. That is the
  "love, laughter and haldi" formula that brief A17 and culture-type §3.10 list as boilerplate. It is the one
  line in the suite that reads as template copy; the Mehendi ("henna, songs and chai by the lake") and Sangeet
  ("songs, dholak and dancing") lines are concrete and fine.
- **Fix:** `Join us for a morning of<br>turmeric and marigolds` (24 + 22 characters).

### W7 · could · wedding · second time line (top 1464 px)

- **Problem:** "Pheras at 9:30" is the only time in the suite without its part of the day. Under "Baraat at 7:00 in the
  evening" most guests will infer the night, but pheras in the small hours or the next morning are common
  enough that a bare 9:30 can be misread.
- **Fix:** `Pheras at 9:30 at night` (23 characters).

### W8 · could · haldi · venue (top 1292 px)

- **Problem:** "Courtyard, Kesar Bagh Palace" drops the article that "The Terrace, Kesar Bagh Palace" keeps. A common noun
  used as a place name takes "The" (the copy deck writes "The Courtyard"); "Durbar Hall" and "Lakeside Lawns"
  are names and are fine without it.
- **Fix:** `The Courtyard, Kesar Bagh Palace` (32 characters).

### W9 · could · haldi · dress line (top 1432 px)

- **Problem:** "Dress:" reads as a form label, or as the garment. Every dress line in the copy deck says "Dress code:".
- **Fix:** `Dress code: shades of yellow` (28 characters).

## The record: every line, checked

| Card | Line (data-role) | Check |
|---|---|---|
| wedding | ॥ श्री गणेशाय नमः ॥ (invocation, lang sa) | exact research Unicode; see below |
| wedding | Mrs. Sunita & Mr. Rajesh Sharma (hosts, Cormorant SC) | both parents by first name; one honorific system |
| wedding | request the pleasure of your company / at the wedding of their daughter (invite) | W4 |
| wedding | Ananya / & / Vihaan (bride, connector, groom) | bride first on the bride's card; italic ampersand |
| wedding | son of Mrs. Meenakshi / & Mr. Arvind Rathore (parents) | as culture-type §4.1 |
| wedding | Saturday, 27 February 2027 (date) | weekday correct; north consensus and recommended date |
| wedding | Baraat at 7:00 in the evening / Pheras at 9:30 (time) | "at" for the ceremony; W7 |
| wedding | Kesar Bagh Palace / Lake Pichola Road, Udaipur (venue, address) | consistent with the other four |
| haldi | Ananya & Vihaan · Haldi | headline matches design.json |
| haldi | Join us for a morning of / turmeric, marigolds and laughter (note) | W6 |
| haldi | Thursday, 25 February 2027 · 10:00 in the morning | weekday correct; daytime as brief §3.4 |
| haldi | Courtyard, Kesar Bagh Palace · Udaipur · Dress: shades of yellow | W8, W9 |
| mehendi | Ananya & Vihaan · Mehendi | "Mehendi" is the North Indian Hindu spelling |
| mehendi | Join us for an afternoon of / henna, songs and chai by the lake | natural, concrete |
| mehendi | Thursday, 25 February 2027 · 4:00 in the afternoon | weekday correct; same day as the haldi, after it |
| mehendi | Lakeside Lawns, Kesar Bagh Palace · Udaipur | 33 characters |
| sangeet | Ananya & Vihaan · Sangeet | |
| sangeet | Join us for an evening of / songs, dholak and dancing | natural, concrete |
| sangeet | Friday, 26 February 2027 · 7:30 in the evening | weekday correct |
| sangeet | Durbar Hall, Kesar Bagh Palace · Udaipur · #AnanyaWedsVihaan | hashtag: CamelCase, 17 characters, no year |
| reception | Ananya & Vihaan · Reception | |
| reception | Join us to celebrate the newlyweds / with dinner under the stars | W5 |
| reception | Sunday, 28 February 2027 · 8:00 in the evening onwards | weekday correct; "onwards" for a meal |
| reception | The Terrace, Kesar Bagh Palace · Udaipur · #AnanyaWedsVihaan | |

- **Facts across the set:** the names, both parents' lines, the venue (Kesar Bagh Palace, Udaipur), the
  hashtag and the four dates agree everywhere. The chronology is Haldi (Thu 10:00) → Mehendi (Thu 16:00) →
  Sangeet (Fri) → Wedding (Sat) → Reception (Sun). The copy deck's sample week puts the Mehendi on Thursday and
  the Haldi on Friday; the pilot's own order is a common destination-wedding format and is its record.
- **Weekdays** (computed two ways, Date.UTC and Sakamoto): 25 Feb 2027 Thursday, 26 Friday, 27 Saturday,
  28 Sunday. All four match the cards.
- **Calendar (north):** 25, 26, 27 and 28 Feb 2027 are all in `hindu.north.consensus`. 27 Feb is in
  `recommended.north` ("Peak Phalgun Saturday … The suite week has no window"). Nothing from 25 to 28 Feb falls
  in a window: Kharmas ends 14 Jan and starts again 15 Mar; Holashtak is 16–21 Mar. No source gives a time
  window for 27 Feb, so the 9:30 pheras time stands as the family's muhurat.
- **English typography:** no straight quotes or apostrophes on any card (none needed); no ranges, so no en
  dashes needed; lining figures confirmed at zoom in "7:00", "9:30", "10:00" and every date; small caps from
  the Cormorant SC cut; no `font-variant-caps`, `small-caps` or `oldstyle-nums` anywhere in the HTML or
  `assets/rajwada.js`. No exclamation marks, emoji or English glosses. Longest lines: 36 characters (W4 brings
  it to 35), then 34.

## The non-Latin line

- Card text: `0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965`, identical to
  culture-type §2.1 (`hindu-ganesh`) and to copy-deck `invocations[hindu-ganesh]`; NFC. Double dandas U+0965
  with spaces inside, visarga U+0903.
- `lang="sa"` on its element; Tiro Devanagari Hindi (a Devanagari face; the P01 pairing); line-height 1.55
  (handbook 1.5–1.6); no letter-spacing (QA: `tracked: false`). Once, top centre, on the wedding card only.
- The `<span style="margin-right:-.16em">` round नमः is a kern before the closing ॥, not tracking. In the
  400% crop the gaps inside both dandas look equal and the visarga stays clear of the danda.
- 400% crop of the render: श्री forms the श्र ligature with its ii-matra; the e-matra sits on ण; the visarga is
  the font's own glyph; no fallback glyphs, no dotted circle. Shaping is correct. (The Canva copy is not: W3.)

## The tradition

- Invocation: the North Indian Hindu line, once, at the top of the wedding card; none on the function cards
  (brief: rare at a haldi).
- No deities, people or faces anywhere. Motifs: jharokha, chhatri domes with bead-and-spike kalash finials
  (checked at zoom: no crescent finial), jaali, Sanganeri five-petal butis, a lotus divider, a marigold toran,
  henna keri and scallops, kandil lanterns, a Mewar lake palace. All fit; the moon is W1.
- Colours: maroon and rose on ivory (wedding), turmeric with marigold (haldi), henna green with rani
  (mehendi), night navy (sangeet), merlot (reception). All in the brief's suite colour code; no black or stark
  white grounds.
- Function names: Haldi, Mehendi, Sangeet, Baraat, Pheras, Reception, the community's own words. "Pheras",
  not "Kanyadaan".

## design.json

- Headlines match the cards: "Ananya & Vihaan", "Haldi", "Mehendi", "Sangeet", "Reception".
- Film order: no `order` set, so the engine plays haldi → mehendi → sangeet → wedding → reception, the cards'
  own chronology and this community's order. Correct; leave it unset.
- Particles: W2.
- Credits: `[]` is right. No museum pieces are used (`assets/` holds only `rajwada.js`; all art is drawn).

## Considered, no finding

- **Hashtag set in the text serif, not small caps.** Brief §3.0 says "small caps or the sans, never the
  script". The point is the script. In Cormorant SC the lowercase becomes small caps and the CamelCase word
  breaks in #AnanyaWedsVihaan almost disappear, so the serif roman is the more legible choice. Keep it.
- **No dress code on the Mehendi and Sangeet** (brief P19: "where the function uses one"). A dress code is a
  family fact; the pilot gives none, and I do not add facts.
- **Line count on the wedding card** (13 lines of words plus the ampersand, against about twelve). It matches the
  brief's own model wedding card (invocation, hosts, two invite lines, three name lines, two parent lines,
  date, times, venue); nothing is padding.
- **A joint Haldi for both bride and groom** is a common destination-wedding format; fine.

## Passed to the craft review (outside my lane, not counted in my verdict)

- Film text sizes (handbook "The film", brief 6.4: date, time and venue in Latin at 40 px or more): every card
  sets them at 33–38 px (wedding date 37, times 34, venue 33 SC; function cards date 38 SC, time and venue 36,
  city 33 SC).
- `film.parallax` is not set, so it defaults to 0.25; the handbook asks for 0 on architecture, and every card
  is a jharokha.
- QA warnings: small caps seen at 23.8–25.9 px (hosts, venue, names, city), under the 26 px floor in STUDIO's
  sizes.
