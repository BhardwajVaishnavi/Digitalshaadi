#!/usr/bin/env bash
# End-to-end test of the paid path, without real Supabase or Cashfree accounts.
#
#   tests/e2e/run.sh manual   # videos made by hand (the default mode)
#   tests/e2e/run.sh auto     # automatic video switched on
#
# Needs (see README.md in this folder):
#   E2E_DATABASE_URL        an empty local Postgres database this script may fill and wipe
#   CHROME_EXECUTABLE_PATH  a Chrome or Chromium binary
#   ffmpeg and ffprobe on the PATH (auto mode), and the "playwright" package installed globally
set -euo pipefail

MODE="${1:-manual}"
if [[ "$MODE" != "manual" && "$MODE" != "auto" ]]; then
  echo "usage: tests/e2e/run.sh manual|auto" >&2
  exit 1
fi
: "${E2E_DATABASE_URL:?Set E2E_DATABASE_URL to a throwaway local Postgres database}"
: "${CHROME_EXECUTABLE_PATH:?Set CHROME_EXECUTABLE_PATH to a Chrome or Chromium binary}"

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

APP_PORT="${E2E_APP_PORT:-3210}"
export E2E_STAND_IN_PORT="${E2E_STAND_IN_PORT:-54331}"
export E2E_TMP
E2E_TMP="$(mktemp -d)"
echo "Working files and logs: $E2E_TMP"

# Everything the app reads. Values set here win over .env.local, and the outside services
# a developer may have configured there (alerts, Meta, Creatomate) are switched off so a
# test run can never send real alerts or conversion events.
export NEXT_PUBLIC_APP_URL="http://localhost:$APP_PORT"
export SUPABASE_URL="http://localhost:$E2E_STAND_IN_PORT"
export SUPABASE_SERVICE_ROLE_KEY="e2e-key"
export CASHFREE_APP_ID="e2e_app"
export CASHFREE_SECRET_KEY="e2e_cashfree_secret"
export CASHFREE_API_BASE="http://localhost:$E2E_STAND_IN_PORT/pg"
export CASHFREE_ENV="sandbox"
export NEXT_PUBLIC_CASHFREE_MODE="sandbox"
export RENDER_SECRET="e2e-render-secret"
export AUTH_SECRET="e2e-auth-secret"
export CRON_SECRET="e2e-cron-secret"
export RESEND_API_KEY="e2e-email-key"
export EMAIL_API_BASE="http://localhost:$E2E_STAND_IN_PORT"
export EMAIL_FROM="Test <test@example.com>"
export CHECKOUT_REMINDERS="1"
# A made-up but well-formed registration, so tax invoices are tested (seller in Maharashtra).
export BUSINESS_NAME="Test Studio LLP"
export BUSINESS_ADDRESS="12 Linking Road, Mumbai 400050"
export GSTIN="27AAAPL1234C1ZV"
export GST_SAC_DIGITAL="000000"
export GST_HSN_PRINT="1111"
export INVOICE_PREFIX="TST"
export ADMIN_USER="admin"
export ADMIN_PASSWORD="e2e-admin"
export NEXT_PUBLIC_WHATSAPP_NUMBER="919999999999"
export NOTIFY_WEBHOOK_URL=""
export NEXT_PUBLIC_META_PIXEL_ID=""
export META_CAPI_ACCESS_TOKEN=""
export NEXT_PUBLIC_GA_ID=""
export CREATOMATE_API_KEY=""
export CREATOMATE_WEBHOOK_SECRET=""
export FFMPEG_PATH="${FFMPEG_PATH:-$(command -v ffmpeg || true)}"
if [[ "$MODE" == "auto" ]]; then
  export NEXT_PUBLIC_AUTO_VIDEO="1"
  export VIDEO_MUSIC_URL="http://localhost:$E2E_STAND_IN_PORT/storage/v1/object/public/music/tone.mp3"
  mkdir -p "$E2E_TMP/files/music"
  ffmpeg -y -loglevel error -f lavfi -i "sine=frequency=440:duration=6" -c:a libmp3lame -b:a 96k "$E2E_TMP/files/music/tone.mp3"
else
  export NEXT_PUBLIC_AUTO_VIDEO=""
  export VIDEO_MUSIC_URL=""
fi
# The specs drive a browser with Playwright, expected as a global install.
export NODE_PATH="$(npm root -g)${NODE_PATH:+:$NODE_PATH}"

# A server left over from an earlier run would answer instead of the fresh build.
for port in "$APP_PORT" "$E2E_STAND_IN_PORT"; do
  if curl -s -o /dev/null --max-time 2 "http://localhost:$port/"; then
    echo "Port $port is already in use. Stop whatever is listening there and run again." >&2
    exit 1
  fi
done

echo "Preparing database…"
PSQL=(psql "$E2E_DATABASE_URL" -v ON_ERROR_STOP=1 -q)
"${PSQL[@]}" -f tests/e2e/prepare.sql > /dev/null
for migration in supabase/migrations/*.sql; do
  "${PSQL[@]}" -f "$migration" > /dev/null 2>&1
done
"${PSQL[@]}" -c "truncate leads, order_versions, invoices, invoice_counters, orders, projects, sessions, login_codes, accounts, rate_limits cascade"

PIDS=()
stop_all() {
  for pid in "${PIDS[@]}"; do kill "$pid" 2> /dev/null || true; done
  # Wait for them to exit, so a run started straight after finds the ports and .next free.
  for pid in "${PIDS[@]}"; do wait "$pid" 2> /dev/null || true; done
}
trap stop_all EXIT

node tests/e2e/stand-in.mjs > "$E2E_TMP/stand-in.log" 2>&1 &
PIDS+=("$!")

echo "Building the app ($MODE video mode)…"
# Run Next directly with node (not through npx) so the process we stop afterwards is the server itself.
NEXT_BIN="node_modules/next/dist/bin/next"
node "$NEXT_BIN" build > "$E2E_TMP/build.log" 2>&1 || { tail -30 "$E2E_TMP/build.log"; exit 1; }
node "$NEXT_BIN" start -p "$APP_PORT" > "$E2E_TMP/server.log" 2>&1 &
PIDS+=("$!")

READY=""
for _ in $(seq 1 60); do
  if curl -s -o /dev/null "$NEXT_PUBLIC_APP_URL/"; then READY=1; break; fi
  sleep 1
done
if [[ -z "$READY" ]]; then
  echo "The app did not start:" >&2
  tail -20 "$E2E_TMP/server.log" >&2
  exit 1
fi

echo "Running $MODE checks…"
node "tests/e2e/$MODE.cjs"
