import { after, NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { findOrCreateAccount } from '@/lib/auth';
import { createCashfreeOrder } from '@/lib/cashfree';
import { BUCKET_UPLOADS, db, type Tracking } from '@/lib/db';
import { env } from '@/lib/env';
import { sendDueFollowUpsOccasionally } from '@/lib/follow-ups';
import { BUMP_IDS, digitalOrderTotalPaise, TIER_IDS, TIERS, type BumpId, type TierId } from '@/lib/pricing';
import { clientIp, HOUR, TOO_MANY, withinRateLimit } from '@/lib/rate-limit';
import { contactSchema, weddingSchema } from '@/lib/schema';
import { newToken } from '@/lib/secure';
import { designHasVideo, getTemplate } from '@/lib/templates/registry';
import { AUTO_VIDEO } from '@/lib/video-mode';

export const runtime = 'nodejs';

const bodySchema = z.object({
  templateSlug: z.string().max(80),
  wedding: weddingSchema.omit({ photoUrl: true, nameOrder: true }),
  tier: z.enum(TIER_IDS as [TierId, ...TierId[]]),
  bumps: z.array(z.enum(BUMP_IDS as [BumpId, ...BumpId[]])).max(BUMP_IDS.length),
  contact: contactSchema,
  whatsappConsent: z.boolean(),
  photoDataUrl: z.string().max(2_800_000).optional(),
  tracking: z
    .object({
      utm: z.record(z.string().max(40), z.string().max(200)).optional(),
      fbp: z.string().max(200).optional(),
      fbc: z.string().max(300).optional(),
      sourceUrl: z.string().max(500).optional(),
    })
    .optional(),
});

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Create a project + unpaid order, then open a Cashfree payment session for it. */
export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (!(await withinRateLimit(`order:ip:${ip}`, 40, HOUR))) return fail(TOO_MANY, 429);

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return fail('Invalid request.');
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? 'Please check your details and try again.');
  }
  const input = parsed.data;

  // A real customer retries a payment a few times at most; this stops one number being used to flood orders.
  if (!(await withinRateLimit(`order:phone:${input.contact.phone}`, 8, HOUR))) return fail(TOO_MANY, 429);

  const template = getTemplate(input.templateSlug);
  if (!template) return fail('That design is no longer available. Please choose another.');

  const tier = TIERS[input.tier];
  if (input.wedding.events.length > tier.maxEvents) {
    return fail(`The ${tier.label} plan covers ${tier.maxEvents} function(s). Please choose a bigger plan.`);
  }
  // Express delivery only applies when a video is part of the order and videos are made by hand.
  const expressAllowed = tier.includesVideo && designHasVideo(template) && !AUTO_VIDEO;
  const bumps = Array.from(new Set(input.bumps)).filter((b) => b !== 'EXPRESS' || expressAllowed);
  const amountPaise = digitalOrderTotalPaise(input.tier, bumps);

  try {
    const projectId = crypto.randomUUID();
    const photoUrl = template.usesPhoto && input.photoDataUrl ? await storePhoto(projectId, input.photoDataUrl) : undefined;

    const tracking: Tracking = {
      ...input.tracking,
      userAgent: req.headers.get('user-agent')?.slice(0, 400) ?? undefined,
      ip: ip === 'unknown' ? undefined : ip,
    };

    // The email is the customer's account: logging in with it later shows this order.
    const account = await findOrCreateAccount(input.contact.email);

    const { error: projectError } = await db().from('projects').insert({
      id: projectId,
      account_id: account.id,
      template_slug: template.slug,
      data: { ...input.wedding, photoUrl },
      contact_name: input.contact.name,
      phone: input.contact.phone,
      email: input.contact.email,
      whatsapp_consent: input.whatsappConsent,
      tracking,
    });
    if (projectError) throw new Error(`insert project: ${projectError.message}`);

    const orderId = crypto.randomUUID();
    const token = newToken();
    const cashfreeOrderId = `dsc_${orderId.replace(/-/g, '')}`;

    const { error: orderError } = await db().from('orders').insert({
      id: orderId,
      project_id: projectId,
      access_token: token,
      product: input.tier,
      bumps,
      amount_paise: amountPaise,
      cashfree_order_id: cashfreeOrderId,
    });
    if (orderError) throw new Error(`insert order: ${orderError.message}`);

    const cf = await createCashfreeOrder({
      orderId: cashfreeOrderId,
      amountPaise,
      customer: { id: `cust_${input.contact.phone}`, name: input.contact.name, phone: input.contact.phone, email: input.contact.email },
      returnUrl: `${env.appUrl()}/order/${orderId}?k=${token}`,
      notifyUrl: `${env.appUrl()}/api/webhooks/cashfree`,
      note: `${tier.label} · ${template.title}`,
    });

    // Busy moments double as the scheduler for reminder emails (see follow-ups.ts).
    after(() => sendDueFollowUpsOccasionally());
    return NextResponse.json({ orderId, token, paymentSessionId: cf.payment_session_id });
  } catch (err) {
    console.error('[api/orders] failed', err);
    return fail('We could not start your payment. Please try again in a moment.', 500);
  }
}

/** Save the couple photo and return its public URL. Only JPEG/PNG/WebP data URLs are accepted. */
async function storePhoto(projectId: string, dataUrl: string): Promise<string | undefined> {
  const match = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match) return undefined;
  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const path = `${projectId}/${newToken(8)}.${ext}`;
  const { error } = await db()
    .storage.from(BUCKET_UPLOADS)
    .upload(path, Buffer.from(match[2], 'base64'), { contentType: `image/${match[1]}` });
  if (error) throw new Error(`photo upload: ${error.message}`);
  return db().storage.from(BUCKET_UPLOADS).getPublicUrl(path).data.publicUrl;
}
