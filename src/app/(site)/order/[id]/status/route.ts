import { after, NextResponse, type NextRequest } from 'next/server';
import { getOrder, getProject, isUuid } from '@/lib/db';
import { canAccessOrder } from '@/lib/order-access';
import { fulfilOrder, kickVideo, orderProgress, videoNeedsKick } from '@/lib/orders';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Where an order's files are, as one short string. The order page polls this while files are
 * being prepared, so it can tell when the page it shows has fallen behind.
 * Like the page itself, it also restarts work that seems to have stopped (both calls are safe to repeat).
 */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const notFound = () => NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (!isUuid(id)) return notFound();
  const order = await getOrder(id);
  const project = order ? await getProject(order.project_id) : null;
  if (!order || !project || !(await canAccessOrder(order, project))) return notFound();
  const preparing = order.status === 'PAID' && order.product !== 'PRINT_SAMPLE_KIT' && (order.fulfilment === 'PENDING' || order.fulfilment === 'RENDERING');
  if (preparing) after(() => fulfilOrder(order.id));
  else if (videoNeedsKick(order)) after(() => kickVideo(order.id));
  return NextResponse.json({ progress: orderProgress(order) }, { headers: { 'cache-control': 'private, no-store' } });
}
