# DigitalShaadi invitation studio: how a design is made

This folder holds the 2026–27 invitation collection: original wedding, haldi, mehendi, sangeet, reception,
engagement, roka and save-the-date cards, made to be imported into Canva as editable designs and to become
template packs on the website. Read this whole file before starting a design.

## The quality bar

A design leaves the studio only if a professional Indian stationery designer would sign it, and nobody
could mistake it for an AI image. Concretely:

- **No AI imagery of any kind.** No image generators, no AI upscalers, no Canva AI. All art is either
  drawn here as vector/SVG with intent, built from copyright-free museum pieces (CC0 / public domain,
  see the catalogue in the research folder), or is pure typography and pattern.
- **No people, faces or deities as artwork.** Blessings appear as text (for example the invocation line);
  deity or human figures are not drawn. Muslim (Nikah/Walima) designs use no figurative imagery at all:
  geometry, florals, architecture and calligraphy-free ornament only.
- **Typography carries the design.** Real fonts, real hierarchy, real spacing. Most invitations fail on
  type, not on art.
- **Restraint.** One idea per design, a limited palette, generous margins. Empty space is a material.
- **Culturally exact.** The right invocation for the tradition, the right words for the function,
  correctly shaped Devanagari / Gurmukhi / Urdu / Tamil text. When unsure, leave it out.
- **Readable on a phone.** The card is 1080×1920 and is read at about 390 px wide on a phone.
  Always check the `.phone.png` render.
- **Original.** References (Pinterest, Canva, competitors) were studied for trends only. Never trace,
  copy or closely imitate a specific design.

The research behind these rules is in the scratchpad research folder (path given in your task):
`brief.md` (the design bible: market, function-by-function rules, AI-look and premium-craft checklists,
typography system, art directions), `notes/*.md`, `notes/copy-deck.json` (wording and sample names),
and `museum/catalog.json` (CC0 art with licence proof).

## Files and folders

```
design/invitations-2026/
  studio/STUDIO.md          this guide
  studio/lib/craft.js       shared helpers: seeded randomness, paper/grain/ink/foil/wash filters, arches, repeats
  tools/render-card.cjs     renders a card and checks it (see below)
  tools/contact-sheet.cjs   tiles images into one sheet
  designs/<NN-slug>/        one folder per design (a suite or a single card plus its extra)
      wedding.html, haldi.html, mehendi.html, sangeet.html, reception.html,
      engagement.html, roka.html, save-the-date.html   (only the cards this design has)
      assets/               images used by the cards (museum crops, prepared textures), small and local
      design.json           metadata (see below)
      out/                  renders, not committed
```

## Anatomy of a card page

Each card is one static HTML page, exactly 1080×1920, that renders the same every time.

```html
<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Pinyon+Script&display=block" rel="stylesheet">
<script src="../../studio/lib/craft.js"></script>
<style>
  html,body{margin:0;width:1080px;height:1920px;background:#f1e8d8}
  #card{position:relative;width:1080px;height:1920px;overflow:hidden}
  .layer{position:absolute;inset:0}
  .tx{position:absolute;left:0;right:0;text-align:center}
</style></head><body>
<main id="card" data-function="WEDDING">
  <svg class="layer" id="bg"  data-depth="0" width="1080" height="1920">…paper, washes…</svg>
  <svg class="layer" id="art" data-depth="1" width="1080" height="1920">…frame, ornament…</svg>
  <div class="tx" data-role="invocation" data-group="1" style="top:300px">॥ श्री गणेशाय नमः ॥</div>
  <div class="tx" data-role="names" data-group="3" style="top:700px">…</div>
  …
</main>
<script> /* optional: build SVG with Craft (seeded), then */ window.ready = Promise.resolve(); </script>
</body></html>
```

Rules:
- **Every piece of text** is an element with class `tx` and a `data-role`: `invocation`, `hosts`, `invite`,
  `names` (or `bride`, `connector`, `groom`), `parents` (a "daughter of…" line under a name), `title`
  (function name), `subtitle`, `date`, `day`, `time`, `venue`, `address`, `dress`, `rsvp`, `compliments`,
  `kids`, `hashtag`, `note`, and `divider` for a typographic ornament or rule that sits between text lines
  (it belongs to the text layout, so it must not stay in the website's text-free art; the film draws it
  outwards from its centre). The renderer hides `.tx` to make the text-free artwork for the website, and
  the video step animates text by role and `data-group` (the order text groups appear in: 1 = blessing,
  2 = hosts/invite line, 3 = names/title/parents, 4 = details and dividers between them; set `data-group`
  to override, e.g. a divider between the invocation and the hosts is group 1).
