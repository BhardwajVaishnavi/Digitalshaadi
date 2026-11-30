import { BUCKET_DELIVERABLES, BUCKET_UPLOADS, db, getOrder, getProject, type Deliverable, type OrderRow, type OrderVersionRow, type ProjectRow } from './db';
import { orderReadyEmail, sendEmail } from './email';
import { ensureInvoice } from './invoices';
import { creatomateEnabled, startVideoRender } from './creatomate';
import { env } from './env';
import { emailVideoReady } from './follow-ups';
import { scoreLead } from './leads';
import { sendMetaEvent } from './meta';
import { notifyTeam } from './notify';
import { correctionsAllowed, formatInr, RETENTION_DAYS, TIERS, type TierId } from './pricing';
import { renderCardSet } from './render';
import { primaryCity, primaryWeddingDate, toFlatVariables, weddingSchema, type WeddingData } from './schema';
import { secretsMatch } from './secure';
import { designHasVideo, getTemplate } from './templates/registry';
import { renderInviteVideo } from './video';
import { AUTO_VIDEO } from './video-mode';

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
    .update({ status: 'PAID', paid_at: new Date().toISOString(), cf_payment_id: cfPaymentId, expires_at: new Date(Date.now() + RETENTION_DAYS * 86_400_000).toISOString() })
    .eq('id', order.id)
    .eq('status', 'CREATED')
    .select('id')
    .maybeSingle();
  if (error) throw new Error(`markOrderPaid: ${error.message}`);
  if (!data) return false;

  const project = await getProject(order.project_id);
  if (!project) return true;

  const lead = scoreLead(project.data, order.product);

  // Issue the invoice at the moment of payment. A failure here must not undo the payment:
  // the order page and admin issue it on demand later.
  try {
    const paid = await getOrder(order.id);
    if (paid) await ensureInvoice(paid);
  } catch (err) {
    console.error(`[orders] could not issue invoice for ${order.id}; it will be issued on first download`, err);
  }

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
    order.product !== 'PRINT_SAMPLE_KIT' && project.email
      ? sendEmail({
          to: project.email,
          ...orderReadyEmail({
            couple: `${project.data.brideName} & ${project.data.groomName}`,
            orderLink: `${env.appUrl()}/order/${order.id}?k=${order.access_token}`,
            accountLink: `${env.appUrl()}/account`,
            days: RETENTION_DAYS,
            hasVideo: TIERS[order.product as TierId].includesVideo && designHasVideo(getTemplate(project.template_slug) ?? {}),
          }),
        })
      : Promise.resolve(),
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
      // Each version keeps its own files, so earlier versions stay downloadable.
      const folder = `${order.id}/v${order.version}/${side}`;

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

    const wantsVideo = TIERS[order.product as TierId].includesVideo && designHasVideo(template);
    // Three ways a video gets made, in order of preference: a Creatomate template for this
    // design, our own automatic renderer, or the team (manual queue on /admin).
    let videoBy: 'creatomate' | 'auto' | 'team' = AUTO_VIDEO ? 'auto' : 'team';
    if (wantsVideo && template.video?.creatomateTemplateId && creatomateEnabled()) {
      try {
        await startVideoRender({ templateId: template.video.creatomateTemplateId, variables: toFlatVariables(project.data), orderId: order.id });
        videoBy = 'creatomate';
      } catch (err) {
        console.error('[orders] Creatomate render failed, falling back', err);
      }
    }

    const { error } = await db()
      .from('orders')
      .update({
        deliverables,
        fulfilment: wantsVideo ? 'VIDEO_PENDING' : 'DELIVERED',
        // 'FAILED' here means "not for the automatic renderer": the order shows as needing the team.
        video_status: wantsVideo && videoBy === 'team' ? 'FAILED' : 'PENDING',
        video_started_at: null,
        video_attempts: 0,
      })
      .eq('id', order.id);
    if (error) throw new Error(error.message);

    if (wantsVideo && videoBy === 'auto') await kickVideo(order.id);

    if (wantsVideo && videoBy === 'team') {
      const redo = Number(order.meta.corrections ?? 0) > 0;
      await notifyTeam(`🎬 Video ${redo ? 'to redo after a correction' : 'needed'}${order.bumps.includes('EXPRESS') ? ' — EXPRESS (2 hours)' : ''}`, [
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

/* ------------------------------ automatic video ------------------------------ */

const MAX_VIDEO_ATTEMPTS = 2;
/** Longer than the video function is allowed to run, so a live render is never taken for a dead one. */
const STALE_VIDEO_MS = 6 * 60_000;

/**
 * Ask the video function to render this order's video, without waiting for it.
 * The request only needs to arrive: rendering continues after we stop listening.
 * Safe to call repeatedly; the function itself makes sure only one render runs.
 */
export async function kickVideo(orderId: string): Promise<void> {
  try {
    await fetch(`${env.appUrl()}/api/internal/video`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-render-secret': env.renderSecret() },
      body: JSON.stringify({ orderId }),
      signal: AbortSignal.timeout(2_000),
    });
  } catch {
    /* expected: we hang up before the render finishes */
  }
}

/** Put an order's video in the team's manual queue (automatic or third-party rendering did not work out). */
export async function handVideoToTeam(orderId: string, why: string): Promise<void> {
  await db().from('orders').update({ video_status: 'FAILED' }).eq('id', orderId).eq('fulfilment', 'VIDEO_PENDING');
  await notifyTeam('🎬 Automatic video failed — please make this one by hand', [`Order ${orderId}`, why, `${env.appUrl()}/admin`]);
}

/**
 * A short string that changes whenever what the order page shows about the files would change
 * (payment, fulfilment, video, number of files). The page compares it with the one it was drawn from.
 */
export function orderProgress(order: Pick<OrderRow, 'status' | 'fulfilment' | 'video_status' | 'deliverables'>): string {
  return [order.status, order.fulfilment, order.video_status ?? '', order.deliverables?.length ?? 0].join('/');
}

/** Does this order's video need (another) push? Used by the order page while the customer waits. */
export function videoNeedsKick(order: OrderRow): boolean {
  if (!AUTO_VIDEO || order.fulfilment !== 'VIDEO_PENDING') return false;
  if (order.video_status === 'PENDING') return true;
  return order.video_status === 'RENDERING' && Boolean(order.video_started_at) && Date.now() - new Date(order.video_started_at!).getTime() > STALE_VIDEO_MS;
}

export const isVideoCaller = (secret: string | null) => secretsMatch(secret, env.renderSecret());

let musicCache: { url: string; data: Buffer } | undefined;

/** Optional soundtrack from VIDEO_MUSIC_URL. A missing or broken track never blocks a video: it renders silent. */
async function loadMusic(): Promise<Buffer | undefined> {
  const url = env.videoMusicUrl();
  if (!url) return undefined;
  if (musicCache?.url === url) return musicCache.data;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    musicCache = { url, data: Buffer.from(await res.arrayBuffer()) };
    return musicCache.data;
  } catch (err) {
    console.error('[orders] could not load video music, rendering without sound', err);
    return undefined;
  }
}

/**
 * Render and deliver the video for a paid order whose images are already done.
 * One render at a time per order; a failed render is retried once, then handed to the team.
 */
export async function renderOrderVideo(orderId: string): Promise<void> {
  const current = await getOrder(orderId);
  if (!current || current.status !== 'PAID' || current.fulfilment !== 'VIDEO_PENDING') return;
  if (current.video_status === 'DONE' || current.video_status === 'FAILED') return;

  if (current.video_attempts >= MAX_VIDEO_ATTEMPTS) return handVideoToTeam(orderId, `Gave up after ${current.video_attempts} attempts`);

  const claimedAt = new Date().toISOString();
  const staleBefore = new Date(Date.now() - STALE_VIDEO_MS).toISOString();
  const { data: claimed, error: claimError } = await db()
    .from('orders')
    .update({ video_status: 'RENDERING', video_started_at: claimedAt, video_attempts: current.video_attempts + 1 })
    .eq('id', orderId)
    .eq('fulfilment', 'VIDEO_PENDING')
    .or(`video_status.eq.PENDING,and(video_status.eq.RENDERING,video_started_at.lt."${staleBefore}")`)
    .select('*')
    .maybeSingle();
  if (claimError) throw new Error(`renderOrderVideo claim: ${claimError.message}`);
  if (!claimed) return;
  const order = claimed as OrderRow;

  try {
    const project = await getProject(order.project_id);
    if (!project) throw new Error('Project not found');
    const music = await loadMusic();
    const secret = encodeURIComponent(env.renderSecret());
    const sides: Array<'main' | 'other'> = order.bumps.includes('OTHER_SIDE') ? ['main', 'other'] : ['main'];
    const videos: Deliverable[] = [];

    for (const side of sides) {
      const mp4 = await renderInviteVideo((i) => `${env.appUrl()}/render/${order.id}?secret=${secret}&side=${side}&event=${i}`, project.data.events.length, music);
      const path = `${order.id}/v${order.version}/${side}/invitation.mp4`;
      await upload(path, mp4, 'video/mp4');
      videos.push({ kind: 'VIDEO', label: side === 'other' ? 'Other family · Video invitation' : 'Video invitation', path });
    }

    // Deliver only if this is still the render that was asked for. A correction made
    // meanwhile resets video_started_at, and this result (old details) is dropped.
    const latest = await getOrder(order.id);
    if (!latest) return;
    const { data: delivered, error } = await db()
      .from('orders')
      .update({ deliverables: [...latest.deliverables.filter((d) => d.kind !== 'VIDEO'), ...videos], fulfilment: 'DELIVERED', video_status: 'DONE' })
      .eq('id', order.id)
      .eq('fulfilment', 'VIDEO_PENDING')
      .eq('video_status', 'RENDERING')
      .eq('video_started_at', claimedAt)
      .select('id')
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!delivered) console.log(`[orders] video for ${order.id} was superseded and discarded`);
    else await emailVideoReady(order);
  } catch (err) {
    console.error(`[orders] video render failed for ${orderId}`, err);
    if (order.video_attempts >= MAX_VIDEO_ATTEMPTS) {
      await handVideoToTeam(orderId, err instanceof Error ? err.message.slice(0, 300) : 'Unknown error');
    } else {
      // Release the claim; the next push (order page or retry) tries once more.
      await db().from('orders').update({ video_status: 'PENDING' }).eq('id', orderId).eq('video_status', 'RENDERING').eq('video_started_at', claimedAt);
    }
  }
}

