# Collection range: sameness, suites, weak links and market

Range critic, 7 December 2026. This is the last gate before the films are rendered and the collection goes to Ayush. Only
what a client or Ayush would notice or reject is raised. Severities follow PRODUCTION.md.

## Method

- **What I looked at.** Every card of the 20 designs, from `designs/<folder>/out/`: `*.full.png` at 1:1 and reduced,
  `*.phone.png`, `*.art.png` and `sheet.png`. I looked at them two ways: as one strip of five cards per suite, and as
  sheets of one card type across designs (the ten weddings, haldis, mehendis, sangeets and receptions, and the ten
  companions). Every candidate below was checked at phone width.
- **What I measured.** Each card shrunk to 72 × 128 px, then two numbers:
  - colour MAD: the mean absolute RGB difference, 0–255;
  - layout MAD: the mean absolute difference of luminance z-scores, so the ground colour does not count.

  The numbers only found candidates. Each candidate was then looked at side by side at 1:1 and at phone width.

  Function pairs inside a suite measure layout 0.16–0.50. The closest same-type pairs across designs are:
  - S02/S06 mehendi, 0.632;
  - S03/S05 sangeet, 0.636;
  - S04/D16 wedding, 0.641;
  - D12/D20 wedding, 0.644.

  None of these looks alike: their devices differ outright (`work/range/xpairs.png` and `xpairs2.png`).
- **What I read it against.**
  - Brief §1 and the A and P items.
  - `research/notes/market.md`, §9 (AI tells against premium signals) and §10 (gaps).
  - The three Pinterest sheets.
  - The recorded rulings: `ad-rulings.md`, `slate-changes.md`, `slate.json`, and each design's review, fixes and verify
    notes wherever a finding touches them.
- **The scratch mock.** One mock, `work/range/mock-walima.cjs`, kept in the scratchpad: the Walima render with its
  cartouche band redrawn as a silver sheet, to test the S05 fix before proposing it. For one measurement a copy of the mock
  went into the gitignored `designs/05-bidri-inlay/out/` and was deleted straight after. No tracked file was touched, and
  nothing was edited, rendered or filmed.
