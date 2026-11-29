import { NextResponse, type NextRequest } from 'next/server';
import { orderCookieName } from '@/lib/order-cookie';

/**
 * Two jobs, by path:
 *   /admin/…   HTTP basic auth. With no ADMIN_PASSWORD set, the admin area stays closed.
 *   /order/…   Moves the secret key out of the address bar (see keepOrderKeyPrivate).
 */
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/order/')) return keepOrderKeyPrivate(req);
  return requireAdmin(req);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const KEY = /^[0-9a-f]{32,128}$/;

/**
 * A customer's private link is /order/<id>?k=<secret>. Tracking scripts (Meta, Google) report the
 * full page address, so leaving the secret in the address would hand it to them on every visit.
 * On arrival we store the key in an HttpOnly cookie and redirect to the clean /order/<id>.
 * The original link keeps working on any device: opening it simply sets the cookie again.
 * The page itself decides whether the key is right; this only moves it.
 */
function keepOrderKeyPrivate(req: NextRequest) {
  const url = req.nextUrl.clone();
  const key = url.searchParams.get('k');
  const orderId = url.pathname.split('/')[2] ?? '';
  if (!key || !KEY.test(key) || !UUID.test(orderId)) return NextResponse.next();

  url.searchParams.delete('k');
  const res = NextResponse.redirect(url);
  res.cookies.set(orderCookieName(orderId), key, {
    httpOnly: true,
    sameSite: 'lax',
    secure: url.protocol === 'https:',
    path: `/order/${orderId}`,
    maxAge: 60 * 60 * 24 * 400,
  });
  return res;
}

function requireAdmin(req: NextRequest) {
  const user = process.env.ADMIN_USER || 'admin';
  const password = process.env.ADMIN_PASSWORD;
  const header = req.headers.get('authorization') ?? '';

  if (password && header.startsWith('Basic ')) {
    let decoded = '';
    try {
      decoded = atob(header.slice(6));
    } catch {
      decoded = '';
    }
    const sep = decoded.indexOf(':');
    if (sep > 0 && safeEqual(decoded.slice(0, sep), user) && safeEqual(decoded.slice(sep + 1), password)) {
      return NextResponse.next();
    }
  }
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Digital Shaadi Cards admin"' },
  });
}

/** Constant-time string comparison (no early exit on the first differing character). */
function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export const config = { matcher: ['/admin/:path*', '/order/:path*'] };
