# S01 Rajwada Dusk: verification

Adversarial verify pass, 6 December 2026, after `S01-review-craft.md`, `S01-review-culture.md` and `S01-fixes.md`.
The pilot has no slate entry, so its record is `design.json`, the five cards and `canva.json`. Its facts are the ones
on its cards, checked for consistency, against `culture-type.md` and against `research/notes/calendar-2027.json`
(region north). The design is held to brief sections 2, 4 and 6 as strictly as a new design.

## Verdict

**Pass.** No must remains in the design. Every must and should from both reviews is either fixed in the source and the
render, or declined or handed on for a reason that holds. The render ends with no problems and no warnings, and
`make-film.cjs --contact-only` prints no warnings.

What remains:
- **V1 (should).** The website would set its first line into the wedding's ogee head. The site pack owns this, and the
  hand-off holds.
- **V2–V5 (coulds).** Four small items.
- **Central steps.** Listed at the end.

## Checks run

| Check | Result |
|---|---|
| `node tools/render-design.cjs designs/01-rajwada-dusk` (17:15) | 5 cards; 0 problems; 0 warnings; exit 0 |
| `node films/make-film.cjs designs/01-rajwada-dusk --contact-only` | exit 0, `"warnings": []`; 63.0 s, 21 bars at 84 bpm |
| Site pack: the importer's method (contrast against the zone's mean colour, busyness limit 38) | all five pass (table below) |
| Site layout: a scratch page that copies the formal layout of `artwork.tsx` over `wedding.art.png` | see V1 |

**Film timeline.**

| Scene | Seconds |
|---|---|
| Open | 0–8.57 |
| Haldi | 8.57–17.14 |
| Mehendi | 17.14–25.71 |
| Sangeet | 25.71–34.29 |
| Wedding | 34.29–45.71 |
| Reception | 45.71–54.29 |
| Close | 54.29–63.0 |

The contact sheet confirms:
- Frame 0 is the poster, with the names and the date.
- One ogee-arch transition (0.89 s) is used throughout.
- There are no particles.
- The architecture is still (parallax 0, vignette 0).
- The close holds the names and the date.

The MP4s in `films/01-rajwada-dusk/` date from 15:06, before the fixes. The contact sheet is current.

## Facts

| Card | Date and time on the card | Weekday | Calendar 2027 (north) |
|---|---|---|---|
| Haldi | Thursday, 25 February 2027; 10:00 in the morning | correct | consensus date |
| Mehendi | Thursday, 25 February 2027; 4:00 in the afternoon | correct | consensus date |
| Sangeet | Friday, 26 February 2027; 7:30 in the evening | correct | consensus date |
| Wedding | Saturday, 27 February 2027; Baraat at 7 pm, Pheras at 9:30 pm | correct | consensus date, recommended |
| Reception | Sunday, 28 February 2027; 8:00 in the evening onwards | correct | consensus date |

**No date crosses a closed window.**

**These match on all five cards:**
- Ananya and Vihaan.
- Mrs. Sunita and Mr. Rajesh Sharma.
- Mrs. Meenakshi and Mr. Arvind Rathore.
- Kesar Bagh Palace, Udaipur, with the Courtyard, the Lakeside Lawns, the Durbar Hall and the Terrace.
- #AnanyaWedsVihaan.

There are no straight quotes, and the longest line is 35 characters.

**The invocation** is on `wedding.html` line 28, with `lang="sa"`, in Tiro Devanagari Hindi.
- **Code points.** U+0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965.
  The text is NFC and matches culture-type §2.1. The visarga is U+0903.
- **Shaping.** It is correct at 400%: श्री with its conjunct and ī, then ण, े and ा.
- **Clean.** There is no fallback glyph, no dotted circle and no tracking.
- **Only one.** It is the only non-Latin line in the suite.

## Brief 6.4

