# E-invite video research: 9:16 wedding video invitations for Indian weddings

Prepared 6 Dec 2026 for DigitalShaadi (digitalshaadicards.com). Scope: the e-invitation video, a vertical 9:16 MP4
that families send on WhatsApp, post as Status and share on Instagram. The goal is about 10 original, premium video
templates that do not look AI-made or cheap. Style research only: everything below is a trend or a principle drawn
from many references, never a recipe for one video. Palettes measured from pins describe the market; do not reuse
them as a design's palette. All paths are relative to
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/` unless absolute.
**(inference)** marks my own reasoning where no source gave a figure. Source keys like [S12] point to section 16.

---

## 0. Method and limits

**Method.**
- 70 web searches covering how families use video invites, length, structure and pacing, music, transitions,
  caricature and AI invites, platform limits, complaints, competitor prices, raga and tala facts, sound synthesis,
  accessibility and video encoding.
- 8 logged-out Pinterest searches (cap 12), run one at a time with `tools/pin-board.cjs` (12 pins saved per query at
  736 px), contact sheets with `tools/contact-sheet.cjs`, and k-means palettes with
  `research/notes/_video-work/palette.cjs`.
- Read the current video pipeline: `/home/user/Digitalshaadi/src/lib/video.ts`, `/home/user/Digitalshaadi/src/lib/render.ts`,
  `REVEAL_CSS` in `CardPages.tsx`, `video-mode.ts`, `creatomate.ts`, `pricing.ts`, `README.md` (Videos),
  `docs/PRD-v2-lean.md`, `docs/design-prompts.md` and `docs/template-packs.md`.

| Folder (`research/pinterest/...`) | Query | Pins seen / saved | Notes |
|---|---|---|---|
| `video-wedding-invitation-video/` | wedding invitation video | 20 / 12 | 3 identical screenshots (scroll did not move) |
| `video-indian-e-invite-video/` | indian wedding e invite video | 19 / 12 | |
| `video-animated-wedding-invitation/` | animated wedding invitation | 20 / 12 | |
| `video-x-nikah/` | nikah invitation video | 21 / 12 | extra query for a gap |
| `video-x-south-indian/` | south indian wedding invitation video | 0 / 0 | blank page |
| `video-x-tamil/` | tamil wedding invitation video | 16 / 12 | retry of the blank query |
| `video-x-sangeet/` | sangeet invitation video | 18 / 12 | |
| `video-x-save-the-date/` | save the date video indian wedding | 18 / 12 | |

**Limits.**
- Logged-out Pinterest shows only about the top 20 results per query, and the shared tool's mouse-wheel scroll did
  not move the page (the sibling notes saw the same).
- Logged out, a video pin shows only its cover still and a duration badge. **I could not play any video.** Motion
  observations come from cover frames, durations, vendor descriptions and articles, so treat the Pinterest read of
  motion as indirect.
- `faq.whatsapp.com` is outside this session's network allowlist (the fetch failed with ENOTFOUND). WhatsApp limits
  below come from third-party pages that quote that FAQ. Checking them first-hand needs that host allowed in the
  session's network settings.
- Canva's template gallery sits behind a bot challenge, so Canva facts come from search results only.
- Most sources on length, pacing, trends and prices are vendor blogs selling invites, and I flag them. No source gave
  seconds per event card, WhatsApp's rule for picking the thumbnail frame, WhatsApp Status overlay sizes, or tempos
  for garba and dholki. Those figures below are inferences.

## 1. Headline findings

1. **Our video leaves each function readable for only about 1.5 s.** In each 5 s segment the last text group finishes
   fading in at 2.9 s and the cross-fade to the next function starts at 4.4 s. At adult subtitle reading speeds of
   17–20 characters per second [S30], 1.5 s covers 25–30 characters, while a function's details run 60–140. This is
   the biggest quality problem, bigger than any styling choice.
2. **Frame 0 of our video is the bare artwork** (reveal step 0, no text), so the first impression, and in many players
   the preview, is an empty background. Sources agree the opening seconds must carry names, date and venue [S1, S3].
3. **WhatsApp re-encodes everything we send.** Standard quality is 480p and HD is 720p [S5]. Default limits are
   100 MB at 720p on fast connections and 64 MB at 480p on slow ones; a document send keeps the file (to 2 GB) but
   shows no preview [S6, S7]. Pixels above 720p are thrown away, so legibility must survive 480p. The Cloud API caps
   MP4 at 16 MB, takes H.264 + AAC only, and Meta warns that High profile with B-frames fails on Android [S9, S10, S11].
4. **Length norms:** 30–60 s for WhatsApp and Stories, 60–90 s for a full invite, attention falling after about 90 s;
   names, date and venue in the first 10 s; split many-function weddings into a pre-wedding and a main video
   [S1, S2, S3]. Video pins on Pinterest ran 0:11 to 2:16, median 0:45.
5. **The market look is saturated:** door, envelope, wax-seal and bow openers (8+ pins across the boards), AI palace
   scenes, 3D deities, faceless couples, glitter and floating gold particles. One pin carries a visible "Veo"
   watermark (`research/notes/_video-work/006-corner.png`). Audiences are primed to spot AI after viral deepfake
   wedding clips in Jan 2026 [S41, S42].
6. **The most human-feeling references are idea-led save-the-dates** (a playing-card concept, childhood photos with
   typewriter type, a gouache vine border on handmade paper with rubber stamps, a retro TV, a top-down taxi), not more
   ornament. Calm, crafted motion is the market gap (also `research/notes/market.md` section 8).
7. **Rules and sensitivities:** India's IT (Amendment) Rules 2026 require labels on synthetically generated content
   (notified 10 Feb 2026, in force 20 Feb 2026) [S44, S45]. The Akal Takht (Dec 2025) banned AI, animated or cinematic
   depiction of the Sikh Gurus and ruled that Anand Karaj be held only in gurdwaras [S47]. Templates should contain no
   AI-made figures, and none at all of deities or Gurus.
8. **Prices:** ₹299 to ₹399 at the cheap end (IndiaMART, Celebrare), ₹1,199–₹4,199 (InviteMart), ₹1,500–₹5,000
   (Mana Studio), ₹5k–₹15k for custom vendors and ₹18k–₹50k for premium animated studios. Our ₹999 BUNDLE includes a
   video for up to 6 functions, so it competes at template price and must look custom.
9. **Music:** today one licensed track (`VIDEO_MUSIC_URL`) serves every design, looped, trimmed and faded. Film songs
   are legally murky online: India's wedding exemption, s.52(1)(za), covers performance at the ceremony, not online
   distribution [S49, S50, S51]. An original score per design, cut to the scene grid with a real ending, is both
   legally clean and a premium signal.
10. **Recommended spec:** 1080×1920 master at 30 fps; a 720×1280 WhatsApp file of at most 16 MB; a 4.5 s poster scene
    whose frame 0 is fully composed; 6.5 s per function with at least 4 s of still, complete text; transitions of
    0.5–0.9 s, at most two kinds per video; −16 LUFS, peaks at most −1.5 dBTP; BT.709 tags; Main profile without
    B-frames. That gives about 34 s for 3 functions, 46–50 s for 5 and 58–62 s for 7.

## 2. How families use video invites

- **WhatsApp is the channel.** Invites go to one-to-one chats and family groups and are forwarded on by relatives;
  one vendor guide calls the WhatsApp video invite practically standard [S2]. The video travels with a text message,
  so the Maps link and RSVP numbers belong in that message as well as in the video. **(inference)** A QR code inside
  the video, which one trend piece recommends [S18], cannot be scanned by the phone that is playing it.
- **Two families, two sets.** The bride's and groom's sides send different cards (business brief in
  `docs/design-prompts.md`; the `OTHER_SIDE` add-on in `pricing.ts`). Hosts' names, the invocation and the language
  change between sets, so every motion treatment must re-flow for different text lengths.
- **Status before each function.** Status videos may run up to 90 s since 2025 [S12, S13]. One source says Status has
  no HD option, so Status uploads look worse [S8] (single source, unverified). **(inference)** A 10–15 s clip per
  function, posted as Status the day before, is a cheap and useful add-on.
- **Instagram.** Couples post save-the-date and invite reels publicly. Reels may run up to 3 minutes since Jan 2025
  [S14]. Idea-led save-the-dates dominate the human-made end of Pinterest.
- **Elders and slow networks.** On slower connections WhatsApp defaults to 480p [S6]. A 1080-wide design shrinks to
  0.44 of its pixels: hairlines and Devanagari matras under about 3 px break up, and saturated colour edges smear
  under 4:2:0 chroma subsampling [S36] **(inference from the scale factor)**.
- **Web invites run alongside.** Nikah results on Pinterest include interactive web invites ("Tap the seal to open
  the invitation", "Scroll to enter the moon garden"). The envelope and seal opener now lives on websites too, which
  makes it even more generic inside a video.
- **Long weddings get split.** Guides suggest one pre-wedding video (Haldi, Mehendi, Sangeet) and one main video
  (wedding, reception) when there are many events [S1, S2].

## 3. Structure, length and pacing

### 3.1 What the sources say

- **Length.** 30–60 s for WhatsApp and Stories, 60–90 s for a full invite; about one minute overall; 45–60 s so it
  shares easily; attention drops sharply after about 90 s on WhatsApp [S1, S2, S3, S4]. These are vendor rules of
  thumb, not studies.
- **Essentials first.** State names, date and venue within the first 10 s, because some viewers scroll away [S1, S2].
- **Pacing.** One message per scene, one or two short lines per text block, and hold the last frame long enough to
  read date, venue and RSVP [S3]. Once an invite runs too long, "the pacing slows, the emotional impact softens" [S3].
- **Ending.** Do not fade out at the end; stop on a suitable frame to pause on [S1].
- **Per-card timing.** No source gives seconds per event card. The nearest figures are for photo slideshows
  (4–7 s for emotional moments, 1.5–2.5 s for dance shots), a loose analogy at best.
- **Reading speed (the best hard data).** Netflix sets a minimum of 5/6 s and a maximum of 7 s per subtitle event.
  Adult reading-speed limits are 17 characters per second in its Dutch, Slovak and Indonesian guides and 22 in its
  Hindi guide; 20 is the commonly quoted English figure, which I could not read directly. Spaces and punctuation
  count [S30, S31, S32].

### 3.2 What Pinterest shows

- Durations on video pins: 0:11, 0:12, 0:20, 0:22, 0:29, 0:40, 0:42, 0:44, 0:46, 0:50, 0:53, 0:57, 0:59, 1:23, 1:25
  and 2:16. The median is 0:45. The short ones are save-the-dates; the 1:23–2:16 ones are full multi-function invites.
- The usual opener is an invocation line ("श्री गणेशाय नमः", "Bismillah", "முருகன் துணை") over a monogram inside an
  arch, followed by a couple scene, then function cards.

### 3.3 Recommended scene order

| # | Scene | Content | Length | Notes |
|---|---|---|---|---|
| 0 | Poster (opening) | invocation (optional), monogram or names, date, city | 4.5 s | Frame 0 is fully composed; no fade from black |
| 1 | Blessings and hosts | blessing line, hosts' names, invitation line | 4.5 s | Language and hosts differ per family side |
| 2 | Couple | names large, parents' lines | 4.0 s | The one place for a special name treatment |
| 3… | One card per function | function name, day and date, time, venue name, short address, dress code (optional) | 6.5 s each | At least 4 s of still, complete text |
| n+3 | Itinerary (5+ functions) | every function as one line: date, function, time | 5.0 s | The card people screenshot |
| last | Closing | RSVP names and numbers, closing line or family names, hashtag, small credit line | 5.0 s | Ends on a held frame, never black |

Transitions overlap scenes by 0.5–0.9 s (0.6 s in the timing below). Inside a function card:

| Time in card | What happens |
|---|---|
| 0.0–0.6 s | Transition in, overlapping the previous card |
| 0.3–1.1 s | Function title enters (700–900 ms) |
| 0.6–1.6 s | Date and time lines, 120 ms apart |
| 1.0–2.0 s | Venue lines; everything in place by 2.0 s |
| 2.0–5.9 s | Hold: text completely still; only background motion; at most one accent (a glint, one petal) |
| 5.9–6.5 s | Transition out (text leaves with the scene, no separate exit animation) |

**Hold rule (inference from [S30]):** hold = max(4.0 s, characters in the details group ÷ 17 + 0.5 s), capped at
8 s per card. Anything longer, such as a full street address, goes in the WhatsApp message instead.

### 3.4 Durations: today versus recommended

| Functions | Today (4.4n + 2.5 s) | Recommended | Recommendation |
|---|---|---|---|
| 1 | 6.9 s | 22 s | Poster, hosts, couple, one card, closing |
| 3 | 15.7 s | 34 s | No itinerary card |
| 5 | 24.5 s | 50 s (46 s without itinerary) | Itinerary card |
| 6 (BUNDLE max) | 28.9 s | 56 s | Itinerary card |
| 7 | 33.3 s | 62 s | Or split: pre-wedding video plus main video |
| 12 (PREMIUM max) | 55.3 s | 91 s | Split into two videos of about 45–55 s each |

Formula for the recommended column: 13 s (poster, hosts, couple) + 6.5 s × functions + 5 s closing (+ 5 s itinerary)
− 0.6 s × transitions.

## 4. Platforms and technical limits

| Destination | What happens to our file | Sources |
|---|---|---|
| WhatsApp chat, Standard | Re-encoded to 480p | [S5] |
| WhatsApp chat, HD | Re-encoded to 720p (HD option since Aug 2023) | [S5] |
| WhatsApp default limits | 100 MB and 720p on faster connections; 64 MB and 480p on slower ones; videos sent or forwarded capped at 64 MB (third-party quotes of the FAQ) | [S6, S7] |
| WhatsApp, sent as a document | Up to 2 GB, no compression, but the chat shows only a file name, no preview | [S6, S1] |
| WhatsApp Status | Up to 90 s since 2025; reportedly no HD option | [S12, S13, S8] |
| WhatsApp Cloud API (if we ever deliver through it) | MP4 at most 16 MB; H.264 video and AAC audio only; one audio stream or none; High profile with B-frames unsupported on Android, so Main without B-frames or Baseline; moov atom before mdat | [S9, S10, S11] |
| Instagram Reels | Up to 3 min (Jan 2025); 1080×1920; 30 fps is the common recommendation; Meta normalises loudness | [S14, S15, S16] |
| Reels safe zones (third-party guides) | Top 14% (about 270 px), bottom 35% (about 672 px), sides 6% (about 65 px); right-hand button rail about 21% (about 230 px) in the lower half | [S17, S19, S20] |
| Stories safe zones (third-party guides) | Top 14% (about 250 px), bottom 20% (about 340 px) | [S21] |

**About "16 MB".** Many guides still quote 16 MB as WhatsApp's limit; for app-to-app sending that is out of date [S6].
It is still the Cloud API cap and the figure vendors design to [S1]. **(inference)** It remains the right target:
WhatsApp re-encodes anyway, so a bigger upload buys no quality, only a slower send for the family and a slower
download for every guest on mobile data.

## 5. Competitors and prices

| Seller or channel | Offer | Price | Source |
|---|---|---|---|
| IndiaMART listings | Video invite; animated WhatsApp video | ₹299; ₹1,499 | [S22] |
| Celebrare | "Standard Video Invite" (IndiaMART); in-app save-the-date, 2D and caricature videos | ₹399; $5.99, $9.99, $17.99 | [S23, S24] |
| Riwaaz, Saath, Jakhurikar | Template video invites | from ₹299; ₹501–₹899; ₹751 | market.md §8 |
| InviteMart | Video invites | ₹1,199–₹4,199 | market.md §8, [S25] |
| AGP Studio | E-invite charges overview | ₹100–₹5,000 | [S26] |
| Mana Studio | Three tiers, the top one fully AI | ₹1,500 / ₹3,500 / ₹5,000 | market.md §8 |
| WedMeGood | Template video; custom vendors | ₹1,499; ₹5k–₹15k, up to ₹30k–₹40k | [S27] |
| InviteCrafter (vendor blog) | AI or cinematic invites cost more | ₹1,000–₹10,000 | [S18] |
| WeddingWire vendors (e.g. Videogiri) | Custom video invites | ₹9k–₹15k | [S28] |
| Happiffie | Goa video invites; Pune premium animated | ₹1,500–₹25,000+; ₹18k–₹45k (unverified) | [S29] |
| VenueLook cost guide | Custom animated invites | ₹20k–₹50k | [S33] |
| velvetknot.in | Custom animated | ₹3,000–₹15,000 | market.md §8 |
| Colors N Promises | Hand-illustrated animated invites, no templates, 8+ slides, 2–4 working days, 20% advance | on request | [S34] |
| Fiverr | Indian invite videos; caricature invites | $15–$100; $50–$200 | [S24], market.md |
| Etsy | Editable templates to custom MP4s | about $1.49 to $28 | [S35], market.md |
| Canva, CapCut | Free templates; CapCut lists "Page Turn Reveal" and "Theater Curtain"; Canva Pro adds Beat Sync | free; Pro about ₹500 a month (third-party) | [S37, S38] |
| AI makers (Dreamina, imagine.art, HeyGen, media.io) | 5-second AI clips from models such as Hailuo, Kling, Haiper, Luma and Veo 2 | free to low | [S39, S40] |
| **DigitalShaadi** | ₹499 one function, no video; **₹999 up to 6 functions with video**; ₹1,499 up to 12 | | `pricing.ts` |

**Caricatures.** A large paid segment: Celebrare's caricature video is its most expensive item ($17.99) and Fiverr is
full of caricature gigs at $50–$200 [S24]. AI "Ghibli-style" couple portraits became a craze in 2025 [S43], so
caricatures now read as AI by default. Our PRD already cut caricatures (deferred as a manual add-on) and the design
brief forbids faces. **Recommendation:** no caricatures or couple figures in the 10 templates; if offered later, as a
human-illustrated, manual add-on with the illustrator credited.

## 6. Common complaints

- **Too long, slow pacing:** "the pacing slows, the emotional impact softens"; attention falls after about 90 s
  [S3, S2].
- **Loud or mismatched music:** it pulls focus from the details; if it is noisy or annoying, people mute their phones
  [S52, S53].
- **Unreadable text:** text that looks fine on a laptop is too small on a phone; keep strong contrast [S54, S55].
- **Watermarks and low-resolution free exports** from template tools [S54, S37].
- **Copyrighted songs:** licence notices for wedding music and muted audio online [S49, S50, S51].
- **"Cringe" excess:** parodies of over-produced pre-wedding films show audience fatigue with filmy grandeur [S56].
- **AI suspicion and offence:** deepfake celebrity wedding clips went viral in Jan 2026 [S41, S42]; an AI video of the
  Sikh Gurus by a well-known YouTuber was taken down in May 2025 after objections [S48].
- **(inference from our code)** Bare first frames, black or empty end frames and the same stock song in every video
  are the template giveaways a guest notices after receiving three invites in one week.

## 7. What the Pinterest stills say about video styling

Cover frames only (section 0). Palettes are k-means shares from the pins, reported to describe the market.

**Openers.**
- The default opener is an invocation line over a monogram in an arch, with a peacock or elephant, in a peach and tan
  "golden hour" palette (one example: #FBE6CE 25%, #EFD2B5 21%, #C59769 17%, #DEB892 16%, #A37442 14%; the market board
  in `research/pinterest/market-video/` shows the same family). This palette is now the look of AI-made invites.
- Object-opening openers dominate: carved palace doors, envelopes, curtains, boxes, bows and wax seals. Seal, bow
  and envelope covers alone appear on 8+ pins across the boards: a maroon velvet envelope with a seal (near-black
  #030101, #220303 with #713731), an ivory satin bow (#EADDCD, #DDCBB8, #CEB79E), a golden bow with a seal and a leaf
  shadow, a Nikah envelope with a Quranic line, a 0:15 bow-and-seal opener, and a red wax seal on a Tamil card.

**AI scenes and their giveaways.**
- Carved wooden palace doors in browns (#62331C, #482414, #8C4C26) or rust (#C57025, #B24F14), one in mint, with
  elephants. Dancing women in front of carved doors carry a "Veo" watermark in the corner
  (`research/notes/_video-work/006-corner.png`).
- 3D figures: a varmala couple, a 3D Ganesha with the Vakratunda shloka typeset flat over it (#99451E, #5B2116,
  #150A07, #D9871C), a cartoon Haldi set, an AI child Murugan under "முருகன் துணை". A Taj-like dome beside a Ganesha is
  the typical cultural mash-up.
- Faceless or back-view couples are everywhere: Nikah, Tamil (veshti and saree under a script "Save the Date";
  #841127, #690A1B, #C39056) and Sangeet (a "Sagai & Sangeet" couple on black).
- The Sangeet board is the most AI-heavy: 3D stage singers, chandeliers, starry glitter (#92502D, #B17141).
- Typical pipeline: an AI or 3D stock scene with real text typeset over it, unlit and unshadowed, so the text looks
  pasted on.

**Nikah.**
- Gold Bismillah on maroon velvet (#360818, #5B0D27, #BDA182), typographic "قبول" / "Qabool Hai" pieces and Arabic
  calligraphy of the "created you in pairs" verse.
- Interactive web invites: ivory carved double doors with a monogram seal ("Tap the seal to open the invitation";
  #DFC49D, #E8D1AF, #FAEBD6) and a char-bagh water garden ("Scroll to enter the moon garden"; #C4998E, #9F807B,
  #264341, #E5BFA2). Detail crops: `research/notes/_video-work/nikah007-bottom.png` (smooth generated-looking ivory
  relief) and `research/notes/_video-work/nikah006-bottom.png` (water channel, lotus fountain, inlay borders).

**South Indian (Tamil board).** Gopurams, banana leaves, kuthuvilakku lamps and jasmine; a monogram over a gold
gopuram (#FAFAF9, #EDEBE8, #CFBE92). Flat illustrated posters (sage and olive, #B6C4B0, #877748) are the refreshing
exception.

**Save-the-dates: the most human set.**
- A playing-card concept; childhood photos with typewriter type (#F9EFDF, #F5E9DA) and a designer's credit line.
- A hand-painted gouache vine border on handmade paper with visible fibres, red rubber-stamp seals, a Hawa Mahal
  vignette, a patterned elephant and an olive-gold serif date (#D5C0B0, #A06952, #AA846A, #C09C7D;
  `research/notes/_video-work/std008-top.png`).
- A retro CRT television in a period room (#DAC6A4, #C2AD8D, #A38D71, #86654C, #513B30, with a 4% #DEAF16 accent).
- A top-down black-and-yellow taxi (#8C6D4E, #B28954, #29280E); a top-down car trailing a red dupatta (0:29);
  Rajasthani musicians with dholak and kamaicha.
- What they share: one idea, one real material (paper, stamp, film, a city object) and motion that belongs to that
  material.

**Minimal modern.** A navy monogram card (#11213A 57%, #0F1F38 33%, accent #ECB36E): Didone capitals, a script
"and" with a hairline swash, vertical hairlines with finials, a blind-embossed floral texture
(`research/notes/_video-work/anim-011.png`). Rare on the boards, so a gap.

**Branding.** Most pins carry vendor handles or © marks burned into the video. Our closing credit card does the same
thing at full-screen size (section 8).

## 8. Our renderer today: limits and three ways forward

**How it works.** `captureRevealFrames` (`render.ts`) opens each function's card in headless Chromium (1080×1920
layout, captured at 720 px wide), sets `data-reveal` to 0–3 and takes 4 JPEG stills (quality 93) per function, with
0, 1, 2 and 3 text groups showing, plus one closing still where `data-reveal="credit"` shows the credit line.
`buildFfmpegArgs` (`video.ts`) loops each still, cross-fades them with `xfade=transition=fade` at fixed times
(0.4, 1.2 and 2.2 s), cross-fades functions every 4.4 s, appends the 2.5 s credit card and optionally adds one music
file (looped with `-stream_loop -1`, trimmed, faded in over 0.5 s and out over 1.5 s, AAC 128k). Encoding is
`libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -r 24 -movflags +faststart`. Chromium shapes Devanagari,
Gurmukhi and Urdu correctly, which any new design must keep.

| Limit | Where | Effect | Fix |
|---|---|---|---|
| About 1.5 s of fully readable text per function | `segment: 5`; last reveal ends at 2.9 s; next cross-fade starts at 4.4 s | 25–30 characters readable; guests must pause | 6.5 s cards, reveals done by 2.0 s, at least 4 s hold (3.3) |
| Frame 0 has no text | reveal step 0 is the first still | The opening and preview show an empty background | Capture a full poster still first; start text present |
| Same timing for every text length | fixed `reveals` | Long venues get no extra time | Hold from character count (3.3) |
| One transition type | `xfade=transition=fade` | Every design moves alike; reads as a template | Per-treatment transitions, at most two per video |
| Still backgrounds | stills only | Slideshow feel (the PRD notes "today the video background is still") | Text-free background loops under transparent text layers |
| One global track | `VIDEO_MUSIC_URL` | Every couple sounds the same; cut mid-phrase; 1.5 s fade-out | An original bed per design, composed to the scene grid, with a real ending |
| No loudness control | audio chain | Level varies by track; risk of clipping after re-encoding | Two-pass `loudnorm` to −16 LUFS, true peak −1.5 dBTP |
| Closing credit card | `credit: 2.5` | The held final frame is our advert, not the couple | Fold a small credit line into the couple's closing card |
| x264 defaults | no `-profile:v`, default B-frames | High profile with B-frames is unsupported on Android via the Cloud API [S9] | `-profile:v main -bf 0` for the WhatsApp file |
| No colour tags, BT.601 matrix | `format=yuv420p` on RGB stills | Players that assume BT.709 shift reds and golds slightly [S59] | `scale=out_color_matrix=bt709:out_range=tv`, plus `-colorspace bt709 -color_primaries bt709 -color_trc bt709` |
| 24 fps | `fps: 24` | Fine for fades; judders on slow light sweeps and pans | 30 fps |
| 720 px only | `width: 720` | Instagram and HQ copies are upscaled | 1080 master plus a 720 WhatsApp file |
| JPEG stills | quality 93 | Double compression on hairlines | PNG for text layers |
| Linear growth | 4.4n + 2.5 s | 12 functions give 55 s, still with 1.5 s per card | Split long weddings into two videos |

Also: `docs/design-prompts.md` Prompt 4 asks an image-to-video AI tool to animate each background into a loop. That
produces exactly the tells in section 12 (ornaments that "boil", architecture that warps) and may fall under the new
AI-labelling rules [S44, S45]. **Replace it with loops built in code** (light sweeps, masks, small particle systems
with real physics, layered parallax of at most 6 px), which are deterministic, loop perfectly and stay under
`template-packs.md`'s 12 MB limit.

**Option A: incremental (days).** Keep stills, but: capture a full poster still first; lengthen `segment` to 6.5 s
and finish reveals by 2.0 s; capture text layers as transparent PNGs (Puppeteer `screenshot({ omitBackground: true })`
with the artwork hidden by a `data-video-layer="text"` rule) and overlay them on the design's background loop;
one original music file per design; `loudnorm`; BT.709; Main profile without B-frames; 30 fps; credit folded into the
closing card.

**Option B: full timeline (weeks).** Drive all animation from one time value inside the page (a `window.__seek(t)`
that sets `currentTime` on Web Animations, or a GSAP timeline's `seek`), screenshot every frame and pipe to ffmpeg.
Most flexible (masks, SVG draw-ons, per-word reveals), but 30 fps × 60 s is 1,800 screenshots; at 60–150 ms each that
is 2–4.5 minutes of capture, too close to the 300 s serverless limit in the README **(inference)**. It would need the
manual queue in `video-mode.ts`, a worker, or Creatomate (`creatomate.ts`; check its Indic shaping first).

**Option C: hybrid (recommended).** Background motion pre-rendered once per design (a 1080×1920, 30 fps, text-free
loop built in code). Per order, Chromium captures only a handful of transparent PNGs per scene (one per text group,
about 40 for six functions), and ffmpeg animates them: `fade=t=in:alpha=1` for opacity, `overlay` with time
expressions for movement (an ease-out rise of 18 px is
`y='Y0+18*pow(1-min(max((t-T0)/0.8,0),1),3)'`), and `maskedmerge` with pre-rendered matte clips for treatment
transitions (arch iris, kolam line, ink bleed). Music is one stem per design, cut to the scene grid. This keeps
Chromium's text shaping, fits the 300 s budget **(inference)** and gives every treatment its own motion.

## 9. Recommended video spec

### 9.1 Files per order

| File | Frame | fps | Video | Size target | Use |
|---|---|---|---|---|---|
| Master | 1080×1920 | 30 constant | H.264 High, CRF 18, yuv420p, BT.709 | archive | source for the others |
| HQ share | 1080×1920 | 30 | H.264 Main, `-bf 0`, 4–6 Mbps | at most about 45 MB | Instagram; "send in HD" |
| WhatsApp | 720×1280 | 30 | H.264 Main, `-bf 0`, about 1.8–2.2 Mbps | **at most 16 MB** | chats, groups, forwards |
| Status cuts | 720×1280 | 30 | same as WhatsApp | at most 4 MB each, 10–15 s | one per function |
| Poster | 1080×1920 PNG | – | – | – | thumbnail, preview, print proof |

- **Bitrate for the 16 MB file:** video kbps ≈ 123,000 ÷ duration in seconds − 128 (16 MiB with an 8% margin,
  minus 128 kbps audio). That is about 2,600 kbps at 45 s, 1,900 at 60 s and 1,240 at 90 s. Use two-pass or CRF with
  `-maxrate` and `-bufsize`.
- **Keyframes:** every 2 s (`-g 60`). Always `-movflags +faststart` (moov before mdat) [S9, S11].
- **Audio:** AAC-LC, 48 kHz, stereo, 128–160 kbps, exactly one audio stream [S10].
- **Colour:** convert with `scale=...:out_color_matrix=bt709:out_range=tv,format=yuv420p` and tag
  `-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv` [S59].

Encoding sketch for the WhatsApp file:

```
ffmpeg -i master.mp4 \
  -vf "scale=720:1280:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -profile:v main -bf 0 -r 30 -g 60 -b:v 1900k -maxrate 2300k -bufsize 3800k \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 128k -ar 48000 -ac 2 -movflags +faststart invite-whatsapp.mp4
