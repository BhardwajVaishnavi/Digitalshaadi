import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { InvoiceDocument } from '@/components/InvoiceDocument';
import { isUuid } from '@/lib/db';
import { env } from '@/lib/env';
import { getInvoice } from '@/lib/invoices';
import { secretsMatch } from '@/lib/secure';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { robots: { index: false, follow: false } };

/** Internal page the headless browser prints to the invoice PDF. Needs the render secret. */
export default async function InvoiceRenderPage({ params, searchParams }: { params: Promise<{ orderId: string }>; searchParams: Promise<{ secret?: string }> }) {
  const [{ orderId }, { secret }] = await Promise.all([params, searchParams]);
  if (!secretsMatch(secret, env.renderSecret()) || !isUuid(orderId)) notFound();
  const invoice = await getInvoice(orderId);
  if (!invoice) notFound();
  return <InvoiceDocument invoice={invoice} />;
}
