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

**Import outcome.** The changed card has not been imported. Its render of 05:33 was uploaded as MAHdBZwzsb0, and all 25
separation calls with that upload met Canva's quota cooldown. The calls ran from 05:34 to 06:15, with a 90 s wait before
each. The first import, DAHdBUBMXNs, is left in the account root, outside the Haldi folder, because it lacks the
invitation. `canva.json` logs it with `text_ok: false`. To finish:
- Separate MAHdBZwzsb0 when the AI allowance resets. `out/haldi.full.png` of 05:33 is still current.
- Run the text check. If it passes, move the new design into the Haldi folder and DAHdBUBMXNs into the Replaced folder.
- Log the new design in `canva.json` in place of DAHdBUBMXNs, with DAHdBUBMXNs under `replaced`.

**Left open.**
- The PDF is up to date. The import renders ran without PDFs, so `out/haldi.pdf` was re-rendered at 06:21 with
  `--only haldi`: 0 problems, 0 warnings. The new full, art and phone PNGs are byte-identical to the 05:33 render that
  was uploaded. The PDF's invitation is in Regular, matching the PNG.
- `out/check.json` holds only the Haldi, because both renders used `--only`. A full render of the design restores it.
- On the other four cards the invitation is still Jost Light, so the Haldi is now the one card whose invitation is
  Regular. The art director may want to match them: either all Regular, or a different way of keeping the Haldi line.

## Art director, 7 December 2026 (after the import run was stopped)

**Ruling: the Haldi goes back to Jost Light, and the first import stays.** Canva allowed only one separation in the
hour and a half after the Haldi's first import, and the gaps between successful separations across the day doubled
each time (about 10, 17, 33 and 61 minutes). A second Haldi import would cost one of the few separations left today,
which the cards not yet in Canva need more. So:
- `haldi.html`'s invitation is `tx light` again (Jost 300), the same as the other four cards' invitations. The
  design was re-rendered whole at 06:3x with PDFs: 0 problems, 0 warnings on all five cards, and `out/check.json`
  holds all five again. The Haldi's line box is back to x 417, w 247.
- DAHdBUBMXNs is the Haldi's Canva design. It is now in the Haldi folder. `canva.json` keeps `text_ok: false` and
  lists the missing line under `fix_in_canva`, to be added in Canva with the user's approval, as for the Tamil, Malayalam
  and Telugu lines of S06, D15 and D14.
- The Jost 400 upload MAHdBZwzsb0 is not used.

The other four cards also set their invitations in Jost Light, so their separations may drop those lines in the same
way. If that happens, record each one under `fix_in_canva` in the same way; do not change the cards.

## The wedding, 7 December 2026, 07:33 UTC

The next separation window opened as forecast, about 66 minutes after the haldi's success, and the first call went
through. The wedding (upload MAHdBLbO6fA, a render of the card as delivered: wedding.html and marine.js are unchanged
since 01:33) is design DAHdB6weiOE, filed in the Wedding folder. Every line came through as text, the two Jost Light
invitation lines included (canva-textcheck: nothing missing, no spacing problems), and the thumbnail shows each line in
its place. The mehendi (upload MAHdBubVDdg), the sangeet and the reception wait for later windows; the wedding cards
of the other designs come first (canva-queue priority).
