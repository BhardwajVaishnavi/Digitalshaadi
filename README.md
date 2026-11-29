# Digital Shaadi Cards

Lean MVP for digitalshaadicards.com: fill wedding details once, preview invitations for every function, pay through Cashfree, download images and a PDF, then see print and production upsells.

Product scope and the reasoning behind it: [`docs/PRD-v2-lean.md`](docs/PRD-v2-lean.md).

## Stack

Next.js 15 (App Router) · Tailwind · Supabase (Postgres + Storage) · Cashfree Payment Gateway · headless Chromium for PNG/PDF output. Optional: Meta Pixel + Conversions API, Creatomate for automatic video, a Slack-style webhook for team alerts.

## Setup

1. **Install:** `npm install`
2. **Supabase:** create a project (Mumbai region), then run the files in `supabase/migrations/` in order in the SQL editor. They create the tables, the two storage buckets and the rate-limit counter.
3. **Resend (email):** create an account at resend.com, verify your sending domain, and put the API key in `RESEND_API_KEY` and your address in `EMAIL_FROM`. It sends login codes and the "your invitations are ready" email. Without a key, codes are printed in the server log in development and login is unavailable in production.
4. **Environment:** copy `.env.example` to `.env.local` and fill it in. For local rendering set `CHROME_EXECUTABLE_PATH` to a Chrome/Chromium binary.
5. **Cashfree:** use sandbox keys first. In the Cashfree dashboard, add the webhook `https://<your-domain>/api/webhooks/cashfree` for payment success events.
6. **Run:** `npm run dev`

