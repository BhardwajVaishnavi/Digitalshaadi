# S10 Marine Drive Deco: card changes for the Canva import

Every change made to an S10 card so that it imports into Canva as editable text (`tools/CANVA.md`, step 6). The
import log is `designs/10-marine-drive-deco/canva.json`. Times are UTC, 7 December 2026.

## Haldi: the invitation line from Jost Light to Jost Regular

**What changed.** One class in `designs/10-marine-drive-deco/haldi.html`, on the invitation "Join us to bless"
(`data-role="invite"`, top 709): `tx light` became `tx`, so the line is set in Jost 400 instead of Jost 300. That is the
weight of the time, address and dress lines on the same card. The words, size (40 px), colour (ink `#1d1b1e` on the
lemon wall `#f2e2a0`, 13.1:1), top and centring did not change. Nothing else on the card changed.

**Why.** The first import, DAHdBUBMXNs, came from upload MAHdBVFP6_s of the 02:16 render. It erased the invitation from
the art and dropped it. The design's text has no such line, and on the thumbnail its place is plain wall: ink contrast 2
in the line's box, against 198 on the card. Every other line came through as text.

CANVA.md's remedy for a dropped short line is to enlarge or strengthen it. Two of the usual levers were already used up:
- The line was already 40 px, above the 34 px floor for a lone short line.
- It was already in the card's darkest ink.

Enlarging it would break the suite's ladder (Limelight 140 and 80, Jost 40 for every detail). That left the weight. It
was the only Light line on the card, and every Regular and Medium line came through.

At full size every Jost line has the same ink depth: 198 grey levels below the wall, the 1st percentile against the
median of its box. Scaled to 335 px wide, the size of Canva's thumbnail, the Light line kept only 130. That is the
faintest Jost line on the card, against 181–185 for the Regular lines and 211–212 for the Medium ones. In Regular it
keeps 174.

| | Before | After |
|---|---|---|
| Class | `tx light` | `tx` |
| Weight | Jost 300 | Jost 400 |
| Line box (`out/haldi.qa.json`) | x 417, w 247 | x 414, w 252 |
| Size, colour, contrast, top | 40 px, `#1d1b1e`, 13.08:1, top 709 | unchanged |

**Render.** 05:33:46, run with `--only haldi --no-pdf`: 0 problems, 0 warnings.
- Against the 02:16 render, 2,608 pixels changed, all inside x 409–664, y 718–758, which is the invitation line.
- `out/haldi.art.png` is byte-identical.
- I looked at the whole card, at a 2× crop of the line and at the phone render (390 px wide). The line stays centred in
  its place between the plate and the names. It is now as heavy as the time and address lines and still lighter than
  the medium date. At phone size it reads cleanly and stays well under the names.

**Left open.**
- `out/haldi.pdf` is still the 02:16 render, with the Light line, because the import renders without PDFs. Re-render
  the PDF before it is delivered.
- On the other four cards the invitation is still Jost Light, so the Haldi is now the one card whose invitation is
  Regular. The art director may want to match them: either all Regular, or a different way of keeping the Haldi line.
