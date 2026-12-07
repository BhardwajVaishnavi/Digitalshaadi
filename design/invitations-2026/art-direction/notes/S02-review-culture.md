# S02 Kalava Knot: culture-and-words review

Reviewer: culture and words. This review is independent: I did not make this design. Written 7 December 2026; the
file times below are UTC.

## Scope and sources

The review covers:

- every word on the five cards: `wedding.html` (Shubh Vivah), `haldi.html` (हल्दी), `mehendi.html` (मेहंदी),
  `sangeet.html` (महिला संगीत) and `reception.html` (आशीर्वाद समारोह);
- the five Devanagari runs, on the cards and in the film's exported text layers;
- the tradition, for a North Indian Hindu family of the Hindi belt: the Sinhas of Patliputra Colony, Patna, and the
  Srivastavas, who host the reception on Boring Road;
- the haldi's kalash, the one ritual object drawn whole;
- `design.json`: the headlines, the published concept, the film block's order and particles, and the credits.

I checked it against these sources:

- `slate.json` id S02 (concept, cards, events, people, hashtag, `script_lines`, film, risks), with facts and
  `script_lines` verbatim.
- PRODUCTION.md: "The words", "The cards", "The film" and "Review severity".
- STUDIO.md: Typography.
- `research/notes/culture-type.md`: §2.1 (the Ganesh invocation and its code points), §3.1 (register, host line,
  bride's card), §3.4 to §3.6, §3.7, §3.9 (reception and आशीर्वाद समारोह), §3.10 (copy that reads as template), §4.3,
  §5.2 and §5.3, and §6.
- `research/notes/copy-deck.json`: `functions.MEHENDI` and `functions.SANGEET` (its note: "Mahila Sangeet (UP/Rajasthan,
  ladies only)").
- `research/brief.md` §3: 3.0, 3.4 (Haldi), 3.5, 3.6 (Sangeet: "Ladies or Mahila Sangeet"), 3.8, 3.9 and 3.14, and
  §7 item 14 (the open naming question).
- The slate-level culture review, `slate-review-culture-part1.md`: no S02 findings; 11:15 pm pheras inside the
  21 January 2028 window.
- The designer's notes, `S02-design.md`, for the final positions and the order of the last changes.

**The renders and film are current.**

- The card renders in `out/*` date from 02:09:26 to 02:10:19. They are newer than all of these:
  - the cards: `wedding.html` 00:44:35, `reception.html` 01:45:29, `mehendi.html` 02:01:09, `sangeet.html`
    02:04:48 and `haldi.html` 02:09:24;
  - `design.json`, 01:45:58.
- `assets/kalava.js` is later (02:14:32), but the only change since the 02:12:52 snapshot commit is a doc comment
  on `KK.ghungroo` (`git diff`: 4 comment lines, no code). The left leaf (374 px) and the base (1756) went in before
  the final suite render (`S02-design.md`, "Final": one haldi refinement, then the full suite render), and the
  designer's measured leaf tips (≈ 1086 and 1096) match 374 px.
- `out/check.json` has 0 problems and 0 warnings.
- The film contact sheet (02:11:44) and the `film.json` it was made from (02:11:34) are newer than all of the
  above; the film's text layers in `films/02-kalava-knot/cards/` date from 02:10:43 to 02:11:18.

## Verdict

**Ship after the musts and shoulds.** There is no must. There are two shoulds and three coulds:

- W1 (should): the haldi's kalash is dressed wrongly: the mango leaves and the doob are tucked under the cord on the
  outside of the neck, where the slate put them, instead of standing in the mouth. Needs the AD's ruling.
- W2 (should): the Mahila Sangeet card never says in English that it is the women's evening.
- W3 (could): "henna" on the Mehendi card, where the family says Mehendi.
- W4 (could): the same courtyard is "the aangan" on one card and "the courtyard" on another (slate facts; AD rules).
- W5 (could): the gallery concept in `design.json` has straight apostrophes and describes only the wedding card's
  type.

The words are right where it matters. Every fact is the slate's, every weekday is right, all five Devanagari runs
are the slate's code points and shape correctly on the cards and in the film, the invocation is the community's
own and appears once, and the suite runs in this family's order.

## Findings

### W1 · should · haldi · the leaves and the doob are tucked under the cord outside the kalash, not set in its mouth

- **Where:** `haldi.html`, the kalash in the `#knot` layer, drawn by `KK.kalashWind` in `assets/kalava.js`: the two
  `KK.leaf` calls and the `KK.doob` call at lines 776–778, passed to `KK.scene` as `under: { knot: art }` (line 786).
  In the render: x ≈ 390–690, y ≈ 1085–1435.
- **Problem:**
  - A kalash is dressed the same way in every Hindu home in Bihar and UP: the mango leaves (pancha pallava,
    usually five) stand in its mouth with their stalks in the water, often under a coconut; the mauli is wound
    round the neck; the doob goes into the water or among the leaves. Leaves are never tucked under the mauli on
    the outside.
  - Here the leaf and doob stalks start on the neck at y0 + 42 to y0 + 58 (card y ≈ 1417–1433), under the third and
    fourth wraps. They are drawn after the vessel, so they cross in front of the lip (1323–1343) and rise
    230–240 px above it.
  - They stand nearly upright (−69° and −112°, 21° and 22° off vertical), 352 and 374 px long against a 433 px
    vessel, with nothing on the mouth. The object reads half as a sapling in a brass pot. Anyone who has set up a
    kalash for a puja will see that it is dressed wrongly.
  - The designer drew what the slate asked: "two mango leaves and a doob sprig tucked under the cord at the
    kalash’s rim" (`art_source.notes` and the concept; `cards[1].mood` says "mango leaves tucked in"). The
    slate-level review did not catch it. So the AD rules, and the slate's wording should change with the card so a
    later design does not repeat it.
- **Fix:** set the leaves and the doob in the mouth.
  - In `KK.kalashWind`, start the stalks inside the mouth: on the mouth ellipse (y ≈ `lipY` + 2, that is base − 423),
    within cx ± 60. Draw them after `K.svg`, then draw the lip's front band over their stalks: brass fill between
    the mouth's front curve and the `front` curve of `KK.kalash`, with its 1.6 px dark edge redrawn. They then come
    out of the opening.
  - Fan them: about −140° and −40° (50° off vertical), the tips falling a little. About 300 px each, so 260–280 px
    of blade shows above the lip. The doob stands between them, about −95° and 150 px.
  - Keep the five-turn wind on the neck as it is. Nothing goes under the cord.
  - Optional, for the AD: five leaves (pancha pallava) at about −150°, −120°, −90°, −60° and −30°, the upright one
    shortened to about 220 px. That also raises the leaf green toward the slate's 4% (now 1.85%). Add a coconut
    only if the AD wants one, and no swastika.
  - Check afterwards: the two fanned tips sit near y 1140, lower than today's 1086, so "Dress code: yellow" (ink
    ends 1007.5) keeps its clearance; with five leaves keep the upright tip at y 1070 or lower (at least 60 px
    clear). Re-measure the haldi hue shares.

