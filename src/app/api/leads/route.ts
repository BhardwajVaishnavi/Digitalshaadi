import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { db, getOrder, getProject, isUuid } from '@/lib/db';
import { env } from '@/lib/env';
import { scoreLead } from '@/lib/leads';
import { sendMetaEvent } from '@/lib/meta';
import { notifyTeam } from '@/lib/notify';
import { clientIp, HOUR, TOO_MANY, withinRateLimit } from '@/lib/rate-limit';
import { primaryCity, primaryWeddingDate } from '@/lib/schema';
import { secretsMatch } from '@/lib/secure';

export const runtime = 'nodejs';

const bodySchema = z.object({
  orderId: z.string(),
  token: z.string().max(100),
  kind: z.enum(['PRINT_CARDS', 'GIFT_BOX', 'PRODUCTION', 'ADDON']),
  details: z.record(z.string().max(40), z.string().max(400)).refine((d) => Object.keys(d).length <= 12, 'Too many fields'),
  eventId: z.string().max(80).optional(),
});

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Upsell interest (print quote, gift boxes, production) from a paying customer's order page. */
export async function POST(req: NextRequest) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail('Please check the form and try again.');
  const { orderId, token, kind, details, eventId } = parsed.data;
  if (!isUuid(orderId)) return fail('Order not found.', 404);
  if (!(await withinRateLimit(`lead:ip:${clientIp(req)}`, 60, HOUR)) || !(await withinRateLimit(`lead:order:${orderId}`, 10, HOUR))) {
    return fail(TOO_MANY, 429);
  }

  try {
    const order = await getOrder(orderId);
    if (!order || !secretsMatch(token, order.access_token) || order.status !== 'PAID') return fail('Order not found.', 404);
    const project = await getProject(order.project_id);
    if (!project) return fail('Order not found.', 404);

    const lead = scoreLead(project.data, order.product);
    const { error } = await db().from('leads').insert({ project_id: project.id, order_id: order.id, kind, details, score: lead.score });
    if (error) throw new Error(`insert lead: ${error.message}`);

    await Promise.all([
      notifyTeam(`${lead.hot ? '🔥 HOT ' : ''}New ${kind.replace('_', ' ').toLowerCase()} lead (score ${lead.score})`, [
        `${project.contact_name} · +91 ${project.phone}`,
        `${project.data.brideName} & ${project.data.groomName} · ${primaryWeddingDate(project.data) ?? 'no date'} · ${primaryCity(project.data) ?? 'no city'}`,
        ...Object.entries(details).map(([k, v]) => `${k}: ${v}`),
        `${env.appUrl()}/admin`,
      ]),
      sendMetaEvent({
        eventName: 'Lead',
        eventId: eventId ?? `lead_${order.id}_${kind}`,
        phone: project.phone,
        email: project.email,
        tracking: project.tracking,
        customData: { lead_type: kind, lead_score: lead.score },
      }),
    ]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[api/leads] failed', err);
    return fail('We could not save your request. Please message us on WhatsApp instead.', 500);
  }
}
