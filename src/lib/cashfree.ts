import { createHmac, timingSafeEqual } from 'node:crypto';
import { env } from './env';

/** Minimal Cashfree Payment Gateway client (Orders API). */

const API_VERSION = '2023-08-01';

function headers() {
  return {
    'content-type': 'application/json',
    'x-api-version': API_VERSION,
    'x-client-id': env.cashfreeAppId(),
    'x-client-secret': env.cashfreeSecret(),
  };
}

export type CashfreeOrder = {
  order_id: string;
  order_amount: number;
  order_status: 'ACTIVE' | 'PAID' | 'EXPIRED' | 'TERMINATED' | 'TERMINATION_REQUESTED';
  payment_session_id: string;
};

export async function createCashfreeOrder(input: {
  orderId: string;
  amountPaise: number;
  customer: { id: string; name: string; phone: string; email?: string | null };
  returnUrl: string;
  notifyUrl: string;
  note: string;
}): Promise<CashfreeOrder> {
  const res = await fetch(`${env.cashfreeBaseUrl()}/orders`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({
      order_id: input.orderId,
      order_amount: input.amountPaise / 100,
      order_currency: 'INR',
      order_note: input.note,
      customer_details: {
        customer_id: input.customer.id,
        customer_name: input.customer.name,
        customer_phone: input.customer.phone,
        ...(input.customer.email ? { customer_email: input.customer.email } : {}),
      },
      order_meta: { return_url: input.returnUrl, notify_url: input.notifyUrl },
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Cashfree create order failed (${res.status}): ${body?.message ?? 'unknown error'}`);
  return body as CashfreeOrder;
}

export async function fetchCashfreeOrder(orderId: string): Promise<CashfreeOrder> {
  // Own abort signal: never reuse an earlier answer for the same order within one page render.
  const res = await fetch(`${env.cashfreeBaseUrl()}/orders/${encodeURIComponent(orderId)}`, {
    headers: headers(),
    cache: 'no-store',
    signal: new AbortController().signal,
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Cashfree get order failed (${res.status}): ${body?.message ?? 'unknown error'}`);
  return body as CashfreeOrder;
}

/**
 * Cashfree signs each webhook as base64(HMAC-SHA256(timestamp + rawBody, secretKey)).
 * The raw request body must be used exactly as received.
 */
export function verifyCashfreeSignature(rawBody: string, timestamp: string | null, signature: string | null, secret: string): boolean {
  if (!timestamp || !signature) return false;
  const expected = createHmac('sha256', secret).update(timestamp + rawBody).digest();
  let given: Buffer;
  try {
    given = Buffer.from(signature, 'base64');
  } catch {
    return false;
  }
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Cashfree amounts are decimal rupees; compare in paise to avoid float surprises. */
export const rupeesToPaise = (rupees: number) => Math.round(rupees * 100);
