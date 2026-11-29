'use server';

import { revalidatePath } from 'next/cache';
import { db, isUuid } from '@/lib/db';
import { attachVideo } from '@/lib/orders';

const LEAD_STATUSES = ['NEW', 'CONTACTED', 'QUOTE_SENT', 'WON', 'LOST', 'SAMPLE_PAID'];

/** Attach the finished video link to an order and mark it delivered. (Route is behind admin auth.) */
export async function attachVideoAction(formData: FormData): Promise<void> {
  const orderId = String(formData.get('orderId') ?? '');
  const url = String(formData.get('url') ?? '').trim();
  if (!isUuid(orderId) || !/^https:\/\/\S+$/.test(url) || url.length > 1000) return;
  await attachVideo(orderId, url);
  revalidatePath('/admin');
}

export async function setLeadStatusAction(formData: FormData): Promise<void> {
  const leadId = String(formData.get('leadId') ?? '');
  const status = String(formData.get('status') ?? '');
  if (!isUuid(leadId) || !LEAD_STATUSES.includes(status)) return;
  const { error } = await db().from('leads').update({ status }).eq('id', leadId);
  if (error) throw new Error(`setLeadStatus: ${error.message}`);
  revalidatePath('/admin');
}

/** Put a failed render back in the queue; it is picked up when the order page is next opened. */
export async function retryFulfilmentAction(formData: FormData): Promise<void> {
  const orderId = String(formData.get('orderId') ?? '');
  if (!isUuid(orderId)) return;
  const { error } = await db().from('orders').update({ fulfilment: 'PENDING', fulfil_attempts: 0 }).eq('id', orderId).eq('fulfilment', 'FAILED');
  if (error) throw new Error(`retryFulfilment: ${error.message}`);
  revalidatePath('/admin');
}