- **Where the crops are.** Crops are cited by file name. They are in
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/collection/crops/range/`.

## Findings

### S05 Bidri Inlay

**R1 (should), reception: at phone and chat size the Walima reads as the Nikah.**

**Where.** The cartouche frame on `reception.html` and `reception-patina.html`. The change is to the 30 px band between
the 6 px outer rule and the 3.2 px inner wire. The band sits 6–36 px inside the octagon (x 72–1008, y 574–1600, 48 px
chamfers) and carries the vine and its lozenge nodes.

**Problem.** The Walima's one variable is the teh-nishan star: a silver sheet with its interlace cut back. That star is
about 1% of the card's area (21,462 silver pixels). Everything larger matches the Nikah:
- the gunmetal: #26242a against #1e1d21, which cannot be told apart on a phone;
- the silver;
- the Bismillah;
- the star's place;
- the cartouche at y 574–1600, with the same silver rule, wire and vine;
- a text block of the same shape.

It is also the only function card where the variable stops at the star. On the Manjha the metal turns the frame brass,
and on the Dholki it turns it copper. The Mehndi has its green ground. `BD.card` passes the technique only to
`BD.rosette`, while `BD.cartouche` takes only the metal (`bidri.js` lines 412–413), so the Walima's frame is the Nikah's
silver frame.

The thumbnail colour MAD between the Nikah and the Walima is 11.3. That is the lowest wedding–reception pair in the
collection; the others are S08 16.0, S07 17.9 and 24.6–161.2 for the rest (the table is below). Between the patina
alternates it is 4.9.

Guests see the problem directly. The two events are a day apart at two venues: the Nikah on Saturday 18 December at
Gulshan-e-Deccan Hall, the Walima on Sunday 19 December at Zafraan Gardens. The cards come from the two families, the
Hussainis and the Quadris, to largely the same guests, and often land in the same chat. There they look like one card
sent twice, and the guest has to read the small print to know which is which. On the reception sheet the Walima is the
only reception that repeats its wedding. The market's Walima (walima-004) is a card of its own.

**Fix.** On the Walima only (`reception.html`, `reception-patina.html`), carry the teh-nishan from the star to the frame:
1. Draw the band between the 6 px rule and the 3.2 px wire as one flat silver sheet in the card's metal, #c9ccd1. Rule,
   band and wire then read as one 36 px silver frame.
2. Cut the vine, its tendrils and the lozenge nodes back to the ground at the widths they are drawn at now. Give the cuts
   the same channel ring the star's cut lines have. If the verifier finds the cuts lost at phone width, widen them to
   `BD.LW.cut` (4.8 px).
3. In code: pass `c.technique` to `BD.cartouche` in `BD.card` and add a `negative` branch there. The other four cards
   are unchanged.

Keep the following as they are:
- the star;
- the Bismillah, the ground and the ink;
- the text column, whose 40 px inner margin inside the wire keeps every word off the silver (slate: "no word is ever set
  on a sheet");
- the flat metal: no bevel, no light top line, at most a 2–3 px darker tone on lower edges, as the craft system says.

Update the Walima clause in `slate.json` and in the `design.json` concept so that it names the frame as well as the star.

The mock (crop 2) shows the result: the Walima then reads apart from the Nikah at phone width. Its thumbnail colour MAD
rises from 11.3 to 17.4 and its layout MAD from 0.293 to 0.363. Its band reads as teh-nishan, which is what Bidri borders
are.

**Rulings this reopens, and why a client would still reject the result.**
- **The slate**, which puts the Walima's variable on the star only.
- **The A24 passes**: the self-review's "pass for the system" (`S05-design.md`) and the craft review's pass
  (`S05-review-craft.md`, called narrow only for the Manjha against the Dholki).
- **S05-review-craft.md C7**, which widened the negative's cut lines to 4.8 px so the star reads as a negative rather than
  a plain white star. That is fixed and verified, but it fixes the star, not the card.
- **AD V4 (S05)**, "APPROVE all, slate-as-built".

A24 passes on its wording, so this is a should and not a must. A client would still reject the result for this reason: a
family buying a five-card suite sees its Walima arrive looking like its Nikah with new words, at the size guests meet it.

**Evidence.**
- `S05-reception-1.png`: the phone renders of the four black cards (Nikah, Walima, Manjha, Dholki).
- `S05-reception-2.png`: the Nikah, the Walima as built and the mock with the band as a sheet, all at phone width, plus
  the mock's corner at 1:1.
- The measurements above and in the table.

**Cost.**
- Re-render `reception.html` and `reception-patina.html`, with their PDFs.
- Re-import the Walima to Canva, because its art layer changes. The 7 December import took four quota cooldowns.
- Re-render the S05 film, and check that the Walima scene's frame reveal settles the sheet as one piece, as the star's
  sheet does.
- Replace the Walima's art in the gallery and the site pack.

**R2 (should), sangeet and reception: "From 8 at night", the line the AD ruled a calque on S10.**

**Where.** The time line (`data-role="time"`):
- `sangeet.html` line 22, top 1080.2 px (the Dholki, ink about y 1087–1130);
- `reception.html` and `reception-patina.html` line 26, top 1293.6 px (the Walima, above بوقت آٹھ بجے شب);
- the two `time_line` fields in `slate.json` (lines 935 and 944) and the matching rows in `SLATE.md` (lines 221–222).

**Problem.** The AD ruled this exact line, for the same 8 pm start, a calque of "raat 8 baje se":
- `ad-rulings.md`, S10 V3(c);
- `S10-fixes.md` AD1, a must, with the slate's `time_line` changed in commit 26e9441.

S10's Sangeet and Reception now read "From 8 in the evening", but the Dholki and the Walima still read "From 8 at night".
The S05 culture review lists the line as "verbatim", a check against the slate rather than a ruling on idiom.

Anyone reading the collection end to end, Ayush first, sees the studio correct the phrase in one suite and keep it in
another.

**Fix.**
1. Set the line to "From 8 in the evening" on the three cards and in the two slate fields. The element, its class and its
   style stay the same. The line grows from 15 to 21 characters at 40 px, well inside the column (S10's corrected line
   is the same 21 characters at the same 40 px).
2. On the Walima, keep بوقت آٹھ بجے شب under it unchanged. It is the copy deck's verified formula (culture-type.md §3.8),
   and "baje shab" is the usual Urdu invitation wording for an evening hour, so the two lines read as a translation of
   each other. The slate's English gloss, "at eight at night", can stay as a gloss.

**Evidence.**
- `S05-sangeet-1.png`: the Dholki's line at 1:1 beside S10's corrected Sangeet line.
- `S05-reception-3.png`: the Walima's time block at 1:1 beside S10's corrected Reception line.
- A grep of `designs/*/*.html` finds "From 8 at night" three times (S05) and "From 8 in the evening" twice (S10).

**Cost.**
- Re-render three cards, with their PDFs, and the S05 film. The timing does not change.
- In Canva, one text edit in each of the Dholki and Walima designs. Both lines came through as live text in the
  7 December import.

## Checked and not raised

**Sameness across designs: no pair qualifies.**
- **D11 and D13 weddings** (colour 58.2, layout 0.753; `D11-wedding-1.png` with S03 for context). They share only the
  centred Devanagari, hosts, names and date stack, which is the ordinary order of a Hindi card. The devices and grounds
  differ: the thaal still life against the paithani's shot-silk border.
- **D12 and D20** (colour 25.0, layout 0.644). Gold kasavu on cream against a blue azulejo panel over a terracotta floor,
  with different display faces (slate-changes S3).
- **The navy nights.** Already ruled (slate-changes S2: "The navies that a concept names (S04, D18, S10) stay"). The other
  nights were moved to teal, bottle green and violet.

**Suites (A24 and P20).** Nine suites pass cleanly: one hand, one type system and one colour logic each, with a variable
that reads at phone size.
- **The S05 Manjha and Dholki** are the closest function pair in the collection (colour 6.2, layout 0.286). The posters
  share their block on purpose (slate), and the variable reads at phone size: a brass wire star and brass title against
  a copper sheet star with its title in the ink. The craft review recorded this as a narrow A24 pass, and I do not reopen
  it.
- **S07 wedding and reception** (layout 0.161, the lowest wedding–reception layout pair). The panel is the same by
  design. The variable is the gharchola colourway, red to wine, which is the variable A24 names, and it reads at phone
  size (`work/range/s07wr.png`).
- **S08** (colour 16.0). The colourway and the object in the frame change per function, and both read.

**Weak links: none clearly below the collection's finish.**
- D12 is quiet and coherent.
- The plainness of D16, S04 haldi, S03 haldi and the S06 haldi and mehendi is deliberate and finished.
- D15's art.png reading as a ruled notepad is already recorded (D15-review-craft C6, a could, held).

**Market: no card-level gap beyond R1.**
- **S01** sits in the commercial arch-and-script genre. Its A4 haldi wash was fixed, and A15 is a recorded borderline
  pass (S01-verify).
- **D18** is on the pichwai trend (invifest, ref 02). It is a herd-only museum crop, not the lotus-and-cow pastiche.
- **Weekdays.** All 68 printed weekdays match their dates.
- **Already ruled or deferred:** D19's byte-identical website art (AD V3, site-pack time) and S05's patina alternates
  (AD, gallery, Canva and site-pack decision).

**Copy seen in passing, not raised.**
- **S04 Jaggo**, "From 9 at night" (`04-nanis-phulkari/sangeet.html` line 25).
- **S07 Garba**, "Raas-Garba from 8:30 at night · Dinner" (`07-panetar-gharchola/sangeet.html` line 22).

These use the same construction as R2, but at a later hour and for night events, a Jaggo procession and a garba night.
There "at night" is idiomatic and tells the guest what kind of evening it is. If the AD wants AD1 to apply across the
collection:
- the S04 line becomes "From 9 in the evening";
- the S07 line becomes "Raas-Garba from 8:30 in the evening · Dinner", which needs a width check on the line at y 990.

## Wedding against reception, thumbnail MAD (72 × 128)

| Suite | Colour | Layout |
|---|---|---|
| S01 Rajwada Dusk | 144.5 | 1.229 |
| S02 Kalava Knot | 161.2 | 1.149 |
| S03 Lal Mejhe | 135.4 | 1.071 |
| S04 Nani's Phulkari | 58.0 | 0.861 |
| **S05 Bidri Inlay** | **11.3** | **0.293** |
| S05, with the R1 mock | 17.4 | 0.363 |
| S05 patina alternates | 4.9 | 0.294 |
| S06 Kanchi Korvai | 37.0 | 0.365 |
| S07 Panetar & Gharchola | 17.9 | 0.161 |
| S08 Sanjhi Cutwork | 16.0 | 0.441 |
| S09 Kinkhab Swatchbook | 24.6 | 0.463 |
| S10 Marine Drive Deco | 25.3 | 0.703 |
