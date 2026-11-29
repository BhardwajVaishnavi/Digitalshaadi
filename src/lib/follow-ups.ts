import { db, getProject, type OrderRow, type ProjectRow } from './db';
import { sendEmail } from './email';
import { env } from './env';
import { formatInr, RETENTION_DAYS } from './pricing';

/**
 * Emails the system sends on its own initiative, each at most once per order:
 *
 *   - "your files will be removed soon", a week before an order's 60 days run out
 *   - "you did not finish your order", an hour or more after an unpaid checkout
 *     (only when CHECKOUT_REMINDERS=1: contacting people who did not buy is the owner's call)
 *
 * It runs from the daily scheduled job and, so reminders go out within the hour on busy
 * days without needing a frequent scheduler, after new orders and payments too.
 */

const EXPIRY_NOTICE_DAYS = 7;
const REMIND_AFTER_MS = 60 * 60_000;
const REMIND_WITHIN_MS = 48 * 60 * 60_000;

const coupleOf = (p: ProjectRow) => `${p.data.brideName} & ${p.data.groomName}`;
const orderLink = (o: OrderRow) => `${env.appUrl()}/order/${o.id}?k=${o.access_token}`;
const longDate = (iso: string) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));

export const checkoutRemindersOn = () => process.env.CHECKOUT_REMINDERS === '1';

export function videoReadyEmail(couple: string, link: string) {
  return {
    subject: `Your video invitation for ${couple} is ready`,
    text: [`Your video invitation for ${couple} is ready to download and share:`, link, '', 'It is on the same page as your images and PDF.'].join('\n'),
  };
}

function expiryNoticeEmail(couple: string, link: string, expiresAt: string) {
  return {
    subject: `Download your invitations for ${couple} before ${longDate(expiresAt)}`,
    text: [
      `We keep invitation files for ${RETENTION_DAYS} days. Yours for ${couple} will be removed on ${longDate(expiresAt)}.`,
      '',
      'If you still need them, download them now:',
      link,
      '',
      'Nothing else is needed from you. After that date the files and earlier versions are deleted.',
    ].join('\n'),
  };
}

function checkoutReminderEmail(couple: string, link: string, amountPaise: number) {
  return {
    subject: `Your invitations for ${couple} are saved`,
    text: [
      `You designed invitations for ${couple} but did not finish paying, so we saved them for you.`,
      '',
      `Complete your order (${formatInr(amountPaise)}) and download them without the watermark:`,
      link,
      '',
      'This is the only reminder we will send about this order.',
    ].join('\n'),
  };
}

/** Tell the customer their video has arrived (they may have been waiting hours for a hand-made one). */
export async function emailVideoReady(order: OrderRow): Promise<void> {
  const project = await getProject(order.project_id);
  if (!project?.email) return;
  await sendEmail({ to: project.email, ...videoReadyEmail(coupleOf(project), orderLink(order)) });
}

async function sendExpiryNotices(limit: number): Promise<number> {
  const now = Date.now();
  const { data, error } = await db()
    .from('orders')
    .select('*')
    .eq('status', 'PAID')
    .neq('product', 'PRINT_SAMPLE_KIT')
    .gt('expires_at', new Date(now).toISOString())
    .lt('expires_at', new Date(now + EXPIRY_NOTICE_DAYS * 86_400_000).toISOString())
    .is('expiry_notice_at', null)
    .is('files_deleted_at', null)
    .order('expires_at', { ascending: true })
    .limit(limit);
  if (error) throw new Error(`sendExpiryNotices: ${error.message}`);

  let sent = 0;
  for (const order of (data ?? []) as OrderRow[]) {
    // Claim first, so two runs at the same moment cannot both send it.
    const { data: claimed } = await db().from('orders').update({ expiry_notice_at: new Date().toISOString() }).eq('id', order.id).is('expiry_notice_at', null).select('id').maybeSingle();
    if (!claimed) continue;
    const project = await getProject(order.project_id);
    if (!project?.email) continue;
    if (await sendEmail({ to: project.email, ...expiryNoticeEmail(coupleOf(project), orderLink(order), order.expires_at!) })) sent++;
  }
  return sent;
}

async function sendCheckoutReminders(limit: number): Promise<number> {
  const now = Date.now();
  const { data, error } = await db()
    .from('orders')
    .select('*')
    .eq('status', 'CREATED')
    .neq('product', 'PRINT_SAMPLE_KIT')
    .lt('created_at', new Date(now - REMIND_AFTER_MS).toISOString())
    .gt('created_at', new Date(now - REMIND_WITHIN_MS).toISOString())
    .is('reminded_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw new Error(`sendCheckoutReminders: ${error.message}`);
  const orders = (data ?? []) as OrderRow[];

  // One reminder per person, about their most recent attempt, however many times they tried.
  const byAccount = new Map<string, { project: ProjectRow; orders: OrderRow[] }>();
  for (const order of orders) {
    const project = await getProject(order.project_id);
    if (!project?.email) continue;
    const key = project.account_id ?? project.email;
    const group = byAccount.get(key) ?? { project, orders: [] };
    group.orders.push(order);
    byAccount.set(key, group);
  }

  let sent = 0;
  for (const { project, orders: attempts } of byAccount.values()) {
    const newest = attempts[0];
    const { data: claimed } = await db()
      .from('orders')
      .update({ reminded_at: new Date().toISOString() })
      .in('id', attempts.map((o) => o.id))
      .is('reminded_at', null)
      .select('id');
    if (!((claimed ?? []) as Array<{ id: string }>).some((c) => c.id === newest.id)) continue;

    // Someone who went on to pay does not need reminding.
    if (project.account_id && (await hasPaidSince(project.account_id, attempts[attempts.length - 1].created_at))) continue;
    if (await sendEmail({ to: project.email!, ...checkoutReminderEmail(coupleOf(project), orderLink(newest), newest.amount_paise) })) sent++;
  }
  return sent;
}

async function hasPaidSince(accountId: string, since: string): Promise<boolean> {
  const { data: projects } = await db().from('projects').select('id').eq('account_id', accountId);
  const ids = ((projects ?? []) as Array<{ id: string }>).map((p) => p.id);
  if (ids.length === 0) return false;
  const { data } = await db().from('orders').select('id').in('project_id', ids).eq('status', 'PAID').neq('product', 'PRINT_SAMPLE_KIT').gte('paid_at', since).limit(1);
  return (data ?? []).length > 0;
}

export type FollowUpResult = { expiryNotices: number; checkoutReminders: number };

/** Send whatever is due. Each part fails on its own without stopping the other. */
export async function sendDueFollowUps(limit = 30): Promise<FollowUpResult> {
  const result: FollowUpResult = { expiryNotices: 0, checkoutReminders: 0 };
  try {
    result.expiryNotices = await sendExpiryNotices(limit);
  } catch (err) {
    console.error('[follow-ups] expiry notices failed', err);
  }
  if (checkoutRemindersOn()) {
    try {
      result.checkoutReminders = await sendCheckoutReminders(limit);
    } catch (err) {
      console.error('[follow-ups] checkout reminders failed', err);
    }
  }
  return result;
}

let lastRun = 0;

/** For busy request paths: runs the follow-ups at most once every ten minutes per server instance. */
export async function sendDueFollowUpsOccasionally(): Promise<void> {
  if (Date.now() - lastRun < 10 * 60_000) return;
  lastRun = Date.now();
  await sendDueFollowUps();
}
