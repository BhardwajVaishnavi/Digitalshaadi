import { BUCKET_DELIVERABLES, db, getOrder, getProject, type Deliverable, type OrderRow, type ProjectRow } from './db';
import { creatomateEnabled, startVideoRender } from './creatomate';
import { env } from './env';
import { scoreLead } from './leads';
import { sendMetaEvent } from './meta';
import { notifyTeam } from './notify';
import { formatInr, TIERS, type TierId } from './pricing';
import { renderCardSet } from './render';
import { primaryCity, primaryWeddingDate, toFlatVariables } from './schema';
import { getTemplate } from './templates/registry';

const MAX_FULFIL_ATTEMPTS = 3;
const STALE_RENDER_MS = 5 * 60_000;

export const purchaseEventId = (orderId: string) => `purchase_${orderId}`;

const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'card';

/**
 * Mark an order paid exactly once. Safe to call from both the webhook and the return page:
 * only the call that actually flips CREATED → PAID runs the side effects.
 * @returns true when this call did the flip.
 */
export async function markOrderPaid(order: OrderRow, cfPaymentId: string | null): Promise<boolean> {
  const { data, error } = await db()
    .from('orders')
    .update({ status: 'PAID', paid_at: new Date().toISOString(), cf_payment_id: cfPaymentId })
    .eq('id', order.id)
    .eq('status', 'CREATED')
    .select('id')
    .maybeSingle();
  if (error) throw new Error(`markOrderPaid: ${error.message}`);
  if (!data) return false;

  const project = await getProject(order.project_id);
  if (!project) return true;

  const lead = scoreLead(project.data, order.product);

  await Promise.all([
    sendMetaEvent({
      eventName: 'Purchase',
      eventId: purchaseEventId(order.id),
      valuePaise: order.amount_paise,
      phone: project.phone,
      email: project.email,
      tracking: project.tracking,
      customData: { content_ids: [order.product], content_type: 'product', order_id: order.id },
    }),
    notifyTeam(`${lead.hot ? '🔥 HOT ' : ''}Payment received: ${formatInr(order.amount_paise)} (${order.product})`, [
      `${project.contact_name} · +91 ${project.phone}`,
      `${project.data.brideName} & ${project.data.groomName} · ${primaryWeddingDate(project.data) ?? 'no date'} · ${primaryCity(project.data) ?? 'no city'}`,
      `Lead score ${lead.score}${lead.reasons.length ? ` (${lead.reasons.join(', ')})` : ''}`,
      `${env.appUrl()}/admin`,
    ]),
    order.product === 'PRINT_SAMPLE_KIT' ? recordSampleKitLead(order, project, lead.score) : Promise.resolve(),
  ]);
  return true;
}

async function recordSampleKitLead(order: OrderRow, project: ProjectRow, score: number) {
  const { error } = await db().from('leads').insert({
    project_id: project.id,
    order_id: order.id,
    kind: 'PRINT_SAMPLE',
    details: { address: order.meta.address ?? null, paid: true },
    score: Math.min(100, score + 30),
    status: 'SAMPLE_PAID',
  });
  if (error) console.error('[orders] could not record sample kit lead', error.message);
}

/**
 * Produce and store the deliverables for a paid digital order.
 * Claims the order atomically so concurrent triggers (webhook + return page + polling)
 * render once. A render that died mid-way is reclaimed after 5 minutes.
 */
