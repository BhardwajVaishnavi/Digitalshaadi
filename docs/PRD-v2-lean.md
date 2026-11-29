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
| 1,500 templates | 14 designs ship now; the target is 40–50 real designs | Sales show which styles sell |
| Automatic video for every order | Videos go to a manual queue; Creatomate hook is ready | Video orders exceed what an editor can turn around |
| User accounts / OTP login | A secret order link is enough | Repeat purchases matter |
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

## 6. Not built yet

- The remaining 26–36 designs, and the matching video templates.
- GST invoices.
- Automated abandoned-checkout messages (the call list exists in `/admin`).
- Rate limiting on the order and lead endpoints.
- Self-serve corrections (handled over WhatsApp for now).

## 7. Things only the business can do

- Cashfree account activation (KYC, live policy pages with the registered business name and address).
- Print vendor and production partners, with prices and turnaround times.
- A designer for new templates; licensed, royalty-free music for videos.
- Meta Business verification and pixel setup before ads run.
- A legal review of the policy pages in `/legal/*`, which are starting drafts.