| Rule | Wedding | Haldi, Mehendi, Sangeet, Reception |
|---|---|---|
| Date, time and venue in Latin, 40 px or more | 40, 40, 40 | 40, 40, 40; the city line is 40 small caps |
| Other details 30 px, small caps 32 px | 34; the date is 40 small caps | note, dress code and hashtag 34; names and city 40 small caps |
| Names 96–160 px (script 110 px or more) | Pinyon Script 140 | the event title is the hero (212, 192, 204, 172); the couple are a 40 px small-caps line, in the poster order |
| Rules 3 px, foil 5 px | divider rules 3; arch foil 5.2 | the same |
| Essential text inside x 72–1008, y 144–1700 | x 238–842, y 525–1486 | x 233–846, y 604–1544 |
| Names and date inside y 600–1300 | names 732–1127; date 1240–1288 | names 604–652; titles 671–938; date 1160–1208 |

- **The pilot note in 6.4 is answered.** It flagged the date at 37 px and the venue at 32–33 px; all are now 40 px.
- **Hairlines.** Ornament hairlines are 1.15 px. I read 6.4's "rules" as typographic rules, as the craft review did
  (central step 8).

**Contrast, from QA (P21).**

| Card | Contrast |
|---|---|
| Wedding | 8.6–9.2:1 |
| Haldi | 6.3:1; the title 4.46:1, as large text |
| Mehendi | 5.3–6.8:1 |
| Sangeet | 6.6–10.9:1 |
| Reception | 6.8–11.3:1 |

The greyscale copies still read.

## design.json

It is complete for the website pack and the film.

- **Identity.**
  - Slug `rajwada-dusk`, kind suite, style ROYAL, traditions HINDU.
  - Fonts: Pinyon Script, Cormorant Garamond, Cormorant SC and Tiro Devanagari Hindi.
  - No card uses more than three families; the SC cut counts with Cormorant.
- **Site blocks.** All five cards have one:
  - lettering script, align center, backdrop none;
  - emphasis names on the wedding and event on the other four;
  - ink, soft, accent and accent2 on each.
- **Film block.**
  - Score: yaman-sitar in D, seed 11.
  - Transition: arch, with an ogee arch.
  - Paper #f3ead8, gold #b48a46.
  - Particles none on all seven scenes; parallax 0; vignette 0.
- **Credits.** The list is empty, which is right: the suite uses no museum art, and `assets/` holds only `rajwada.js`.

**Site pack, by the importer's method.** "Pixels under floor" is the share of zone pixels where a text colour falls
under its floor.

| Card | Zone (x, y, w×h %) | Busy | Ink | Soft | Accent | Pixels under floor |
|---|---|---|---|---|---|---|
| Wedding | 20, 25, 60×54 | 34.8 | 10.1 | 5.0 | 8.6 | 3.4–3.9% (the sindoor spandrels) |
| Haldi | 20, 29, 60×50 | 8.7 | 6.3 | 5.5 | 5.1 | 0.7% or less |
| Mehendi | 20, 29, 61×50 | 8.2 | 6.7 | 5.3 | 6.7 | 0.7% or less |
| Sangeet | 22, 29, 56×53 | 5.1 | 10.9 | 6.6 | 7.4 | 0.7% or less |
| Reception | 20, 29, 61×50 | 5.5 | 11.2 | 6.8 | 11.2 | 0.7% or less |

The four function cards use the event layout, which centres its column in the zone (`artwork.tsx` line 157), so
their first line sits clear of the arch head. The wedding uses the formal layout, which pins its first line to the top
of the zone: see V1.

## Review findings: status

Each fix below was checked in the source and in the new render, with zoomed crops.

