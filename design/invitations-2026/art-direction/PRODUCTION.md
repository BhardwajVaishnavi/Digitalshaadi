# Producing a design from the slate

This is the shared handbook for everyone who works on one design of the 2026–27 collection: the
designer, the two reviewers, the finisher, the verifier and the Canva importer. It sits on top of
`studio/STUDIO.md` (read that first, in full) and adds what the slate and the production run need.

Paths below are relative to `design/invitations-2026/` unless they start with `/`. The research folder
is `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/`
(called `research/` here).

## What you are given

- **Your brief**: your design's entry in `art-direction/slate.json` (find it by `id`, e.g. `S04`) and its
  section in `art-direction/SLATE.md`. The slate fixes the concept and signature device, the community
  and its function names, the palette, the fonts, the art source (museum pieces by catalog id), the film
  settings, the facts (names, parents, dates with weekdays, times, venues, hashtag) and every non-Latin
  line (`script_lines`).
- **The studio**: `studio/STUDIO.md` (quality bar, card anatomy, roles, layers, typography, craft,
  design.json), `studio/lib/craft.js` (its header documents the helpers).
- **The pilot**: `designs/01-rajwada-dusk/` (look at `out/sheet.png` and `out/sheet-phone.png`, and read
  `wedding.html` and `assets/rajwada.js` to see how a suite shares one motif script). It is the
  minimum bar for finish, and your design must look nothing like it.
- **The research**: `research/brief.md` (section 2 holds the AI-look and premium-craft checklists every
  reviewer applies; section 3 the function-by-function rules; section 4 the typography system),
  `research/notes/culture-type.md` (invocations, wording, taboos, fonts), `research/notes/copy-deck.json`,
  the Pinterest notes for your functions (`research/notes/pin-*.md`, with reference sheets
  `pin-*-refs.png`: principles only, never copy a design), `research/notes/cc0-art.md` and
  `research/museum/catalog.json` (every museum piece, its local file and licence proof).

## Ground rules

1. **Stay in your lane.** Write only in `designs/<folder>/`, `films/<folder>/` and your own notes files
   `art-direction/notes/<ID>-*.md`. Never edit shared files (`studio/`, `tools/`, `films/_engine/`,
   `films/_music/`, `art-direction/slate.json`, other designs). Need a helper? Put it in your own
   `assets/` (for example `assets/motifs.js`). Found a bug in a shared tool? Work around it and report it.
   Do not commit; the run is committed centrally.
2. **The slate's facts and script lines are used verbatim**, character for character. Do not add other
   non-Latin text. If a fact looks wrong (a weekday, a function name), do not silently change it: use it,
   and report it.
3. **No AI imagery, ever**: no image generators, upscalers or Canva AI; no remote images; no people,
   faces or deities drawn; Muslim designs use no figurative art (no birds, animals or people) and no
   Quranic calligraphy as ornament; Sikh designs never depict the Gurus; no glows, sparkles, bokeh, lens
   flares, bevels or plastic gradients, in the cards or the film.
4. **Deterministic, local, live text**: `Craft.rng(seed)` for every random choice; images only from
   `assets/`; every word is live HTML text with a `data-role`; at most three font families per card.

## The words

You write the English lines; the facts come from the slate.

- **Order** (most cards): blessing or invocation (if the tradition uses one) → hosts or invite line →
  the hero (the couple's names on the wedding card; the function's name on function cards) → parents
  (wedding card) → date → time → venue and city → one optional line (dress code, hashtag, a note).
  Save-the-date: "Save the date" and the names (in either order; brief §3.1 puts "Save the date" first), the date
  as the hero, the city, "Invitation to follow".
