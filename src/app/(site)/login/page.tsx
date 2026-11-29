import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/LoginForm';
import { getAccount } from '@/lib/auth';
import { RETENTION_DAYS } from '@/lib/pricing';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Log in', robots: { index: false, follow: false } };

/** Only same-site paths are accepted as the place to go after login. */
const safeNext = (next: string | undefined) => (next && /^\/(account|order\/[0-9a-f-]{36}(\/edit)?)$/.test(next) ? next : '/account');

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  if (await getAccount()) redirect(next);
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-serif text-3xl font-semibold text-brand">Your invitations</h1>
      <p className="mt-2 text-sm text-stone-600">
        Log in with your email to see everything you have made, download it again, or make a correction. No password needed. Files are kept for {RETENTION_DAYS} days after payment.
      </p>
      <div className="panel mt-6">
        <LoginForm next={next} />
      </div>
    </div>
  );
}
