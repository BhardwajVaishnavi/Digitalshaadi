# Putting a card into Canva as an editable design

Canva's own "create design" redraws a card with AI and changes it, so it is not used. The faithful
route is Canva's **layer separation**: upload the full render as an image and let Canva split it into a
background, ornament images and live text. The result keeps the 1080×1920 size, the art pixel for pixel,
and the text as editable text in matching fonts (Devanagari, Gurmukhi and Urdu included).

## Steps (Canva MCP tools)

1. Render the card: `node tools/render-card.cjs designs/<NN-slug>/<fn>.html --out designs/<NN-slug>/out`
   and use `<fn>.full.png` (the card with its text).
2. `create-upload-url` → a single-use `upload_url`.
3. Upload the bytes (raw body, one POST, nothing else):
   ```bash
   curl -sS -X POST -H 'Content-Type: application/octet-stream' --data-binary @designs/<NN-slug>/out/<fn>.full.png '<upload_url>'
   ```
   The response holds the asset id: `{"mediaId": "M…"}` for an image. A used or expired URL fails:
   ask for a new one, never retry the same URL.
4. `separate-image-layers` with `asset_id` = that id and `title` = `S03 Rajwada Dusk · Haldi`
   (suite number, design name, function). It returns `job_id` + `continuation_token`.
5. Poll `get-separate-image-layers-job` with both, waiting `polling_policy.wait_seconds` between calls,
   until it completes. It returns the new design's id and edit URL.
6. `read-design` on the new design: check that every line of the card came through as text and nothing
   is missing or merged wrongly. If a line was flattened into the image, note it in the import log.
7. `move-item-to-folder` into the function's folder (below). Also file the uploaded source image into
   the folder's `_sources` subfolder, or leave it in Uploads.

## Folders

```
DigitalShaadi Invitations · Season 2026-27
  01 Wedding            the 10 suite wedding cards + the 10 single wedding designs
  02 Haldi
  03 Mehendi
  04 Sangeet
  05 Reception
  06 Engagement & Save the Date
  07 E-invite videos    the MP4 films (uploaded as video assets)
```

## Import log

Every import is recorded in `designs/<NN-slug>/canva.json`:
`{ "<fn>": { "design_id", "edit_url", "asset_id", "title", "text_ok": true, "notes" } }`.
