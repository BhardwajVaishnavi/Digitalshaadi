import { NextResponse, type NextRequest } from 'next/server';
import { getOrder, getProject, isUuid } from '@/lib/db';
import { env } from '@/lib/env';
import { ensureInvoice } from '@/lib/invoices';
import { canAccessOrder } from '@/lib/order-access';
import { renderA4Pdf } from '@/lib/render';

export const runtime = 'nodejs';
export const maxDuration = 60;

/** The order's invoice (or receipt) as a PDF, for whoever may see the order. */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const notFound = () => new NextResponse('Not found', { status: 404 });
  if (!isUuid(id)) return notFound();
  const order = await getOrder(id);
  const project = order ? await getProject(order.project_id) : null;
  if (!order || !project || order.status !== 'PAID' || !(await canAccessOrder(order, project))) return notFound();

  try {
    const invoice = await ensureInvoice(order);
    if (!invoice) return notFound();
    const pdf = await renderA4Pdf(`${env.appUrl()}/render/invoice/${order.id}?secret=${encodeURIComponent(env.renderSecret())}`);
    const filename = `${invoice.kind === 'TAX_INVOICE' ? 'invoice' : 'receipt'}-${invoice.number.replace(/\//g, '-')}.pdf`;
    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        'content-type': 'application/pdf',
        'content-disposition': `attachment; filename="${filename}"`,
        'cache-control': 'private, no-store',
      },
    });
  } catch (err) {
    console.error(`[invoice] could not produce invoice for ${id}`, err);
    return new NextResponse('We could not prepare your invoice just now. Please try again in a minute.', { status: 503 });
  }
}
