import { NextResponse, type NextRequest } from 'next/server';
import { env } from '@/lib/env';
import { removeExpiredFiles } from '@/lib/orders';
import { secretsMatch } from '@/lib/secure';

export const runtime = 'nodejs';
export const maxDuration = 60;

/**
 * Daily housekeeping, called by the hosting platform's scheduler (see vercel.json):
 * removes the files of orders older than 60 days and clears expired logins.
 * Accepts the scheduler's bearer token (CRON_SECRET) or the app's own render secret.
 */
export async function GET(req: NextRequest) {
  const bearer = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? null;
  const cron = env.cronSecret();
  const allowed = (cron && secretsMatch(bearer, cron)) || secretsMatch(req.headers.get('x-render-secret'), env.renderSecret());
  if (!allowed) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const result = await removeExpiredFiles();
  return NextResponse.json({ ok: true, ...result });
}