### W2 · should · sangeet · the English never says that this is the women's evening

- **Where:** `sangeet.html`, `data-role="invite"` (top 822 px): "Come and sing for Pragya".
- **Problem:**
  - In UP and Bihar the Mahila Sangeet is the ladies' evening: copy-deck `functions.SANGEET.note` ("Mahila Sangeet
    (UP/Rajasthan, ladies only)"), brief §3.6 ("Ladies or Mahila Sangeet"), and the slate's own mood for this card,
    "the women’s dholak evening".
  - Only the Devanagari title says so (महिला, women). Guests who do not read Devanagari (friends and colleagues from
    outside the Hindi belt, or abroad) get the same WhatsApp. They read "Come and sing for Pragya", "7 pm onwards ·
    Dinner to follow" and the address, and the whole family may come.
  - Every other card says what its function is in its English line: "Pragya’s Haldi", "an afternoon of henna", "at
    the wedding of their daughter", "at the reception of their son". This one does not.
  - The line is the designer's, not the slate's (the slate fixes only "one invitation line naming Pragya").
- **Fix:** change the line to **"Ladies, come and sing for Pragya"** (32 characters). It stays one line and one
  sentence, in the italic; nothing else moves. If the AD would rather name the function in English, "Ladies’ Sangeet
  for Pragya" (26 characters) also works.

