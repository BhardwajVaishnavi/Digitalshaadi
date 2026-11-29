'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

/** Two-step login: enter email, then the 6-digit code that was emailed. */
export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resent, setResent] = useState(false);

  const call = async (path: string, body: Record<string, string>): Promise<boolean> => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      if (res.ok) return true;
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      setError(json.error || 'Something went wrong. Please try again.');
      return false;
    } catch {
      setError('Could not reach the server. Please check your connection and try again.');
      return false;
    } finally {
      setBusy(false);
    }
  };

  const sendCode = async (e?: FormEvent) => {
    e?.preventDefault();
    if (await call('/api/auth/request-code', { email })) {
      setResent(step === 'code');
      setStep('code');
    }
  };
  const verify = async (e: FormEvent) => {
    e.preventDefault();
    if (await call('/api/auth/verify', { email, code })) {
      router.replace(next);
      router.refresh();
    }
  };

  if (step === 'email') {
    return (
      <form onSubmit={sendCode} className="space-y-4">
        <div>
          <label className="label" htmlFor="login-email">Email you used at checkout</label>
          <input id="login-email" className="input" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        {error && <p role="alert" className="field-error">{error}</p>}
        <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Sending…' : 'Email me a login code'}</button>
      </form>
    );
  }
  return (
    <form onSubmit={verify} className="space-y-4">
      <p className="text-sm text-stone-600">
        We sent a 6-digit code to <span className="font-medium text-ink">{email}</span>. It can take a minute to arrive; check spam too.
      </p>
      <div>
        <label className="label" htmlFor="login-code">Login code</label>
        <input id="login-code" className="input text-center !text-2xl tracking-[0.4em]" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]*" maxLength={7} required autoFocus value={code} onChange={(e) => setCode(e.target.value)} placeholder="••••••" />
      </div>
      {error && <p role="alert" className="field-error">{error}</p>}
      {resent && !error && <p className="text-xs text-green-700">A new code is on its way.</p>}
      <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Checking…' : 'Log in'}</button>
      <div className="flex justify-between text-sm">
        <button type="button" className="text-brand underline" onClick={() => { setStep('email'); setCode(''); setError(null); }}>Use a different email</button>
        <button type="button" className="text-brand underline disabled:opacity-50" disabled={busy} onClick={() => sendCode()}>Send a new code</button>
      </div>
    </form>
  );
}

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="text-sm text-stone-600 underline hover:text-brand"
      onClick={async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.replace('/');
        router.refresh();
      }}
    >
      Log out
    </button>
  );
}
