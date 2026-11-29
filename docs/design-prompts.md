# Prompts for creating template artwork

Use these in a separate design chat (ChatGPT, Claude, or an image/video tool).
Paste the **business brief** first, then one task prompt at a time.
The output is a template pack; see [`template-packs.md`](template-packs.md) for the format and how to import it.

**Originality rule:** reference images (Pinterest boards and the like) are for style research only.
Prompt 1 turns them into written style briefs; all artwork is then generated from the briefs,
never by reworking a downloaded design. A reworked copy is still a derivative of the original.

## Business brief (paste first)

```text
BUSINESS BRIEF: digitalshaadicards.com

Read this first. It is the context for every design task I give you in this chat.

WHAT WE ARE
An online service for Indian wedding invitations. A family fills in their
wedding details once and gets a matching invitation for every function
(Save the Date, Roka, Haldi, Mehendi, Sangeet, Wedding, Reception) in one
design, as images, a PDF and a short video, ready to share on WhatsApp.

WHO BUYS
Indian families planning a wedding in the next 1–6 months, mostly on mobile,
arriving from Instagram/Facebook and Google ads. Hindu, Sikh, Muslim and
Christian weddings, across North, West and South India. They want something
that looks premium, is ready in minutes, and costs far less than a designer.

HOW THE BUSINESS MAKES MONEY
1. Digital invitations, deliberately cheap, to win the customer early:
   - ₹499: one function (image + PDF)
   - ₹999: up to 6 functions (image + PDF + video). This is the main product.
   - ₹1,499: up to 12 functions with priority delivery
   - Small add-ons: a second set for the other family (bride's side and
     groom's side send different cards), express video, extra corrections
2. Upsells after purchase, where the real profit is:
   - Printed cards and gift invite boxes in the same design, starting with a
     ₹999 sample kit
   - Pre-wedding shoots, wedding photography and films (₹50,000 upwards)
We are testing this over the current wedding season (about 5–6 months), so
speed and low cost matter more than perfection.

HOW A CUSTOMER USES IT
1. Browses the design gallery, no login.
2. Fills one form: couple's names, parents' names, and each function's date,
   time, venue and Google Maps link.
3. Sees a watermarked preview of every function in any design and can switch
   designs with one tap, without retyping anything.
4. Pays, then downloads clean files.

HOW A TEMPLATE WORKS (this is why your output has strict rules)
A template is TEXT-FREE background artwork plus a small data file. Our
software draws all the text on top, so one design works for any couple, any
function and any language (English, Hindi, Punjabi, Urdu).
- Card size: 1080×1920 pixels, portrait (WhatsApp status / story format).
- Ornaments sit around the edges. The centre is a calm, empty "text zone" of
  at least 70% of the width and 60% of the height.
- Text we place in that zone, top to bottom: an opening blessing line, the
  hosts' names, an invitation line, the couple's names (large), the function
  name, date, time, venue, a "View on Google Maps" button, and a hashtag.
- Some designs also have a photo area (arch, circle or rectangle) for the
  couple's picture.
- A video template is the same artwork as a seamless 6–10 second loop with
  gentle motion, still with no text and an empty centre.

WHAT I NEED FROM YOU
Original template artwork in volume: first 40–50 strong designs, then more.
We want variety across:
- Styles: royal, floral, minimal, traditional, modern, with-photo
- Traditions: Hindu, Sikh, Muslim, Christian, and universal designs
- Moods: light and dark backgrounds, ornate and simple

RULES FOR EVERYTHING YOU MAKE
- Original work only. Reference images I share show the style I like; never
  reproduce or closely imitate a specific existing design.
- No text, letters, numbers or script of any kind in the artwork.
- No people, faces, deities, logos or watermarks.
- Motifs must suit the tradition (e.g. no figurative imagery on Muslim
  designs; geometric and floral patterns instead).
- Keep the text zone clean and make sure text will be readable on it.
- It should look premium on a phone screen: clear at small size, not cluttered.

WHAT YOU DELIVER
For each design: the artwork file and one manifest entry with
slug, title, style, traditions, background file name, text colours
(ink, soft, accent, accent2 as hex), the text zone position as percentages,
and the photo zone if there is one. I will give the exact format with each
task.

Confirm you have understood, then wait for my first task.
```

## Prompt 1: references → style briefs (attach reference images)

```text
I am attaching reference images of invitation designs I like. Use them ONLY
to understand style trends. Do not describe any single image in enough detail
to recreate it, and do not copy any specific illustration, composition or
lettering.

Study the set as a whole, then write 20 ORIGINAL style briefs for new
invitation backgrounds. Each brief must combine traits in a new way and must
not correspond to any one reference image.

For each brief give:
- name (2–3 words) and a slug in kebab-case
- style: ROYAL, FLORAL, MINIMAL, TRADITIONAL, MODERN or PHOTO
- suited traditions: HINDU, SIKH, MUSLIM, CHRISTIAN or ALL
- colour mood: background colour(s) plus 2 accent colours, as hex codes
- motifs: generic, traditional elements only (e.g. marigold garlands, mandala,
  jaali lattice, paisley, lotus, arches, geometric Islamic pattern, florals)
- composition: where ornaments sit (corners, top arch, full border, bottom
  band) and where the empty text area is
- finish: flat vector, watercolour, gold foil effect, line art, etc.

Vary the briefs widely: light and dark, ornate and simple, at least 3 per
style. Output a numbered list.
```

## Prompt 2: vector backgrounds (Claude)

