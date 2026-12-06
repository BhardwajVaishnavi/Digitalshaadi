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
4. `separate-image-layers` with `asset_id` = that id and `title` = `S01 Rajwada Dusk · Haldi`
   (design number from the folder name, design name, function; e.g. `D14 Kerala Kasavu · Wedding` for a
   single design numbered 11–20). It returns `job_id` + `continuation_token`.
5. Poll `get-separate-image-layers-job` with both, waiting `polling_policy.wait_seconds` between calls,
   until it completes. It returns the new design's id and edit URL.
6. `read-design` on the new design (fields `design_metadata`, `design_content`, `thumbnails`) and check
   that every line came through as text:
   `node tools/canva-textcheck.cjs designs/<NN-slug>/out/<fn>.qa.json @<file>` (write the design_content to a file first; quotes in the text break a shell argument)
   If a line is missing, look at the thumbnail: the separation sometimes paints a small, low-luminance
   line out of the art and drops it (the S01 sangeet's 30 px gold hashtag, twice). Retrying the same image
   gives the same result; enlarge or strengthen that line in the card (34 px or more for a lone short
   line), re-render, upload and separate again. Move the superseded design into the
   `zz Replaced imports (safe to delete)` folder. Never fix an import by editing the Canva design
   (edits need the user's approval before they are saved).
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
  07 E-invite videos    for the films, uploaded by hand (see below)
  zz Replaced imports (safe to delete)
```
Folder ids are in `tools/canva-folders.json`.

## Films

Canva's upload for agents takes images and documents but rejects video ("Unsupported file format" for
MP4, MOV and WebM, tested December 2026), and its other video tools either generate video with AI (never
used here) or import only Claude Motion projects. So the films are delivered with the gallery page, and a
person who wants one in Canva uploads the MP4 in the Canva app (Uploads, Upload files) and moves it into
`07 E-invite videos`.

## Import log

Every import is recorded in `designs/<NN-slug>/canva.json`:
`{ "<fn>": { "design_id", "edit_url", "asset_id", "title", "text_ok": true, "notes" } }`.
