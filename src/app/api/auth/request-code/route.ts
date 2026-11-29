import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { normalizeEmail, requestLoginCode } from '@/lib/auth';
import { clientIp, HOUR, TOO_MANY, withinRateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

const bodySchema = z.object({ email: z.string().trim().email().max(120) });

/** Step 1 of login: email a one-time code. */
export async function POST(req: NextRequest) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  const email = normalizeEmail(parsed.data.email);

  // Limits protect inboxes from being flooded and stop code-guessing by asking for endless new codes.
  if (!(await withinRateLimit(`login:ip:${clientIp(req)}`, 30, HOUR)) || !(await withinRateLimit(`login:email:${email}`, 6, HOUR))) {
    return NextResponse.json({ error: TOO_MANY }, { status: 429 });
  }
  try {
    const sent = await requestLoginCode(email);
    if (!sent) return NextResponse.json({ error: 'We could not send the email just now. Please try again in a minute.' }, { status: 503 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[auth] request-code failed', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
