# Film engine: the art director's decisions (7 December 2026)

Answers to the open questions in `engine-fix-picture.md` (rounds 1 and 2), `engine-fix-sound.md` (rounds 1 and 2),
`engine-verify-picture.md` and `engine-verify-sound.md` (round 2, "What remains"), and the rulings on the production
backlog (E1–E39, collected from the twenty designs' production runs). Engine round 3 builds them in `films-next/`; the
engine is then promoted once, and every film is rendered fresh on it. Nothing rendered on the old engine ships.

Ids: P-Q = picture open questions, round 1; VQ = picture open questions, round 2; SQ = sound open questions (1–10 as
numbered in engine-fix-sound.md); VP and V = the verifiers' remaining items; E = the backlog.

## The picture

| Id | Decision |
|---|---|
| P-Q1, VQ3, VP3 | Keep S01's wedding at 5 bars (7.61 s against 8 s). A hold within 0.5 s of its rule is a **note**, not a warning; more than 0.5 s short stays a warning. |
| VP2 (1) | A function card may hold down to the 4.5 s floor (against its 6 s rule) when that is what fits a suite into 65 s. Record it in brief 6.3; make-film reports these as notes. The main card is never shortened. |
| P-Q2 | Keep the 0.55 × duration wait after a names line, across a group boundary too. |
| P-Q3 | Accept the poster as built (date and venue, without the divider and the time). |
| P-Q4, P-Q5 | Done in round 2 (VP7 window content fades in with its edge; VP1 constant QP). |
| P-Q6 | Confirmed: the cross-fade without its push, particles from frame 0 with the warnings, the ink wipe mapped to the ink, the right-to-left reveal for Arabic script (see E27 for which lines get a wipe at all). |
| VQ1 | Keep "fit to the range" as built. Confirmed: the close's 5 s includes its 3 s ring-out. |
| VQ2, VP10 | Before falling back to two-pass, re-encode at a higher constant QP (26, then 29) with the same forced keyframes; two-pass only as the last step. Measure every keyframe inside a hold on that path. |
| VQ4, VP2 (2) | 03 and 04 go to 88 bpm if the music check passes at 88 (both replay at 63.0 s); if it does not, accept up to 1 s over the range and record it. 13 (D13): the open goes from 3 to 2 bars (33.8 s). 02 and 08 are re-planned in film production with their designers' bars deleted. |
| VP9, E20 | A save-the-date cut may be 3 bars in all when the hold is already met: the close at least 1 bar, or the open 1 bar when its arrivals and 1 s fit. Only if score.py cadences cleanly in a 1-bar close (the sound side checks this in the same round); if it cannot, keep 2 + 2 and record the over-run in brief 6.3 as the floor of a slow cut. |
| VQ5, VP4 | Central film production deletes the designers' `bars` (keeping only the bars an art-director ruling set: S01's wedding 5) and re-plans every film with make-film's own plan. Where a film then runs over its range: first raise the tempo, up to 8 bpm over the preset's written tempo, when the music check passes; else accept up to 1 s over and record it. Never shorten the main card to fit. |
| VQ6 | Confirmed: after an ink reveal the next group waits 0.66 s, not 0.35 s. |
| VQ7, VP13 | The encode lines in render.cjs are accepted (constant QP, keyframes forced from `window.keyframes`). The central film lead is the render owner and signs them off here. |
| VQ8, E12 | A single's main film shows its one card **once**. `order: []` and `order: ["wedding"]` (only the main card) mean the same and are planned the same: the open is the poster, the rest of the card arrives in the open (open_full), and the close holds the whole card to the end (close_full, no fade and no second arrival). Brief 6.3 and STUDIO document both spellings. **Exception, D17:** its committed disc slide needs the wedding scene: see "The five committed film moves". |
| E12 (suites) | Consecutive scenes on the same card never rebuild it. The engine skips the transition; every line both scenes show stays still; lines only the later scene shows arrive; lines only the earlier scene shows fade out. This covers a suite whose order ends on the main card before the close. |
| VP11 | Do it: in `fadeUp`, round the rise to whole pixels once less than 0.5 px is left. |
| VP12 | Delete the stale stills in films-next; render.cjs clears `out/stills/` before writing new stills (E6+). Add to the STUDIO poster update: "(or, when the film shows the card once, in the open)". |
| E2 | Support `data-poster` on a `.tx` line: such a line is on the poster from frame 0, whatever its role. A "Save the date" title is always a poster line. Mark D15's wedding titles and D16's JAISALMER / 2028 in the cancel ring (not the stamp labels). |
| E4 | make-film warns and skips a card that `film.order` names but that does not exist. |
| E6 | render.cjs `--at` takes an optional stills directory. |
| E16 | The contact sheet's timestamp goes outside its tile. |
| E23 | Check the arch wipe against the Bismillah after round 2's window change; if a slice still shows, fade the outgoing invocation out before the arch's edge reaches it. |
| E24, E10, E36 | `close_full` becomes a design.json film-block opt-in (make-film passes it through). Turn it on for D14. For singles it is the default (VQ8). |
| E26 | make-film warns when `film.paper` is missing and `palette.paper` differs from the card's own ground; film production sets `film.paper` for every design. |
| E27 | The ink wipe runs only on lines in Latin script. A line in any other script fades in (brief A25), whatever its role; the right-to-left reveal for Arabic script stays available, but no current design's names are in Arabic script. |
| E32 | Sort groups numerically. |
| E34 | The mandala ring starts at a radius of at least 120 px (or after the outgoing text has left): no small zari ring over the outgoing names. |
| E35 | make-film writes `arch` back as design.json gives it (null stays null). |
| E38 (HIGH) | export-layers hides layers with `display:none` (or opacity 0), never `visibility:hidden` alone, so a filter on a hidden element cannot paint; make-film warns when a text image is not transparent at its corners or `rest.png` is not empty. Then check every design's exported text layers for a veil. |
| E28 | export-layers shows a `[data-film-only]` layer in its own shot (S05's construction lines export with pixels). |
| E30 | export-layers pads each text image by the measured ink overhang (at least the current padding); make-film warns when ink touches an image edge. |
| E39 | render-card and export-layers serve Google Fonts from a pinned local cache (`page.route`), so three renders of one design give identical md5s. |
| E8, E9, E17, E18, E21, E22, E25, E31, E9+ | render-card: measure ink boxes, not line boxes, for the overlap and edge checks; add date, day, invite and hosts to the stacked roles; measure an element with block children by its content; respect an explicit `site.textZone` and check it against the art; wait for SVG `<image>` loads. These are checks only: no card's pixels may change. Run them over all twenty designs and list any new warning for the art director. |
| E19 | Handbook (PRODUCTION.md): a connective "and" between parents' lines is role `hosts`, never `connector`. |
| E37 | Print note for the end report (Rasa embeds as Type 3 in the PDFs). |
| W1 | Website note for the end report (S03's prajapati is hidden in the site art). |

## The sound

| Id | Decision |
|---|---|
| SQ1, R2 | The scope is right: the partial rule for the bells, the manjira, the chime and the ghungroo; every drum head on the raga's Sa or Pa. The 120 ms rule is accepted. |
| SQ2 | Confirmed: the temple bell answers the final sam on Sa. |
| SQ3 | bilawal-chimes gets a soft fill at its unmarked cuts: a single quiet chime on the cut, in the raga, well under the accent. |
| SQ4, SQ9, V4 (listen) | A human listening check goes in the end report (the drums' phase snapping, the opening bell, the locked rolls, the bansuri's final Sa, the bayan). |
| SQ5 | The mridangam's thom follows velocity. |
| SQ6 | Keep both opening guards. |
| SQ7 | Pull the manjira's 2.09 partial onto komal Ga exactly. |
| SQ8 | Keep the skins' overtones that die within 120 ms as their colour. |
| SQ10, V1 | Phase-align: where a tuned stroke or pluck starts while the same pitch rings in another bus within 6 dB of it, start it in phase with that partial (strokes and plucks). In `t_no_cut`, give each interference row its depth and how long the band stays 6 dB or more under, and list the five deepest in the sweep's summary. The stop test allows for the codec only on decoded files (up to 5 dB in a 10 ms window below 300 Hz at 128k); the mix is held to the strict rule. |
| V2 | Put the shipped film's rows in R4's table and correct the handover line, so the stop test is signed off on the film that ships. |
| V3 | Aim the encodes at −2.5 dBTP and keep −2.0 as the throw. |
| V4 | Give the bayan's dha and ge a smaller glide (0.3, from 85 Hz), and add a whole-film 1 s raga scan to check_music's report, reported and not judged. |
| VP9 (sound side) | Make score.py cadence cleanly in a 1-bar close at 72–88 bpm (the cut's close); say plainly if it cannot. |
| D-tempo | Check every preset at the tempi film production will use: 84 (S03, S04, D12, D13, D16) and 88 (03, 04 if adopted). |
| SQ-rerender | Every film is rendered fresh on the promoted engine. Refresh brief 6.2/6.3's pilot figures after the final S01 render. |

## The five committed film moves

Built centrally in round 3, from the designers' own layers. Each plays once, in the named scene, after the poster.

1. **S03 Lal Mejhe, the alpana draws itself.** In each card scene after the open poster, the alpana layer's strokes
   (`<path data-step>`, one per stroke, in drawing order) are drawn on one by one at an uneven hand speed (a paste line
   slows into curves and lifts between strokes), finishing before the card's lines finish arriving. The poster shows
   the finished alpana.
2. **S04 Nani's Phulkari, the bagh stitches itself.** In the Anand Karaj (wedding) card's scene after the open poster,
   the bagh diamond at its foot (`#bagh-diamond`) stitches itself row by row from its nine darn rows (`data-step` on the
   paths, in stitching order; read S04-design.md §3 and S04-fixes.md round 2 for the final structure).
3. **S05 Bidri Inlay, the construction lines fade.** In each card scene after the open poster, the star's construction
   lines (`#construction`, `data-film-only`, 3 px silver at 40%) are present as the scene opens and fade to nothing as
   the silver settles. Needs E28. They never show on the poster or a print.
4. **S08 Sanjhi Cutwork, raking light.** In each card scene after the open poster, a raking light crosses the sheet once,
   so the cut edges throw moving hairline shadows, built from the designer's shadow group (`#shadow`).
5. **D17 Two Inks, the discs meet.** The main film keeps a wedding scene for this one move (the VQ8 exception). Frame 0
   is the poster (discs in register, the lens with its date, the names). The poster cross-fades (no push) to the bare
   paper; the vermilion and indigo discs (`#vermilion`, `#indigo`) slide in from the two edges and stop exactly in
   register; only then do the lens and its knocked-out date (`#lens`) appear; then the lines arrive. The close holds the
   whole card (close_full): no second rebuild. The save-the-date cut is unchanged.

The other "central decisions, not for the designer" in the slate (S02's knot, S04's diyas, S06's getti-melam swell,
S07's bandhani, S10's portholes, D11's thaal, D12's window light, D13's shot silk and bangdi mor, D14's kalam lines,
D16's postmark, D18's evening light, D19's stubs, D20's morning light) are **not** built this season: each film plays
its card with the standard engine. They stay in the slate as ideas for a later engine; film production does not
promise them in any WhatsApp message or note.
