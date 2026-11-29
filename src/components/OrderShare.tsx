'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const LAST_ORDER_KEY = 'dsc_last_order_v1';
type LastOrder = { id: string; token: string; at: number };

/** Remember the customer's most recent order in this browser, so the site can lead them back to it. */
export function rememberOrder(id: string, token: string): void {
  try {
    localStorage.setItem(LAST_ORDER_KEY, JSON.stringify({ id, token, at: Date.now() } satisfies LastOrder));
  } catch {
    /* storage unavailable: the private link still works */
  }
}

/** Header link back to the most recent order placed from this browser (kept for 90 days). */
export function MyOrderLink() {
  const [order, setOrder] = useState<LastOrder | null>(null);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LAST_ORDER_KEY) ?? 'null') as LastOrder | null;
      if (saved?.id && saved.token && Date.now() - saved.at < 90 * 86_400_000) setOrder(saved);
    } catch {
      /* ignore */
    }
  }, []);
  if (!order) return null;
  return (
    <Link href={`/order/${order.id}?k=${order.token}`} prefetch={false} className="text-stone-600 hover:text-brand">
      My order
    </Link>
  );
}

/**
 * The customer's private link, with one-tap ways to keep it: copy, or send to their own WhatsApp.
 * Rendered as an input and buttons (not a link) so tracking scripts that record clicked links
 * never see the secret key.
 */
export function PrivateLink({ link, couple }: { link: string; couple: string }) {
  const [copied, setCopied] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      input.current?.select();
      document.execCommand('copy');
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  const toWhatsApp = () => {
    const text = `Wedding invitations for ${couple} (private download link, keep it safe): ${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <div className="rounded-xl border border-dashed border-gold/60 bg-amber-50/50 p-4">
      <p className="text-sm font-medium">Save your private link</p>
      <p className="mt-0.5 text-xs text-stone-600">It is the only way back to your files. Send it to yourself now so you never lose it.</p>
      <input ref={input} readOnly value={link} aria-label="Your private order link" onFocus={(e) => e.currentTarget.select()} className="input mt-3 !py-2 !text-xs text-stone-600" />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn-primary !px-4 !py-2" onClick={toWhatsApp}>
          Send to my WhatsApp
        </button>
        <button type="button" className="btn-outline !px-4 !py-2" onClick={copy}>
          {copied ? '✓ Copied' : 'Copy link'}
        </button>
      </div>
    </div>
  );
}

type ShareFile = { href: string; filename: string; type: string };

/** Can this browser hand files to other apps (WhatsApp, etc.)? True on most phones, false on most desktops. */
function canShareFiles(): boolean {
  if (typeof navigator === 'undefined' || !navigator.canShare) return false;
  try {
    return navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] });
  } catch {
    return false;
  }
}

/**
 * Share one or more delivered files straight into WhatsApp (or any app) from a phone.
 * Shown only where the browser supports it; everywhere else the Download buttons remain.
 *
 * Browsers only allow sharing right after a tap. Fetching the files can take longer than
 * that allowance, so if the first tap runs out of time the files are kept ready and the
 * button asks for one more tap, which then opens the share sheet immediately.
 */
export function ShareFiles({ files, label, title, primary = false }: { files: ShareFile[]; label: string; title: string; primary?: boolean }) {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'failed'>('idle');
  const cache = useRef<File[] | null>(null);

  useEffect(() => setSupported(canShareFiles()), []);
  if (!supported || files.length === 0) return null;

  const load = async (): Promise<File[]> => {
    if (cache.current) return cache.current;
    const loaded = await Promise.all(
      files.map(async (f) => {
        const res = await fetch(f.href);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return new File([await res.blob()], f.filename, { type: f.type });
      }),
    );
    cache.current = loaded;
    return loaded;
  };

  const share = async () => {
    try {
      if (!cache.current) setState('loading');
      const loaded = await load();
      if (!navigator.canShare({ files: loaded })) throw new Error('unsupported');
      await navigator.share({ files: loaded, title });
      setState('idle');
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'AbortError') setState('idle'); // the customer closed the share sheet
      else if (name === 'NotAllowedError' && cache.current) setState('ready'); // tap allowance ran out while loading
      else setState('failed');
    }
  };

  return (
    <button type="button" onClick={share} disabled={state === 'loading'} className={primary ? 'btn-primary !px-4 !py-2' : 'btn-outline !px-3 !py-1.5'}>
      {state === 'loading' ? 'Preparing…' : state === 'ready' ? 'Ready — tap again to share' : state === 'failed' ? 'Could not share — use Download' : label}
    </button>
  );
}