- **Text is live HTML text**, never drawn into SVG paths or images: Canva turns it into editable text.
  Keep each logical line (a name, a date line) as its own element or `<br>`-separated block.
- **Art in layers.** Background (paper, colour fields, textures) in `#bg`; frames and ornament in one or
  more `.layer` elements with `data-depth` 1..3. **DOM order sets the drawing order**, not depth. The film
  keeps the card one printed object: the camera never moves and every layer stays locked to the card, so
  depth separates nothing on screen. Keep anything that hangs from, hugs or sits on a frame (a toran on an
  arch, henna edging, a lantern cord) in the same layer as that frame, and put only free-floating things (a
  moon behind a window, a pair of birds, a far skyline) in layers of their own.
- **Several SVG layers share one document**, so ids must be unique across them: give each layer's
  `Craft.defs` its own `prefix` (`Craft.defs({prefix: 'art-', paper: {...}})` makes `art-paper`).
- **Fonts** come from Google Fonts. They are open-licensed (OFL), so a family that Canva's own library
  lacks can be uploaded to the Canva Brand Kit, which keeps the Canva import faithful. Use `display=block`
  and at most three families per card (one may be a non-Latin script face; a family's own small-caps cut,
  such as Cormorant SC beside Cormorant Garamond, counts as the same family).
- **Images** are local files in `assets/` only (no remote URLs). Prepare crops at the size used
  (≤ 2160 px on the long side, JPEG quality ~85, PNG only when transparency is needed). A suite may also
  keep one shared motif script in `assets/` (e.g. `assets/motifs.js`, loaded by every card) so the five
  cards draw their ornament with the same hand; it must be deterministic like everything else.
- **Deterministic.** No `Math.random`, no time-dependent code. Use `Craft.rng(seed)`.
- If the page builds SVG with JavaScript, set `window.ready` to a promise that resolves when it is done.

## Render and check

