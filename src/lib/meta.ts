import { createHash } from 'node:crypto';
import type { Tracking } from './db';
import { env } from './env';

const sha256 = (v: string) => createHash('sha256').update(v.trim().toLowerCase()).digest('hex');

/**
 * Send one event to the Meta Conversions API.
 * `eventId` must match the browser pixel's eventID for the same action so Meta de-duplicates them.
 * Skipped silently when the pixel or token is not configured. Never throws.
 */
export async function sendMetaEvent(input: {
  eventName: 'Purchase' | 'Lead' | 'InitiateCheckout';
  eventId: string;
  valuePaise?: number;
  phone?: string;
  email?: string | null;
  tracking?: Tracking;
  customData?: Record<string, unknown>;
}): Promise<void> {
  const pixelId = env.metaPixelId();
  const token = env.metaCapiToken();
  if (!pixelId || !token) return;

  const t = input.tracking ?? {};
  const payload = {
    data: [
      {
        event_name: input.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: 'website',
        event_source_url: t.sourceUrl,
        user_data: {
          ...(input.phone ? { ph: [sha256(`91${input.phone}`)] } : {}),
          ...(input.email ? { em: [sha256(input.email)] } : {}),
          ...(t.fbp ? { fbp: t.fbp } : {}),
          ...(t.fbc ? { fbc: t.fbc } : {}),
          ...(t.ip ? { client_ip_address: t.ip } : {}),
          ...(t.userAgent ? { client_user_agent: t.userAgent } : {}),
        },
        custom_data: {
          currency: 'INR',
          ...(input.valuePaise !== undefined ? { value: input.valuePaise / 100 } : {}),
          ...input.customData,
        },
      },
    ],
  };

  try {
    const res = await fetch(`https://graph.facebook.com/${env.metaGraphVersion()}/${pixelId}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) console.error('[meta] CAPI rejected event', input.eventName, res.status, await res.text());
  } catch (err) {
    console.error('[meta] CAPI request failed', err);
  }
}
