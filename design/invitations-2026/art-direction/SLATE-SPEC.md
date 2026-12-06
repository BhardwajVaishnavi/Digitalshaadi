# The slate: format and rules

The slate is the art director's brief for the nineteen designs that follow the pilot (S01 Rajwada Dusk):
`art-direction/slate.json` (read by people, by the production agents and by `tools/check-slate.cjs`) and
`art-direction/SLATE.md` (the same brief as a readable document, one section per design). This file is
the contract for both. Run the checker after every change:

```bash
node design/invitations-2026/tools/check-slate.cjs            # Google Fonts lookups included (slow)
node design/invitations-2026/tools/check-slate.cjs --no-fonts # quick pass while editing
node design/invitations-2026/tools/check-slate.cjs half.json --partial --no-fonts      # part of the slate
node design/invitations-2026/tools/check-slate.cjs suites.json singles.json --no-fonts # two halves read as one slate
node design/invitations-2026/tools/slate-to-md.cjs            # writes SLATE.md from slate.json
```

It prints `{ ok, problems, warnings, counts, table }` and exits 1 while there are problems. With `--partial`
the collection-wide minimums (styles, presets, museum designs, Indian-script designs) are warnings. A slate is
done when it has no problems and every warning is either fixed or answered: deliberate warnings go in
slate.json's top-level `"warning_answers": [{ "warning": "…", "answer": "…" }]`, which SLATE.md prints.
SLATE.md is generated: never edit it by hand.

## The collection

| ids | kind | cards (file = function, in this order) |
|---|---|---|
| S02–S10 | `suite` | `wedding.html` = WEDDING, `haldi.html` = HALDI, `mehendi.html` = MEHENDI, `sangeet.html` = SANGEET, `reception.html` = RECEPTION |
| D11–D15 | `single` | `wedding.html` = WEDDING, `engagement.html` = ENGAGEMENT |
| D16–D20 | `single` | `wedding.html` = WEDDING, `save-the-date.html` = SAVE_THE_DATE |

The file and function names are fixed; the card's **headline** carries the community's own name for the
function (Gaye Holud, Manjha, Maiyan, Pithi, Halad, Nalugu, Mehndi, Dholki, Jaggo, Garba, Nikah, Anand
Karaj, Walima, Bou Bhaat, Mangni, Nischitartham, Roce…).

## slate.json

```jsonc
{
  "version": 1,
  "designs": [                       // exactly S02…S10, D11…D20, in that order
    {
      "id": "S02",
      "folder": "02-kalava-knot",     // "<number>-<slug>"
      "slug": "kalava-knot",          // lowercase, digits, hyphens; unique (S01 is rajwada-dusk)
      "title": "Kalava Knot",         // 2–28 characters, unique
      "kind": "suite",                // "suite" for S, "single" for D
      "from_proposals": ["cd-a-01"],  // proposal keys it is built from, grafts included
      "tradition": "HINDU",           // HINDU | SIKH | MUSLIM | CHRISTIAN | UNIVERSAL
      "community": "North Indian Hindu, Hindi belt",
      "region": "Uttar Pradesh and Bihar",
      "site_style": "TRADITIONAL",    // ROYAL | FLORAL | MINIMAL | TRADITIONAL | MODERN | ILLUSTRATED
      "concept": "one rich paragraph",
      "signature_device": "the one thing people remember (short, distinct from every other design)",
      "craft_system": "how it is made: print process, strokes, grid, texture, what keeps it crisp and human",
      "palette": {
        "paper": "#f7efe1", "ink": "#5e1a1d", "accent": "#e59a2f",
        "others": ["#b3261e", "#b8913a"],
        "per_function": {              // suites: haldi, mehendi, sangeet, reception (the wedding uses paper/ink)
          "haldi": { "ground": "#f2c24f", "ink": "#6b2a12", "accent": "#b3261e" }
        },
        "notes": "optional"
      },
      "fonts": {                      // Google Fonts family names, exactly as Google Fonts spells them
        "display": "Bodoni Moda", "text": "Bodoni Moda", "indic": "Rozha One",
        "sc": null,                   // a small-caps cut if the design uses small caps (e.g. "Cormorant SC")
        "script": null,               // the script (calligraphic) face, if one is used for names
        "notes": "why the pairing works; hero sizes"
      },
      "art_source": {
        "kind": "vector",             // vector | museum | type | mixed
        "museum": [ { "catalog_id": "met:12345", "use": "crop, tone and mask" } ],
        "notes": "what is drawn by hand"
      },
      "film": {
        "treatment": "the motion idea in a sentence",
        "preset": "bhupali-santoor", "tonic": "D", "seed": 7,
        "transition": "fade",         // arch | fade | mandala (never doors)
        "arch": null,                 // pointed | ogee | cusped | round, when transition is arch
        "particles": { "wedding": "rose", "haldi": "marigold", "mehendi": "leaf", "sangeet": "none", "reception": "none" }
      },
      "people": {
        "bride": { "first": "Aditi", "last": "Mishra", "full": "Aditi Mishra" },
        "groom": { "first": "Kartik", "last": "Pandey", "full": "Kartik Pandey" },
        "bride_parents": "Smt. Rekha & Shri Alok Mishra",
        "groom_parents": "Smt. Neelam & Shri Sanjay Pandey",
        "blessings": "optional: grandparents or late elders, as the community writes it"
      },
      "hashtag": "#AditiWedsKartik",  // # plus 4–29 letters or digits, unique
      "cards": [
        { "file": "wedding.html", "function": "WEDDING", "headline": "Vivah", "mood": "one line" }
      ],
      "events": [
        { "card": "wedding", "iso": "2027-02-21", "date_line": "Sunday, 21 February 2027",
          "time_line": "Pheras at 9:30 in the evening", "venue": "Shubh Vatika Lawns",
          "address": "Gomti Nagar, Lucknow", "notes": "optional: dress code, langar, prayer time…" }
      ],
      "script_lines": [
        { "card": "wedding", "role": "invocation", "script": "Devanagari", "lang": "sa",
          "text": "॥ श्री गणेशाय नमः ॥", "transliteration": "Shri Ganeshaya Namah",
          "meaning": "Salutations to Lord Ganesha", "source": "culture-type.md §2.1" }
      ],
      "references": ["pin-wedding.md §6 …"],
      "why_not_ai": "the concrete anti-AI choices",
      "risks": "what could go wrong in execution, and how to avoid it",
      "reception_before_wedding": false // only where that is the custom
    }
  ]
}
```

