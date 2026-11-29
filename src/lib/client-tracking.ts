'use client';

/** Browser-side helpers: remember ad attribution and talk to the Meta pixel if it is loaded. */

const UTM_KEY = 'dsc_utm_v1';
const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_adset', 'fbclid', 'gclid'];

export function captureUtm(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const key of UTM_PARAMS) {
      const v = params.get(key);
      if (v) found[key] = v.slice(0, 200);
    }
    // First touch wins: keep the ad that originally brought the visitor.
    if (Object.keys(found).length > 0 && !localStorage.getItem(UTM_KEY)) {
      localStorage.setItem(UTM_KEY, JSON.stringify({ ...found, landing: window.location.pathname }));
    }
  } catch {
    /* storage unavailable: attribution is best-effort */
  }
}

function cookie(name: string): string | undefined {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

export function trackingPayload() {
  let utm: Record<string, string> | undefined;
  try {
    const raw = localStorage.getItem(UTM_KEY);
    utm = raw ? JSON.parse(raw) : undefined;
  } catch {
    utm = undefined;
  }
  return { utm, fbp: cookie('_fbp'), fbc: cookie('_fbc'), sourceUrl: window.location.href.slice(0, 500) };
}

type Fbq = (action: 'track' | 'trackCustom', event: string, data?: Record<string, unknown>, opts?: { eventID?: string }) => void;

export function pixel(event: string, data?: Record<string, unknown>, eventId?: string): void {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (!fbq) return;
  fbq('track', event, data, eventId ? { eventID: eventId } : undefined);
}
