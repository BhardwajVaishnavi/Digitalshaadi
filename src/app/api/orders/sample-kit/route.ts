import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { createCashfreeOrder } from '@/lib/cashfree';
import { db, getOrder, getProject, isUuid } from '@/lib/db';
import { env } from '@/lib/env';
import { stateCodeFor } from '@/lib/business';
import { PRINT_SAMPLE_KIT } from '@/lib/pricing';
import { HOUR, TOO_MANY, withinRateLimit } from '@/lib/rate-limit';
import { newToken, secretsMatch } from '@/lib/secure';

export const runtime = 'nodejs';

const bodySchema = z.object({
  orderId: z.string(),
  token: z.string().max(100),
  address: z.object({
    line1: z.string().trim().min(5, 'Enter your full address').max(160),
    line2: z.string().trim().max(160).optional(),
    city: z.string().trim().min(2, 'Enter your city').max(60),
    // A known state name: it decides the GST place of supply on the invoice.
    state: z.string().trim().refine((s) => stateCodeFor(s) !== undefined, 'Choose your state from the list'),
    pincode: z.string().trim().regex(/^[1-9]\d{5}$/, 'Enter a valid 6-digit PIN code'),
  }),
});

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Upsell: paid print sample kit, ordered from the page of an already-paid digital order. */
export async function POST(req: NextRequest) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? 'Please check the address.');
  const { orderId, token, address } = parsed.data;
  if (!isUuid(orderId)) return fail('Order not found.', 404);
  if (!(await withinRateLimit(`kit:order:${orderId}`, 6, HOUR))) return fail(TOO_MANY, 429);

  try {
    const parent = await getOrder(orderId);
    if (!parent || !secretsMatch(token, parent.access_token) || parent.status !== 'PAID') return fail('Order not found.', 404);
    const project = await getProject(parent.project_id);
    if (!project) return fail('Order not found.', 404);

    const newOrderId = crypto.randomUUID();
    const newOrderToken = newToken();
    const cashfreeOrderId = `dsc_${newOrderId.replace(/-/g, '')}`;

    const { error } = await db().from('orders').insert({
      id: newOrderId,
      project_id: project.id,
      access_token: newOrderToken,
      product: 'PRINT_SAMPLE_KIT',
      amount_paise: PRINT_SAMPLE_KIT.pricePaise,
      cashfree_order_id: cashfreeOrderId,
      fulfilment: 'MANUAL',
      meta: { address, parentOrderId: parent.id },
    });
    if (error) throw new Error(`insert sample kit order: ${error.message}`);

    const cf = await createCashfreeOrder({
      orderId: cashfreeOrderId,
      amountPaise: PRINT_SAMPLE_KIT.pricePaise,
      customer: { id: `cust_${project.phone}`, name: project.contact_name, phone: project.phone, email: project.email },
      returnUrl: `${env.appUrl()}/order/${newOrderId}?k=${newOrderToken}`,
      notifyUrl: `${env.appUrl()}/api/webhooks/cashfree`,
      note: PRINT_SAMPLE_KIT.label,
    });
    return NextResponse.json({ paymentSessionId: cf.payment_session_id });
  } catch (err) {
    console.error('[api/orders/sample-kit] failed', err);
    return fail('We could not start your payment. Please try again in a moment.', 500);
  }
}
