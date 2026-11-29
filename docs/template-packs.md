# Template packs

A template pack is how new invitation designs get into the gallery without any coding:
a folder of text-free artwork plus one `manifest.json` describing each design.

## What goes in a pack

```
my-pack/
  manifest.json
  peacock-teal-gold.png      background artwork (PNG, JPG, WebP or SVG)
  peacock-teal-gold.mp4      optional: looping video of the same artwork
  …
```

`manifest.json` is an array with one entry per design. The simplest design is one background
used for every function:

```json
[
  {
    "slug": "peacock-teal-gold",
    "title": "Peacock Teal",
    "style": "ROYAL",
    "traditions": ["HINDU", "SIKH"],
    "background": "peacock-teal-gold.png",
    "video": "peacock-teal-gold.mp4",
    "palette": { "ink": "#f7f1e3", "soft": "#d9cba6", "accent": "#dcbb72", "accent2": "#b89246" },
    "textZone": { "x": 14, "y": 16, "w": 72, "h": 68 },
    "photoZone": null,
    "lettering": "script"
  }
]
```

### Illustrated sets: a scene for each function

A design can also give chosen functions their own scene: a sunny beach for the Haldi, a lit-up
night courtyard for the Sangeet, a mandap for the wedding. The top-level fields describe the
**main scene**, used for any function without its own. Each entry in `scenes` lists the
functions it is for and only the fields that differ; everything else is taken from the main scene.

```json
{
  "slug": "goa-beach-wedding",
  "title": "Goa Beach",
  "style": "ILLUSTRATED",
  "traditions": "ALL",
  "background": "goa-main.png",
  "palette": { "ink": "#3b2414", "soft": "#6b4a30", "accent": "#a8324a", "accent2": "#e8c8a0" },
  "textZone": { "x": 12, "y": 8, "w": 76, "h": 56 },
  "lettering": "script",
  "backdrop": "soft",
  "scenes": [
    {
      "functions": ["HALDI"],
      "background": "goa-haldi.png",
      "textZone": { "x": 10, "y": 6, "w": 80, "h": 40 },
      "lettering": "playful",
      "emphasis": "event"
    },
    {
      "functions": ["SANGEET", "MEHENDI"],
      "background": "goa-sangeet.png",
      "palette": { "ink": "#fdf3e3", "soft": "#f1d9b5", "accent": "#ffcf70", "accent2": "#e05a8a" },
      "lettering": "royal",
      "emphasis": "event",
      "backdrop": "none"
    },
    {
      "functions": ["WEDDING"],
      "background": "goa-wedding.png",
      "backdrop": "panel",
      "palette": { "ink": "#4a1d26", "soft": "#7a4550", "accent": "#a8324a", "accent2": "#f3d6d8", "panel": "#fff8f2" }
    }
  ]
}
```

Functions are `SAVE_THE_DATE`, `ROKA`, `ENGAGEMENT`, `HALDI`, `MEHENDI`, `SANGEET`, `WEDDING`,
`RECEPTION` and `OTHER`. Each may appear in at most one scene. A customer's function always gets
its own scene if the design has one, whatever they named it ("Nikah" is still a `WEDDING`).

### Fields