- **Tone**: warm, natural Indian English, short. One invitation sentence per function card, no more.
  Avoid cliches ("two souls, one heart", "tying the knot", "happily ever after", "join us as we
  begin our forever"), exclamation marks, and anything that sounds translated. Follow the conventions in
  `culture-type.md` (for example "request the pleasure of your company" for a home or hotel function,
  "request the honour of your presence" for a church ceremony; "with the blessings of" for grandparents).
- **Length**: at most about 34 characters per line, and at most about twelve lines on a card. Long
  addresses belong in the WhatsApp message, not on the card.
- **Typography of the words**: real apostrophes and quotes (’ “ ”, so D’Souza, never D'Souza), en dashes
  for ranges, lining figures in every date and time (`font-variant-numeric: lining-nums`), real small
  caps from an SC cut such as Cormorant SC (never `font-variant-caps`: see STUDIO.md, Typography), a
  beautiful ampersand. Dates as the slate writes them ("Saturday, 27 February 2027"); times as words
  where they read well ("7:30 in the evening", "from 7 pm"). A ceremony takes "at" ("Pheras at 9:30",
  "Nikah after Asr prayers"); "onwards" is only for a party or a meal ("8:00 in the evening onwards").
- **Tradition details** (`research/notes/culture-type.md` has the exact Unicode): use the slate's
  invocation exactly, once, at the top. Sikh cards: ੴ alone unless the slate gives more (the Sikh
  guidelines ask couples not to print Gurbani in Gurmukhi on invitations). Muslim cards: the Bismillah
  as typed text (never an image of it, never ornament), 786 only if the slate has it, and no figurative
  art. A closing family line (दर्शनाभिलाषी, "With best compliments from") only when the slate gives it.

## The cards

- **Suites**: the five cards share one hand (one motif script, one stroke family, one type system), and
  each function gets its own mood and palette shift from the slate. Build the wedding card first: it
  sets the system.
- **Singles**: the wedding card and its companion (engagement or save-the-date) are a pair: the same
  system, the companion lighter and quicker to read.
- **The film reads the cards**: the wedding card needs `names` (or `bride` + `groom`) and a `date`
  element (frame 0 of the film is the wedding card as a poster). Put free-floating art in its own
  layer with a `data-depth`; anything that hangs from or sits on a frame shares that frame's layer.
  `data-group` orders the text's arrival (1 blessing, 2 hosts/invite, 3 hero/names/parents, 4 details).
- **The website reads the cards**: `<card>.art.png` (text hidden) must still be a complete, calm
  piece of art with a clear area where the text was, because the site sets its own text there.
- **Canva reads the cards**: lone short lines (a hashtag, a city) at 34 px or more, and no
  low-contrast small text, or Canva's layer separation paints them out of the art (`tools/CANVA.md`).
  Keep letter-spacing at 0.16em or less on any line that must arrive as text: wider tracking is read
  letter by letter ("U d a i p u r").

Lessons from the pilot, so you do not repeat them:
- The `ink` filter (edge wobble) is for organic line art only; on straight rules, arches and geometry it
  makes 1 px stair-steps. Give geometry its printed feel with grain and plate offset (`Craft.misregister`).
- Foil on a straight horizontal or vertical rule needs `box: {x, y, w, h}` or it paints nothing.
- Cormorant's old-style figures read badly ("11" as "II", "10:00" as "io:oo"): lining figures for numbers.
- Several SVG layers share one document: prefix every id (`Craft.defs({prefix: 'art-', …})`).
- The pilot's first small caps were `font-variant-caps`, which Google Fonts fonts can only fake; they are
  now Cormorant SC in mixed case. Small caps are seen at about 0.72 of their CSS size: set them at
  32 px or more.
- The pilot's Hindi line was letter-spaced by .02em: never track Indic or Arabic text, and give every
  non-Latin run its own `lang` (the pilot's invocation is `lang="sa"`).
- Indian scripts need their own line-height (1.5–1.6 Devanagari, Gurmukhi, Bengali, Gujarati; 1.6–1.7
  South Indian scripts; 2.0+ Naskh, 2.2+ Nastaliq) and a face designed for the script; check the
  shaping in a zoomed crop (matras, conjuncts, nukta, tippi).

## The film

The film is rendered centrally from your cards; you set its `film` block in `design.json` from the slate
and check it with a contact sheet. `research/brief.md` section 6 is the standard (A25 and P25 are its
checklist items). In short:

- **Text sizes that survive the film** (brief 6.4), on every card: date, time and venue in Latin at 40 px
  or more; the same in an Indian script at 44 px or more; Urdu in Nastaliq at 48 px or more (line-height
  2.2 or more); names at 96–160 px (a script face at 110 px or more); rules 3 px, foil rules 5 px. Keep
  essential text inside x 72–1008 and y 144–1700, and the names and date inside y 600–1300.
- **The film block** (brief 6.5): set `particles` for every scene. Particles go on two scenes at most, each
  with a cause drawn on that card (petals from a drawn toran or plant, leaves from a drawn tree); never
  `flakes` or `dust` (they read as floating gold); a Muslim design takes `leaf` or `none`; nothing that the
  family would not throw (no rose petals at a Nikah, jasmine or none at a church wedding). `vignette` stays
  0. `parallax` is 0 for architecture, geometry and textiles, 0.25 at most elsewhere. `shimmer` (0.3) only
  on one design whose names are foil. Never `transition: "doors"`. Set `order` only when this community
  holds its functions in another order (for example a reception before the wedding).
- **What the film holds** (brief 6.3): a suite's film runs open → its functions → close (45–65 s); a single
  with an engagement card runs open → engagement → wedding → close (25–35 s); a single with a save-the-date
  has the wedding card alone as its main film (the engine leaves the save-the-date out), and the
  save-the-date gets its own short cut (`--cut save-the-date`, below).
- **Music-free versions** (brief 6.7): a Muslim design's film is also rendered with the daf alone (`-daf`) and with a
  courtyard fountain and no music (`-quiet`), from the same picture, so the family can choose. This is automatic: leave
  `beds` out of the film block.
- `make-film.cjs` prints a warning for every film-block rule a design breaks: fix them all.
- **Engine hooks.** Where your slate entry's `film.engine_work` says "Committed, built centrally", the
  effect is added to the engine after your design is verified, from layers you prepare now, named exactly
  as the entry names them. Each is a top-level `.layer` element with that `id` (export-layers renders every
  `.layer` on its own), and the still card is the finished state: the effect ends on what the card shows.
  Strokes or rows that draw or stitch themselves on (S03's alpana, S04's bagh diamond) are an inline
  `<svg>` in their own `.layer`, each stroke or row its own `<path>` carrying `data-step="1"`, `"2"`, …
  in drawing order (a stroke drawn as several paths shares one number). Something the film shows and the
  still card does not (S05's construction lines) is a `.layer` with the attribute `data-film-only`,
  hidden on the card by its own CSS (`[data-film-only]{display:none}`). List the hook layers and their
  ids in the film section of your notes. "Central decision" items need nothing from you.

## Render, look, repeat

```bash
node design/invitations-2026/tools/render-design.cjs design/invitations-2026/designs/<folder> [--only wedding] [--no-pdf]
node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/<folder> --contact-only
node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/<folder> --cut save-the-date --contact-only   # D16-D20
```

The first writes `out/sheet.png`, `out/sheet-phone.png`, every card's `.full.png`, `.art.png`,
`.phone.png` and `out/check.json`; it must end with 0 problems. The second writes
`films/<folder>/out/contact.png`, one frame per second of the film; the third (singles with a save-the-date)
writes `films/<folder>-save-the-date/out/contact.png`. Look at every render with the Read
tool, and at zoomed crops (with sharp: `require('/home/user/Digitalshaadi/node_modules/sharp')`)
of the ornament, the hero lettering, every small line and every non-Latin line. Write crops and scratch
files outside the design folder (for example `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/<ID>/`).

## Review severity

- **must**: a client would reject it; it looks AI-made, clip-art or broken; a fact, spelling, weekday,
  script shaping or cultural detail is wrong; it is unreadable on a phone; or it breaks a studio rule.
- **should**: a professional would fix it before release (hierarchy, spacing, alignment, weak ornament,
  colour balance, consistency across the set).
- **could**: polish.

Every finding names the card, where on it, what is wrong and the concrete fix (what to change, by how
much). A finding nobody can act on is not a finding.

## Notes files

- `art-direction/notes/<ID>-design.md`: the designer's plan (written before building) and the
  self-review against the brief.md checklists, item by item.
- `art-direction/notes/<ID>-review-craft.md`, `<ID>-review-culture.md`: each reviewer's findings.
- `art-direction/notes/<ID>-fixes.md`: the finisher's record (each finding: fixed, or declined and why).
- `art-direction/notes/<ID>-verify.md`: the verifier's verdict.
- `designs/<folder>/canva.json`: the Canva import log (`tools/CANVA.md`).
