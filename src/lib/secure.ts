import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

/** Constant-time comparison for secrets and access tokens. */
export function secretsMatch(given: string | null | undefined, expected: string): boolean {
  if (!given) return false;
  const a = createHash('sha256').update(given).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}

export const newToken = (bytes = 24) => randomBytes(bytes).toString('hex');
