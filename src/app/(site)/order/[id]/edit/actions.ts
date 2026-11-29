'use server';

import { revalidatePath } from 'next/cache';
import { after } from 'next/server';
import { getOrder, getProject, isUuid } from '@/lib/db';
import { canAccessOrder } from '@/lib/order-access';
import { applyCorrection, fulfilOrder, type CorrectionResult } from '@/lib/orders';

/**
 * A customer corrects their own invitation. Allowed for whoever holds the order's private
 * link or is logged in to its account; limited to details (not the design), to the plan's
 * free corrections, and to the 60-day window (applyCorrection enforces those).
 */
export async function saveCustomerEditAction(orderId: string, wedding: unknown): Promise<CorrectionResult> {
  if (!isUuid(orderId)) return { ok: false, error: 'Order not found.' };
  try {
    const order = await getOrder(orderId);
    const project = order ? await getProject(order.project_id) : null;
    if (!order || !project || !(await canAccessOrder(order, project))) return { ok: false, error: 'Order not found.' };

    const result = await applyCorrection(orderId, wedding, null, 'customer');
    if (result.ok) {
      after(() => fulfilOrder(orderId));
      revalidatePath(`/order/${orderId}`);
      revalidatePath('/account');
    }
    return result;
  } catch (err) {
    console.error('[order edit] failed', err);
    return { ok: false, error: 'Could not save your changes. Please try again.' };
  }
}
