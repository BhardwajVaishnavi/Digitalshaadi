import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CorrectionEditor } from '@/components/CorrectionEditor';
import { saveCorrectionAction } from '../../actions';
import { getOrder, getProject, isUuid } from '@/lib/db';
import { correctionsAllowed, formatInr, TIERS, type TierId } from '@/lib/pricing';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
export const metadata: Metadata = { title: 'Correct an order', robots: { index: false, follow: false } };

export default async function AdminOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const order = await getOrder(id);
  if (!order || order.status !== 'PAID' || order.product === 'PRINT_SAMPLE_KIT') notFound();
  const project = await getProject(order.project_id);
  if (!project) notFound();

  const tier = TIERS[order.product as TierId];
  const used = Number(order.meta.corrections ?? 0);
  const allowed = correctionsAllowed(order.product as TierId, order.bumps);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/admin" className="text-sm text-brand underline">← Back to admin</Link>
      <h1 className="mt-2 text-2xl font-semibold">
        Correct order · {project.data.brideName} &amp; {project.data.groomName}
      </h1>
      <p className="mt-1 text-sm text-stone-600">
        {project.contact_name} · +91 {project.phone} · {project.email ?? 'no email'} · {tier.label} ({formatInr(order.amount_paise)}) · version {order.version} · files: {order.fulfilment}
        {' · '}
        <a className="text-brand underline" href={`/order/${order.id}?k=${order.access_token}`} target="_blank">customer&apos;s order page</a>
      </p>
      <p className={`mt-3 inline-block rounded-lg px-3 py-1.5 text-sm ${used >= allowed ? 'bg-amber-50 text-amber-800' : 'bg-stone-100 text-stone-700'}`}>
        Corrections used: {used} of {allowed} included.
        {used >= allowed && ' This customer has used all free corrections; saving another is your call.'}
      </p>
      {order.deliverables.some((d) => d.kind === 'VIDEO') && (
        <p className="mt-2 text-sm text-amber-800">This order has a delivered video. Saving a correction removes it and puts the order back in the video queue.</p>
      )}
      <div className="mt-6">
        <CorrectionEditor save={saveCorrectionAction.bind(null, order.id)} initial={project.data} initialTemplate={project.template_slug} maxEvents={tier.maxEvents} allowDesignChange />
      </div>
    </div>
  );
}
