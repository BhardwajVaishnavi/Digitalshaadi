import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { CorrectionEditor } from '@/components/CorrectionEditor';
import { whatsappLink } from '@/components/SiteChrome';
import { getOrder, getProject, isUuid } from '@/lib/db';
import { canAccessOrder } from '@/lib/order-access';
import { correctionsLeft, isExpired } from '@/lib/orders';
import { correctionsAllowed, RETENTION_DAYS, TIERS, type TierId } from '@/lib/pricing';
import { saveCustomerEditAction } from './actions';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
export const metadata: Metadata = { title: 'Edit your invitation', robots: { index: false, follow: false } };

export default async function EditOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const order = await getOrder(id);
  const project = order ? await getProject(order.project_id) : null;
  if (!order || !project) notFound();
  if (!(await canAccessOrder(order, project))) redirect(`/login?next=/order/${id}/edit`);
  if (order.status !== 'PAID' || order.product === 'PRINT_SAMPLE_KIT') redirect(`/order/${id}`);

  const tier = TIERS[order.product as TierId];
  const left = correctionsLeft(order);
  const allowed = correctionsAllowed(order.product as TierId, order.bumps);
  const expired = isExpired(order);
  const busy = order.fulfilment === 'PENDING' || order.fulfilment === 'RENDERING';
  const help = whatsappLink(`Hi, I need a correction on my order ${order.id}`);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href={`/order/${order.id}`} className="text-sm text-brand underline">← Back to my invitations</Link>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-brand">Edit your invitation</h1>

      {expired || left <= 0 || busy ? (
        <div className="panel mt-6 max-w-xl">
          <p className="text-stone-700">
            {expired
              ? `This order is more than ${RETENTION_DAYS} days old, so it can no longer be edited.`
              : busy
                ? 'Your files are being prepared right now. Please come back in a minute to make another change.'
                : `You have used all ${allowed} free correction${allowed === 1 ? '' : 's'} in your plan.`}
          </p>
          {!busy && (
            <a href={help} className="btn-primary mt-4">Message us on WhatsApp</a>
          )}
        </div>
      ) : (
        <>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            Fix names, dates, times or venues below. When you save, we remake every image, the PDF and any video, and your current version stays available under “Earlier versions”.
          </p>
          <p className="mt-3 inline-block rounded-lg bg-amber-50 px-3 py-1.5 text-sm text-amber-800">
            Saving uses 1 of your {left} remaining free correction{left === 1 ? '' : 's'}. Check the preview carefully first.
          </p>
          <div className="mt-6">
            <CorrectionEditor
              save={saveCustomerEditAction.bind(null, order.id)}
              initial={project.data}
              initialTemplate={project.template_slug}
              maxEvents={tier.maxEvents}
              allowDesignChange={false}
              saveLabel="Save and remake my invitations"
              savedMessage="Saved. Your new files are being prepared."
              onSavedHref={`/order/${order.id}`}
            />
          </div>
        </>
      )}
    </div>
  );
}