| Finding | Status | Evidence |
|---|---|---|
| C1 Reception crescent and palace (must) | fixed | The moon layer is gone. Jag Niwas is a flat lake palace: canopies without onion bulges, kalash finials, lamp-gold windows and broken reflections. |
| C2 Sangeet lanterns (must) | fixed | `RD.lantern` is gone. The bulb strings hang from the chhajja and the domes, all above y 350, all from structure. |
| C3 Wedding palette (must) | fixed | A reverse-printed sindoor jharokha (#a3201b) on ivory, in maroon ink with one gold foil arch rule. K-means: ivory 75.8%, red 12.1%. The parchment-like cluster (#e0d0c0, 10%) is a downsampling blend of maroon type on ivory, not an ink. This is the brief's own North anchor, so A4 passes. |
| C4 Haldi wash (must) | fixed | Flat #efc96c field, with flat green and rani inks. Warm share 96.1% (mostly the cream sheet), green 2.7–3.0%. The finisher's "target cannot be reached" holds, and A1 passes. |
| C5 Mehendi henna grammar (must) | fixed | One line weight plus dots: a scalloped dot edging, a drop at the crown, and keri in the henna hand. |
| C6 Film block (must) | fixed | As above; the contact sheet confirms it. |
| C7 Wedding band and line limit (must) | fixed | Names and date inside y 600–1300; 12 lines. Lake Pichola Road goes to the WhatsApp message (central step 2). |
| C8 Details below the film minimum (must) | fixed | Date, time, venue and city are 40 px on all five cards; lone lines are 34 px or more. |
| C9 Type sprawl (must) | fixed | Three sizes per card. |
| C10 Paper tooth (must) | fixed | `RD.toothFilter` on every field. My flat-area grain ratios (field to sheet) are 1.21, 1.04, 1.05, 1.01 and 0.81, all within 25%. The wedding's lower sindoor grain (0.08) is reasoned and right. |
| C11 Canva visarga (must) | handed on; the reason holds | This stage may not use Canva. The source is right (U+0903). `canva.json` keeps `text_ok: false` and `fix_in_canva`, so the template stays gated (central step 1). |
| C12 Small-caps tracking (must) | fixed | .12em throughout; hosts in roman 34; venue in roman 40. |
| C13 Too many colours (must) | fixed | Four or five colours per card, type colour included. |
| C14 Rules below the film minimum (must) | fixed | Divider rules 3 px; foil 5.2 px. |
| C15 Haldi site accent (must) | fixed | #b0236f: 5.1:1 against the zone mean, 4.74:1 at the first percentile. |
| C16 Invitation register (should) | fixed | "request the honour of your presence / at the wedding of their daughter". |
| C17 Two time lines (should) | fixed | "Baraat at 7 pm · Pheras at 9:30 pm", in roman 40 with lining figures. |
| C18 Air around the names (should) | fixed | A 40 px row gap above "Ananya" and 48 px below "Vihaan"; seen in the crops. |
| C19 Dress codes; Reception register (should) | fixed in part; the decline holds | A Rathore-only host line, with the groom first, would add a fact that is not on the record. |
| C20 One grid (should) | fixed | Shared tops: names 604, title about 674–700, note 960, divider 1094, date 1160, time 1216, venue 1290, city 1338, last line 1450. |
| C21 Notes (should) | fixed | The three notes are plain and specific. |
| C22 Stroke family (should) | fixed | One ornament weight per card (hairline 1.15, rule 2.4). |
| C23 Jaali phase (should) | fixed | The cuts are symmetric on opposite edges. |
| C24 Hashtag (could) | applied in part; the decline holds | Small caps at 34 px would be seen at 24.5 px, under the 26 px floor; at 40 px the hashtag would rival the date. |
| W1 Moon (must) | fixed by removing the moon | The full-moon alternative is rightly declined: on 28 February 2027 at 8 pm the moon is 22.1 days old, 51% lit and below the horizon. |
| W2 Particles (must) | declined; the reason holds | C6 is a must, T1 asks for no particles, and the engine's petals cover the whole frame. On the earlier film a petal crossed the date. |
| W3 Canva visarga (must) | handed on; the reason holds | As C11. |
| W4, W5 (should) | fixed | Through C16 and C19. |
| W6 (should) | declined; the reason holds | Superseded by C21, which avoids repeating "morning". |
| W7, W8, W9 (could) | fixed, or applied in part with sound reasons | — |

## Fresh look

I looked at the contact sheets, each card at 390 px, zoomed crops of every card's text, names, details and ornament,
the greyscale art and the text-free art.

- **AI look, clip art or generic.** None found. The suite is one constructed jharokha (`RD.G.arch`), printed in flat inks with tooth:
  - a ribbed chhatri dome, corner kiosks with arches cut from panels, and a jaali phased to its box;
  - butis as a print pattern;
  - a toran of tied marigolds and leaves, with drops counted 3, 4, 3;
  - henna in one weight;
  - a lit jaali behind a navy lattice;
  - the Jag Niwas silhouette on Pichola.

  Nothing is a stock motif, a gradient, a glow or a photo texture.
- **Facts, names, weekdays and script.** All consistent (see Facts).
- **Shaping and fonts.** Correct; no fallback.
- **Phone legibility.** Every line reads at 390 px. The smallest text is 34 px on the card, about 12 px on the phone;
  small caps are 40 px.
- **Culture.**
  - The Ganesh invocation is in Sanskrit, with the right `lang`.
  - Baraat comes before the Pheras on an evening muhurat.
  - Haldi and Mehendi share a day, the Sangeet is the night before, and the Reception is the night after.
  - Haldi is turmeric and marigold, and the dress codes fit each function.
  - No moon is drawn where none would be.
- **Nothing is cut off.** All text and ornament are inside the page and the safe areas.
- **`.art.png`.** All five are complete, calm pieces, each with a clear window where the text was.
- **One hand.** One jharokha, one type system, one divider and one date block. Each function changes the wall
  colour (sindoor, turmeric, sage, indigo, wine) and the threshold ornament.

## Remaining issues

### V1 · should · wedding · the website's first line runs into the ogee head

- **Owner.** Central. This is S01-fixes central step 4; the hand-off holds.
- **Where.**
  - The measured zone: `out/wedding.qa.json` gives `textZone` 20, 25, 60×54. That is the box of the card's text
    padded by 2%, so its top is at y 480.
  - The site's formal layout (`src/lib/templates/layouts/artwork.tsx` line 184, `justifyContent: 'space-between'`)
    pins its first line to the top of the zone.
- **Problem.**
  - **The window is narrow at the top of the zone.** Width inside the window's inner hairline:

    | y | Width inside the hairline |
    |---|---|
    | 480 | 127 px |
    | 500 | 206 px |
    | 520 | 330 px |
    | 540 | 427 px |
    | 560 | 494 px |
    | 600 | 585 px |

  - **The simulation shows a collision.** I copied the site's layout over `wedding.art.png`. The site's invocation sets
    at 32 px, inked across x 408–672 and y 485–517. Both outer dandas cross the inner hairline, and the right one
    touches the gold foil.
  - **The invocation is optional.** `artwork.tsx` line 146 shows it only when the couple has one (`c.invocation &&`).
    Without it, the host line comes first; it is about 440 px wide and would lie across the arch head and the sindoor
    spandrels, where maroon on sindoor is about 1.5:1.
  - **The importer passes it anyway** (busy 34.8 against 38; ink 10.1:1) because it measures the zone's mean colour.
- **Why the card is not at fault.**
  - The card's own text clears the arch by about 50 px.
  - The collision comes from the 2% padding plus the top pin.
  - Lowering the card's text far enough would break the 600–1300 band for the date, which has 12 px of slack.
- **Fix (central).**
  1. In `tools/make-site-pack.cjs`, let a card's `site` block carry a `textZone` that overrides the measured one.
     It is still widened to the importer's minimum.
  2. Set the S01 wedding to `"textZone": {"x": 20, "y": 29, "w": 60, "h": 50}`.
  3. Check the result:
     - the zone top is then at y 557, where the window is about 485 px wide inside the hairline;
     - the bottom stays at 79%;
     - a height of 50 is above the floor of 45;
     - busyness falls once the spandrels leave the zone.

  Alternatively, let the formal layout centre its column, as the event layout does.
- **Stopgap in the design's lane**, only if neither central fix lands before the pack is built.
  - On `wedding.html` line 28, change `top:516px` to `top:528px`. qa `textZone.y` becomes 26, and the simulated site
    invocation then clears the hairline by about 12 px.
  - This helps only when the couple has an invocation.

### V2 · could · film (open scene) · the venue is not in the open scene

- **Owner.** Central (the engine).
- **Where.**
  - `films/_engine/invite.js` line 296: the open scene keeps groups 1–3 and the date.
  - `films/make-film.cjs` line 129: `open_full` is set only for cuts, and the film block cannot set it.
- **Problem.**
  - Brief 6.3 asks for names, date and venue readable in the first 10 s, "the open scene does this".
  - The wedding's own venue line first arrives at about 37 s: the wedding scene starts at 34.29 s, and its venue
    comes in at about 3 beats.
  - This suite meets the rule only because every function is at one palace. The Haldi's "The Courtyard, Kesar Bagh
    Palace / Udaipur" is readable at about 9.9 s: the scene starts at 8.57 s, and the venue fades in from 1.5 beats.
  - A suite with a different first venue would fail.
- **Fix (central).** Keep the venue in the open scene:
  `items.filter((x) => x.group <= 3 || x.role === 'date' || x.role === 'venue')`. Alternatively, let make-film pass
  `open_full` from the film block. S01 needs no change.

### V3 · could · Haldi, Mehendi, Sangeet, Reception · two time styles in one suite

- **Where.** The `data-role="time"` line at top 1216 on the four function cards, against the wedding's at 1374.
- **Problem.**
  - The wedding has "7 pm · 9:30 pm".
  - The function cards have "10:00 in the morning", "4:00 in the afternoon", "7:30 in the evening" and "8:00 in the
    evening onwards".
  - Both styles are correct, but P20 asks for one date block across the suite, and ":00 in the morning" mixes clock
    figures with words.
- **Fix.** Set the four time lines as "10 am", "4 pm", "7:30 pm" and "8 pm onwards", in roman 40 with lining figures,
  as on the wedding.

### V4 · could · wedding · the invocation's closing gap

- **Where.** `wedding.html` line 28: `<span style="margin-right:-.16em">नमः</span>`.
- **Problem.**
  - At 400%, the gap between नमः and the closing ॥ is still about 5 px wider than the gap after the opening ॥.
  - The dandas do not bracket the words evenly. This cannot be seen on a phone, but it can be seen in the PDF or a
    print.
- **Fix.** Change `margin-right:-.16em` to `margin-right:-.30em`, then compare the two gaps at 400%.

### V5 · could · Reception · a comment gets the moon wrong

- **Where.** `reception.html` line 59. The comment calls the moon on 28 February 2027 "a waning crescent".
- **Problem.** The moon is 22.1 days old and 51% lit, at last quarter. The art is right, since it draws no moon, but a
  later editor could act on the comment.
- **Fix.** Make it read "a waning half moon (last quarter, about 51% lit) that rises near midnight".

## For the central team

1. **Canva (C11, W3).**
   1. Re-import all five cards; every one has changed.
   2. Run `tools/canva-textcheck.cjs`.
   3. The wedding template stays gated (`text_ok: false`, `fix_in_canva`) until नमः ends in U+0903. Get it by a hand
      correction, with the user's approval, or by pasting the line from `wedding.html`.
   4. Check that the parents line survives: the invocation grew from 32 px to 34 px, and an earlier import
      (DAHc9qTHGHY) dropped that line.
2. **WhatsApp message.** It carries "Lake Pichola Road, Udaipur", which left the card under C7.
3. **Full film render.** The MP4s predate the fixes.
4. **Site pack.** V1: a per-card `textZone` override, with the wedding at 20, 29, 60×50.
5. **Film engine and brief 6.3.** V2.
6. **Website script face.**
   - `src/lib/templates/layouts/shared.tsx` line 14 sets `FONT.script` to Great Vibes, which A20 lists as a default
     Canva wedding script.
   - S01's lettering `script` would set Ananya and Vihaan in Great Vibes, not the cards' Pinyon Script. `royal` and
     `serif` also use it.
   - Fix: add Pinyon Script to the site, or let a site block name its own names face.
7. **Website Indic tracking.** `artwork.tsx` line 146 gives the invocation `letterSpacing: '0.04em'`. Brief 4.4 never
   tracks Indic text. Set it to 0 for `FONT.indic`.
8. **Brief 6.4 against P6.** Brief 6.4 says "Rules and hairlines 3 px", while P6 asks for fine ornament hairlines. S01
   keeps 3 px type rules and 1.15 px ornament hairlines, as the craft review read it. Settle this in the brief.
9. **STUDIO.md against template-packs.md.** STUDIO.md calls all four site palette colours, accent2 included, text
   colours at 4.5:1. `docs/template-packs.md` line 97 makes accent2 the photo placeholder fill. S01 follows
   template-packs and uses a wall colour for accent2. Reconcile the two documents.