```text
Create original wedding invitation backgrounds as SVG files, one per style
brief below. Text is added later by software, so the artwork must contain NO
text, letters, numbers, names or religious script.

Requirements for every file:
- viewBox="0 0 1080 1920", portrait, self-contained (no external images,
  fonts or scripts), under 300 KB, file name <slug>.svg
- entirely original artwork drawn from scratch; do not imitate any existing
  designer's template
- ornaments (borders, corners, arches, florals, patterns) around the edges;
  a calm, low-detail TEXT ZONE of at least 70% width × 60% height, where
  body text will be clearly readable
- no people, faces, deities, logos or watermarks
- culturally appropriate motifs for the stated tradition

After the SVGs, output one manifest.json array with an entry per design:
{ "slug", "title", "style", "traditions" ("ALL" or a list),
  "background": "<slug>.svg", "video": null,
  "palette": { "ink", "soft", "accent", "accent2" } (hex text colours with
  strong contrast on the text zone),
  "textZone": { "x", "y", "w", "h" } (percent of card, x/y = top-left),
  "photoZone": null, or { "x", "y", "w", "h", "shape": "arch|circle|rect" }
  for PHOTO style,
  "nameFont": "script" or "serif" }

Do 10 designs per reply. Style briefs:
[paste briefs from Prompt 1]
```

## Prompt 3: painted backgrounds (image generation, one brief at a time)

```text
Create an original background illustration for an Indian wedding invitation.

Style brief: [paste one brief]

Rules:
- Portrait 9:16 (1080×1920). If you cannot output 9:16, use portrait 2:3 and
  keep every ornament inside the central 84% of the width so the sides can
  be cropped.
- Absolutely no text, letters, numbers, calligraphy or symbols that look like
  writing anywhere in the image.
- Ornaments only around the edges. Leave the centre (about 70% of the width
  and 60% of the height) as a clean, softly textured empty area in the
  background colour, so text can be placed there later.
- No people, faces, deities, logos, watermarks or signatures.
- Original artwork; do not imitate a specific existing design or artist.
- Flat front-on view, evenly lit, no mock-up, no paper edges or shadows.
```

For each image, also write its manifest entry by hand (or ask the chat to), using the same
fields as in Prompt 2 with `"background": "<slug>.png"`.

## Prompt 4: video loops (image-to-video tool, using an approved background)

```text
Animate the attached invitation background into a seamless looping video.

- 1080×1920 portrait, 8 seconds, the last frame must match the first so it
  loops without a visible cut
- Subtle, elegant motion only: petals drifting, gold shimmer along borders,
  diyas flickering, gentle light sweep, slow parallax on ornaments
- The empty central area must stay calm and empty the whole time; nothing
  may move into it
- Do not add any text, people, logos or new objects
- Static camera: no zoom, pan or shake
- No audio
```

Save the loop as `<slug>.mp4` in the pack and set `"video": "<slug>.mp4"` in that design's entry.

## Prompt 5: an illustrated set, one scene per function (the premium look)

Use this for richly painted designs where every function gets its own scene, at the level of
hand-illustrated invitations. Make one set at a time and judge it as a set: the scenes must look
like one artist painted them for one wedding.

**Step A — fix the style once.** Ask for the main scene first and refine it until it is right.

```text
Paint an original background for an Indian wedding invitation, the first of a matching set.

Setting and story: [e.g. a beach wedding in Goa: palms, a whitewashed chapel, bougainvillea,
fishing boats, string lights, brass lamps, marigold strings]
Medium: hand-painted watercolour and gouache on textured cotton paper, visible brush strokes,
soft deckled paper edges, rich but harmonious colour.

Rules:
- Portrait 9:16 (1080×1920), or 2:3 with every important element inside the central 84% of the width.
- No text, letters, numbers, calligraphy or anything that looks like writing.
- No people's faces in close-up, no deities, logos, watermarks or signatures.
- Leave a calmer, open area for text: [top 45% | upper middle | left half] — open sky, sand,
  water or a plain wall, lightly textured, nothing important there.
- Detail and objects concentrate around the edges and the bottom third.
- Original artwork; do not imitate a specific existing design, studio or artist.
- Flat front-on view of the painting itself: no mock-up, paper shadow or frame.
```

**Step B — the other scenes, in the same hand.** In the same conversation, attach the approved
main scene and ask for each function:

```text
Using the attached painting as the exact style reference (same medium, brushwork, paper texture,
colour treatment and level of detail), paint the [HALDI] scene of the same wedding:

Scene: [a sunny beach morning: yellow umbrellas, low tables with turmeric bowls, marigolds,
floor cushions, a calm sea]
Open area for text: [top 40% — clear morning sky]

Same rules as before: no text of any kind, no close-up faces, original artwork, 9:16.
```

Good scenes to plan per function: Haldi (sunlight, yellows, marigold), Mehendi (green, henna
patterns as decoration, swings), Sangeet (night, lights, music), Wedding (mandap, florals, the
venue's architecture), Reception (evening glamour, lanterns, the city or landscape).

**Step C — the manifest entry.** For each scene note the open area as the `textZone`, pick text
colours that read on it, choose `lettering`, `emphasis` and `backdrop` (see
[`template-packs.md`](template-packs.md)), then run the importer with `--dry-run` and fix whatever
it warns about.

**Quality bar.** Reject a scene if it does not match its siblings' style, if anything resembles
lettering, if the text area is cluttered, or if a figure's hands, faces or architecture look
malformed. Five consistent scenes are worth more than ten that do not belong together.

## Review before importing

- Start with 40–50 designs and check each one.
- Reject anything with stray lettering, a cluttered centre, or a close resemblance to a reference.
- Run `npm run templates:import -- <pack> --dry-run`; it flags most of these automatically.
