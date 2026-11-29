import { NextResponse, type NextRequest } from 'next/server';
import { isUuid } from '@/lib/db';
import { isVideoCaller, renderOrderVideo } from '@/lib/orders';

export const runtime = 'nodejs';
/** A six-function video for both families is the long case; give it room. */
export const maxDuration = 300;

/**
 * Internal: render one order's video. Called by the app itself (never by a browser)
 * with the render secret. Runs as its own function so a long encode cannot hold up
 * the payment webhook or the order page.
 */
export async function POST(req: NextRequest) {
  if (!isVideoCaller(req.headers.get('x-render-secret'))) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { orderId?: unknown } | null;
  if (typeof body?.orderId !== 'string' || !isUuid(body.orderId)) return NextResponse.json({ error: 'bad request' }, { status: 400 });
  await renderOrderVideo(body.orderId);
  return NextResponse.json({ ok: true });
}