export async function fulfilOrder(orderId: string): Promise<void> {
  const current = await getOrder(orderId);
  if (!current || current.status !== 'PAID' || current.product === 'PRINT_SAMPLE_KIT') return;
  if (current.fulfilment !== 'PENDING' && current.fulfilment !== 'RENDERING') return;

  if (current.fulfil_attempts >= MAX_FULFIL_ATTEMPTS) {
    await db().from('orders').update({ fulfilment: 'FAILED' }).eq('id', orderId).in('fulfilment', ['PENDING', 'RENDERING']);
    await notifyTeam('⚠️ Order could not be rendered after 3 attempts', [`Order ${orderId}`, `${env.appUrl()}/admin`]);
    return;
  }

  const staleBefore = new Date(Date.now() - STALE_RENDER_MS).toISOString();
  const { data: claimed, error: claimError } = await db()
    .from('orders')
    .update({ fulfilment: 'RENDERING', fulfil_started_at: new Date().toISOString(), fulfil_attempts: current.fulfil_attempts + 1 })
    .eq('id', orderId)
    .eq('status', 'PAID')
    .or(`fulfilment.eq.PENDING,and(fulfilment.eq.RENDERING,fulfil_started_at.lt."${staleBefore}")`)
    .select('*')
    .maybeSingle();
  if (claimError) throw new Error(`fulfilOrder claim: ${claimError.message}`);
  if (!claimed) return;
  const order = claimed as OrderRow;

  try {
    const project = await getProject(order.project_id);
    if (!project) throw new Error('Project not found');
    const template = getTemplate(project.template_slug);
    if (!template) throw new Error(`Unknown template ${project.template_slug}`);

    const sides: Array<'main' | 'other'> = order.bumps.includes('OTHER_SIDE') ? ['main', 'other'] : ['main'];
    const deliverables: Deliverable[] = [];
    const secret = encodeURIComponent(env.renderSecret());

    for (const side of sides) {
      const url = (q: { event?: number; pdf?: boolean }) =>
        `${env.appUrl()}/render/${order.id}?secret=${secret}&side=${side}` + (q.pdf ? '&mode=pdf' : `&event=${q.event}`);
      const set = await renderCardSet(url, project.data.events.length);
      const prefix = side === 'other' ? 'Other family · ' : '';
      const folder = `${order.id}/${side}`;

      for (let i = 0; i < set.images.length; i++) {
        const event = project.data.events[i];
        const path = `${folder}/${String(i + 1).padStart(2, '0')}-${slugify(event.title)}.png`;
        await upload(path, set.images[i], 'image/png');
        deliverables.push({ kind: 'IMAGE', label: `${prefix}${event.title} · image`, path });
      }
      const pdfPath = `${folder}/invitation.pdf`;
      await upload(pdfPath, set.pdf, 'application/pdf');
      deliverables.push({ kind: 'PDF', label: `${prefix}All functions · PDF with Maps links`, path: pdfPath });
    }

    const wantsVideo = TIERS[order.product as TierId].includesVideo && Boolean(template.video);
    let autoVideo = false;
    if (wantsVideo && template.video?.creatomateTemplateId && creatomateEnabled()) {
      try {
        await startVideoRender({ templateId: template.video.creatomateTemplateId, variables: toFlatVariables(project.data), orderId: order.id });
        autoVideo = true;
      } catch (err) {
        console.error('[orders] automatic video render failed, falling back to manual queue', err);
      }
    }

    const { error } = await db()
      .from('orders')
      .update({ deliverables, fulfilment: wantsVideo ? 'VIDEO_PENDING' : 'DELIVERED' })
      .eq('id', order.id);
    if (error) throw new Error(error.message);

    if (wantsVideo && !autoVideo) {
      await notifyTeam(`🎬 Video needed${order.bumps.includes('EXPRESS') ? ' — EXPRESS (2 hours)' : ''}`, [
        `${project.data.brideName} & ${project.data.groomName} · ${template.title}`,
        `Order ${order.id}`,
        `${env.appUrl()}/admin`,
      ]);
    }
  } catch (err) {
    console.error(`[orders] fulfilment failed for ${orderId}`, err);
    // Release the claim so the next trigger retries (up to MAX_FULFIL_ATTEMPTS).
    await db().from('orders').update({ fulfilment: 'PENDING' }).eq('id', orderId).eq('fulfilment', 'RENDERING');
  }
}

async function upload(path: string, body: Buffer, contentType: string) {
  const { error } = await db().storage.from(BUCKET_DELIVERABLES).upload(path, body, { contentType, upsert: true });
  if (error) throw new Error(`Upload ${path}: ${error.message}`);
}

/** Add a finished video (manual upload link or Creatomate output) and close the order. */
export async function attachVideo(orderId: string, url: string): Promise<void> {
  const order = await getOrder(orderId);
  if (!order) throw new Error('Order not found');
  const deliverables = [...order.deliverables.filter((d) => d.kind !== 'VIDEO'), { kind: 'VIDEO', label: 'Video invitation', url } satisfies Deliverable];
  const { error } = await db().from('orders').update({ deliverables, fulfilment: 'DELIVERED' }).eq('id', orderId);
  if (error) throw new Error(`attachVideo: ${error.message}`);
}

export type DownloadLink = { kind: Deliverable['kind']; label: string; href: string };

/** Short-lived download links for the order page. */
export async function downloadLinks(order: OrderRow): Promise<DownloadLink[]> {
  const links: DownloadLink[] = [];
  for (const d of order.deliverables) {
    if (d.url) {
      links.push({ kind: d.kind, label: d.label, href: d.url });
    } else if (d.path) {
      const { data, error } = await db()
        .storage.from(BUCKET_DELIVERABLES)
        .createSignedUrl(d.path, 3600, { download: d.path.split('/').pop() });
      if (error || !data) console.error('[orders] could not sign', d.path, error?.message);
      else links.push({ kind: d.kind, label: d.label, href: data.signedUrl });
    }
  }
  return links;
}