async function upload(path: string, body: Buffer, contentType: string) {
  const { error } = await db().storage.from(BUCKET_DELIVERABLES).upload(path, body, { contentType, upsert: true });
  if (error) throw new Error(`Upload ${path}: ${error.message}`);
}

export type CorrectionResult = { ok: true } | { ok: false; error: string };

/** Has the order passed its 60-day window? Files and edits stop then. */
export function isExpired(order: Pick<OrderRow, 'expires_at'>, now: number = Date.now()): boolean {
  return Boolean(order.expires_at) && new Date(order.expires_at!).getTime() < now;
}

/** Free corrections a customer still has on this order. */
export function correctionsLeft(order: Pick<OrderRow, 'product' | 'bumps' | 'meta'>): number {
  if (order.product === 'PRINT_SAMPLE_KIT') return 0;
  return Math.max(0, correctionsAllowed(order.product as TierId, order.bumps) - Number(order.meta.corrections ?? 0));
}

/**
 * Correct an order: replace its wedding details, keep the old version, and queue the new
 * one to be rendered. The caller triggers fulfilOrder afterwards.
 *
 * - The version being replaced (its details and files) is saved to order_versions, so the
 *   customer can still download it until the order expires.
 * - A customer can only change details, only within their plan's free corrections, and only
 *   before the order expires. The team can also change the design and go over the allowance.
 * - Any video is made again, because the old one shows the old details.
 */