The whole design in one go (every card, plus the studio rules the renderer cannot see: design.json fields,
fonts per card, remote files, determinism, credits, the wedding card's names and date, stray files):

```bash
node design/invitations-2026/tools/render-design.cjs design/invitations-2026/designs/<NN-slug> [--only wedding,haldi] [--no-pdf]
```

It writes `out/sheet.png` (the full cards side by side), `out/sheet-phone.png` (the phone renders side by
side) and `out/check.json`, and exits non-zero while there are problems. One card on its own:

```bash
node design/invitations-2026/tools/render-card.cjs design/invitations-2026/designs/<NN-slug>/wedding.html --out design/invitations-2026/designs/<NN-slug>/out
```

It writes `wedding.full.png` (goes to Canva), `wedding.art.png` (text-free, goes to the website),
`wedding.phone.png` (phone width), `wedding.pdf` (a proof with vector text over the art; print files
are exported from Canva, because Chromium embeds variable Google fonts as Type 3) and `wedding.qa.json`.
The QA lists **problems** (must fix: fonts that did not load, contrast too low, text that reads under
22 px (small caps count at about 0.72 of their CSS size), clipped or overflowing text, page errors) and
**warnings** (look and decide: weak contrast, busy background under text, text within 80 px of the edge,
overlapping text boxes; stacked names and titles are only flagged when they overlap by half a line).
The QA cannot judge script shaping or spacing (Devanagari matras, the visarga, Gurmukhi, Urdu): check
those in a zoomed crop yourself.

The film opens on the wedding card as a poster, held still: the invocation and blessing, the couple's names,
the `date` line and the `venue` line are on screen from the very first frame (it is the WhatsApp preview), with
any line the card marks `data-poster`; the hosts, the invitation lines, the parents and the time arrive later, in
the wedding card's own scene (or, when the film shows the card once, in the open). So the wedding card must carry
`names` (or `bride`/`groom`), a `date` and a `venue` element. Mark `data-poster` on a line that belongs on the poster
whatever its role (a title, a word set into the art); a "Save the date" line is always on it. Each function card then
holds still for 4–6 s (the wedding up to 8 s), timed from how much detail text it carries; long addresses
belong in the WhatsApp message, not on the card.

To see the card move, run the film on your own suite (it writes only to `films/<NN-slug>/`, which is
yours too, and mostly gitignored):
`node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/<NN-slug> --contact-only`
and look at `films/<NN-slug>/out/contact.png` (one frame a second).

Look at every render yourself with the Read tool: the full card, the phone render, and zoomed crops of
details (`sharp(...).extract(...)`). A design is judged by eye; the QA only catches the measurable faults.

## Typography

- Hierarchy: names (or the function title on function cards) are the hero; then date; then venue and
  time; then the small print. Three or four sizes per card, no more.
- Sizes on a 1080-wide card: hero 120–220 px for scripts (script x-height is small), 90–140 px for a
  display serif; details 30–44 px; nothing below 26 px; small caps/uppercase lines 28–40 px with
  0.12–0.3em letter-spacing. Line length for body lines ≤ 34 characters.
- Scripts only for names or a single headline word. Never set whole sentences or capitals in a script.
- Pair one script or display face with one text serif or sans. Use true italics and real small caps.
- **Small caps**: Google Fonts serves its files without the small-caps features (`smcp`, `c2sc`, and also
  `onum`, `swsh`, `salt` and the stylistic sets), so `font-variant-caps` only shrinks the capitals:
  lighter and narrower than real small caps, a known amateur tell (render-card reports it as a problem).
  Use the family's SC cut (Cormorant SC, Alegreya SC, Alegreya Sans SC, Playfair Display SC, Spectral SC)
  and type the words in mixed case: capitals stay capitals and lowercase letters become small caps
  ("Kesar Bagh Palace", "Saturday, 27 February 2027"). Its figures are cap height, which suits a
  mixed-case date. For a line in all small caps, use tracked capitals at a smaller size instead.
- Figures: dates and times are read at a glance on a phone, so use **lining figures**
  (`font-variant-numeric: lining-nums`). Old-style figures are only for running lowercase text, and never
  in Cormorant: its old-style 1 is an x-height stroke, so "11 FEBRUARY" reads "II FEBRUARY" and "10:00"
  reads "io:oo". `oldstyle-nums` does nothing with Google Fonts (they carry no `onum`): without
  `lining-nums` you get the font's default figures, which in Cormorant Garamond are old-style. Prata's
  "1" reads as "l" and Marcellus's "0" as "O": keep both away from dates.
- Proper punctuation: ’ “ ” – — ·, and a beautiful ampersand (many serifs have one in italic).
- A lone short line (a hashtag, a city under a venue) needs 34 px or more: below that it is hard to read
  on a phone, and Canva's layer separation can paint it out of the art instead of making it text.
- Devanagari, Gurmukhi, Urdu (Nastaliq/Naskh), Tamil, Telugu, Bengali: use a face designed for the
  script and check the shaping in a zoomed crop (matras, conjuncts, nukta, tippi). Never mix a Latin
  script face with Devanagari letters.
  - Line-height: 1.5–1.6 for Devanagari, Gurmukhi, Bengali and Gujarati; 1.6–1.7 for Tamil, Telugu,
    Kannada and Malayalam; 2.0 or more for Naskh with harakat; 2.2 or more for Nastaliq.
  - **Never letter-space** these scripts: tracking breaks the headline bar (shirorekha) and the Arabic
    joins (render-card reports it as a problem). Put any tracking on the Latin lines only.
  - Give every non-Latin run its own `lang` (and `dir="rtl"` for Urdu and Arabic) and its own font, and
    test the font with the tag it gets: shaping depends on it. Martel under `lang="mr"` turns श्री into
    शरी, so set Marathi in Tiro Devanagari Marathi (Canva cannot set `lang`, and this font has the
    Marathi forms by default). Kurale breaks Devanagari in every language. ੴ on a Hindi card needs a
    Gurmukhi face (Tiro Gurmukhi), and the Bismillah on an English card needs Amiri.
- Align to an axis. Centred layouts need optical (not mathematical) centring and a strong vertical
  rhythm; left-aligned layouts need a clear grid. Keep outer margins ≥ 80 px.

## Craft: making it feel made, not generated

The look of real printed stationery comes from slight imperfection and from restraint:

- **Paper**: fill the card with the paper colour and apply `Craft.defs({paper:{...}})` (fine tooth, mottle,
  sparse flecks). Keep it subtle; it should be felt, not seen.
- **Ink and print**: flat ink colours with `grain` (tiny speckle inside the shape) instead of gradients;
  two-colour block prints with `Craft.misregister` (1–2 px plate offset) and seeded jitter in repeated
  motifs (each stamp a little different: ±3% scale, ±2° rotation). The `ink` filter (edge wobble) is
  only for organic line art (vines, henna, petals) at `scale` ≤ 1.2; on straight rules, arches and
  geometric frames it turns into 1 px stair-steps at 1× that look like a rendering bug, so give those
  their printed feel with plate offset and grain instead.
- **Foil**: flat metallic gradients (`foil`) with grain, used sparingly (a rule, a monogram, a border).
  For straight horizontal or vertical rules pass `box: {x, y, w, h}` (the area the foil spans), because
  a bounding-box gradient paints nothing on a line with no height. Foil rules need about 5 px or more to
  read on a phone. No glows, bevels, lens flares, sparkles or bokeh, ever, in the card or in the film.
- **Ornament**: build from real traditions: jharokha and cusped arches (`Craft.arch`), jaali lattices,
  block-print buti, kolam and rangoli geometry, phulkari and bandhani patterns, Islamic geometric stars,
  temple silhouettes, toran and marigold strings, lotus, mango leaves, paisley (keri), kalash, diya.
  Draw them clean and consistent: one stroke weight family, one level of detail across the card.
- **Museum art** (CC0): crop with purpose (a border strip, a lotus pond, a pavilion, a textile motif),
  tone it to the palette (duotone with CSS `filter`/`mix-blend-mode`, or SVG `feColorMatrix`), mask it
  into a shape (arch, circle, panel), and keep its texture. Record every piece in `design.json` credits
  with the museum, object id, title and licence field/value. Avoid deities and people as focal crops.
- **Colour**: natural pigments: turmeric, kumkum red, henna green, indigo, peacock, ivory, rani pink,
  marigold, vermilion, ochre, kohl. Tinted darks (never pure #000). 3–5 colours per card.
- **Texture of motion** (for the film): the art never moves (no camera, no parallax); the film's motion is the
  text arriving, the transitions and any particles.
  The film's petals and flakes are chosen per function in `design.json` `film.particles` (marigold, rose,
  leaf, jasmine, flakes, dust, none); choose what the tradition throws (no rose petals at a Nikah if
  the family would not, jasmine or none for a church wedding).
- **Arches**: `Craft.arch(type, box)` closes the bottom; pass `open: true` for a line that stops at the
  sill, and `Craft.inset(type, box, by, {toSill: true})` for an inner rule that reaches the same sill.

What reads as AI and is forbidden: glossy 3-D, airbrushed people, plastic gradients, glowing auras behind
text, random sparkles, over-symmetric clutter with meaningless detail, inconsistent stroke weights,
mushy painterly blobs, melted ornaments, nonsense lettering, and every inch filled. The full checklists
are in `brief.md`; apply them to your own work before you hand it over.

## A suite

A suite is one wedding's stationery: the same hand, palette family and typography across the wedding,
haldi, mehendi, sangeet and reception cards, while each function gets its own mood:

- **Haldi**: daylight, turmeric and marigold yellows, fresh greens, playful but still elegant.
- **Mehendi**: henna greens and pinks/oranges, henna-pattern ornament, swings, parrots, relaxed.
- **Sangeet / Cocktail**: night, jewel tones, lights, music, more drama and contrast.
- **Wedding**: the most formal card: invocation, families, the couple, the muhurat.
- **Reception**: evening elegance, quieter ornament, often a darker or richer ground.

Each card must work alone and must look like part of the set.

## design.json

```json
{
  "slug": "rajwada-dusk",
  "title": "Rajwada Dusk",
  "kind": "suite",
  "concept": "one paragraph: the idea, the references it draws on as principles, why it does not look AI-made",
  "style": "ROYAL",
  "traditions": ["HINDU"],
  "region": "Rajasthan / North India",
  "fonts": ["Pinyon Script", "Cormorant Garamond", "Tiro Devanagari Hindi"],
  "palette": { "paper": "#f1e8d8", "ink": "#4a1820", "accent": "#a8823f", "others": ["#…"] },
  "cards": [
    { "function": "WEDDING", "file": "wedding.html", "headline": "Meera & Kabir",
      "site": { "lettering": "script", "emphasis": "names", "align": "center", "backdrop": "none",
                "palette": { "ink": "#4a1820", "soft": "#7a4f3a", "accent": "#a8823f", "accent2": "#e8d9b8" } } }
  ],
  "credits": [ { "asset": "assets/lotus-pond.jpg", "museum": "Cleveland Museum of Art", "id": "1971.86",
                 "title": "…", "license_field": "share_license_status", "license_value": "CC0", "url": "https://…" } ]
}
```

`site` describes how the website should draw its own text on the text-free art (see
`docs/template-packs.md` in the repo: `lettering` is script | serif | playful | royal | bold,
`emphasis` is names | event, `backdrop` is none | soft | panel; `palette.ink/soft/accent` are the
site's text colours, each at least 4.5:1 against the art inside the text zone, and `palette.accent2` is not a
text colour: the website fills its couple-photo placeholder with it, so pick a quiet colour from the card's
own art, such as its wall or paper tint). The text zone is
measured automatically from where your text sits; the site pack widens it to the importer's minimum
(55×45% of the card, or 50×30% for event-led cards) and says so, so keep that area clear of busy art.
The website sets its first line at the zone's top and spreads its lines to the bottom, wider than your own
text may run: if the art crowds the measured zone (an arch head narrowing above your first line, a frame
close to the sides), set `"textZone": {"x", "y", "w", "h"}` (percent of the card) in the card's `site` block
to the area that is really clear (the pilot's wedding uses `{"x": 20, "y": 29, "w": 60, "h": 50}`).
The wedding card is the website's main scene, used for every function that has no card of its own. A design
whose wedding card is event-led can lead with a names-led card instead: set `"site_main": "<card name>"` at the
top of `design.json` (D17 leads with its save-the-date). A card that suits more than one function lists them
in its `site` block, `"functions": ["ROKA", "ENGAGEMENT"]`; each function may have only one scene.

The `film` block (optional) sets the e-invitation film: `preset` (the score: yaman-sitar,
bhupali-santoor, khamaj-bansuri, kafi-dholak, hijaz-qanun, mohanam-veena, hamsadhwani-veena,
pahadi-bansuri, charukeshi-santoor, bilawal-chimes), `tonic`, `seed`, `transition` (arch | doors | fade |
mandala), `arch` (the arch shape for the transition), `particles`, `paper` (the film's ground, painted
under the art; make-film warns when it is missing and the palette's paper differs from the main card's own ground),
`gold`, `shimmer` (0 by default; 0.3 for foil names; it follows the one ink reveal), `name_reveal` (`main` by default:
the couple's names ink in once, in the main card's own scene; `close` or `none`; only names in Latin script ink in,
and a film that shows its card once has no reveal), `order` (the cards the film shows, in order; a single with a
save-the-date shows its wedding card alone, once, whether `order` is `[]`, `["wedding"]` or left out; a name with no
card is skipped with a warning), `close_full` (`true` holds the whole card through the close; a single's main film
and every cut always do) and `bars` (whole bars per scene; without it make-film times every scene from its text and
the score's tempo, inside brief 6.3's range; bars you set are kept as set, and make-film warns when they leave a card
more than 0.5 s less still time than its text needs, a note within 0.5 s). `parallax` is no longer read: the camera
never moves. See `films/make-film.cjs`.

## Process for every card

1. Read your brief, the research files it names, and look at the reference sheets it names. Work only
   in your own `designs/<NN-slug>/` folder (and its film folder, `films/<NN-slug>/`).
2. Sketch the layout in words first: grid, hierarchy, where the art sits, what moves in the video.
3. Build, render, look (full + phone + zoomed details), fix. At least three rounds.
4. Self-review against the AI-look and premium-craft checklists in `brief.md`. Fix every failure.
5. Fill in `design.json`. Leave the folder tidy (no stray test files).
