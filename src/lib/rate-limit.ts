import type { NextRequest } from 'next/server';
import { db } from './db';

/**
 * Count one request against a limit (see supabase/migrations/0002_rate_limits.sql).
 * @returns false when the caller has gone over `limit` requests in the current window.
 *
 * Fails open: if the counter cannot be reached, the request is allowed and the problem
 * is logged. A limiter outage must never stop a customer from paying.
 */
export async function withinRateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  try {
    const { data, error } = await db().rpc('hit_rate_limit', { p_key: key, p_limit: limit, p_window_seconds: windowSeconds });
    if (error) throw new Error(error.message);
    return data !== false;
  } catch (err) {
    console.error(`[rate-limit] check failed for "${key}", allowing the request`, err);
    return true;
  }
}

/**
 * Caller's IP as reported by the hosting platform's proxy.
 * Limits keyed on it are deliberately generous: Indian mobile networks put
 * many real customers behind one shared address.
 */
export function clientIp(req: NextRequest): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
}

export const HOUR = 3600;
export const TOO_MANY = 'Too many attempts. Please wait a few minutes and try again, or message us on WhatsApp.';
