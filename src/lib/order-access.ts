import { cookies } from 'next/headers';
import { getAccount } from './auth';
import type { OrderRow, ProjectRow } from './db';
import { orderCookieName } from './order-cookie';
import { secretsMatch } from './secure';

/**
 * May this visitor see the order? Two ways in:
 *   - the order's private link (its secret key, normally held in a cookie by now), or
 *   - being logged in to the account the order belongs to.
 */
export async function canAccessOrder(order: OrderRow, project: ProjectRow, keyFromLink?: string): Promise<boolean> {
  const key = keyFromLink ?? (await cookies()).get(orderCookieName(order.id))?.value;
  if (secretsMatch(key, order.access_token)) return true;
  if (!project.account_id) return false;
  const account = await getAccount();
  return account?.id === project.account_id;
}
