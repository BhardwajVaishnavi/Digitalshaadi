'use server';

import { revalidatePath } from 'next/cache';
import { after } from 'next/server';
import { db, isUuid } from '@/lib/db';
import { applyCorrection, attachVideo, fulfilOrder, type CorrectionResult } from '@/lib/orders';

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
  // The sale amount only means something for a won lead; it feeds the experiment scorecard.
  const rupees = Number(String(formData.get('wonValue') ?? '').replace(/[,\s₹]/g, ''));
  const wonValuePaise = status === 'WON' && Number.isFinite(rupees) && rupees > 0 && rupees <= 1_00_00_000 ? Math.round(rupees * 100) : null;
  const notes = String(formData.get('notes') ?? '').trim().slice(0, 500) || null;
  const { error } = await db().from('leads').update({ status, won_value_paise: wonValuePaise, notes }).eq('id', leadId);
  if (error) throw new Error(`setLeadStatus: ${error.message}`);
  revalidatePath('/admin');
  revalidatePath('/admin/scorecard');
}

/** Put a failed render back in the queue; it is picked up when the order page is next opened. */
export async function retryFulfilmentAction(formData: FormData): Promise<void> {
  const orderId = String(formData.get('orderId') ?? '');
  if (!isUuid(orderId)) return;
  const { error } = await db().from('orders').update({ fulfilment: 'PENDING', fulfil_attempts: 0 }).eq('id', orderId).eq('fulfilment', 'FAILED');
  if (error) throw new Error(`retryFulfilment: ${error.message}`);
  revalidatePath('/admin');
}

/**
 * Save corrected wedding details for a paid order and render its files again.
 * Returns a message instead of throwing so the editor can show what to fix.
 */
export async function saveCorrectionAction(orderId: string, wedding: unknown, templateSlug: string): Promise<CorrectionResult> {
  if (!isUuid(orderId) || typeof templateSlug !== 'string') return { ok: false, error: 'Order not found.' };
  try {
    const result = await applyCorrection(orderId, wedding, templateSlug);
    if (result.ok) {
      // Render in the background so the editor gets its answer straight away.
      after(() => fulfilOrder(orderId));
      revalidatePath('/admin');
      revalidatePath(`/admin/orders/${orderId}`);
    }
    return result;
  } catch (err) {
    console.error('[admin] correction failed', err);
    return { ok: false, error: 'Could not save the correction. Please try again.' };
  }
}
