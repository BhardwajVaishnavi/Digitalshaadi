# Film production: the season's films (7 December 2026)

Central film production for the 2026-27 collection. Every film was rendered fresh on the round-3 engine promoted in
commit 683d45e, as `engine-decisions.md` requires ("nothing rendered on the old engine ships"). This note records:

- what was made;
- the engine the films ran on;
- how the art director's rulings were applied;
- the measurements of every film;
- what is still open, and what was not done.

## What was made

25 films. Each has:

- a 1080×1920 master, `films/<name>/out/<name>.mp4`;
- a 720×1280 WhatsApp copy, `<name>-whatsapp.mp4`;
- `poster.jpg` (frame 0) and `contact.png` (one frame a second).

They are:

- 10 suite films, S01 to S10: all five cards of each suite.
- 5 films for the designs with an engagement card, D11 to D15: the engagement, then the wedding.
- 5 main films for the designs with a save-the-date card, D16 to D20: the wedding card alone, shown once (VQ8).
- 5 save-the-date cuts, D16 to D20, made with `make-film.cjs designs/<NN-slug> --cut save-the-date`, in
  `films/<NN-slug>-save-the-date/`.

S05 Bidri Inlay also has render.cjs's two versions without the score, each as a master and a WhatsApp copy:

- `-daf`: the daf alone, at −17 LUFS;
- `-quiet`: a courtyard fountain, at −20 LUFS.

Each film also has a WhatsApp message, `films/<name>/whatsapp-message.txt` (25 files, written in 683d45e). It is the
text a family sends with the WhatsApp copy. The review gallery shows each message beside its film. A save-the-date
cut's own message appears beside the cut, since it goes out months before the wedding film.

Git tracks each film folder's `film.json` and `whatsapp-message.txt`. The renders themselves (`out/`, `cards/`,
`audio/`, `beats.json`, `index.html`) are ignored by git. They stay in the working tree and go out in the gallery.

## The engine

- **Promotion.** The engine was promoted once, from `films-next/` in 683d45e. Every film in this note was rendered on
  it after that, between 06:40 and 10:00 UTC on 7 December.
- **Picture, round 3.** Built and tested by its engineer (`engine-fix-picture.md`, "Round 3"). No verifier has read
  round 3.
- **Sound, round 3.** The code is in place:
  - instruments: SQ5, SQ7, V4;
  - score: SQ3, SQ10/V1, VP9's 1-bar close;
  - check_music: V1's depth and duration, the codec allowance below 300 Hz, V4's raga scan, the tempo runs;
  - render.cjs `encodeSound`: V3.

  But `engine-fix-sound.md` records only rounds 1 and 2: round 3's sound notes were not written. No verifier has read
  round 3 either.
- **Tools, round 3.** Not built. `films-next/tools/` does not exist, so every film's layers came from the live
  `tools/export-layers.cjs`. Round 3's open question 2 stands: once the staged exporter (E38, E30, E28) exists, its
  checks should run on its exports.

The round-3 verifiers and the sound notes were not run because no agent capacity was left for the week; this note does
not stand in for them.

## How the rulings were applied

### Bars and tempo (VQ4, VQ5, VP4)

683d45e deleted the designers' `bars`. Only S01's wedding 5 stays, since an art-director ruling set it. Every film is
make-film's own plan.

On that plan, four suites ran over the 65 s that brief 6.3 allows:

| Suite | Planned length | Tempo |
|---|---|---|
| S02 | 66.0 s | 80 bpm |
| S08 | 66.0 s | 80 bpm |
| S03 | 65.87 s | 84 bpm |
| S04 | 65.87 s | 84 bpm |

In each, make-film warned that no function card could give up a bar without going under 4.5 s. Each tempo change
followed the same steps:

1. Plan the film at the new tempo on a scratch copy of the design.
2. Run the music check on that plan.
3. Change `design.json → film`.
4. Render the film again in full.
5. Run the file check and the music check on the new render.

The scratch copies have been deleted. Their logs and music results are in the session's scratch folder
(`work/films/tempo/`).

- **S02 Kalava Knot and S08 Sanjhi Cutwork: 80 to 84 bpm.** That is 4 over bhupali-santoor's written 80, inside VQ5's
  8. Each planned at 63.0 s and passed all 14 of the music check's score tests at 84. `"bpm": 84` was added to the film
  block. The plan's notes say that each function card holds 0.4 to 1.25 s under its 6 s rule, which VP2 allows down to
  4.5 s.
- **S03 Lal Mejhe and S04 Nani's Phulkari: 84 to 88 bpm.** VQ4 names 88 bpm for these two films, if the music check
  passes there. Both planned at 63.0 s, as VQ4 expected, and both passed 14 of 14, so `"bpm": 88` replaced 84.
  - 88 is 16 over khamaj-bansuri's written 72 (S03) and 12 over pahadi-bansuri's 76 (S04). That is above VQ5's general
    cap of 8.
  - I took VQ4, the ruling that names these two films, as the one that governs them. See open point 1.

No main card was shortened, and no film is over its range after these changes (see the table).

### Singles and scenes on the same card (VQ8, E12)

- **D16 to D20.** Each main film shows the wedding card once. The open is the poster, then the other lines arrive from
  0.6 s; the close holds the whole card to the end.
- **D17 Two Inks.** It is a single too. The disc slide (committed move 5) is not built, so the VQ8 exception has nothing
  to keep. It plans at 23.0 s, with make-film's extra open bars (round 3, open question 7).
- **D11 to D15.** The engagement comes first, then the wedding. The close continues the wedding scene without
  rebuilding the card (E12).

