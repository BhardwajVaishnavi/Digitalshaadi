# CC0 heritage art library: the best 30, grouped by use

**Library size:** 137 public-domain images, all downloaded and rated:

| Museum | Images | Folder |
|---|---|---|
| Cleveland | 67 | `research/museum/cleveland/` |
| Met | 50 | `research/museum/met/` |
| Art Institute of Chicago (AIC) | 20 | `research/museum/aic/` |

**Where the files are:** all paths below are relative to `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/museum/`. The full catalogue, with absolute paths, is `research/museum/catalog.json` (one record per image).

**What each catalogue record holds:**
- Source: `museum`, `id`, `title`, `date`, `culture`, `source_url` and `image_url`.
- Licence proof: `license_field` and `license_value`.
- Size: `width` and `height` of the stored file, plus `source_width` and `source_height`.
- Judgement: `rating` (1-5), `uses`, `functions` (the brief's enum), `occasions` (Nikah), `traditions`, `nikah_safe`, `flags` and `crop_note`.
- Colour: `colors`, the dominant hex values (k-means on the central 80%).

**Ratings:** 45 rated 5, 86 rated 4, 4 rated 3, 2 rated 2 (style references only).

**Resolution:** 131 of the 137 images are at least 1600 px on the long side. The 6 smaller ones are flagged `low resolution (N px)`; do not upscale them.

**Nikah-safe:** 75 are aniconic and marked suitable for Muslim designs (`nikah_safe: true`).

Contact sheets of the picks by use are in `research/notes/`:

| Sheet | Contents |
|---|---|
| `cc0-arch-jali.png` | Arch frames and jali |
| `cc0-borders.png` | Border strips |
| `cc0-patterns.png` | Pattern tiles and textures |
| `cc0-focal-medallions.png` | Hero motifs and medallions |
| `cc0-scenes.png` | Scenes, including two style references |
| `cc0-haldi-mehendi.png` | Haldi and Mehendi picks |
| `cc0-sangeet-christian.png` | Sangeet night and Christian picks |

The labels on the sheets are `<id>.jpg`.

The museum images are raw material. Crop, repeat, mask and recolour them within their own palette. Never copy a competitor's layout.

---

## 1. Arch frames and jali (Nikah and main-day cards)

| # | File | What it is | How to use it |
|---|---|---|---|
| 1 | `met/448147.jpg` (1150x1904) | Kalamkari panel with niche, Burhanpur, late 17th-early 18th c. | A cusped arch over an **empty buff field** inside a dense red-and-green floral border: a ready-made text zone. Nikah, wedding, engagement, reception. Colours: #c29669 #ab7f58 #996d49. |
| 2 | `met/452554.jpg` (2795x4000) | Mughal carpet with niche and flower design, Kashmir or Lahore, mid-17th c. | Crimson mihrab with one flowering plant inside a floral border. Set the text over the lower field. Crop inside the black photo margin. Colours: #55111b #84644c #6d3832. |
| 3 | `met/453343.jpg` (2973x4000) | Red sandstone jali, Agra, late 16th c. (higher-resolution DP image from `additionalImages`) | Arched geometric lattice. Use it as a full arch frame or as a lattice overlay at 10-20% opacity. Cut it out of the museum photo background. |
| 4 | `met/910557.jpg` (4000x2997) | Company-school elevation of the Taj Mahal marble screen, ca. 1810-20 | Ivory lattice and arches on black: a lattice band, side panel or arch. **Funerary context** (the screen surrounds the cenotaphs), so check with the family. |
| 5 | `cleveland/95153.jpg` (2048x1244) | Hanging with niche design, India, late 18th-early 19th c. | Crimson niche with dotted field and zigzag-floral border. Photographed sideways: **rotate to portrait** so the arch sits at the top. Colours: #66081f #765d39. |
| 6 | `aic/84169.jpg` (1969x3000) | Printed cotton panel, Iran, 19th c. | Rose-red mihrab under a facade with minarets and domes, no figures. Adapt the arch and minaret silhouette for a Nikah card. Colours: #9c4e40 #773431. |

More arches on the sheet:
- Pierced or carved: marble jali `met/453261`, carved-wood arched jali `cleveland/173010` and `cleveland/173015`, Timurid tile window `aic/8864` (low resolution), Iznik cartouche tile `met/444901` (900 px).
- Tent panels with a flowering plant in the arch: `met/457755` and `met/448587`.
- Other: black resist-dyed mihrab `met/452913` (1231 px), Qajar mihrab curtain `cleveland/171386` (two small birds at its base), triple wooden arcade `met/38639`.

## 2. Border strips

| # | File | What it is | How to use it |
|---|---|---|---|
| 7 | `cleveland/114729.jpg` (3400x3072) | Kashmir shawl border fragment, c. 1815-25 | Two very large boteh (paisleys) on ivory. Crop one boteh at full height as a side panel, or use the lower band as a footer. |
| 8 | `aic/236225.jpg` (3000x1243) | Mughal curtain fragment with rows of flowers, before 1667 | A row of red flowering plants on ivory, the Taj-dado motif. Repeat it across 1080 px as a footer. Nikah-safe. |
| 9 | `cleveland/170873.jpg` (3400x2492) | Scrolling floral vines, Lucknow, 1755 | Polychrome vine panel on buff. Use it as a header or footer, or rotate it for side borders. |
| 10 | `cleveland/108176.jpg` (2190x3400) | Silk border with peacock design, northern India, 17th c. | Peacocks in panels on madder red (#a32b22): a Hindu or Sangeet side border. **Birds, so not for Nikah.** |
| 11 | `cleveland/119762.jpg` (3400x1945) | Phulkari head shawl, Punjab, 19th c. | Orange and crimson diamond lattice. Crop a 20-30% band for top and bottom borders; this is the Sikh and Punjabi signature. Do not show the whole shawl shape. |

More on the sheet:
- Kashmir: `cleveland/114576` and `cleveland/107873`.
- Phulkari: `cleveland/107844`.
- Toran: `cleveland/95475`.
- Ottoman and Iznik: Ottoman tulip-arch velvet `met/448679` (1200 px), Iznik saz border tiles `met/453400`.
- Narrow floral strip: `met/447944`.
- Lacquer flower panels: `met/825614`.
- Shah Jahan album margins (use the margins only; the centres hold calligraphy or animals): `cleveland/153627` and `met/454624`.
- Pichwai lotus-pond band: `met/810836`. Krishna appears in the upper register, so use the lower band only.

## 3. Pattern tiles and textures (backgrounds behind a text panel)

| # | File | What it is | How to use it |
|---|---|---|---|
| 12 | `met/453215.jpg` (2020x3843) | Length of fabric for clothing, India, 18th c. | Ivory cotton with spaced rows of small red flowering plants: the calmest all-over pattern in the set. Works for every function. Colours: #d8cabd #afa781. |
| 13 | `met/698602.jpg` (3376x4000) | Textile fragment, India, 18th c. | Pink and blue bouquets on bottle green (#212e2e): **a ready Mehendi ground**. |
| 14 | `met/448148.jpg` (1900x1360) | Textile fragment, India, 18th c. (full-view `additionalImages` shot) | Red carnation buti on saffron (#d59652 #e5ab63 #f4ba74): **a ready Haldi ground**. |
| 15 | `met/446873.jpg` (3019x3845) | Bursa silk with ogival lattice, second half of the 16th c. | Crimson (#5c0f15) and ivory-gold lattice: a rich all-over background for Nikah. |
| 16 | `met/65576.jpg` (3893x3749) | Pichhwai for the festival of cows, Deccan, late 18th c. | Rows of gold cows on a dark ground inside a gold floral border, **with no deity shown**: Hindu wedding, roka or save-the-date bands. Gold #c19854. |
| 17 | `cleveland/107865.jpg` (3400x1789) | Cover for a Jain manuscript, Gujarat, c. 1800 | Rows of pink Mughal flowering plants on ivory, floral only (the metadata matched a religious keyword; the image was checked). Tile it, or crop one row as a header. |

More on the sheet:
- Ottoman and Iranian silks: serrated saz leaves on crimson `met/451097`, Safavid poppies `cleveland/108512`, striped florals `cleveland/163101`, Bursa ogival `cleveland/95942`.
- Iznik tiles: `cleveland/95133` and `cleveland/95129`.
- Star-and-hexagon tile panel: `met/449137`.
- Bikaner red floral canopy grid: `met/457711`.
- Indigo cut-paper flowering plants: `met/454343` (tiny animals, so crop around them).
- **Bandhani:** `cleveland/97425`, tie-dyed roundels on aubergine-black (#3a2030), for a Sangeet or reception night card.

## 4. Medallion frames (full-card layouts with a centrepiece)

| # | File | What it is | How to use it |
|---|---|---|---|
| 18 | `met/448216.jpg` (2136x3722) | Rumal (cover), western India, first half of the 17th c. | Ivory field, central floral medallion, four corner sprays, madder border: the classic invitation layout already. Keep the medallion as a crest in the top third with text below, or keep the border and corners and fade the centre. |
| 19 | `cleveland/95648.jpg` (2593x3400) | Spread with floral medallion, Deccan, probably Goa, 18th c. | Ivory field, lobed medallion, wide floral border. The best Christian or universal frame (ivory #dccaad, rose #c18c6e). Its likely Goan, Indo-Portuguese origin suits Goan or Catholic weddings. |
| 20 | `met/455249.jpg` (2619x3875) | Safavid bookbinding, Isfahan, ca. 1600 | Gold medallion, pendants and quarter-medallion corners on leather. Use it as a template for a Nikah layout of crest, centre text and corners. Old gold #896b42. Deep-green twin: `met/452676` (low resolution). |
| 21 | `cleveland/164627.jpg` (3243x3400) | Lotus-blossom petal canopy, northern India, c. 1600 | Concentric red and saffron lotus. Put it behind a circular photo zone, or let half bleed off the top as a sunburst. Exclude the four corner roundels, which have small figures. |

## 5. Hero motifs (one strong image plus calm text)

| # | File | What it is | How to use it |
|---|---|---|---|
| 22 | `met/451413.jpg` (2680x3722) | Flowering Tree, India, ca. 1700 (DT image from `additionalImages`) | Pink flowering tree inside a scalloped arch on gold. Put it in the top half with text below. Aniconic. |
| 23 | `met/853714.jpg` (2648x4000) | Deccani decoupé vase of flowers, 1630-40 | Gold and ivory cut paper on black. Crop to the black panel. Sangeet or reception night. Has small birds and insects, so not for Nikah. |
| 24 | `met/838375.jpg` (3200x4000) | Botanical painting: dianthus, ca. 1630 | A single Mughal flowering plant in a navy floral frame. Engagement, Mehendi, wedding. Twin: geranium `met/825610`. |
| 25 | `met/717767.jpg` (2836x4000) | Cotton Tree Flowers, Calcutta, ca. 1800-05 | Vermilion silk-cotton flowers (#c0423a) on white paper: a corner spray. Clone out the small handwritten label. |
| 26 | `cleveland/170892.jpg` (2578x3400) | Flowering Marigold, Lucknow or Murshidabad, c. 1765 | **The Haldi hero.** Crop the plant off its slate-blue mount (#798a88) and let it rise from the bottom of the card. |
| 27 | `met/825605.jpg` (4000x2985) | The Elephant Khushi Khan, ca. 1650 | Patterned red-gold caparison. Cut the elephant out and retouch the small inscription cartouche. Hindu or Sikh wedding and save-the-date. |

## 6. Scenes (crop a band, keep figures small)

| # | File | What it is | How to use it |
|---|---|---|---|
| 28 | `aic/210482.jpg` (3000x2172) | I'timad-ud-Daula's Tomb at Agra, c. 1820 | White marble facade with no figures. Put the building in the bottom 40% and the pale sky becomes the text zone. **It is a tomb**, so check with the family. |
| 29 | `met/448479.jpg` (2276x3815) | Fireworks on the Night of Shab-i Barat, mid-18th c. | Night sky with fireworks: a Sangeet header crop. Keep the small figures out of the crop for Muslim designs. |
| 30 | `met/948754.jpg` (3416x2046) | Maharana Jagat Singh II in a wedding procession, Mewar, 1738-40 | A baraat frieze on green. Use a horizontal band at the foot of the card; the figures are small, with no close-up faces. |

More scenes:
- Golconda wedding procession on a dark ground: `met/458034`.
- Ink drawing of a domed pavilion: `met/74716`.
- Diwali fireworks with figures in the lower half: `cleveland/146192`.
- Royal elephant Ramkali, with a mahout and a Devanagari label to remove: `cleveland/163797`.
- Tree-of-life palampore: `met/446817`.
- **Style references only** (faces, so never place them on cards): Thanjavur musicians `met/924900` and Kalighat woman playing sitar `cleveland/162477`.

---

## Quick picks by function

| Function | Picks |
|---|---|
| SAVE_THE_DATE | `met/825605`, `met/948754` (band), `met/65576`, `cleveland/163797` (remove the label) |
| ROKA | `met/65576`, `met/126455` (red sari texture), `cleveland/95475` (toran) |
| ENGAGEMENT | `met/838375`, `met/825610`, `met/448216`, `cleveland/95648`, `cleveland/107865` |
| HALDI | `cleveland/170892`, `met/448148`, `aic/88461` (turmeric needlework), `cleveland/108090` (orange brocade), `met/456923` (Ashoka) |
| MEHENDI | `met/698602`, `cleveland/107865`, `met/451413`, `met/455300` (poppies), `cleveland/119762` (phulkari) |
| SANGEET | `met/853714`, `cleveland/97425` (bandhani), `met/455064` (pink roundel), `met/448479`, `cleveland/146192` |
| WEDDING, Hindu or Sikh | `cleveland/164627`, `met/457711`, `met/825605`, `cleveland/108176`, `cleveland/119762` |
| WEDDING, Nikah (`nikah_safe`) | `met/448147`, `met/452554`, `met/453343`, `met/446873`, `met/455249`, `aic/236225`, `cleveland/95153`, `met/444901` |
| WEDDING, Christian | `cleveland/95648` (Deccan spread, probably Goa), `met/86139` (white and gold sari), `met/453261` (marble jali), the European rose plates `cleveland/135672` and `cleveland/135638`, `met/717767` |
| RECEPTION | `met/910557`, `met/451097`, `met/452676`, `aic/210482`, `met/458034` |

**Gaps:**
- Only 4 picks suit ROKA and 9 suit SAVE_THE_DATE. Most other picks can be reused there.
- Only 2 Sikh-specific textiles (phulkari).
- No CC0 **Kerala murals** exist in these three collections.
- Kalighat and Tanjore holdings are almost entirely deities or portraits, so they are usable only as style references.

## Palette measured from the objects

These hex values are k-means centres taken from museum photographs (central 80%). They include ageing and lighting, so treat them as starting points.

| Name | Hex | Taken from |
|---|---|---|
| Madder crimson | #55111b, #5c0f15, #66081f | carpet and silk grounds: `452554`, `446873`, `95153` |
| Madder red | #a32b22, #af312a, #821b23 | peacock border, red sari, Bikaner canopy |
| Vermilion | #c0423a | semal flowers `717767` |
| Turmeric and saffron | #d59652, #e5ab63, #f4ba74 | `448148` |
| Turmeric yellow | #d5be34 | `aic/88461` |
| Burnt orange | #bc5328 | `108090` |
| Lac rose | #934c59 | `455064` |
| Indigo | #2c3846 | `454343` |
| Iznik cobalt | #265282, #18314d | |
| Iznik turquoise | #188091, #449086 | |
| Bottle green | #212e2e | `698602` |
| Aubergine-black (bandhani) | #3a2030 | `97425` |
| Iron-black ground | #2c3136 | `910557` |
| Ivory cotton | #d8cabd | |
| Paper white | #f8e9d5 | |
| Old gold and leather | #896b42 | |
| Pichwai gold | #c19854 | |
| Slate-blue album mount | #798a88 | |

Museum gold reads as olive-ochre with darker outlines, never lemon #FFD700.

## Cautions

- **Text in the artwork.** Mask or clone out every piece of writing before use:
  - Calligraphy at the centre of album pages: `cleveland/153627`, `cleveland/149083`, `met/454624`, `aic/108852`.
  - Shah Jahan's names in the shamsa centre: `met/451286`.
  - Aurangzeb's portrait inside the shamsa: `cleveland/170848`.
  - Devanagari label: `cleveland/163797`.
  - Inscription cartouche: `met/825605`.
  - Handwritten botanical labels: `met/717767`, `met/456923`.
  - Engraved signatures and captions on European plates: `cleveland/129375`, `132618`, `130621`, `141702`, `135638`, `135672`.
- **Figures, birds and animals** are flagged in `flags`. Use `nikah_safe` to filter Muslim designs. Birds also appear in palampores, the Qajar curtain and the peacock border.
- **Deities.** `met/810836` (Krishna, upper register) is a border crop only. Every Kalighat item with a deity, and Met 856944/856943 (Minakshi marriage), was excluded. The Kalighat "Mahant of Tarakeshwar" pictures depict a 19th-century scandal: avoid them.
- **Funerary or religious sites.** Treat them as ornament, not as a literal setting, and check with the family:
  - Tombs: the Taj screen and I'timad-ud-Daula.
  - Tombstone niches: Met 449028 was deliberately excluded.
  - Imambaras: these are Muharram halls, so the Bara Imambara was excluded.
  - Qur'an folios: excluded entirely.
- **Low resolution** (use small, never AI-upscale): `aic/8864` (996 px), `met/444901` (900), `met/448679` (1200), `met/452676` (1172), `met/452913` (1231), `met/453400` (1500).
- **Museum photo backgrounds** (grey or black studio sweeps) need cutting out: the jali items, `met/38639`, `met/452554`.
- **No endorsement.** Do not use museum names or logos to imply endorsement (Cleveland's terms). A courtesy credit line is stored per item (`credit_line`); AIC asks for one. Do not reuse museum description text: AIC descriptions are CC-BY, not CC0.
- **Morris & Co.** If any William Morris pattern is added later, the designs are public domain but "Morris & Co." is still a trading brand, so do not use the name.

## Sources, licence fields and API limits

**Cleveland Open Access API** (`openaccess-api.clevelandart.org/api/artworks/?q=&cc0=1&has_image=1`)
- Licence field: `share_license_status = "CC0"`.
- Print image (`images.print.url`) is about 3400 px on the long side; the web size is about 900 px.
- No throttling seen. The search is broad, so filter on culture.

**Met Collection API**
- Licence field: `isPublicDomain = true`, checked per object.
- `/public/collection/v1/search` now answers **HTTP 410 (retired)**. Use `/public/collection/v1.1/search` with `limit`/`offset` and `geoLocation`/`departmentId`; it ignores `isPublicDomain`, so check each object at `/v1/objects/<id>`.
- **Six parallel requests triggered HTTP 403 rate-limiting.** Sequential requests with a pause of about 0.35 s gave 0 errors over about 520 objects.
- `primaryImage` size varies:
  - Newer DP/DT photography: 2600-4000 px.
  - Older scans: as small as 220-900 px.
  - `additionalImages` sometimes holds a larger DT/DP shot. It was used for 5 objects, and both URLs are recorded.
- Some image paths contain spaces and must be percent-encoded.

**AIC API**
- Licence field: `is_public_domain = true`. Images carry the CC0 Public Domain Designation.
- Search uses `POST /api/v1/artworks/search` with an Elasticsearch `query` (filter on `is_public_domain` and `exists image_id`).
- IIIF widths:
  - Accepted: 843, 1686, 3000, or the native width from `thumbnail.width`.
  - Refused with 403: `full`, 1600 and 2400.
  - Widths above native fail; 39 items had a native width under 843.
- In practice, 3000 px is the maximum.

## What makes an invitation look AI-made versus human or premium

**AI tells to avoid:**
1. **Ornament that does not hold its geometry.** Jali lattices whose cells drift in size, arches whose two halves differ, borders whose repeat melts or changes motif halfway. Real jali, tile and carpet ornament is a strict construction: star, hex or octagon grids and exact half-drop repeats.
2. **Pseudo-script.** Letter-like squiggles in Devanagari, Arabic or Gurmukhi in borders and banners, and illegible "calligraphy".
3. **Plastic gold.** Uniform glossy, metallic, lemon-yellow gold gradients and bevels everywhere. Real gold leaf and zari are flat ochre-olive with burnish patches and a dark outline, used sparingly.
4. **Airbrushed smoothness.** No cloth weave, no paper grain, no pigment granulation. HDR glow, bokeh lights and lens flares.
5. **Mushy clutter.** Glossy 3D marigolds, diyas, lanterns, elephants and mandalas filling every inch with no hierarchy and no calm zone.
6. **Mixed motif vocabularies.** Moroccan lanterns with Rajasthani elephants, cherry blossom and generic stock mandalas on one card.
7. **Broken anatomy.** Elephants with merged legs or trunks, peacock "eyes" that smear, leaves sprouting from petals, birds with fused wings.
8. **Doll-like faces.** Glossy faces on figures, figures on Nikah cards, deities used as decoration.
9. **Mirrored symmetry.** Even the texture noise is mirrored left to right; real hand work varies slightly from side to side.
10. **AI-upscaled or generative-filled scans.** A waxy "over-painted" surface, invented detail, haloed edges.

**Signals of human, premium design:**
1. **Real material evidence.** Visible weave and slubs, block-print registration offsets (colour slightly off the outline), mordant halos, gentle wear, paper fibre. The library supplies this; keep it.
2. **One coherent tradition vocabulary per suite**, reused at different scales across the cards. Examples: the Shah Jahan "flowering plant in a niche", Kashmir boteh, Deccani kalamkari tree of life, Iznik saz leaf with tulip and carnation, Pichwai cows and lotus, Punjabi phulkari lattice.
3. **Restraint.**
   - A calm field of at least 70% x 60% for the text, with ornament limited to border, arch, corners or one hero motif.
   - A clear hierarchy: names, then date, then venue.
   - Generous margins.
4. **A natural-dye palette.** One ground colour plus 2-3 accents, from the palette above. Gold appears as flat ochre with outlines.
5. **Hand line quality.** Line weight varies, and outlines are a darker shade of the fill (kalamkari iron-black), not uniform vector strokes.
6. **Culturally correct choices.** Aniconic Nikah, no decorative deities, Christian cards in ivory with florals, Sikh cards with phulkari, and no funerary imagery without asking.
7. **Print-craft cues.** Deckled or torn edges taken from the real object, small foil accents, tipped-on looks, and a slight paper tone instead of pure white.

**How to use this library without the AI look:**
- Use images at native size or smaller. Never AI-upscale.
- To extend a crop, fill with a flat colour sampled from the ground or a real texture tile from the same object, not generative fill.
- Recolour only within the object's own dye family.
- Keep the grain, and let wear show at the edges.
- Pair each suite with one museum source family.

**Note on legacy function tags:** the per-item notes in `research/museum/_work/ratings-*.json` say NIKAH. In `catalog.json` this is normalised to `functions: WEDDING` plus `occasions: ["Nikah"]`.
