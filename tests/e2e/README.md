# End-to-end tests

These run the whole paid path in a real browser against the real app: create an order, pay,
receive the webhook, render the files, download them, use the upsells, the admin page,
corrections, rate limits and the scorecard. No Supabase or Cashfree account is needed.

```bash
export E2E_DATABASE_URL=postgres://postgres@localhost:5432/dsc_e2e   # a throwaway database
export CHROME_EXECUTABLE_PATH=/path/to/chrome

tests/e2e/run.sh manual   # videos made by hand (default mode), about 2 minutes
tests/e2e/run.sh auto     # automatic video on, about 2 minutes
```

Run both before and after any change to payments, fulfilment, the order page or the admin pages.

## What is real and what is a stand-in

| Piece | In the test |
|---|---|
| The app, its pages and API routes | Real (a production build) |
| Database | Real Postgres, with the real migrations applied |
| Image, PDF and video rendering | Real (Chromium and ffmpeg) |
| Supabase's REST API and file storage | `stand-in.mjs`: a small imitation covering only the calls the app makes |
| Cashfree | `stand-in.mjs`: create order, fetch order, and a test-only "mark as paid" |
| Email (Resend) | `stand-in.mjs`: accepts messages and keeps them, so the checks can read login codes |

Because Supabase and Cashfree are imitated, these tests prove the app's own logic, not that the
real services behave identically. One sandbox order on real accounts covers that gap.

## Requirements

- A local Postgres database the script may fill and wipe. It applies `supabase/migrations/*.sql` itself.
- Chrome or Chromium, `psql`, and for `auto` mode `ffmpeg` and `ffprobe`.
- The `playwright` package installed globally (`npm i -g playwright`); the specs use it to drive the browser.

The script sets every environment variable the app needs and blanks out alert, Meta, Google and
Creatomate settings, so a run never sends real alerts or conversion events even if `.env.local`
has them. It rebuilds the app, so stop any dev server using `.next` first. Logs land in the temp
folder it prints.

## A note on rare page errors

The suites fail on any browser error, including ones React recovers from by itself. One such
error was real: on repeat visits, the order page occasionally activated before its content had
fully arrived (about 1 load in 20 under CPU load, never on a first visit). The loading placeholder
in `src/app/(site)/order/[id]/loading.tsx` fixed it by letting the content arrive as its own
section. If "no browser errors on any page" ever fails intermittently again, load the named page
a few hundred times on a production build before assuming the test is at fault.

To diagnose one, set `E2E_DUMP_DIR` to an empty folder before running `manual`: whenever a
browser error happens, the server's HTML and the page as the browser ended up with it are saved
there for comparison.

Status as of the illustrated-sets change: the order page still very occasionally reports React's
hydration error #418 on a full load while the server is busy (3 of 10 runs in one session, then
0 of the next 6). Comparing the captured pages showed identical content after React's automatic
recovery, so customers see at most a brief re-render; the cause is a timing race in how the page
streams in, not wrong content. The check stays strict so a real mismatch is never hidden.

## Files

- `run.sh`: prepares the database, starts the stand-in and the app, runs one spec.
- `manual.cjs`, `auto.cjs`: the checks for each video mode.
- `stand-in.mjs`: the imitation services. If the app starts using a new kind of database query,
  teach it here.
- `prepare.sql`: the few Supabase-specific objects the migrations expect.