| Field | Meaning |
|---|---|
| `slug` | Unique id: lowercase letters, numbers, hyphens. Re-importing the same slug updates that design |
| `title` | Name shown in the gallery (2–40 characters) |
| `style` | `ROYAL`, `FLORAL`, `MINIMAL`, `TRADITIONAL`, `MODERN`, `PHOTO` or `ILLUSTRATED` |
| `traditions` | `"ALL"`, or a list from `HINDU`, `SIKH`, `MUSLIM`, `CHRISTIAN`, `UNIVERSAL` |
| `background` | File name of the artwork in the pack folder |
| `video` | Optional `.mp4` loop of the same artwork, or `null` |
| `palette.ink` | Main text colour |
| `palette.soft` | Secondary text colour |
| `palette.accent` | Couple's names, function title, divider, Maps button |
| `palette.accent2` | Photo placeholder fill |
| `palette.panel` | Optional colour of the glow or panel behind the text (default: cream behind dark ink, near-black behind light ink) |
| `textZone` | Where all text goes, in percent of the card (`x`, `y` = top-left corner; `w`, `h` = size). At least 55 wide and 45 tall, or 50 wide and 30 tall for `"emphasis": "event"` |
| `photoZone` | Optional couple-photo area: `{ x, y, w, h, shape }` with shape `arch`, `circle` or `rect` |
| `lettering` | `script` (default), `serif`, `playful` (hand-lettered poster), `royal` (decorative capitals) or `bold` (heavy display). Older packs may say `nameFont`; it still works |
| `emphasis` | `names` (default): a formal invitation with the couple's names large. `event`: a poster with the function ("HALDI") as the headline |
| `align` | `center` (default), `left` or `right` |
| `backdrop` | What sits behind the text: `none` (default), `soft` (a gentle glow, for textured art) or `panel` (a solid card, for very busy art) |
| `scenes` | Optional extra scenes, as above: `functions` and `background` required, any field above optional |

## Getting painted artwork to read well

Rich, painted scenes (the look you want) are busy, and busy art fights text. In order of preference:

1. **Leave a quieter area** in the painting for the text: open sky, sand, a wall, still water.
2. **Use `"backdrop": "soft"`** when the area is textured but not cluttered.
3. **Use `"backdrop": "panel"`** for detailed scenes; it reads like a card placed on the painting.
4. **Choose `"emphasis": "event"`** on function cards: a big title needs less space than a formal invitation.

The importer measures each scene's text zone with its backdrop in place and warns when text will be hard to read.

## Artwork rules

- **No text of any kind.** All wording is drawn by the app, so one design works for every couple and language.
- **1080×1920 portrait (9:16).** Other shapes are cropped to fit from the centre.
- **A calm text zone.** Ornaments stay around the edges.
- **Self-contained SVGs.** No scripts, no external images or fonts.
- **Videos:** 6–10 second seamless loop, no text, no audio, under 12 MB.

## Importing

```bash
npm run templates:import -- path/to/my-pack --dry-run   # check only, changes nothing
npm run templates:import -- path/to/my-pack             # import
```

The importer validates every entry, converts artwork to site-ready files in `public/artwork`
(full size plus a small gallery thumbnail), and adds the designs to
`src/lib/templates/artwork-manifest.json`. Commit both.

It reports two kinds of findings:

- **Errors** skip that design: missing files, invalid fields, duplicate slugs, unsafe SVGs,
  a function given two scenes. For a set, each message names the scene it is about.
- **Warnings** still import, but need a look: text found in an SVG, a busy text zone,
  text colours with low contrast, low-resolution or wrongly shaped images, oversized videos.

Afterwards, view any design at `/preview/<slug>` (add `?event=1` or `?event=2` for the other
sample functions, and `&sample=SIKH`, `MUSLIM` or `CHRISTIAN` for other names and scripts), and
render real output with `npm run render:sample -- <slug>`.

`tests/fixtures/sample-pack` (single backgrounds) holds good and deliberately broken entries,
useful for seeing what the report looks like. For an illustrated set, run
`node tests/fixtures/make-scene-pack.mjs` to generate `tests/fixtures/scene-pack` (not committed,
as the images are large), then import it with `--dry-run`.

## How text fits

Text sizes scale with the text zone, so a tall narrow zone and a short wide one both work.
Long names shrink automatically. If a design looks cramped, enlarge its `textZone` and re-import.

## Known limit

Videos are stored in the repository alongside the images. That is fine for a handful;
before importing dozens of loops they should move to file storage (see the roadmap in
`docs/PRD-v2-lean.md`).