export async function applyCorrection(orderId: string, input: unknown, templateSlug: string | null, by: 'customer' | 'team' = 'team'): Promise<CorrectionResult> {
  const order = await getOrder(orderId);
  if (!order || order.status !== 'PAID' || order.product === 'PRINT_SAMPLE_KIT') return { ok: false, error: 'Order not found or not a paid invitation order.' };
  const project = await getProject(order.project_id);
  if (!project) return { ok: false, error: 'Order details not found.' };

  if (by === 'customer') {
    if (isExpired(order)) return { ok: false, error: `This order is more than ${RETENTION_DAYS} days old and can no longer be edited.` };
    if (correctionsLeft(order) <= 0) return { ok: false, error: 'You have used all the free corrections in your plan. Message us on WhatsApp and we will help.' };
    // Customers correct details; choosing a different design is a new order.
    templateSlug = project.template_slug;
  }

  const stale = order.fulfil_started_at ? Date.now() - new Date(order.fulfil_started_at).getTime() > STALE_RENDER_MS : true;
  if (order.fulfilment === 'RENDERING' && !stale) return { ok: false, error: 'Files for this order are being prepared right now. Try again in a minute.' };

  const template = getTemplate(templateSlug ?? project.template_slug);
  if (!template) return { ok: false, error: 'That design does not exist.' };

  const parsed = weddingSchema.omit({ photoUrl: true, nameOrder: true }).safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: `${issue.path.join(' › ') || 'Details'}: ${issue.message}` };
  }
  const tier = TIERS[order.product as TierId];
  if (parsed.data.events.length > tier.maxEvents) {
    return { ok: false, error: `The ${tier.label} plan covers ${tier.maxEvents} function(s); this has ${parsed.data.events.length}.` };
  }

  // The couple photo is not editable here, so carry it over.
  const data: WeddingData = { ...parsed.data, photoUrl: project.data.photoUrl };
  if (JSON.stringify(data) === JSON.stringify(project.data) && template.slug === project.template_slug) {
    return { ok: false, error: 'Nothing was changed, so no correction was used.' };
  }

  // Keep the version being replaced. The unique (order_id, version) key also stops two
  // corrections submitted at the same moment from both going through.
  const { error: versionError } = await db().from('order_versions').insert({
    order_id: order.id,
    version: order.version,
    data: project.data,
    template_slug: project.template_slug,
    deliverables: order.deliverables,
    replaced_by: by,
  });
  if (versionError) return { ok: false, error: 'This order was just changed by someone else. Reload the page and try again.' };

  const { error: projectError } = await db().from('projects').update({ data, template_slug: template.slug }).eq('id', project.id);
  if (projectError) throw new Error(`applyCorrection project: ${projectError.message}`);

  const { error: orderError } = await db()
    .from('orders')
    .update({
      fulfilment: 'PENDING',
      fulfil_attempts: 0,
      fulfil_started_at: null,
      video_status: 'PENDING',
      video_started_at: null,
      video_attempts: 0,
      deliverables: [],
      version: order.version + 1,
      meta: { ...order.meta, corrections: Number(order.meta.corrections ?? 0) + 1, lastCorrectionAt: new Date().toISOString() },
    })
    .eq('id', order.id);
  if (orderError) throw new Error(`applyCorrection order: ${orderError.message}`);
  return { ok: true };
}