### W3 · could · mehendi · "henna" is the outsider's word; the family says Mehendi

- **Where:** `mehendi.html`, `data-role="invite"` (top 1064 px): "An afternoon of henna for Pragya".
- **Problem:**
  - Hindi-belt families say "mehendi" in English, for the paste and for the function (culture-type §3.5: "Hindu North
    families use 'Mehendi'"). The slate's headline and the card's title are Mehendi and मेहंदी.
  - "Henna" is the word written for someone outside the family, and it sounds translated (culture-type §3.10 lists
    English glosses among the template tells).
  - The Haldi card already uses the family's word ("Pragya’s Haldi"), so the Mehendi card should too.
- **Fix:** **"An afternoon of Mehendi for Pragya"** (34 characters, within the limit; capitalised as the suite
  writes its functions: Haldi, Baraat, Pheras).

### W4 · could · haldi and sangeet · one courtyard, two names

- **Where:** `haldi.html`, `data-role="venue"` (top 783 px): "Sinha Niwas, the aangan"; `sangeet.html`,
  `data-role="venue"` (top 1140 px): "Sinha Niwas, the courtyard".
- **Problem:** Both are slate facts (`events` haldi and sangeet, venue). They are the same house, and an aangan is a
  courtyard. A guest holding both cards may wonder whether they are two places.
- **Fix:** The AD rules; the finisher changes nothing until then, because these are facts. My recommendation:
  **"Sinha Niwas, the aangan"** on both cards (the family's own word, 23 characters), with the slate's sangeet venue
  changed to match. If they really are two different spaces, keep both as they are.

### W5 · could · design.json (not a card) · the gallery concept has straight apostrophes and describes only the wedding card's type

- **Where:** `design.json` → `concept`. `tools/make-gallery.cjs` prints it on the client gallery.
- **Problem:**
  - "the bride's family … the groom's family" use U+0027. PRODUCTION.md, "The words": real apostrophes.
  - "the type is one kumkum-brown ink: Bodoni Moda italic for the people, roman for the facts, the invocation in Tiro
    Devanagari Sanskrit" is true of the wedding card only. The Mehendi, Mahila Sangeet and Aashirwad Samaroh cards
    are set in light inks, and Rozha One sets the four function titles.
- **Fix:**
  - "the bride's family invites above the cord, the groom's family and the muhurat sit below it" becomes
    **"the bride’s family invites above the cord, the groom’s family and the muhurat sit below it"**.
  - "the type is one kumkum-brown ink: Bodoni Moda italic for the people, roman for the facts, the invocation in Tiro
    Devanagari Sanskrit." becomes **"the type is one ink on each card (kumkum brown on the wedding card): Bodoni Moda
    italic for the people, roman for the facts, Rozha One for the four function titles and Tiro Devanagari Sanskrit
    for the invocation."**

## The evidence

### Every line, card by card (from the HTML; the QA files agree)

| card | role | top | text | source |
|---|---|---|---|---|
| wedding | invocation (`lang="sa"`) | 239 | ॥ श्री गणेशाय नमः ॥ | `script_lines` |
| wedding | hosts | 340 | Smt. Kavita & Shri Ranjeet Sinha | `people.bride_parents` |
| wedding | invite | 402 | request the honour of your presence / at the wedding of their daughter | slate concept |
| wedding | bride / groom | 580 / 832 | Pragya / Saurabh (the gathbandhan between, no "with") | `people`, concept |
| wedding | parents | 1034 | son of Smt. Anita & / Shri Pramod Srivastava | `people.groom_parents` |
| wedding | date, time | 1236, 1298 | Friday, 21 January 2028 · Baraat 7:30 pm · Pheras at 11:15 pm | `events` |
| wedding | venue, address | 1404, 1466 | Kesariya Vatika Marriage Lawns · Bailey Road, Patna, Bihar | `events` |
| haldi | title (`lang="hi"`) | 231 | हल्दी | `script_lines` |
| haldi | invite | 465 | Join us for Pragya’s Haldi | designer (culture-type §3.4's own line) |
| haldi | date, time | 615, 677 | Thursday, 20 January 2028 · At 10:30 am · Brunch to follow | `events` |
| haldi | venue, address, dress | 783, 845, 951 | Sinha Niwas, the aangan · Patliputra Colony, Patna, Bihar · Dress code: yellow | `events` |
| mehendi | title (`lang="hi"`) | 830 | मेहंदी | `script_lines` |
| mehendi | invite | 1064 | An afternoon of henna for Pragya | designer (W3) |
| mehendi | date, time | 1214, 1276 | Tuesday, 18 January 2028 · From 3 pm · Hi-tea | `events` |
| mehendi | venue, address, dress | 1382, 1444, 1550 | Sinha Niwas · Patliputra Colony, Patna, Bihar · Dress code: colourful | `events` |
| sangeet | title (`lang="hi"`) | 440 | महिला संगीत | `script_lines` |
| sangeet | invite | 822 | Come and sing for Pragya | designer (W2) |
| sangeet | date, time | 972, 1034 | Wednesday, 19 January 2028 · 7 pm onwards · Dinner to follow | `events` |
| sangeet | venue, address, note | 1140, 1202, 1308 | Sinha Niwas, the courtyard · Patliputra Colony, Patna, Bihar · Dholak and the family’s own songs | `events` (the note without "dress code optional") |
| reception | title (`lang="hi"`) | 112 | आशीर्वाद / समारोह (broken at the space, as the slate says) | `script_lines` |
| reception | hosts | 577 | Smt. Anita & Shri Pramod Srivastava | `people.groom_parents`, events note |
| reception | invite | 639 | request the pleasure of your company / at the reception of their son | slate concept |
| reception | groom / bride | 817 / 971 | Saurabh / & Pragya | `people`, concept |
| reception | date, time | 1170, 1232 | Saturday, 22 January 2028 · 7:30 pm onwards | `events` |
| reception | venue, address | 1338, 1400 | Amaltas Banquet Hall · Boring Road, Patna, Bihar | `events` |

- Line counts: wedding 12, the three function cards 7 each, reception 11. The handbook's limit is about twelve.
- The lines of 35–36 characters ("request the honour of your presence", "request the pleasure of your company", "Smt.
  Anita & Shri Pramod Srivastava", "Baraat 7:30 pm · Pheras at 11:15 pm") are all the slate's own words.
- Nothing is invented and nothing the card needs is missing, apart from W2. The hashtag is on no card: it is one
  optional line, and the slate's wedding note says the card has no room for it.

### Devanagari, code point by code point (the slate and the cards are identical)

| run | lang | code points |
|---|---|---|
| ॥ श्री गणेशाय नमः ॥ | sa | 0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965 |
| हल्दी | hi | 0939 0932 094D 0926 0940 |
| मेहंदी | hi | 092E 0947 0939 0902 0926 0940 |
| महिला संगीत | hi | 092E 0939 093F 0932 093E 0020 0938 0902 0917 0940 0924 |
| आशीर्वाद समारोह | hi | 0906 0936 0940 0930 094D 0935 093E 0926 0020 0938 092E 093E 0930 094B 0939 (the card puts `<br>` for the 0020) |

- The visarga is U+0903, never a colon. The double danda is U+0965, with a space inside each. आशीर्वाद is spelt with
  the reph on व (not the common misspelling आर्शीवाद).
- Faces: Tiro Devanagari Sanskrit at 44 px for the invocation, Rozha One at 150 px for the four titles (approved at
  70 px and up). Line-height 1.55. No letter-spacing anywhere (QA `tracked: false` on every run). Every character is
  in each face's cmap, so there is no fallback.
- Shaping, at zoom on the cards and again in the film's exported layers: श्री's conjunct, the real visarga in नमः,
  both double dandas, ल्द in हल्दी, the e-matra and anusvara of मेहंदी, the i-matra of हि and the anusvara of सं in
  महिला संगीत, the reph of आशीर्वाद over वा, and the o-matra of रो. No dotted circle, no broken conjunct.

### Times and dates

- I computed every weekday myself, and all are right: Tuesday 18, Wednesday 19, Thursday 20, Friday 21 and Saturday
  22 January 2028.
- All five dates fall after Kharmas (16 December 2027 to 14/15 January 2028). 21 January 2028 is on the north
  muhurat lists, and the slate-level review placed 11:15 pm inside its window.
- The time words follow the handbook: "at" for the Pheras and the Haldi (rites), "From 3 pm" for the Mehendi,
  "onwards" only for the Mahila Sangeet and the reception (parties with dinner). "Baraat 7:30 pm" is the slate's.
- Times are consistent across the suite: "10:30 am", "3 pm", "7 pm", "7:30 pm", "11:15 pm", lower-case with a space.

### The English

- Natural Indian English, short, one invitation sentence per function card. No cliché, no exclamation mark.
- The register follows culture-type §3.1: "honour of your presence" for the bride's family's wedding (the pheras),
  "pleasure of your company" for the groom's family's reception. Host lines name both parents by first name, with
  Smt. and Shri throughout (no mixed honorifics).
- Apostrophes are U+2019 on every card (Pragya’s, family’s). The middle dot is U+00B7. No straight quotes, no dashes
  needed, no small caps real or faked.
- Bodoni Moda's figures are lining by default and the date and time lines also ask for `lining-nums`; "2028",
  "10:30" and "11:15" are lining in the zoomed crops. The ampersands are Bodoni Moda's own (italic in the host lines
  and names).

### The tradition

- ॥ श्री गणेशाय नमः ॥ is the Hindi-belt default (culture-type §2.1, `hindu-ganesh`), once, at the head of the wedding
  card; no function card repeats it.
- No deity, person or face is drawn; no Ganesha clip art, no swastika.
- The functions carry the community's own names: Shubh Vivah, हल्दी, मेहंदी, महिला संगीत and आशीर्वाद समारोह (culture-type
  §3.9 gives आशीर्वाद समारोह first for the groom's family's reception). "Baraat" and "Pheras" are the words the
  family uses.
- The objects belong to the community: the red-and-saffron kalava, the gathbandhan between the names (the bride's
  family above the cord, the groom's below), the brass kalash with the mauli on its neck (W1 apart), the paranda-like
  braid with tassels for the Mehendi, ghungroo for the women's dholak evening, and a bow with latkans for the
  reception.
- The colours carry no wrong meaning: ivory with kumkum brown and the red cord for the wedding, turmeric for the
  Haldi, henna olive, a deep teal night, and bottle green with champagne type. Nothing white-only, nothing black.

### design.json and the film

- The headlines are the slate's: Shubh Vivah, Haldi, Mehendi, Mahila Sangeet, Aashirwad Samaroh.
- The film block is the slate's: bhupali-santoor in E, seed 7, fade, particles `none` on every scene, parallax 0,
  vignette 0, shimmer 0, grain 0.03.
- The order is this family's, which is the calendar's: Mehendi (18), Mahila Sangeet (19), Haldi (20), the wedding
  (21), the Aashirwad Samaroh (22). The contact sheet runs open (the wedding card) → mehendi → sangeet → haldi →
  wedding → reception → close (66 s).
- `credits` is empty, which is right: the cards use no museum art (`assets/` holds only `kalava.js`; the HTML
  loads no image).

## Considered and not raised

- **No invocation on the Aashirwad Samaroh card.** The handbook says once, at the top, and the slate fixes the
  reception's lines; non-Latin text cannot be added outside `script_lines`.
- **"Baraat 7:30 pm" without "at" or "Swagat".** It is the slate's line. The baraat is an arrival, not a rite, and
  "Baraat Swagat 7:30 pm · Pheras at 11:15 pm" would be 42 characters.
- **The gathbandhan drawn in kalava, not in the bride's chunri and the groom's patka.** That is the concept's device;
  the knot is the ritual's own.
- **The −0.30em margin on नमः** (the wedding invocation's `<span>`). It closes the space before the last ॥; it is
  spacing between words, not tracking inside one, and shaping is unaffected. Canva will drop it (a craft and Canva
  matter, not a cultural one).
- **`film.json` carries `"arch": "pointed"`** while `design.json` has `null`. `make-film.cjs` fills in its default,
  and with the fade transition the engine never draws an arch (`films/_engine/invite.js`, `transition()`: the fade
  branch returns first). No pointed arch appears in the film.
- **The suite's name, "Kalava Knot", and the handbook's "tying the knot" cliché.** The name is the studio's; it
  appears only in the gallery and the film's metadata, and it names a literal knot. No card carries it.
- **"Hi-tea", "Dress code: yellow" and "Dress code: colourful" in lower case.** The slate's words, and normal on
  Indian cards.
- **No RSVP, no दर्शनाभिलाषी or स्वागतोत्सुक family line, no बाल मनुहार.** The slate gives none, and the handbook
  allows a closing family line only when the slate does.
- **The kalash has no coconut and no roli swastika.** Both are optional on a drawn kalash; leaving the swastika off
  avoids a misreading by guests abroad.
- **The Mahila Sangeet has no dress code.** The slate says "dress code optional" and gives the dholak line instead.
- **The `<title>` of `wedding.html`** reads "Kalava Knot · Wedding", while the other four use the community's names.
  It shows only as the browser or PDF title; "Kalava Knot · Shubh Vivah" would match if anyone edits the file.
- **Both surnames are Chitraguptavanshi Kayastha names in Bihar and UP.** Some such families print ॥ श्री चित्रगुप्ताय
  नमः ॥ beside the Ganesh invocation. The Ganesh line is the app default and right for the community; the second line
  is the family's choice, not a fault, and could not be added here anyway.

## For the AD

1. **W1** changes what the slate asked for. If you agree, change the slate's wording too (`art_source.notes`, the
   concept's "tucked under it at the rim", `cards[1].mood`'s "mango leaves tucked in") to "two mango leaves and a
   doob sprig standing in the kalash’s mouth".
2. **W4** is a fact: say which word the family uses, and whether the Haldi and the Mahila Sangeet are in the same
   courtyard.
3. **W2** has two wordings; the finisher uses the first unless you choose the second.

## Scratch files

My crops and scripts are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S02/culture/`. The
craft reviewer (and earlier the designer) work in the same `work/S02/` folder; the clash overwrote my first
`crop.cjs`, so everything of mine is in `culture/` with a `cc-` prefix.

- `cc-titles2.png`, `cc-reph.png` and `cc-reph2.png`: the four Rozha One titles and आशीर्वाद's reph, zoomed.
- `cc-film-inv.png` and `cc-film-titles.png`: the film's exported Devanagari layers (`cc-film-deva.png` is the same
  at 1×).
- `cc-figs.png` and `cc-amp.png`: figures, the middle dot, apostrophes and ampersands.
- `cc-kalash.png` and `cc-lip.png`: the kalash, its leaves and the lip (W1).
- `cc-phone.png`: the cards at phone size. `cc-contact.png`: the film contact sheet.
- `cc-crop.cjs`, `cc-layers.cjs` and `cc-cmap.cjs`: the crop helper, the film-layer stacker and a cmap reader for
  the font coverage check.
- `../scripts1.png`: my first Devanagari crop, made before the folder clash.