```

### 9.2 Durations

| Invite | Target | How |
|---|---|---|
| 3 functions | 32–38 s (34 s) | poster 4.5 + hosts 4.5 + couple 4 + 3 × 6.5 + closing 5, minus 6 overlaps of 0.6 |
| 5 functions | 45–52 s (46 s, or 50 s with itinerary) | as above plus an itinerary card |
| 7 functions | 58–64 s (62 s with itinerary) | or two videos: pre-wedding (Haldi, Mehendi, Sangeet) and main |
| Any | never over 90 s | split instead; Status cuts at 10–15 s |

### 9.3 Safe areas on phones

| Context | Keep essential text inside (1080×1920 canvas) | Basis |
|---|---|---|
| WhatsApp chat viewer (the primary use) | x 72–1008, y 144–1700 | **(inference)**: top bar and bottom controls appear on tap and fade; a sender's caption overlays the bottom |
| WhatsApp Status | x 72–1008, y 230–1650 | **(inference)**: progress bar and name at top, reply field at bottom |
| Instagram Reels | x 65–1015, y 270–1248; keep x > 850 clear below y 1000 | [S17, S19, S20] |
| Instagram and Facebook Stories | y 250–1580 | [S21] |
| Poster frame (thumbnails and crops) | names and date within y 600–1300 | **(inference)**: survives square and 3:4 preview crops |

The design brief's text zone (70% × 60%, so y 384–1536) works for WhatsApp but runs into the Reels caption zone.
Since Chromium draws all text, render a **social cut** for Reels and Status with the text zone moved up and inside
y 270–1248, rather than forcing one layout to fit every app.

### 9.4 Type sizes and contrast (1080-wide canvas)

| Element | Minimum | Why |
|---|---|---|
| Body (date, time, venue), Latin | 42 px | At 480p this becomes about 19 px **(inference from the 0.44 scale)** |
| Body, Devanagari and Gurmukhi | 46 px | Matras, conjuncts and the headline bar need more pixels |
| Body, Nastaliq (Urdu) | 48 px, generous leading | Tall, dense, stacked forms |
| Body, Tamil, Telugu, Kannada, Malayalam | 46 px | Long words, complex glyphs |
| Labels and small caps | 32 px, tracked +6–10% | |
| Couple's names | 96–160 px (script faces at least 110 px) | Must read in the chat thumbnail |
| Strokes and hairlines | 3 px | About 1.3 px at 480p; thinner lines vanish |
| Contrast | 4.5:1 for body text, 3:1 for large text [S57] | Measure against the brightest frame of the background loop under the text |
| Colour | contrast from lightness, not hue | 4:2:0 subsampling halves colour resolution, so red-on-green or gold-on-red text smears [S36]. Test: view the frame in greyscale; if text disappears, fix it |

Use a soft shadow or a scrim behind text, never outlines, bevels or chrome.

### 9.5 Typography motion rules

1. **Frame 0 is a finished poster:** names and date present at 85% opacity or more.
2. **Reveal by line or word, never by letter, in Indic and Arabic scripts.** Letter-by-letter breaks conjuncts, matras
   and joining. In Latin, per-letter motion is allowed only for a tracking settle on capitals.
3. **Follow reading direction:** Urdu and Arabic wipe right to left; everything else left to right or rises.
4. **Easing:** a strong ease-out, cubic-bezier(0.16, 1, 0.3, 1) or (0.22, 1, 0.36, 1); 600–900 ms for lines, 900–1,200
   ms for names; 12–24 px rise; optional blur from 4–6 px to 0. No linear moves; no bounce or elastic. The only
   overshoots allowed are treatment signatures of 2 frames or fewer (a block-print stamp, a downbeat squash).
5. **Stagger:** 100–150 ms between lines, 300–400 ms between groups.
6. **Hold means still:** no drift, no scale "breathing", no shimmer across text. Background motion under text stays
   slow (about 10 px/s or less) **(inference)**.
7. **Exit with the scene:** text leaves in the transition, with no separate exit animation.
8. **Numbers never move:** dates and times do not count, flip or roll.
9. **One special name treatment per video** (gilding, stamping, embossing), not on every line.
10. **Line length:** about 28–32 characters per line for body text **(inference)**, so lines need no scanning.
11. **Banned:** typewriter, glitch, neon, chrome bevels, 3D flips, spins, letter bounces, text on translucent boxes.

### 9.6 Audio spec

- **Loudness:** −16 LUFS integrated (±1), true peak at most −1.5 dBTP, loudness range at most 8 LU. Sources
  recommend −14 to −16 LUFS for Reels with −1 dBTP, and Meta normalises loudness anyway [S60, S16]. **(inference)**
  The extra 0.5 dB of peak headroom allows for two AAC encodes (ours, then WhatsApp's).
- **Start:** music from 0.0 s with a fade-in of 0.3 s at most; no silent lead-in.
- **End:** compose to length, so the final cadence lands at the start of the closing card plus one bar and rings out
  for 1.5–2.5 s; the file ends at least 0.5 s after the tail. No fade-out over the final card, no hard cut.
- **Tone:** high-pass at 50–70 Hz (phone speakers cannot play it and it wastes headroom); check the mix in mono
  (many phones have one speaker).
- **Sound effects:** at most one per scene, 20–28 dB below the music, from real sources (paper, wood block, a small
  bell). No whoosh on every transition.
- **Bar-lock the cut:** bar length = beats × 60 ÷ BPM, and scene lengths are whole or half bars. In 4/4: 72 BPM gives
  3.33 s bars (2 bars = 6.67 s); 80 BPM, 3.0 s (6.0 s); 88 BPM, 2.73 s (5.45 s); 96 BPM, 2.5 s (5.0 s; 3 bars = 7.5 s);
  116 BPM, 2.07 s (3 bars = 6.21 s). Keherwa (8 beats) at 80 BPM is a 6.0 s cycle; Adi tala (8 beats) at 84 BPM is
  5.71 s; Dadra (6 beats) at 96 BPM is 3.75 s, so two cycles are 7.5 s. Pick the tempo, then round each scene to the
  grid, never below its reading minimum.
- **Accessibility:** no more than three flashes in any one second, and no saturated red flashes [S58].

## 10. Eight original motion treatments

Each treatment is a motion system, not a single video: it must work for 1 to 7 functions, both family sides and every
script. Shared rules: frame 0 is the finished poster, the camera is locked (parallax of 6 px at most), text follows
section 9.5, and each treatment uses at most two transition types. Every treatment borrows its motion from a real
craft or a real light source, which is what separates it from AI-generated motion.

### T1. Gilded Jharokha (royal / heritage)

- **Fits:** `ROYAL`, `TRADITIONAL`; North and West Indian Hindu weddings, palace and heritage venues; Sikh families
  only without any religious figure.
- **Idea:** a carved sandstone or marble window façade in late sun. The light moves; the camera never does.
- **Poster:** complete at frame 0. Over the first 3 s one soft band of light (about 30% of the width, angled 10–15°)
  crosses only the gold-foil layer; the rest stays evenly lit. Foil goes dark except where the light is, as metal does.
- **Text:** the couple's names are set in warm brown ink, then gilded by a gold gradient wiping along the baseline
  (700 ms), followed by one 120 ms glint on the largest letter, the only glint in the video. Other lines fade and rise
  12 px.
- **Hold:** a jaali shadow drifts at most 6 px across the backdrop, as if the sun moved. Nothing else moves.
- **Transitions:** an arch iris (the next scene opens through an expanding cusped-arch matte, 0.8 s, ease-in-out), or
  a jaali-shadow wipe (the lattice shadow sweeps across and the scene changes behind it).
- **Closing:** the light warms and dims about 10% toward dusk while small lamp niches glow; hold.
- **Look:** sandstone pinks and ochres, or white marble with gold leaf, set against oxblood or deep green panels.
  Avoid the peach "golden hour" family as the main tone.
- **Sound:** Raga Yaman or Bhupali, 66–80 BPM; a shehnai-like double reed or sarangi lead, tanpura drone (Pa-sa-sa-Sa),
  nagada only at section changes; slow Keherwa under the function cards.
- **Function accents:** Haldi under yellow silk awnings with dappled light; Mehendi with leaf shadows through the
  jaali; Sangeet at dusk with lamps lit; Wedding with marigold torans hanging still; Reception in evening glow.
- **Avoid:** doors opening, walking elephants, fireworks, camera fly-throughs, floating gold dust.
- **Build:** layered artwork (base, foil mask, shadow matte); the light band is an animated gradient multiplied over
  the foil mask; the jaali shadow is a blurred, tiled pattern translated slowly.

### T2. Pigment Bloom (pastel floral)

- **Fits:** `FLORAL`, `MINIMAL`; universal designs, Christian weddings, daytime functions.
- **Idea:** watercolour flowers in which the paint itself moves: wet edges bloom and pigment settles into the paper.
- **Poster:** complete. For the first 2 s petal pigment deepens slightly (2–3% saturation) and a darker wet edge
  settles inward, as a wash does while it dries.
- **Text:** "soaks in": a 4–6 px blur resolves to sharp over 800 ms, with a 12 px rise on smaller lines.
- **Hold:** 3–7 painted petals fall behind the text block, never in front of it, each with its own speed, tumble and
  sway (0.3–0.6 Hz). Real petals stall and flip; uniform floating is an AI tell.
- **Transitions:** a water-bleed wipe (a noise-edged wash spreads across and reveals the next scene, 0.9 s), or a
  dissolve in which the paper stays put and only the paint changes.
- **Closing:** one new bloom opens beside the names (a radial mask with paper-grain noise); hold.
- **Look:** rose, apricot and sage washes on warm cold-press paper, never pure white; sepia line work; visible
  granulation and hard dried edges.
- **Sound:** santoor and bansuri in Raga Pahadi or Khamaj, Dadra at 84–96 BPM; soft ghungroo or shaker; no heavy
  drums.
- **Function accents:** Haldi marigold and turmeric washes; Mehendi henna-green leaves; Sangeet dusk lavender;
  Wedding rose; Reception blush with one silver line.
- **Avoid:** petal showers, bokeh, lens flares, sparkles.
- **Build:** scanned or hand-painted washes as layers; blooms by animating a threshold over a noise texture; petals
  from a small particle system with gravity, drag and tumble.

### T3. Editorial Type (minimal modern)

- **Fits:** `MINIMAL`, `MODERN`; universal; city weddings, receptions, cocktail evenings.
- **Idea:** typography is the hero and the motion is typesetting.
- **Poster:** monogram and names fully set. Over 1.2 s a hairline rule draws from the centre outward and small
  capitals settle their letter-spacing from +8% to final.
- **Text:** each line rises out of its own mask slot (600 ms ease-out), 100 ms apart; numerals never move.
- **Hold:** nothing moves except a blind-emboss texture catching 1–2% more light.
- **Transitions:** a hard cut on the bar line, or a colour-field wipe (a solid panel from the palette slides across in
  0.5 s).
- **Closing:** the monogram re-forms from its letters; hold.
- **Look:** two colours and one accent (ink navy with warm metal; bone, ink and terracotta; forest and cream).
  Optical kerning, true small caps, and Devanagari and Latin matched in weight and size.
- **Sound:** felt piano or Rhodes with a santoor motif; Bhupali (major pentatonic) or Yaman (Lydian colour);
  76–88 BPM; a soft kick and rim click, or no percussion; one paper-slide sound under a wipe at −24 dB.
- **Function accents:** layout constant; each function gets one accent colour from the suite.
- **Avoid:** typewriter, glitch, neon, 3D flying type, letter bounce, a different effect on every line.
- **Build:** HTML, CSS and SVG only; the simplest fit for Option C (masks with crop and overlay).

### T4. Block-Print Press (folk / illustrated)

- **Fits:** `ILLUSTRATED`, `TRADITIONAL`; Haldi, Mehendi and Sangeet suites; Rajasthani, Gujarati and Bihari families;
  variants drawing on Madhubani, Gond and Pichwai idioms (motifs only, no deities).
- **Idea:** the invitation is printed as we watch: carved wooden blocks stamp motifs onto cotton, colours slightly out
  of register.
- **Poster:** complete. In the first 1.5 s one last border motif stamps down: it appears within 2 frames with a
  1.04 to 1.0 scale and a slight ink spread, then darkens as the ink soaks in.
- **Text:** titles stamp in the same way; other lines fade. Colour layers sit 1–3 px out of register, fixed rather
  than jittering.
- **Hold:** one small illustrated loop per scene animated "on twos" (12 drawings a second inside 30 fps): a parrot
  turning its head, a kite string, a fish in a border.
- **Transitions:** a fabric roll (the cloth panel rolls up in 0.8 s), or a row of stamps covers the frame and the next
  scene appears beneath.
- **Closing:** a red family-name chop stamped once: a stamp, not a wax seal.
- **Look:** indigo, madder red, turmeric and kohl black on unbleached cotton; one block per colour; Madhubani-style
  double outlines or Gond-style dot-and-dash fills, chosen per design and never mixed.
- **Sound:** dholak, manjira, harmonium, and algoza or flute; Raga Maand or Pilu; Keherwa at 96–112 BPM; claps for
  Sangeet; a wooden-block thud at −22 dB on stamps.
- **Avoid:** caricatures, Pixar-style 3D, a cartoon couple dancing, AI-painted deities.
- **Build:** SVG motifs as stamps, a cotton texture multiplied on top, stepped timing in code.

### T5. Kolam & Lamp (South Indian temple)

- **Fits:** `TRADITIONAL`, `ROYAL`; Tamil, Telugu, Kannada and Malayalam Hindu weddings.
- **Idea:** a rice-flour kolam drawn around a dot grid at dawn, brass lamps burning, a mango-leaf thoranam over the
  door.
- **Poster:** complete. The kolam's last loop closes as one continuous line drawn at hand speed (250–400 px/s,
  slightly uneven); lamp flames flicker (±4% in scale, 2–4 Hz noise, never a visible loop).
- **Text:** word by word in Tamil, Telugu, Kannada and Malayalam (700 ms fade, 12 px rise).
- **Hold:** thoranam leaves sway at most 2° at about 0.3 Hz; flames flicker; jasmine strings hang still.
- **Transitions:** gopuram tiers build up (stacked bands slide in from the bottom, 0.9 s), or a zari-border wipe (a
  silk saree border sweeps across).
- **Muhurtham card:** a getti melam swell (fast thavil under a held nadaswaram note) for about 3 s as the muhurtham
  time appears, then back to the bed.
- **Look:** kumkum red, turmeric, banana-leaf green and brass, with white rice-flour lines on terracotta or charcoal.
  Use the region's own lamp (a kuthuvilakku, not a generic diya).
- **Sound:** a nadaswaram-like lead (or venu flute if a synthetic reed sounds fake), thavil and sruti drone; Raga
  Hamsadhwani, Mohanam or Kalyani; Adi tala (8 beats) at 84–96 BPM; one small bell at the poster only.
- **Function accents:** Haldi in turmeric and sandal tones; Mehendi in banana-leaf greens; Reception with jasmine and
  evening lamps.
- **Avoid:** AI child deities, 3D gopuram fly-throughs, glitter, a temple bell on every cut.
- **Build:** the kolam as an SVG path animated with stroke-dashoffset plus a rice-flour texture; flames as small
  hand-drawn sprites driven by noise.

### T6. Girih Construct (Nikah, geometric)

- **Fits:** Muslim weddings (Nikah, Walima) and universal geometric designs.
- **Idea:** an Islamic star-and-polygon pattern constructed with compass and straightedge, then filled with gold and
  lapis. The craft is the motion; there are no figures at all.
- **Poster:** complete (Bismillah and names). Hairline construction lines at 30% opacity are visible at frame 0 and
  fade as the gold fill settles over the first 1.5 s.
- **Text:** Urdu and Arabic lines wipe right to left; Latin lines fade or wipe left to right. The Bismillah is present
  from frame 0 and never animated playfully.
- **Hold:** one tile turns once into a matching position (30° or 45°, 2 s); a lattice shadow moves at most 6 px.
- **Transitions:** a wave of tiles turning across the frame to reveal the next scene (0.9 s), or a jali-shadow wipe.
- **Closing:** the full pattern completes; hold.
- **Look:** lapis and ultramarine, emerald, ivory and gold, or a char-bagh rose and teal. Exact 8-, 10- or 12-fold
  geometry, constant line weights, interlace that alternates over and under consistently.
- **Sound, chosen by the family:** (a) no music, an ambient bed of a fountain, birds and soft room tone; (b) daf with
  a wordless hum, echoing the tradition of announcing a marriage with the duff (scholars grade the hadith wording
  differently) [S79]; (c) santoor and sarangi in Yaman Kalyan at 70–84 BPM.
- **Avoid:** figures, faceless couples, generic mosque silhouettes, floating lanterns, glowing crescents.
- **Build:** pattern generated in code from exact geometry; stroke draw-on, then fill.

### T7. Stage Lights (night Sangeet)

- **Fits:** Sangeet, cocktail and reception cards; `MODERN`.
- **Idea:** a night courtyard with strings of bulbs and mirror-work textiles; the dhol drives the light.
- **Poster:** complete, lights already on; a few bulbs twinkle on the off-beats.
- **Text:** the event title lands on the downbeat with a 1-frame squash (vertical scale 0.96 to 1.0); other lines fade.
- **Hold:** bulbs switch on along the string in beat order; small mirror-work glints on the off-beats.
- **Transitions:** a follow-spot wipe (a circle of light opens on the next scene, 0.7 s), or a bar-line cut with a
  2-frame dip to about 15% brightness, never to black.
- **Safety:** at most three flashes a second, no saturated red flashes, flashing areas kept small [S58].
- **Look:** indigo night, amber bulbs, magenta and teal mirror-work accents.
- **Sound:** dhol, tumbi, claps and harmonium; a short Kirwani intro, then Khamaj or Pilu; 110–124 BPM (bhangra runs
  110–140 BPM, usually in 4/4) [S75].
- **Function accents:** a Garba night with dandiya shadows; a cocktail evening with candlelight and glass glints.
- **Avoid:** neon text, glitch, disco flares, 3D singers on stage, glittering chandeliers.
- **Build:** light timings from a beat map; glints as small sprites; the follow-spot as a radial matte.

### T8. Paper & Light (Christian / white)

- **Fits:** Christian weddings (Kerala, Goa, Mangalorean, North-East) and minimal civil weddings.
- **Idea:** white on white: blind-embossed paper under moving window light, with line art that draws itself.
- **Poster:** complete; a soft window-light shape with mullion shadows crosses the emboss over 6–8 s.
- **Text:** fades in from a 6 px blur to sharp; a scripture line appears as one block.
- **Hold:** at most 8 dust motes drift in the beam at different depths; nothing else moves.
- **Transitions:** one physical page turn per video (with paper thickness and shading, 0.9 s); otherwise a dissolve
  through warm paper white (to about 85%, never pure white).
- **Closing:** the light moves off; the embossed monogram keeps catching it; hold.
- **Look:** paper whites, warm grey shadows and one accent (sage, dusty blue or gold foil); an olive branch or lilies
  drawn as single lines.
- **Sound:** piano and string quartet, with an optional wordless choir pad; a major-key chorale (I–IV–V–I) ending on a
  plagal "Amen" cadence (IV–I); 60–72 BPM. Classic wedding marches are public-domain compositions (Indian copyright in
  a musical work lasts the composer's life plus 60 years), but every recording is someone's property, so perform or
  render them ourselves.
- **Avoid:** flying doves, gold sparkles, church fly-throughs, glowing crosses.
- **Build:** emboss from a height map lit by a moving light (pre-rendered); dust motes as a tiny particle system.

**Function accents that work across treatments:** Haldi = dappled leaf light and marigold; Mehendi = a henna cone
drawing a single line, not a whole pattern; Sangeet = string lights; Wedding = the treatment's main scene;
Reception = evening glow.

**How the 8 cover about 10 videos:** one video per treatment, plus two second variants where demand is highest
(for example T1 in a white-marble version and T5 in a Telugu or Kerala version) **(inference)**.

## 11. Motion clichés to avoid

- **Openers:** palace doors opening, envelopes, wax seals, satin bows, theatre curtains, gift-box lids, scrolls
  unrolling, book covers opening. (Seal, bow and envelope covers alone appear on 8+ pins; CapCut lists "Page Turn
  Reveal" and "Theater Curtain" among popular templates [S38].)
- **Transitions:** a page curl on every scene, star, heart or clock wipes, cube spins, pixelate, zoom blur, whip pans,
  light-leak and film-burn flashes, fades to black between scenes, five different transition types in one video.
- **Text:** typewriter, per-letter bounce, glitch, neon, chrome or 3D bevels, text on translucent rounded boxes, lines
  flying in from all four sides, a fake "handwriting" wipe over a filled font, flip-clock countdowns.
- **Particles and light:** floating gold dust, glitter, bokeh, lens flares, sparkles on letters, constant shimmer
  sweeps, showers of petals or marigolds, fireworks, confetti, god rays.
- **Camera:** a Ken Burns zoom on every scene, drone-style or AI fly-throughs, 3D orbits, parallax that moves the
  whole world.
- **Subjects:** spinning or glowing 3D Ganesha, Om, Ik Onkar or cross; AI-made deities; doves, swans, hearts and
  cupids; caricature, Pixar-style or faceless couples; elephants beside a Taj Mahal; a "generic Indian palace" mixing
  regions.
- **Sound:** Bollywood covers, a generic looped "royal shehnai", a full-volume dhol intro, music cut mid-phrase, a long
  fade-out, a whoosh on every cut, AI vocals.
- **Branding:** vendor watermarks, full-screen credit cards, app logos.

## 12. AI tells, and the signals of human, premium work

### 12.1 AI tells in video (avoid every one)

- Ornament that "boils": carved or painted detail re-invented every frame; symmetric motifs drifting out of symmetry.
- Architecture that warps or breathes as the view moves: columns bending, arches changing number.
- Everything floating at one slow speed with no cause.
- Morphing objects (one thing smoothly turning into another), objects passing through each other or gliding, flames
  that light nothing, water without reflections. Models learn how motion looks, not physics, so contact and cause and
  effect fail [S61].
- Clips of 5–10 s cut at the generator's boundaries; faces, jewellery or outfits drifting between shots.
- Porcelain skin, fused or extra fingers, eyes that do not track [S61].
- Pseudo-script: squiggles that resemble Devanagari or Arabic on signs and backgrounds; text that shifts between
  frames [S61].
- Real text laid flat over a 3D scene, with no light, shadow or perspective.
- A peach golden-hour cast with heavy bloom and vignette; over-sharpened halos from upscaling.
- Generator watermarks (Veo seen on a pin; vendor pages advertise Hailuo, Kling, Haiper, Luma and Veo 2 [S39]).
- Cultural mash-ups (a Taj Mahal beside a Ganesha; a Rajasthani palace for a Tamil wedding).
- These tells are fading as models improve [S61], so restraint and craft logic matter more than avoiding a checklist.

### 12.2 AI tells in music

Smeared, "shimmering" cymbals and transients; vocals that sound like no single singer, flat in inflection, with
missing or mechanical breaths; spectral artefacts that detectors catch with high accuracy; and in practice no real
ending, just a fade [S62]. Generic "Indian" pastiche that mixes the colours of several ragas in one phrase is another
giveaway **(inference)**.

### 12.3 Signals of human, premium work

- One design system across all functions (type, grid, light and texture); functions differ by one accent.
- One light source; consistent shadows and highlights; foil that behaves like metal.
- Motion with a cause: light from the sun, petals from a branch, ink from a block, a line from a hand.
- Respect for how crafts are made: a kolam in one continuous line, block prints in registered layers, girih by
  compass, watercolour drying from the edges.
- Restraint: long, still holds; one accent per scene; at most two transition types.
- Correct script: shaping, conjuncts, nuqta and right-to-left; exact invocations and scripture; names spelt as given.
- Local specificity: each region's own objects (kuthuvilakku, thoranam, jharokha, kalash), not a generic "Indian" look.
- A small designer credit on the closing card.
- Music written for the cut, ending on a cadence.
- Deliberate, consistent imperfection: misregistration, paper fibre, uneven hand speed, identical in every frame
  rather than random noise.
- A perfect first frame and a perfect last frame.

## 13. Making an original music bed without licensed tracks

### 13.1 Why original

- Film songs are legally unsettled for weddings: s.52(1)(za) exempts performance at the ceremony, the Punjab and
  Haryana High Court has required licences for events merely "connected" with a marriage, a 2023 government notice
  was reportedly put in abeyance, and nothing clearly covers posting online [S49, S50, S51].
- Stock-library music gives every vendor the same tracks and can trigger automated copyright claims online
  **(inference)**; one guide advises checking that a track's licence allows online sharing [S52–S55].
- AI music generators sound generic and are detectable [S62].
- An original bed per design is unique, legally clean and, cut to the scene grid, a premium signal by itself.

### 13.2 Two ways to make it

1. **Record (best).** One session with real players (shehnai or sarangi, santoor, bansuri, dholak) recording short
   motifs, drones and endings in the chosen ragas, then edited to the grid. **(inference)** A few hours could yield
   stems for all eight treatments, and human phrasing (meend glides, gamak ornaments) is the hardest thing to fake.
2. **Synthesise in code (no samples).**
   - **Drone:** Karplus–Strong plucked strings tuned Pa-sa-sa-Sa (Ma-sa-sa-Sa for ragas without Pa) [S73] with a
     jawari (buzzing bridge) nonlinearity; physical models of the tanpura and sitar are published [S76], and a Faust
     Tambura model exists [S77].
   - **Plucked and struck:** sitar (Karplus–Strong, jawari, sympathetic strings), santoor (struck string, bright
     attack, long decay), veena.
   - **Wind:** bansuri (sine or triangle plus breath noise, slow vibrato, glides between notes). Shehnai and
     nadaswaram are double reeds and hard to make convincing: record them, or substitute a bowed sarangi-like model.
   - **Keys:** harmonium (additive reed tone, two reeds detuned 1–3 cents for beating); piano and strings through
     FluidSynth with a permissively licensed SoundFont (check the licence).
   - **Percussion by modal synthesis:** the tabla's right drum rings with harmonic overtones (C. V. Raman measured
     five harmonic tones in Indian drums) [S78]; the bass drum needs a pitch glide; dholak, dhol, daf and thavil
     need sharp attacks; manjira and ghungroo need inharmonic metallic partials.
   - **Tools:** Python (numpy, scipy, pyloudnorm) for synthesis and loudness; Faust through `@grame/faustwasm` on npm,
     which renders offline in Node and includes `physmodels.lib` [S77]; ffmpeg `loudnorm` in two passes for the final
     file. Write melodies as MIDI from each raga's ascending and descending notes and key phrases, then render.

### 13.3 Raga and scale guide

| Raga or scale | Notes (in C) | Mood and time | Use | Tala and tempo |
|---|---|---|---|---|
| Yaman (Kalyan thaat) | C D E F# G A B (Lydian; teevra Ma) | early evening; serene, devotional, gently romantic [S63] | T1, T3, T6 (as Yaman Kalyan), Reception | Keherwa, 66–84 |
| Bhupali (Bhoop) | C D E G A (major pentatonic) | evening; peaceful [S64] | T1, T3 | Keherwa, 70–88 |
| Mohanam | C D E G A | Carnatic counterpart of Bhupali | T5 | Adi tala, 84–96 |
| Hamsadhwani | C D E G B | auspicious; "Vatapi Ganapatim"; an inaugural piece for nadaswaram players [S65] | T5 opening | Adi tala, 84–96 |
| Kalyani (65th melakarta) | C D E F# G A B | Carnatic counterpart of Yaman [S66] | T5 wedding card | Adi tala, 80–92 |
| Khamaj | up C E F G A B C, down C Bb A G F E D C | thumri, ghazal, dadra; romantic, playful [S70] | T2, T7, Mehendi | Dadra or Keherwa, 84–116 |
| Pilu | mixes natural and flat notes | thumri raga; light, playful, tender [S70] | T4, T7 | Keherwa, 96–116 |
| Pahadi | folk raga of the hills | yearning, romance [S68] | T2, Haldi | Dadra, 84–96 |
| Maand | Rajasthani folk raga ("Kesariya Balam") | warmth, romance, cheer [S67] | T4 | Keherwa, 96–112 |
| Kirwani | C D Eb F G Ab B (harmonic minor) | melancholy, sentimental [S69] | T7 intro only | free or slow 4/4 |
| Major-key chorale | C major, plagal ending | church music colour | T8 | 4/4, 60–72 |

- **By function:** Haldi bright and morning-like (Pahadi or a plain major scale; santoor and bansuri; Dadra 90–100);
  Mehendi playful (Khamaj or Pilu; dholak and harmonium; Keherwa 96–110); Sangeet for dancing (Kirwani intro, then
  Khamaj or Pilu; dhol, tumbi and claps; 110–124); Wedding auspicious (Yaman or Bhupali in the North, Hamsadhwani or
  Kalyani in the South; shehnai or nadaswaram colour; 66–84); Reception elegant (Yaman on piano and strings or santoor;
  72–88); Nikah ambient, daf, or instrumental Yaman Kalyan.
- Keherwa has 8 beats and Dadra 6 [S74]; Adi tala has 8 (standard). Keep to bright, auspicious ragas and use
  minor-sounding ones such as Kirwani only for short intros.

### 13.4 Shape of a bed: a bar plan

Example: three functions at 80 BPM in 4/4 (3.0 s bars). Scene cuts sit on bar lines and each transition straddles
its cut (0.3 s either side).

| Scene | Bars | Time (cut to cut) | Music |
|---|---|---|---|
| Poster | 1.5 | 0.0–4.5 s | drone from 0 s, motif A on the first downbeat |
| Blessings and hosts | 1.5 | 4.5–9.0 s | motif A answered (call and response) |
| Couple | 1.5 | 9.0–13.5 s | the main phrase; the name treatment hits the bar line |
| Function 1 | 2 | 13.5–19.5 s | the tala enters |
| Function 2 | 2 | 19.5–25.5 s | variation: a different lead |
| Function 3 | 2 | 25.5–31.5 s | variation: fuller texture |
| Closing | 1.5 plus ring-out | 31.5–36.0 s, tail to about 38 s | cadence on Sa at 34.5 s, drone rings out |

- Function cards then hold their complete text from about 1.7 s to 5.7 s after each cut, 4 s in all.
- So repeated cards never loop identically: alternate the lead instrument, add or drop a percussion layer, change how
  the phrase ends (a rest or a held note), and keep the drone continuous.
- Export stems per design (drone, lead, percussion, effects) so the bed can be rebuilt for any number of functions.

### 13.5 Mix and master

- −16 LUFS integrated (±1), true peak at most −1.5 dBTP, loudness range at most 8 LU [S60]; high-pass at 50–70 Hz;
  mono-compatible; a gentle limiter last.
- In ffmpeg: pass 1 `loudnorm=I=-16:TP=-1.5:LRA=8:print_format=json`, pass 2 with the measured values and
  `linear=true`.
- Offer a **no-music version** with an ambient bed (room tone, birds, a fountain, a distant bell) for families who
  prefer no music, which is common for Nikah, and a music on/off choice at checkout.

## 14. Cultural and legal cautions

- **Sikh.** No depiction of the Gurus in any form, AI, animated or cinematic, and Anand Karaj only in gurdwaras
  (Akal Takht, Dec 2025) [S47]. **(inference)** The form could gently check that a Sikh wedding's venue is a
  gurdwara. Never use Gurbani or the Laavan as background music: the Laavan are sacred hymns sung in Raag Suhi during
  the ceremony [S71]. A static Ik Onkar invocation is common; never spin, glow or sparkle it.
- **Hindu.** No AI-made deities. Invocations (Shri Ganeshaya Namah, the Vakratunda shloka) as correctly shaped text,
  static or gently faded.
- **Muslim.** No figures. Music optional, with the no-music and daf beds offered [S79]. The Bismillah and any verse
  set exactly from a verified text, never AI-typeset; reveals run right to left.
- **Christian.** Verses exact; the cross static.
- **Bengali.** An optional cue of shankha (conch) and ulu (ululation), both auspicious at Bengali weddings [S80];
  record real sources rather than synthesising them.
- **South Indian.** Nadaswaram and thavil are the auspicious wedding ensemble; the getti melam accompanies the tying
  of the thali [S72].
- **Copyright.** No film songs or covers. Compositions by long-dead composers are free; recordings are not.
- **AI labelling.** India's 2026 IT rules require labels on synthetically generated content [S44, S45]. Templates made
  by hand and in code avoid the question. **(inference)** Keep a short production log per template (textures, fonts,
  music sources).

## 15. Open questions

- Which frame does WhatsApp show as a video's preview in chat, the first frame or a later one, and does it differ
  between Android and iOS? Not found; test on real phones.
- How large are WhatsApp's chat-viewer and Status overlays? Not published; measure screenshots on 3–4 phones.
- Does WhatsApp now offer HD uploads for Status? One unverified source says no [S8].
- Do the 2026 labelling duties reach a private invite with decorative AI-made backgrounds? This needs legal advice
  [S44, S45].
- What licence covers any SoundFont or sample we would use for piano and strings?
- Does Creatomate shape Devanagari, Gurmukhi and Nastaliq correctly, if Option B goes there?
- What are WhatsApp's current official limits? `faq.whatsapp.com` must be allowed in the session's network settings
  to check them first-hand.
- Do Muslim families prefer the no-music bed as the default? Ask during onboarding.
- I could not play Pinterest videos. A logged-in or manual review of the top 10–20 video pins would confirm pacing and
  transitions.

## 16. Sources

All web material was read through search-result summaries (other hosts are blocked here), on 6 Dec 2026. Vendor
pages are marked (vendor).

**Length, structure and use**
- [S1] Motionstamp (vendor): https://motionstamp.com/blogs/news/how-long-should-a-wedding-invitation-video-be ;
  https://motionstamp.com/blogs/news/whatsapp-wedding-invitation-videos ;
  https://motionstamp.com/blogs/news/how-do-i-send-my-wedding-invitation-video-to-my-guests
- [S2] Jalaram Cards (vendor), video wedding invitations guide 2026:
  https://jalaram-cards.vercel.app/blog/video-wedding-invitations-complete-guide-2026
- [S3] Pacing guidance from a search on per-slide timing (vendor): the Motionstamp page in [S1];
  https://www.adobe.com/in/express/create/video/invitation/wedding ;
  https://www.nemovideo.com/th/templates/wedding-invitation-video-templates
- [S4] https://wishnwed.com/blog/a-to-z-guide-to-whatsapp-wedding-invitations ;
  https://www.heygen.com/en-gb/tool/wedding-invitation-video ;
  https://www.wedmegood.com/blog/6-kinds-of-wedding-videos-to-make-including-the-2-minute-wedding-video-exclusively-for-whatsapp/

**WhatsApp and Instagram**
- [S5] TechCrunch, WhatsApp rolls out HD video (25 Aug 2023): https://techcrunch.com/2023/08/25/whatsapp-rolls-out-support-for-hd-video ;
  https://www.gsmarena.com/whatsapp_hd_video_support_is_now_rolling_out-news-59677.php
- [S6] Dropbox, sending large videos on WhatsApp (quotes the WhatsApp FAQ):
  https://www.dropbox.com/resources/send-large-videos-on-whatsapp
- [S7] https://fast.io/resources/whatsapp-file-size-limit/ ; https://www.lilachbullock.com/whatsapp-file-size-limit/ ;
  https://www.capcut.com/resource/maximum-size-of-video-on-whatsapp
- [S8] Search on WhatsApp compression (Status HD claim, unverified):
  https://www.techradar.com/news/whatsapp-video-uploads-could-soon-eat-up-less-data ;
  https://www.movavi.com/support/how-to/compress-video-for-whatsapp.html
- [S9] Meta for Developers, WhatsApp video messages and media:
  https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/video-messages ;
  https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/media
- [S10] AWS End User Messaging Social, supported media types:
  https://docs.aws.amazon.com/social-messaging/latest/userguide/supported-media-types.html
- [S11] 360dialog docs, video messages: https://docs.360dialog.com/docs/messaging/message-types/video
- [S12] WABetaInfo: https://wabetainfo.com/whatsapp-beta-for-android-2-25-12-9-whats-new/ ;
  https://wabetainfo.com/whatsapp-beta-for-ios-25-14-10-76-whats-new/
- [S13] https://green-api.com/en/blog/2025/whatsapp-increases-status-length-to-90-seconds/ ;
  https://www.gizbot.com/apps/news/whatsapp-extends-video-status-limit-to-90-seconds-report-011-113357.html
- [S14] Social Media Today, Reels up to 3 minutes:
  https://www.socialmediatoday.com/news/instagram-officially-expands-reels-length-to-3-minutes/737766/ ;
  https://www.businesstoday.in/technology/news/story/instagram-head-announces-big-changes-3-minute-reels-and-new-look-for-profile-grid-461527-2025-01-21
- [S15] https://www.socialpilot.co/instagram-marketing/instagram-video-size ; https://wyzowl.com/social-media-video-specs/
- [S16] Social Media Today, Meta audio encoding for Reels and Stories:
  https://www.socialmediatoday.com/news/meta-updates-audio-encoding-for-reels-and-stories-to-provide-more-volume-co/647414
- [S17] https://www.kapwing.com/video-editor/instagram-reels/safe-zone
- [S18] InviteCrafter (vendor), video invitation styles 2026:
  https://invitecrafter.com/blog/top-10-trending-video-invitation-styles-in-2026-for-weddings-&-events
- [S19] https://www.lilachbullock.com/instagram-reels-safe-zone/
- [S20] https://www.hopperhq.com/blog/instagram-reel-size/
- [S21] https://vimeo.com/blog/post/facebook-video-specs ; https://cropink.com/tool/meta-ads-safe-zone-checker

**Prices and competitors**
- [S22] IndiaMART wedding invites: https://m.indiamart.com/impcat/wedding-invites.html
- [S23] Celebrare on IndiaMART: https://m.indiamart.com/celebrare
- [S24] Celebrare app: https://apps.apple.com/us/app/-/id6517353724 ; Fiverr caricature gigs, e.g.
  https://fiverr.com/daksh_edit/create-a-digital-wedding-invitation-video-caricature-invite
- [S25] https://www.weddingwire.in/wedding-invitations/invitemart--e381262
- [S26] https://agpstudio.blogspot.com/2025/12/agp-studio-e-invite-charges-overview.html
- [S27] WedMeGood: https://www.wedmegood.com/blog/10-gorgeous-video-wedding-invites-that-cost-under-5k
- [S28] https://www.weddingwire.in/wedding-invitations/videogiri--e365043
- [S29] https://www.happiffie.com/goa/creative-event-video-invite-solutions ;
  https://www.happiffie.com/pune/premium-animated-wedding-video-invitations
- [S33] https://www.venuelook.com/costs/invitation-prices-in-india
- [S34] https://colorsnpromises.lovable.app/
- [S35] Etsy, e.g. https://www.etsy.com/listing/1872876294/animated-wedding-invitation-video-custom
- [S37] Canva: https://www.canva.com/video-editor/templates/wedding-invitation/ ;
  https://fluxnote.io/guides/wedding-invitation-video-maker
- [S38] CapCut: https://www.capcut.com/explore/wedding-opening-template
- [S39] https://dreamina.capcut.com/ai-video/indian-wedding-invitation-video-maker ;
  https://www.imagine.art/features/indian-wedding-invitation-video-maker
- [S40] https://www.heygen.com/en-au/tool/wedding-invitation-video
- Also market.md section 8 (Riwaaz, Saath, Jakhurikar, InviteMart, Mana Studio, velvetknot).

**Reading speed, legibility, encoding and accessibility**
- [S30] Netflix, Timed Text Style Guide: General Requirements: https://backlothelp.netflix.com/hc/en-us/articles/215758617
- [S31] Netflix, Hindi guide: https://backlothelp.netflix.com/hc/en-us/articles/115003196707 ; Dutch:
  https://backlothelp.netflix.com/hc/en-us/articles/215350158-Dutch-Timed-Text-Style-Guide ; Slovak:
  https://backlothelp.netflix.com/hc/en-us/articles/115002812588-Slovak-Timed-Text-Style-Guide ; Indonesian:
  https://backlothelp.netflix.com/hc/en-us/articles/216009727
- [S32] Netflix, how reading speed is measured:
  https://backlothelp.netflix.com/hc/en-us/articles/115001352212-How-is-reading-speed-measured-Do-punctuation-and-spaces-count
- [S36] RTINGS, chroma subsampling: https://www.rtings.com/tv/learn/chroma-subsampling
- [S57] W3C, Understanding 1.4.3 Contrast (Minimum): https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum
- [S58] W3C, Understanding 2.3.1 Three Flashes or Below Threshold:
  https://www.w3.org/WAI/WCAG21/Understanding/three-flashes-or-below-threshold
- [S59] FFmpeg colorspace wiki and mailing list: https://trac.ffmpeg.org/wiki/colorspace ;
  https://ffmpeg.org/pipermail/ffmpeg-user/2016-May/032072.html ; https://trac.ffmpeg.org/ticket/3785
- [S60] Loudness for Reels (vendor guides; AES TD1004 not verified here):
  https://dev.to/arthurvalle1_a2586dd2b4bc/mastering-for-reels-tiktok-and-youtube-shorts-the-lufs-14-standard-2ck5 ;
  https://opus.pro/blog/best-loudness-normalizers

**Complaints, AI and rules**
- [S41] Onmanorama, AI "private wedding" video (25 Jan 2026):
  https://www.onmanorama.com/entertainment/entertainment-news/2026/01/25/dhanush-mrunal-thakur-wedding-video-ai-generated.amp.html ;
  OECD AI incident: https://oecd.ai/en/incidents/2026-01-23-84d4
- [S42] Scroll on AI at Indian weddings: https://scroll.in/article/1091074/scroll_in
- [S43] Brides Today, Ghibli-style AI portrait trend (Apr 2025):
  https://www.bridestoday.in/wedding-ideas/story/studio-ghiblis-ai-generated-portrait-trend-transformed-our-brides-today-cover-stars-1192318-2025-04-01
- [S44] Business Today (10 Feb 2026):
  https://www.businesstoday.in/technology/story/govt-tightens-rules-on-ai-generated-content-mandates-labels-and-faster-takedowns-515505-2026-02-10 ;
  Bar & Bench: https://www.barandbench.com/news/law-policy/centre-amends-it-rules-to-regulate-ai-generated-content-takedown-timelines-reduced
- [S45] Chambers: https://chambers.com/articles/government-notifies-information-technology-amendment-rules-2026 ;
  https://chambers.com/articles/who-must-label-ai-content-in-india-it-rules-2026
- [S47] PTC News (28 Dec 2025):
  https://www.ptcnews.tv/punjab-2/anand-karaj-to-be-held-only-in-gurdwaras-complete-ban-on-ai-films-depicting-sikh-gurus-akal-takht-4419191 ;
  Tribune: https://www.tribuneindia.com/news/amritsar/filmmakers-told-not-to-portray-gurus-till-guidelines-framed
- [S48] ThePrint (May 2025): https://theprint.in/india/youtuber-dhruv-rathee-takes-down-video-after-backlash-over-ai-depiction-of-sikh-guru/2632301
- [S49] Nyaaya: https://nyaaya.org/nyaaya-weekly/can-you-get-into-trouble-for-playing-bollywood-songs-at-your-wedding/ ;
  Bar & Bench: https://www.barandbench.com/law-firms/view-point/tis-the-season-of-weddingsand-copyright-notices
- [S50] Bollywood Hungama:
  https://www.bollywoodhungama.com/news/bollywood/wedding-functions-obtain-music-licence-novex-play-copyrighted-movie-songs/ ;
  Copyright Office notice: https://copyright.gov.in/Latest_Notice37.aspx
- [S51] SpicyIP (Nov 2025): https://spicyip.com/2025/11/tying-the-knot-and-testing-the-law-musical-fair-use-or-judicial-constraints.html
- [S52] https://expertbeacon.com/how-to-make-a-marriage-invitation-video-with-music/
- [S53] https://specially.love/en/blog/5-mistakes-to-avoid-in-your-wedding-invitations
- [S54] https://www.flexclip.com/learn/wedding-invitation-video-maker.html
- [S55] https://motionstamp.com/blogs/news/common-mistakes-people-make-with-digital-wedding-invitations
- [S56] Scroll parody of pre-wedding videos: https://scroll.in/video/829086/scroll_in ; The Quint:
  https://www.thequint.com/neon/social-buzz/spoof-of-a-typical-wedding-video-which-has-all-these-elements
- [S61] PopSci, spotting AI video: https://www.popsci.com/diy/how-to-spot-ai-generated-video/ ;
  https://www.aol.com/9-ways-spot-ai-generated-091000786.html
- [S62] arXiv 2506.19108: https://arxiv.org/html/2506.19108v1 ; Engadget:
  https://engadget.com/2308062/ai-music-difficult-to-detect-telltale-signs

**Music and culture**
- [S63] Yaman: https://shankarmahadevanacademy.com/raga/yaman/ ; https://darbar.org/raga/yaman/
- [S64] Bhupali: https://www.raag-hindustani.com/Bhupali.html ; https://shankarmahadevanacademy.com/raga/bhoop/
- [S65] Hamsadhwani: https://en.wikipedia.org/wiki/Vatapi_Ganapatim ; https://shankarmahadevanacademy.com/raga/hamsadhwani/ ;
  https://www.sahapedia.org/ganesh-chaturthi-and-carnatic-music
- [S66] Kalyani: https://shankarmahadevanacademy.com/raga/kalyani/ ; https://en.wikipedia.org/wiki/Kalyani_(raga)
- [S67] Maand: https://meetkalakar.com/Artipedia/raga-mand ; https://ragajunglism.org/ragas/mand/ ;
  https://songsofyore.com/film-songs-based-on-mand-and-shivranjani
- [S68] Pahadi: https://meetkalakar.com/Artipedia/raga-pahadi ;
  https://songsofyore.com/film-songs-based-on-classical-ragas-3-music-from-the-mountains
- [S69] Kirwani: https://artiumacademy.com/music-theory/hindustani-classical/ragas/kirwani ; https://meetkalakar.com/Artipedia/Kirwani
- [S70] Khamaj and thumri: https://artiumacademy.com/music-theory/hindustani-classical/ragas/khamaj ;
  https://shankarmahadevanacademy.com/raga/khamaj/ ; https://en.wikipedia.org/wiki/Khamaj
- [S71] Laavan and Raag Suhi: https://en.wikipedia.org/wiki/Laavaan ; https://www.sikhiwiki.org/index.php/Raag_Suhi ;
  https://en.wikipedia.org/wiki/Anand_Karaj
- [S72] Nadaswaram and getti melam: https://en.wikipedia.org/wiki/Nadaswaram ;
  https://m.weddingwire.in/wedding-tips/nadaswaram--c3633
- [S73] Tanpura and jawari: https://en.wikipedia.org/wiki/Tanpura ; https://en.wikipedia.org/wiki/Jivari ;
  https://tosslevy.nl/tanpura/tuning-the-tanpura/the-process-of-tuning
- [S74] Dadra and Keherwa: https://en.wikipedia.org/wiki/Dadra ;
  https://groups.google.com/g/rec.music.indian.classical/c/zFdOHFaGNYo
- [S75] Bhangra tempo: https://uark.pressbooks.pub/musicinworldcultures/chapter/indian-bhangra/ ;
  https://songbpm.com/@sak-noel/bhangra-jZmDRHnGSP
- [S76] Physical models: DAFx 2016 https://pureadmin.qub.ac.uk/ws/files/94023894/25_DAFx_16_paper_08_PN.pdf ;
  ISMA 2014 https://pureadmin.qub.ac.uk/ws/files/10528686/isma14a.pdf ; sitar thesis
  https://researchrepository.ul.ie/articles/thesis/The_physical_modelling_of_a_sitar/19811827
- [S77] Faust in WebAssembly: https://npmjs.com/package/@grame/faustwasm ; https://github.com/Fr0stbyteR/faustwasm
- [S78] C. V. Raman on Indian drums: https://livehistoryindia.com/story/people/c-v-ramans-work-on-indian-music ;
  https://arxiv.org/pdf/1601.02489.pdf
- [S79] Hadith on announcing a marriage with the duff (gradings differ): https://sunnah.com/tirmidhi:1089 ;
  https://sunnah.com/nasai:3369 ; https://sunnah.com/ibnmajah:1896
- [S80] Bengali shankha and ulu: https://www.theknot.com/content/bengali-wedding ;
  https://bollywoodshaadis.com/articles/the-significance-of-ululudhvani-as-a-tradition-at-every-bengali-wedding-7764

## 17. Files

- This note: `research/notes/video.md`.
- Pinterest captures: `research/pinterest/video-*/` (board screenshots, `pins/`, `pins.json`, `sheet.png`).
- Crops: `research/notes/_video-work/006-corner.png` (Veo watermark), `anim-011.png` (navy monogram),
  `std008-top.png` (gouache border on handmade paper), `nikah006-bottom.png` (water garden detail),
  `nikah007-bottom.png` (carved ivory doors).
- Palette tool: `research/notes/_video-work/palette.cjs`. Source-list helpers: `research/notes/_video-work/srcs/`.
- Code read: `/home/user/Digitalshaadi/src/lib/video.ts`, `/home/user/Digitalshaadi/src/lib/render.ts`.
- Related: `research/notes/market.md` sections 8–9.