/** Add a finished video (manual upload link or Creatomate output) and close the order. */
export async function attachVideo(orderId: string, url: string): Promise<void> {
  const order = await getOrder(orderId);
  if (!order) throw new Error('Order not found');
  const deliverables = [...order.deliverables.filter((d) => d.kind !== 'VIDEO'), { kind: 'VIDEO', label: 'Video invitation', url } satisfies Deliverable];
  const { error } = await db().from('orders').update({ deliverables, fulfilment: 'DELIVERED', video_status: 'DONE' }).eq('id', orderId);
  if (error) throw new Error(`attachVideo: ${error.message}`);
  await emailVideoReady(order);
}

export type DownloadLink = {
  kind: Deliverable['kind'];
  label: string;
  href: string;
  /** File name and type, for sharing the file straight into another app. Absent for external links. */
  file?: { name: string; type: string };
};

const MIME: Record<Deliverable['kind'], string> = { IMAGE: 'image/png', PDF: 'application/pdf', VIDEO: 'video/mp4' };

/**
 * Short-lived download links for a set of delivered files (an order's current ones, or an
 * earlier version's). All stored files are signed in one request: an order can have a dozen
 * files, and signing them one at a time made the order page noticeably slower.
 */
export async function downloadLinks(order: Pick<OrderRow, 'deliverables'>): Promise<DownloadLink[]> {
  const stored = order.deliverables.flatMap((d) => (d.path ? [d.path] : []));
  const signed = new Map<string, string>();
  if (stored.length > 0) {
    // download: true makes the browser save each file under its own name.
    const { data, error } = await db().storage.from(BUCKET_DELIVERABLES).createSignedUrls(stored, 3600, { download: true });
    if (error || !data) console.error('[orders] could not sign download links', error?.message);
    for (const s of data ?? []) {
      if (s.path && s.signedUrl && !s.error) signed.set(s.path, s.signedUrl);
      else console.error('[orders] could not sign', s.path, s.error);
    }
  }

  const links: DownloadLink[] = [];
  for (const d of order.deliverables) {
    if (d.url) {
      links.push({ kind: d.kind, label: d.label, href: d.url });
    } else if (d.path && signed.has(d.path)) {
      links.push({ kind: d.kind, label: d.label, href: signed.get(d.path)!, file: { name: d.path.split('/').pop() ?? 'invitation', type: MIME[d.kind] } });
    }
  }
  return links;
}

