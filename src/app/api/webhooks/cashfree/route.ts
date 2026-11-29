import { after, NextResponse, type NextRequest } from 'next/server';
import { rupeesToPaise, verifyCashfreeSignature } from '@/lib/cashfree';
import { db, type OrderRow } from '@/lib/db';
import { env } from '@/lib/env';
import { fulfilOrder, markOrderPaid } from '@/lib/orders';

export const runtime = 'nodejs';
export const maxDuration = 60;

type PaymentWebhook = {
  type?: string;
  data?: {
    order?: { order_id?: string; order_amount?: number };
    payment?: { cf_payment_id?: string | number; payment_status?: string; payment_amount?: number };
  };
};

/**
 * Cashfree payment webhook. The signature is checked against the raw body before anything
 * is trusted. Handling is idempotent, so Cashfree's retries are harmless.
 */
export async function POST(req: NextRequest) {
  const raw = await req.text();
  const ok = verifyCashfreeSignature(raw, req.headers.get('x-webhook-timestamp'), req.headers.get('x-webhook-signature'), env.cashfreeSecret());
  if (!ok) return NextResponse.json({ error: 'invalid signature' }, { status: 401 });

  let event: PaymentWebhook;
  try {
    event = JSON.parse(raw) as PaymentWebhook;
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 });
  }

  const cfOrderId = event.data?.order?.order_id;
  const payment = event.data?.payment;
  if (event.type !== 'PAYMENT_SUCCESS_WEBHOOK' || payment?.payment_status !== 'SUCCESS' || !cfOrderId) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const { data, error } = await db().from('orders').select('*').eq('cashfree_order_id', cfOrderId).maybeSingle();
  if (error) {
    console.error('[webhook/cashfree] lookup failed', error.message);
    return NextResponse.json({ error: 'temporary failure' }, { status: 500 }); // Cashfree will retry
  }
  const order = data as OrderRow | null;
  if (!order) return NextResponse.json({ ok: true, ignored: true });

  const paidPaise = rupeesToPaise(Number(payment.payment_amount ?? event.data?.order?.order_amount ?? 0));
  if (paidPaise !== order.amount_paise) {
    console.error(`[webhook/cashfree] amount mismatch for ${order.id}: paid ${paidPaise}, expected ${order.amount_paise}`);
    return NextResponse.json({ ok: true, ignored: true });
  }

  await markOrderPaid(order, payment.cf_payment_id != null ? String(payment.cf_payment_id) : null);
  // Render after responding so Cashfree gets its 200 quickly.
  after(() => fulfilOrder(order.id));
  return NextResponse.json({ ok: true });
}