Cashfree cannot reach `localhost`, so locally the order page confirms payment by asking Cashfree directly when the customer returns. On a deployed URL the webhook does it first.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` / `npm start` | Production build and server |
| `npm test` | Unit tests (pricing, validation, webhook signature, lead scoring, video, scorecard) |
| `tests/e2e/run.sh manual\|auto` | End-to-end test of the whole paid path in a real browser, no accounts needed ([details](tests/e2e/README.md)) |
| `npm run typecheck` | TypeScript check |
| `npm run templates:import -- <pack> [--dry-run]` | Checks a template pack and adds its designs to the gallery |
| `npm run og:build` | Rebuilds the link-preview images in `public/og` (needs the dev server running and `CHROME_EXECUTABLE_PATH`) |
| `npm run video:sample [-- <slug> [SIKH\|MUSLIM\|CHRISTIAN] [music.mp3]]` | Renders a sample invitation video to `./tmp-render` (needs the dev server, `CHROME_EXECUTABLE_PATH` and `FFMPEG_PATH`) |
| `npm run render:sample [-- <slug> [other]]` | Renders the sample wedding to `./tmp-render` through the real pipeline (needs the dev server running) |

## How it fits together

| Path | Role |
|---|---|
| `src/lib/schema.ts` | The fill-once data contract (Zod). Everything renders from this |
| `src/lib/pricing.ts` | Plans, add-ons and prices |
| `src/lib/templates/` | Design catalogue (`registry.ts`), card wording (`content.ts`), layouts |
| `src/components/InviteCard.tsx` | One card; used for thumbnails, preview and final output |
| `src/components/Builder.tsx` | The three-step flow: details → design → checkout |
| `src/app/api/orders` | Creates the order and the Cashfree payment session |
| `src/app/api/webhooks/cashfree` | Verifies the signature, marks paid, starts rendering |
| `src/lib/orders.ts` | Mark-paid (once only) and fulfilment (render, upload, video queue) |
| `src/app/(site)/order/[id]` | Private download page with the upsells, share buttons and the customer's private link |
| `src/middleware.ts` | Admin password check; moves an order's secret key from the link into a cookie |
| `src/app/admin` | Customer search, video queue, leads, abandoned checkouts, recent orders (HTTP basic auth) |
| `src/app/admin/scorecard` | Experiment scorecard: revenue per buyer, upsell rates, results by campaign, landing page and design |
| `src/app/admin/orders/[id]` | Corrections: edit a paid order's details and re-render its files |
| `src/lib/video.ts` | Automatic invitation video: stills captured from the cards, assembled by ffmpeg |
| `src/lib/video-mode.ts` | The automatic/manual video switch and the customer wording that follows it |
| `src/lib/invoices.ts`, `src/lib/business.ts` | Invoice issuing (GST or receipt) and the business details behind it |
| `src/lib/auth.ts`, `src/lib/email.ts` | Email-code login and sessions; email sending through Resend |
| `src/app/(site)/account`, `login`, `order/[id]/edit` | My invitations, login, and the customer's own corrections |
| `src/lib/landing.ts` | Ad landing pages (`/hindu-wedding-invitations`, …): add an entry to add a page |
| `src/lib/rate-limit.ts` | Request limits on the order and lead endpoints |
| `src/app/render/[orderId]` | Internal page the headless browser captures; needs `RENDER_SECRET` |
| `src/app/preview/[slug]` | Watermarked full-size sample of any design |

## Adding designs from a template pack

The main way to grow the catalogue: text-free artwork plus a `manifest.json`, imported with

```bash
npm run templates:import -- path/to/pack --dry-run   # check only
npm run templates:import -- path/to/pack             # import, then commit
```

A design can be one background for every function, or an illustrated set with its own scene,
text position, lettering and colours for each function.
Format, rules and what the checker reports: [`docs/template-packs.md`](docs/template-packs.md).
Prompts for producing the artwork: [`docs/design-prompts.md`](docs/design-prompts.md).

## Adding a coded design

- **New colourway:** add one entry to `TEMPLATES` in `src/lib/templates/registry.ts`.
- **New look:** add a layout component in `src/lib/templates/layouts/layouts.tsx`, register it in `InviteCard.tsx`, then add entries. Size everything with the `u()` helper so it scales from thumbnail to full size.
- **Video version:** add `video: {}` to the entry (manual queue), or `video: { creatomateTemplateId: '…' }` for automatic rendering. Variables sent to the video template come from `toFlatVariables()` (`bride_name`, `event_1_date`, …).

Check a design at `/preview/<slug>` and with `npm run render:sample -- <slug>`.

## Accounts, versions and the 60-day history

A customer's email address is their account. There are no passwords.

- **Login:** `/login` emails a 6-digit code (valid 10 minutes, 5 tries, single use). Only a keyed
  hash of the code and a hash of the session token are stored.
- **My invitations (`/account`):** every order paid with that email in the last 60 days, with its
  status, plus checkouts that were not finished ("Complete payment").
- **Own edits:** from the order page or the account, a customer can correct names, dates, times
  and venues themselves, within the free corrections of their plan. They cannot change the
  design. The team can do both, and go over the allowance, from `/admin`.
- **Versions:** every correction keeps the version it replaced, with its files, under
  "Earlier versions" on the order page. Files live in `<order>/v<version>/…` in storage.
- **60 days:** an order's files, earlier versions and couple photo are kept for 60 days after
  payment (`RETENTION_DAYS` in `src/lib/pricing.ts`). After that the order page says so, the
  order leaves the history, and the daily job at `/api/internal/cleanup` deletes the files.
  Order, payment and lead records are kept. On Vercel the job runs from `vercel.json`; set
  `CRON_SECRET` so only the scheduler can call it.

## Invoices and business details

Every paid order gets an invoice at the moment of payment, downloadable as a PDF from the order
page ("Download your invoice") and from `/admin`. `/admin/invoices.csv` is the register for your
accountant (one financial year at a time: `?fy=26-27`).

What it is depends on these settings:

| Set | Result |
|---|---|
| `BUSINESS_NAME`, `BUSINESS_ADDRESS` | Fill in the policy pages; shown on every invoice |
| plus `GSTIN`, `GST_SAC_DIGITAL`, `GST_HSN_PRINT` | **Tax invoices**: GST taken out of the GST-inclusive price, CGST + SGST within your state, IGST across states |
| none of the GST settings | **Payment receipts** with no GST shown (for an unregistered business) |

- Numbers run without gaps per financial year: `DSC/26-27/00001` (`INVOICE_PREFIX`, 16 characters at most).
- Everything on an invoice is frozen when it is issued, so later price or address changes never alter it.
- Place of supply: the delivery state for printed products; for digital invitations (no customer
  address held), your own state. The sample-kit address form now offers a list of states for this.
- Confirm the SAC and HSN codes, and the place-of-supply treatment, with your accountant before
  switching tax invoices on. Credit notes for refunds are not built; issue those manually for now.

## Emails the system sends

All through Resend, each at most once per order (`src/lib/follow-ups.ts`, `src/lib/email.ts`):

| Email | When |
|---|---|
| Login code | On request at `/login` |
| Your invitations are ready | On payment, with the private link |
| Your video invitation is ready | When a video is delivered, by the team or automatically |
| Download before … | 7 days before an order's files are removed |
| Your invitations are saved | Only with `CHECKOUT_REMINDERS=1`: about an hour after someone reaches payment and leaves, once per person, never to someone who went on to pay |

The last two go out from the daily scheduled job and, on busy days, shortly after new orders
come in, so no frequent scheduler is needed.

## How customers get back to their order

Besides logging in, each order has a private link, `/order/<id>?k=<secret>`.

- Opening the link stores the secret in a cookie and redirects to `/order/<id>`, so the secret
  never sits in the address bar where the Meta and Google scripts would report it.
- The order page shows the full link with "Send to my WhatsApp" and "Copy link", and the same
  link is emailed to the customer when they pay.
- On phones, files have Share buttons that hand them straight to WhatsApp, including one button
  for all of a family's images.
- If a customer loses the link, they log in with their email; or find the order on `/admin`
  and send them "open order page".
- An invalid or missing key shows a "could not find that page" message. Because the page streams
  a loading message first, that arrives as a normal (200) response, not a 404 status.

## Measuring the experiment

`/admin/scorecard` answers the three questions in the PRD for the last 7, 30 or 90 days or all time:
does the invite sell, do buyers take an upsell, and do those leads close. Its headline number is
**revenue per buyer** (invites + sample kits + upsells won, divided by buyers), which is what to
compare with the ad cost of a purchase. It also breaks results down by ad campaign, landing page
and design.

Upsell revenue only appears if the team records it: when a lead is won, set its status to WON on
`/admin` and enter what it sold for.

Campaign names come from the `utm_campaign` (or `utm_source`) on the ad link, so tag every ad.
Set `NEXT_PUBLIC_GA_ID` to also send the funnel steps (design viewed, details completed, checkout,
payment, purchase, upsell lead) to Google Analytics, alongside the Meta pixel.

## Videos

Two modes, chosen by `NEXT_PUBLIC_AUTO_VIDEO`:

- **Manual (default):** only designs marked with a video offer one. Paid orders wait in "Videos to make"
  on `/admin` until someone pastes a link to the finished video.
- **Automatic (`1`):** every design gets a video. After the images are ready, the app captures each
  function's card with its text appearing in three steps, and ffmpeg fades them together
  (5 seconds per function, 720×1280, under 1 MB per function). The video ends on a 2.5-second
  closing card, "Invitation created on digitalshaadicards.com", in the design's own colours
  (wording in `src/components/CardPages.tsx`, name in `src/lib/brand.ts`, length in `src/lib/video.ts`).
  It runs as its own function
  (`/api/internal/video`), retries once, and hands the order to the team queue if it still fails.
  The express-delivery add-on is no longer offered, and the site says "ready in minutes".

Set `VIDEO_MUSIC_URL` to a licensed MP3 to add a soundtrack; it is looped or trimmed to length and faded out.
Try a design with `npm run video:sample -- <slug>`.

Before switching automatic mode on for customers, place a test order on the real hosting: the video
function needs the bundled ffmpeg binary to load there and enough time to run (up to 300 seconds for
the largest orders), which depends on the hosting plan.

## Ad landing pages

Each entry in `src/lib/landing.ts` is a page for one audience (a community, a style, video, Save the Date).
It shows that audience's designs and sample names, and presets the tradition in the builder.
Point each ad set at its matching page. After adding or changing pages, run `npm run og:build`
and commit `public/og`, so links shared on WhatsApp and Facebook show the right preview.

Check a design with a community's sample text at `/preview/<slug>?sample=SIKH` (or `MUSLIM`, `CHRISTIAN`).

## Corrections

In `/admin`, "correct details" on a paid order opens an editor with a live preview.
Saving re-renders the files and replaces them on the customer's order page. A delivered video is
withdrawn and the order returns to the video queue, because the video shows the old details.
The page shows how many of the plan's free corrections have been used; going over is the team's call.

## Deploying (Vercel)

- Set every variable from `.env.example` except `CHROME_EXECUTABLE_PATH` (the bundled serverless Chromium is used).
- Choose the Mumbai region (`bom1`) so the app sits next to the database.
- `NEXT_PUBLIC_APP_URL` must be the public URL: the renderer and Cashfree both call back to it.

## Before going live

- Replace the placeholders in `src/app/(site)/legal/[slug]/page.tsx` and have the policies reviewed.
- Switch `CASHFREE_ENV` and `NEXT_PUBLIC_CASHFREE_MODE` to `production`.
- Set a strong `ADMIN_PASSWORD` and `RENDER_SECRET`.
- Run one real ₹499 order end to end, including the webhook and a download on a phone.