/** Earlier versions of an order, newest first. */
export async function getVersions(orderId: string): Promise<OrderVersionRow[]> {
  const { data, error } = await db().from('order_versions').select('*').eq('order_id', orderId).order('version', { ascending: false });
  if (error) throw new Error(`getVersions: ${error.message}`);
  return (data ?? []) as OrderVersionRow[];
}

/**
 * Daily housekeeping: remove the files of orders past their 60-day window (current and
 * earlier versions, and the couple photo), and clear out expired logins.
 * Order and payment records stay; only the files and photo go.
 * Works through a limited batch per run so one run can never take too long.
 */
export async function removeExpiredFiles(limit = 40): Promise<{ orders: number; files: number }> {
  const now = new Date().toISOString();
  const { data, error } = await db()
    .from('orders')
    .select('*')
    .eq('status', 'PAID')
    .lt('expires_at', now)
    .is('files_deleted_at', null)
    .order('expires_at', { ascending: true })
    .limit(limit);
  if (error) throw new Error(`removeExpiredFiles: ${error.message}`);

  let files = 0;
  const orders = (data ?? []) as OrderRow[];
  for (const order of orders) {
    const versions = await getVersions(order.id);
    const paths = [...order.deliverables, ...versions.flatMap((v) => v.deliverables)].flatMap((d) => (d.path ? [d.path] : []));
    if (paths.length > 0) {
      const { error: removeError } = await db().storage.from(BUCKET_DELIVERABLES).remove(paths);
      if (removeError) {
        console.error(`[orders] could not remove files of expired order ${order.id}`, removeError.message);
        continue; // leave it for the next run
      }
      files += paths.length;
    }

    const project = await getProject(order.project_id);
    const photoPath = project?.data.photoUrl?.split(`/object/public/${BUCKET_UPLOADS}/`)[1];
    if (project && photoPath) {
      await db().storage.from(BUCKET_UPLOADS).remove([decodeURIComponent(photoPath)]);
      await db().from('projects').update({ data: { ...project.data, photoUrl: undefined } }).eq('id', project.id);
    }

    await db().from('order_versions').update({ deliverables: [] }).eq('order_id', order.id);
    await db().from('orders').update({ deliverables: [], files_deleted_at: now }).eq('id', order.id);
  }

  await db().from('sessions').delete().lt('expires_at', now);
  await db().from('login_codes').delete().lt('created_at', new Date(Date.now() - 86_400_000).toISOString());
  return { orders: orders.length, files };
}
