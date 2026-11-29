# digitalshaadicards.com — Lean PRD (v2)

**Status:** experiment for the current wedding season (about 5–6 months).
**Goal:** prove that a low-priced digital invite (₹499–₹1,499) can profitably feed two upsells: printed cards / gift boxes and photography / film production.

## 1. What we are testing

| Question | How we will know |
|---|---|
| Will families pay ₹499–₹999 for a self-serve invite bundle? | Checkout → paid rate, cost per purchase from ads |
| Do buyers take a print or production upsell? | Sample-kit purchases and upsell leads per 100 buyers |
| Do those leads close? | Lead status in `/admin` (WON / LOST) and revenue per buyer |

The digital sale only has to cover ad spend. The upsells are the business.

## 2. The product

1. **Browse** designs without logging in.
2. **Fill once:** couple, hosts, and every function (date, time, venue, Google Maps link).
3. **Preview** every function in any design, watermarked, in the browser. Switching designs never asks for the details again.
4. **Pay** through Cashfree (UPI, cards, net banking).
5. **Download** from a private order page: an HD image per function and one PDF with tappable Maps links. Video invites follow within 24 hours on video designs.
6. **Upsells** on the same page: print sample kit (paid), print / gift box quote, production availability check.

### Pricing

| Plan | Price | Functions | Includes |
|---|---|---|---|
| Single Function | ₹499 | 1 | Image + PDF |
| Complete Wedding Bundle | ₹999 | up to 6 | Image + PDF + video (video designs) |
| Premium Bundle | ₹1,499 | up to 12 | Same, with priority delivery |

Add-ons at checkout: second set for the other family (₹249), express video (₹149), extra corrections (₹149).
Print sample kit: ₹999, adjusted against a bulk print order.

All prices live in `src/lib/pricing.ts`.

## 3. Deliberate cuts (versus PRD v1)

| Cut | Why | Revisit when |
|---|---|---|
| 1,500 templates | 14 starter designs ship now; 40–50 real designs arrive as template packs | Sales show which styles sell |
| Motion-designed video for every order | A simple automatic reveal video is built (off by default); richer videos stay manual or via Creatomate | Customers ask for more than the reveal style |
| Phone (SMS or WhatsApp) login | Accounts use an emailed code, which needs no approvals | An SMS or WhatsApp provider is set up |
| WhatsApp Business API drips | Sales follows up by hand from `/admin` | Lead volume is too high for manual follow-up |
| AI background removal, caricatures, custom song sync | Manual, slow, hard to promise | Sold as a separate manual add-on later |
| RSVP site, CRM, queue infrastructure | Not needed to answer the three questions above | After the experiment succeeds |

## 4. Rules that keep costs near zero

- **Nothing is rendered before payment.** Previews are drawn in the visitor's browser.
- **One template, every output.** The same React component draws the thumbnail, the preview, the PNG and the PDF.
- **Humans close high-ticket sales.** Software captures and scores the lead; the team calls.

## 5. Upsell logic

- Print offers show when the wedding is at least 12 days away.
- Production offers show when it is at least 45 days away; closer weddings see last-minute add-ons (reels, same-day edit, drone).
- Lead score (0–100): Premium buyer +30, four or more functions +25, big-wedding city +20, wedding 45–180 days away +25. A score of 50+ is flagged hot in alerts and `/admin`.

## 6. Roadmap

Done since the first build:

- **Template packs:** artwork designs are imported with one command (`docs/template-packs.md`).
- **Corrections tool:** the team edits a paid order's details and re-renders its files.
- **Ad landing pages** for each community and style, with link previews for WhatsApp and Facebook.
- **Rate limiting** on the order and lead endpoints.
- **Full local test of the paid path** against stand-ins for the database, file storage and Cashfree.
- **Experiment scorecard** at `/admin/scorecard`: revenue per buyer, upsell rates per 100 buyers, and results by campaign, landing page and design. The team records what each won lead sold for.
- **Google Analytics** funnel events alongside the Meta pixel.
- **End-to-end tests in the repo** (`tests/e2e`), runnable with one command, plus CI for typecheck, unit tests and build.
- **Invoices:** a GST tax invoice (or a receipt, until registered) for every payment, as a PDF for the customer and a CSV register for the accountant. Policy pages take the business name and address from settings.
- **Illustrated sets:** a design can have its own painted scene per function, with poster or formal layouts, five lettering styles and readability backdrops; plus a per-function dress code.
- **Accounts and history:** login by emailed code, a "My invitations" page, self-service corrections within the plan's allowance, earlier versions kept, and files removed automatically after 60 days.
- **Email follow-ups:** video ready, a warning a week before files are removed, and an optional one-time reminder for unfinished checkouts. Admin search by mobile, email or name.
- **Order access and sharing:** the private link's secret is kept out of the address bar (and so away from tracking scripts), with one-tap ways to save the link and to share files into WhatsApp from a phone.
- **Automatic video** (off by default): every design gets a reveal-style video within minutes, with optional music. Manual video stays as the fallback.

Next, in order:

1. **End-to-end test on real accounts** (needs Supabase and Cashfree sandbox keys). The local test covers the app's own logic; this confirms the real services behave the same way.
2. **Switch automatic video on** after a test order on the real hosting, and add a licensed music track.
3. **Animated backgrounds:** move video loops from template packs to file storage and use them behind the text in the final video (today the video background is still).
4. **WhatsApp messages** for delivery and reminders, alongside the emails that exist now (needs Meta Business verification and a WhatsApp API provider).

## 7. Things only the business can do

- Cashfree account activation (KYC, live policy pages with the registered business name and address).
- Print vendor and production partners, with prices and turnaround times.
- A designer for new templates; licensed, royalty-free music for videos.
- Meta Business verification and pixel setup before ads run.
- A legal review of the policy pages in `/legal/*`, which are starting drafts.
