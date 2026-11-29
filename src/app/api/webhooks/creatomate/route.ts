import { NextResponse, type NextRequest } from 'next/server';
import { isUuid } from '@/lib/db';
import { env } from '@/lib/env';
import { attachVideo, handVideoToTeam } from '@/lib/orders';
import { secretsMatch } from '@/lib/secure';

export const runtime = 'nodejs';

/** Creatomate calls this when an automatic video render finishes. `metadata` carries our order id. */
export async function POST(req: NextRequest) {
  const secret = env.creatomateWebhookSecret();
  if (!secret || !secretsMatch(req.nextUrl.searchParams.get('secret'), secret)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  const body = (await req.json().catch(() => null)) as { status?: string; url?: string; metadata?: string } | null;
  if (!body?.metadata || !isUuid(body.metadata)) return NextResponse.json({ ok: true, ignored: true });

  if (body.status === 'succeeded' && body.url && /^https:\/\//.test(body.url)) {
    await attachVideo(body.metadata, body.url);
  } else {
    // A failed render goes to the team's manual queue on /admin.
    console.error(`[webhook/creatomate] render for order ${body.metadata} ended with status ${body.status}`);
    await handVideoToTeam(body.metadata, `Creatomate render ended with status ${body.status ?? 'unknown'}`);
  }
  return NextResponse.json({ ok: true });
}