### Save-the-date cuts (VP9, E20)

| Cut | Tempo | Bars | Length |
|---|---|---|---|
| D16 | 84 bpm | open 1, close 2 | 11.6 s |
| D17 | 72 bpm | open 1, close 2 | 13.0 s |
| D18 | 76 bpm | open 1, close 2 | 12.5 s |
| D19 | 104 bpm | open 1, close 3 | 12.23 s |
| D20 | 72 bpm | open 1, close 2 | 13.0 s |

All five are inside 10–15 s. None ends on a 1-bar close, so score.py's 1-bar cadence (round 3, open question 1) is
not heard in any cut that ships.

### Posters (E2)

D16's save-the-date cut now opens on the whole cancel, JAISALMER and 2028 inside the ring. I checked this on frame 0 of
the master. This closes the films claim in `D16-fixes.md`, "AD2".

### The committed moves and the slate's film ideas

None is built. `engine-decisions.md` lists five committed moves to be built centrally in round 3, and they were not
built. Every film plays its cards with the standard engine.

S05's star construction lines are `data-film-only` and hidden (`[data-film-only]{display:none}` in `bidri.css`). Each
of the five exported `L1-construction.png` layers in `films/05-bidri-inlay/cards/` is fully transparent, so no
construction lines show in any S05 film. The other slate film ideas stay in the slate. No WhatsApp message promises a
move, an animation or a slate idea: none of the 25 mentions one.

## The films

<!--TABLE-->

How to read the table:

- **Length** is the master's duration, which is make-film's plan.
- **Scenes** gives each scene's bars.
- **Master** and **WhatsApp** are file sizes in MB (10⁶ bytes).
- **Loudness** is the integrated loudness of the master and the WhatsApp copy. For S05, the `-daf` and `-quiet`
  versions are not in this column.
- **True peak** is the highest of all the film's files.
- **File check** is `film-check`.
- **Music check** is `check_music.py`: 14 score tests per film, plus per-file tests on every encoded copy.
- **Message** is the WhatsApp message's length in characters.

## Checks run

- **make-film.** Exit 0 on every film. The final plans carry no warnings. They carry notes for function cards that
  hold under their 6 s rule (VP2 allows 4.5 s).
- **film-check, on every file.** No problems on any film:
  - H.264 Main, yuv420p, BT.709, no B-frames;
  - the planned length;
  - −16 LUFS (−17 and −20 for S05's `-daf` and `-quiet`);
  - every true peak at −2 dBTP or lower;
  - every WhatsApp copy far under 16 MB.

  `film-check.cjs` is the review's own checker. It lives in the session's scratch folder, not in the repository; the
  first time it is named is in `S01-film-verify.md`. On its first pass it flagged D17's and D20's main films as cuts
  over their length ("23 s long (expected 8-22 s)"). The checker decided "cut" by `open_full`, but since round 3 a
  single's main film has `open_full` too (VQ8). It now decides by whether the film has a design folder of its own
  (a cut does not). With that change, all ten films of D16 to D20 were checked again, and none has a problem.
- **check_music.py.** Run on every film. One fails, S05; every other film passes (see open point 2).
- **Posters.** All 25 were looked at in montages.
- **D16's cut.** Frame 0 was looked at (above).

## Open points for the art director

1. **Tempos above VQ5's cap of 8 over the preset's written tempo.** The music check passes on all four. Nobody has
   listened to them.

   | Film | Tempo | Preset's written tempo | Over | Set by |
   |---|---|---|---|---|
   | S01 | 97 bpm | yaman-sitar 84 | +13 | `S01-film-fixes.md`, F3 |
   | S03 | 88 bpm | khamaj-bansuri 72 | +16 | VQ4 |
   | S04 | 88 bpm | pahadi-bansuri 76 | +12 | VQ4 |
   | D12 | 84 bpm | bilawal-chimes 72 | +12 | its designer |
2. **S05's daf-only WhatsApp copy.** This is the music check's one failure. `05-bidri-inlay-daf-whatsapp.mp4` fails
   `no_cut` at 3.62 s:
   - a 4.27 dB fall on the left channel, against the 4 dB limit;
   - no stem stops there, and the stems' sum falls 2.2 dB;
   - the master and the other copies pass at the same moment.

   It reads as the AAC encode deepening a soft fall. The codec allowance covers only the band below 300 Hz, and this
   fall is full-band. It needs a listen at 3.6 s on a phone before the daf version is offered.
3. **E34 (round 3, open question 4).** S07's mandala ring lies across "& Maulik" for 7 frames while it fades in. This
   is accepted as built for this season. A later engine round can take the ruling's other branch: the names fade out
   before the ring reaches them.
4. **P-Q2 (round 3, open question 6).** The wait after a names line at a group boundary is unchanged: 0.35 s, not
   0.495 s.
5. **D13 (round 3, open question 5).** Production followed VQ5. D13 plays 31.6 s at 84 bpm (open 2, engagement 4,
   wedding 2, close 2), inside its 25–35 s, so the two rulings no longer give a film over its range.

## What was not done

- **No round-3 verifier** has run, for picture or sound, and round 3's sound notes were not written.
- **No review of the films themselves.** There was no per-film adversarial review, and `film-frames` was not run on
  these final films. Only the posters and D16's cut frame 0 were looked at.
- **No human listening.** Every music judgment here is check_music's.
- **No committed moves and no slate film ideas** were built.
- **No films in Canva.** Canva's upload for agents rejects video (`tools/CANVA.md`, "Films"). The films go out with the
  gallery page.
