import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { db, type AccountRow } from './db';
import { loginCodeEmail, sendEmail } from './email';
import { env } from './env';
import { RETENTION_DAYS } from './pricing';

/**
 * Customer login with a one-time code sent by email. No passwords.
 *
 *   request: a 6-digit code is emailed; only a keyed hash of it is stored
 *   verify:  the newest unused code for that email is checked (5 tries, 10 minutes),
 *            then a session cookie is set
 *
 * An account is just a verified email address; it sees every order placed with that email.
 */

export const SESSION_COOKIE = 'dsc_session';
export const CODE_MINUTES = 10;
const MAX_CODE_ATTEMPTS = 5;
const SESSION_DAYS = RETENTION_DAYS;

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

const hashCode = (email: string, code: string) => createHmac('sha256', env.authSecret()).update(`login-code:${email}:${code}`).digest('hex');
const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

function sameHash(a: string, b: string): boolean {
  const x = Buffer.from(a, 'hex');
  const y = Buffer.from(b, 'hex');
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Create a login code for this email and send it. @returns false when the email could not be sent. */
export async function requestLoginCode(rawEmail: string): Promise<boolean> {
  const email = normalizeEmail(rawEmail);
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  const { error } = await db()
    .from('login_codes')
    .insert({ email, code_hash: hashCode(email, code), expires_at: new Date(Date.now() + CODE_MINUTES * 60_000).toISOString() });
  if (error) throw new Error(`requestLoginCode: ${error.message}`);
  return sendEmail({ to: email, ...loginCodeEmail(code, CODE_MINUTES) });
}

export async function findOrCreateAccount(rawEmail: string): Promise<AccountRow> {
  const email = normalizeEmail(rawEmail);
  const find = async () => {
    const { data, error } = await db().from('accounts').select('*').eq('email', email).maybeSingle();
    if (error) throw new Error(`findAccount: ${error.message}`);
    return data as AccountRow | null;
  };
  const existing = await find();
  if (existing) return existing;
  const { data, error } = await db().from('accounts').insert({ email }).select('*').maybeSingle();
  if (data) return data as AccountRow;
  // Two requests created it at the same moment: the other one won, so read theirs.
  const raced = await find();
  if (raced) return raced;
  throw new Error(`createAccount: ${error?.message ?? 'unknown error'}`);
}

export type VerifyResult = { ok: true; token: string; expires: Date } | { ok: false; error: string };

/** Check a login code. On success the caller sets the returned token as the session cookie. */
export async function verifyLoginCode(rawEmail: string, code: string): Promise<VerifyResult> {
  const email = normalizeEmail(rawEmail);
  const wrong: VerifyResult = { ok: false, error: 'That code is not right or has expired. Check the latest email, or ask for a new code.' };

  const { data, error } = await db()
    .from('login_codes')
    .select('*')
    .eq('email', email)
    .is('consumed_at', null)
    .order('created_at', { ascending: false })
    .limit(1);
  if (error) throw new Error(`verifyLoginCode: ${error.message}`);
  const row = (data ?? [])[0] as { id: string; code_hash: string; expires_at: string; attempts: number } | undefined;
  if (!row || new Date(row.expires_at).getTime() < Date.now()) return wrong;
  if (row.attempts >= MAX_CODE_ATTEMPTS) return { ok: false, error: 'Too many wrong tries. Please ask for a new code.' };

  if (!/^\d{6}$/.test(code) || !sameHash(row.code_hash, hashCode(email, code))) {
    await db().from('login_codes').update({ attempts: row.attempts + 1 }).eq('id', row.id);
    return wrong;
  }

  // Use the code up. Only one request can win this, so a code cannot open two sessions.
  const { data: used, error: useError } = await db()
    .from('login_codes')
    .update({ consumed_at: new Date().toISOString() })
    .eq('id', row.id)
    .is('consumed_at', null)
    .select('id')
    .maybeSingle();
  if (useError) throw new Error(`verifyLoginCode consume: ${useError.message}`);
  if (!used) return wrong;

  const account = await findOrCreateAccount(email);
  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  const { error: sessionError } = await db().from('sessions').insert({ account_id: account.id, token_hash: hashToken(token), expires_at: expires.toISOString() });
  if (sessionError) throw new Error(`createSession: ${sessionError.message}`);
  await db().from('accounts').update({ last_login_at: new Date().toISOString() }).eq('id', account.id);
  return { ok: true, token, expires };
}

/** The logged-in account for this request, or null. */
export async function getAccount(): Promise<AccountRow | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const { data, error } = await db().from('sessions').select('account_id, expires_at').eq('token_hash', hashToken(token)).maybeSingle();
  if (error) throw new Error(`getAccount: ${error.message}`);
  const session = data as { account_id: string; expires_at: string } | null;
  if (!session || new Date(session.expires_at).getTime() < Date.now()) return null;
  const { data: account, error: accountError } = await db().from('accounts').select('*').eq('id', session.account_id).maybeSingle();
  if (accountError) throw new Error(`getAccount: ${accountError.message}`);
  return (account as AccountRow | null) ?? null;
}

export async function endSession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db().from('sessions').delete().eq('token_hash', hashToken(token));
  jar.delete(SESSION_COOKIE);
}