Notes on the fields:
- **events**: one per card, `card` = the card's file name without `.html`. `date_line` is the date as
  the card prints it and must contain the weekday, day, month name and year that `iso` gives. `time_line`
  and `venue` are required except on the save-the-date (its `iso` is the wedding's date).
- **script_lines**: every non-Latin line any card will carry, character for character, with `card`,
  a studio `role` (invocation, hosts, invite, names, bride, groom, connector, parents, title, subtitle,
  date, day, time, venue, address, dress, rsvp, compliments, kids, hashtag, note, divider), `script`
  (Devanagari, Bengali, Gurmukhi, Gujarati, Oriya, Tamil, Telugu, Kannada, Malayalam, Arabic, Urdu),
  `lang` (BCP 47: hi, sa, mr, bn, pa, gu, ta, te, kn, ml, ur, ar), `text`, `transliteration`, `meaning` and
  `source`. Designers may not add any other non-Latin text, so put every one here.
- **people**: first names are unique across the collection (S01 is Ananya and Vihaan); both parents
  are named; honorifics follow the community (culture-type.md §3–4).

## Rules the checker enforces

1. Structure: the ids, kinds, folders and cards above; unique slugs, titles, first names, hashtags and
   display+text pairings; every field present.
2. Styles: each site style used at least twice across S01–D20, none more than six times.
3. Fonts: at most three families per design (a family's own SC cut counts with it); Cormorant (any
   cut) in at most three designs including S01; any one script face in at most three designs; every
   family on Google Fonts under that exact name; the Indic face covers its script.
4. Indian scripts: at least seven designs set a prominent line (not only the invocation or a divider)
   in an Indian script; every script line uses only characters of its script (plus shared punctuation).
5. Museum art: at least four designs built on the CC0 museum pieces in
   `research/museum/catalog.json` (ids such as `met:12345`, `cleveland:1971.86`, `aic:236225`).
6. Film: every score preset used one to three times across S01–D20 (S01 uses yaman-sitar); no doors.
7. Dates: inside 15 January 2027 – 29 February 2028; the date line matches the date; haldi, mehendi and
   sangeet on or before the wedding, the reception after it (unless `reception_before_wedding`), a
   suite within one week, the engagement before the wedding, the save-the-date on the wedding date;
   warnings for the windows a tradition avoids, and for a Hindu wedding or engagement that is not on its
   region's muhurat list, both read from `research/notes/calendar-2027.json` (the region is read from the
   design's community and region: tamil, telugu, kerala, karnataka, bengal, gujarat, maharashtra, else north).
8. Palette: hex colours; ink on paper at least 4.5:1 (aim for 7:1); each function's ink on its ground
   at least 4.5:1; no more than ten of the twenty designs on warm ivory or cream paper.
9. Signature devices that read alike are flagged.

## Rules the reviewers enforce

- **Coverage** (the nineteen together): North Indian Hindu, the biggest market, several designs; at
  least two South Indian designs (Tamil, Telugu, Kannada or Malayali), at least one of them a suite; one
  Bengali suite; at least one Gujarati or Marathi design; one Sikh suite; one Muslim (Nikah) suite; at
  least one Christian single; at least two modern or UNIVERSAL designs; at least one fusion or
  inter-community design.
- **Originality**: nothing repeats S01's device (the jharokha arch window as the frame) or its type
  pairing (Pinyon Script with Cormorant Garamond); no two designs share a signature device; each design
  comes from a real making tradition or a disciplined system, never from Pinterest's saturated looks.
- **Culture**: function names, invocations, wording, names, honorifics, times and symbols as in
  `research/notes/culture-type.md`; Hindu wedding dates on vivah muhurat dates for the community's
  region (`research/notes/calendar-2027.json`); Sikh: ੴ alone at the top, Anand Karaj in the morning;
  Muslim: the typed Bismillah, prayer-relative times, no figurative art; no deities or people drawn.
- **Buildable**: every design can be built as hand-made SVG + CSS + live Google Fonts text (plus the
  museum pieces) by one skilled design agent in a day, to the bar in `studio/STUDIO.md`.
