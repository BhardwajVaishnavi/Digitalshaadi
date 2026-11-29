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

`manifest.json` is an array with one entry per design:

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
    "nameFont": "script"
  }
]
```

| Field | Meaning |
|---|---|
| `slug` | Unique id: lowercase letters, numbers, hyphens. Re-importing the same slug updates that design |
| `title` | Name shown in the gallery (2–40 characters) |
| `style` | `ROYAL`, `FLORAL`, `MINIMAL`, `TRADITIONAL`, `MODERN` or `PHOTO` |
| `traditions` | `"ALL"`, or a list from `HINDU`, `SIKH`, `MUSLIM`, `CHRISTIAN`, `UNIVERSAL` |
| `background` | File name of the artwork in the pack folder |
| `video` | Optional `.mp4` loop of the same artwork, or `null` |
| `palette.ink` | Main text colour |
| `palette.soft` | Secondary text colour |
| `palette.accent` | Couple's names, function title, divider, Maps button |
| `palette.accent2` | Photo placeholder fill |
| `textZone` | Where all text goes, in percent of the card (`x`, `y` = top-left corner; `w`, `h` = size). At least 55 wide and 45 tall |
| `photoZone` | Optional couple-photo area: `{ x, y, w, h, shape }` with shape `arch`, `circle` or `rect` |
| `nameFont` | Optional: `script` (default) or `serif` for the couple's names |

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

- **Errors** skip that design: missing files, invalid fields, duplicate slugs, unsafe SVGs.
- **Warnings** still import, but need a look: text found in an SVG, a busy text zone,
  text colours with low contrast, low-resolution or wrongly shaped images, oversized videos.

Afterwards, view any design at `/preview/<slug>` and render real output with
`npm run render:sample -- <slug>`.

`tests/fixtures/sample-pack` is a small pack with good and deliberately broken entries,
useful for seeing what the report looks like.

## How text fits

Text sizes scale with the text zone, so a tall narrow zone and a short wide one both work.
Long names shrink automatically. If a design looks cramped, enlarge its `textZone` and re-import.

## Known limit

Videos are stored in the repository alongside the images. That is fine for a handful;
before importing dozens of loops they should move to file storage (see the roadmap in
`docs/PRD-v2-lean.md`).
