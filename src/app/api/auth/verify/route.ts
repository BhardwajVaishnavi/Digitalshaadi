import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { normalizeEmail, SESSION_COOKIE, verifyLoginCode } from '@/lib/auth';
import { HOUR, TOO_MANY, withinRateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

const bodySchema = z.object({ email: z.string().trim().email().max(120), code: z.string().trim().max(12) });

/** Step 2 of login: check the code and start a session. */
export async function POST(req: NextRequest) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Enter the 6-digit code from your email.' }, { status: 400 });
  const email = normalizeEmail(parsed.data.email);
  if (!(await withinRateLimit(`verify:email:${email}`, 20, HOUR))) return NextResponse.json({ error: TOO_MANY }, { status: 429 });

  try {
    const result = await verifyLoginCode(email, parsed.data.code.replace(/\s/g, ''));
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: 401 });
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, result.token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: req.nextUrl.protocol === 'https:',
      path: '/',
      expires: result.expires,
    });
    return res;
  } catch (err) {
    console.error('[auth] verify failed', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
