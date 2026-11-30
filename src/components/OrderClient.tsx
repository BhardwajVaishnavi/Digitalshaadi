'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { pixel } from '@/lib/client-tracking';
import { STATE_NAMES } from '@/lib/business';
import { openCashfreeCheckout } from '@/lib/pay-client';

/**
 * Keep the order page current while files are being prepared.
 *
 * Every few seconds, ask the server for the order's progress. When it no longer matches the
 * progress this page was drawn from, re-fetch the page in place (router.refresh). That normally
 * swaps this component out with the new page. If the page is still the old one a few checks
 * later (an in-place refresh can occasionally be dropped), reload it fully, so a customer is
 * never left looking at "Preparing" after their files are ready.
 */
export function AutoRefresh({ orderId, progress, everyMs = 4000 }: { orderId: string; progress: string; everyMs?: number }) {
  const router = useRouter();
  useEffect(() => {
    let behind = 0;
    let busy = false;
    const timer = setInterval(async () => {
      if (busy) return;
      busy = true;
      try {
        const res = await fetch(`/order/${orderId}/status`, { cache: 'no-store' });
        if (!res.ok) return;
        const { progress: now } = (await res.json()) as { progress?: string };
        if (!now || now === progress) {
          behind = 0;
          return;
        }
        behind += 1;
        if (behind >= 3) window.location.reload();
        else router.refresh();
      } catch {
        /* offline for a moment: try again on the next tick */
      } finally {
        busy = false;
      }
    }, everyMs);
    return () => clearInterval(timer);
  }, [router, orderId, progress, everyMs]);
  return null;
}

/** Fire the browser Purchase event once per order; the server sends the same event id via CAPI. */
export function PurchasePixel({ orderId, eventId, value, product }: { orderId: string; eventId: string; value: number; product: string }) {
  useEffect(() => {
    const key = `dsc_purchase_${orderId}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, '1');
    } catch {
      /* if storage is blocked we may double-fire; Meta de-duplicates on eventId */
    }
    pixel('Purchase', { currency: 'INR', value, content_ids: [product], content_type: 'product' }, eventId);
  }, [orderId, eventId, value, product]);
  return null;
}

export function RetryPayment({ paymentSessionId, label }: { paymentSessionId: string; label: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <div>
      <button
        type="button"
        className="btn-primary"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError(null);
          try {
            setError(await openCashfreeCheckout(paymentSessionId));
          } catch {
            setError('Could not open the payment page. Please try again.');
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? 'Opening secure payment…' : label}
      </button>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

type Field = { name: string; label: string; type?: 'text' | 'select' | 'textarea'; options?: string[]; placeholder?: string; required?: boolean };

/** Small upsell enquiry form. Posts to /api/leads and shows a confirmation in place. */
export function LeadForm({
  orderId,
  token,
  kind,
  fields,
  cta,
  doneMessage,
  hidden = {},
}: {
  orderId: string;
  token: string;
  kind: 'PRINT_CARDS' | 'GIFT_BOX' | 'PRODUCTION' | 'ADDON';
  fields: Field[];
  cta: string;
  doneMessage: string;
  hidden?: Record<string, string>;
}) {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const details: Record<string, string> = { ...hidden };
    for (const f of fields) {
      const v = String(form.get(f.name) ?? '').trim();
      if (v) details[f.label] = v;
    }
    setState('busy');
    setError(null);
    const eventId = `lead_${orderId}_${kind}`;
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ orderId, token, kind, details, eventId }),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        setError(json.error || 'Something went wrong. Please try again.');
        setState('idle');
        return;
      }
      pixel('Lead', { lead_type: kind }, eventId);
      setState('done');
    } catch {
      setError('Could not reach the server. Please try again.');
      setState('idle');
    }
  };

  if (state === 'done') {
    return <p className="rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-800">✓ {doneMessage}</p>;
  }
  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
            <label className="label" htmlFor={`${kind}-${f.name}`}>{f.label}</label>
            {f.type === 'select' ? (
              <select id={`${kind}-${f.name}`} name={f.name} className="input" required={f.required} defaultValue="">
                <option value="" disabled>Select…</option>
                {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea id={`${kind}-${f.name}`} name={f.name} className="input" rows={2} maxLength={400} placeholder={f.placeholder} required={f.required} />
            ) : (
              <input id={`${kind}-${f.name}`} name={f.name} className="input" maxLength={120} placeholder={f.placeholder} required={f.required} />
            )}
          </div>
        ))}
      </div>
      {error && <p className="field-error">{error}</p>}
      <button type="submit" className="btn-primary" disabled={state === 'busy'}>
        {state === 'busy' ? 'Sending…' : cta}
      </button>
    </form>
  );
}

/** Print sample kit: collect the delivery address, then go straight to payment. */
export function SampleKitForm({ orderId, token, priceLabel }: { orderId: string; token: string; priceLabel: string }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (k: string) => String(form.get(k) ?? '').trim();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/orders/sample-kit', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          orderId,
          token,
          address: { line1: get('line1'), line2: get('line2') || undefined, city: get('city'), state: get('state'), pincode: get('pincode') },
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; paymentSessionId?: string };
      if (!res.ok || !json.paymentSessionId) {
        setError(json.error || 'Something went wrong. Please try again.');
        return;
      }
      pixel('InitiateCheckout', { content_ids: ['PRINT_SAMPLE_KIT'] });
      setError(await openCashfreeCheckout(json.paymentSessionId));
    } catch {
      setError('Could not reach the server. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <button type="button" className="btn-gold" onClick={() => setOpen(true)}>
        Get my sample kit · {priceLabel}
      </button>
    );
  }
  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label" htmlFor="sk-line1">Address</label>
          <input id="sk-line1" name="line1" className="input" required minLength={5} maxLength={160} autoComplete="address-line1" placeholder="House no., street, area" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="sk-line2">Landmark (optional)</label>
          <input id="sk-line2" name="line2" className="input" maxLength={160} autoComplete="address-line2" />
        </div>
        <div>
          <label className="label" htmlFor="sk-city">City</label>
          <input id="sk-city" name="city" className="input" required maxLength={60} autoComplete="address-level2" />
        </div>
        <div>
          <label className="label" htmlFor="sk-state">State</label>
          <select id="sk-state" name="state" className="input" required defaultValue="" autoComplete="address-level1">
            <option value="" disabled>Select…</option>
            {STATE_NAMES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="sk-pin">PIN code</label>
          <input id="sk-pin" name="pincode" className="input" required inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} autoComplete="postal-code" />
        </div>
      </div>
      {error && <p className="field-error">{error}</p>}
      <button type="submit" className="btn-gold" disabled={busy}>
        {busy ? 'Opening secure payment…' : `Pay ${priceLabel} and ship my kit`}
      </button>
    </form>
  );
}

export function UpsellCard({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="panel">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
      <h2 className="mt-1 font-serif text-2xl font-semibold text-brand">{title}</h2>
      <div className="mt-3 space-y-4 text-sm text-stone-600">{children}</div>
    </section>
  );
}
