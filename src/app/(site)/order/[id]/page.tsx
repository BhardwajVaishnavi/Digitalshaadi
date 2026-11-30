import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { after } from 'next/server';
import { InviteCard } from '@/components/InviteCard';
import { AutoRefresh, LeadForm, PurchasePixel, RetryPayment, SampleKitForm, UpsellCard } from '@/components/OrderClient';
import { PrivateLink, ShareFiles } from '@/components/OrderShare';
import { whatsappLink } from '@/components/SiteChrome';
import { fetchCashfreeOrder, rupeesToPaise } from '@/lib/cashfree';
import { getOrder, getProject, isUuid, type OrderRow } from '@/lib/db';
import { env } from '@/lib/env';
import { canAccessOrder } from '@/lib/order-access';
import { correctionsLeft, downloadLinks, fulfilOrder, getVersions, isExpired, kickVideo, markOrderPaid, orderProgress, purchaseEventId, videoNeedsKick } from '@/lib/orders';
import { formatInr, PRINT_SAMPLE_KIT, RETENTION_DAYS, TIERS, type TierId } from '@/lib/pricing';
import { daysUntil, formatDate, primaryCity, primaryWeddingDate } from '@/lib/schema';
import { templateOrDefault } from '@/lib/templates/registry';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
export const metadata: Metadata = { title: 'Your order', robots: { index: false, follow: false } };

const KIND_ICON = { IMAGE: '🖼️', PDF: '📄', VIDEO: '🎬' } as const;

export default async function OrderPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ k?: string }> }) {
  const [{ id }, { k }] = await Promise.all([params, searchParams]);
  if (!isUuid(id)) notFound();
  let order = await getOrder(id);
  const owner = order ? await getProject(order.project_id) : null;
  if (!order || !owner) notFound();
  // Two ways in: the private link's key (normally in a cookie by now; the middleware moves it
  // there so it never stays in the address bar), or being logged in to the order's account.
  if (!(await canAccessOrder(order, owner, k))) notFound();

  // The webhook normally marks the order paid first. If the customer lands here before it
  // arrives, confirm directly with Cashfree so they never see "unpaid" after paying.
  let retrySessionId: string | null = null;
  if (order.status === 'CREATED') {
    try {
      const cf = await fetchCashfreeOrder(order.cashfree_order_id);
      if (cf.order_status === 'PAID' && rupeesToPaise(cf.order_amount) === order.amount_paise) {
        await markOrderPaid(order, null);
        order = (await getOrder(id)) as OrderRow;
      } else if (cf.order_status === 'ACTIVE') {
        retrySessionId = cf.payment_session_id;
      }
    } catch (err) {
      console.error('[order page] could not verify payment with Cashfree', err);
    }
  }

  const project = owner;
  const wedding = project.data;
  const template = templateOrDefault(project.template_slug);
  const isKit = order.product === 'PRINT_SAMPLE_KIT';
  const paid = order.status === 'PAID';
  const preparing = paid && !isKit && (order.fulfilment === 'PENDING' || order.fulfilment === 'RENDERING');

  if (preparing) {
    const orderId = order.id;
    after(() => fulfilOrder(orderId));
  } else if (videoNeedsKick(order)) {
    // Safety net: if the first push to the video renderer was lost, the waiting customer's page sends another.
    const orderId = order.id;
    after(() => kickVideo(orderId));
  }

  const couple = `${wedding.brideName} & ${wedding.groomName}`;
  const weddingDate = primaryWeddingDate(wedding);
  const city = primaryCity(wedding);
  const daysLeft = daysUntil(weddingDate);
  const help = whatsappLink(`Hi, I need help with my order ${order.id}`);

  /* ---------------- unpaid ---------------- */
  if (!paid) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14 text-center">
        <h1 className="font-serif text-3xl font-semibold text-brand">Your payment is not complete yet</h1>
        <p className="mt-3 text-stone-600">
          {isKit
            ? `Complete the payment of ${formatInr(order.amount_paise)} to confirm your printed sample kit.`
            : `We have saved the invitations for ${couple}. Complete the payment of ${formatInr(order.amount_paise)} to remove the watermark and download your files.`}
        </p>
        <div className="mt-6 flex flex-col items-center gap-3">
          {retrySessionId ? <RetryPayment paymentSessionId={retrySessionId} label={`Pay ${formatInr(order.amount_paise)} now`} /> : <Link href="/create" className="btn-primary">Start again</Link>}
          <a href={help} className="text-sm text-brand underline">Paid already? Message us on WhatsApp</a>
        </div>
      </div>
    );
  }

  /* ---------------- print sample kit ---------------- */
  if (isKit) {
    const parentId = typeof order.meta.parentOrderId === 'string' ? order.meta.parentOrderId : null;
    const parent = parentId && isUuid(parentId) ? await getOrder(parentId) : null;
    return (
      <div className="mx-auto max-w-xl px-4 py-14 text-center">
        <PurchasePixel orderId={order.id} eventId={purchaseEventId(order.id)} value={order.amount_paise / 100} product={order.product} />
        <h1 className="font-serif text-3xl font-semibold text-brand">Your sample kit is confirmed 🎉</h1>
        <p className="mt-3 text-stone-600">
          We received {formatInr(order.amount_paise)}. Our print team will call you on +91 {project.phone} to confirm the address and dispatch your kit. The full amount is adjusted against your bulk print order.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3">
          {parent && parent.project_id === order.project_id && (
            <Link href={`/order/${parent.id}?k=${parent.access_token}`} className="btn-primary">Back to my invitations</Link>
          )}
          <a href={whatsappLink(`Hi, I ordered a print sample kit (order ${order.id})`)} className="text-sm text-brand underline">Chat with our print team</a>
          <a href={`/order/${order.id}/invoice`} className="text-sm text-brand underline">Download your invoice (PDF)</a>
        </div>
      </div>
    );
  }

  /* ---------------- paid digital order ---------------- */
  const expired = isExpired(order);
  const links = preparing || expired ? [] : await downloadLinks(order);
  const editsLeft = correctionsLeft(order);
  // Earlier versions and their files, for as long as the order is kept.
  const versions = expired ? [] : await Promise.all((await getVersions(order.id)).map(async (v) => ({ ...v, links: await downloadLinks(v) })));
  // One tap to send every card for this family's side into WhatsApp.
  const shareAll = links
    .filter((l) => l.kind === 'IMAGE' && l.file && !l.label.startsWith('Other family'))
    .map((l) => ({ href: l.href, filename: l.file!.name, type: l.file!.type }));
  const tier = TIERS[order.product as TierId];
  const awaitingVideo = order.fulfilment === 'VIDEO_PENDING';
  // Being rendered automatically right now (as opposed to waiting for the team).
  const videoOnItsWay = awaitingVideo && (order.video_status === 'PENDING' || order.video_status === 'RENDERING');
  const express = order.bumps.includes('EXPRESS');
  const productionWindow = daysLeft === null || daysLeft >= 45;
  const printWindow = daysLeft === null || daysLeft >= 12;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PurchasePixel orderId={order.id} eventId={purchaseEventId(order.id)} value={order.amount_paise / 100} product={order.product} />
      {(preparing || awaitingVideo) && <AutoRefresh orderId={order.id} progress={orderProgress(order)} everyMs={preparing ? 4000 : videoOnItsWay ? 8000 : 30000} />}

      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Payment received · {formatInr(order.amount_paise)}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-brand sm:text-4xl">Congratulations, {couple}!</h1>
        <p className="mt-2 text-sm text-stone-600">
          {tier.label} · {template.title}
          {order.version > 1 && ` · version ${order.version}`}
          {order.expires_at && !expired && ` · available until ${new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(order.expires_at))}`}
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-xl shadow-lg ring-1 ring-black/5 lg:mx-0 lg:self-start">
          <InviteCard template={template} wedding={wedding} event={wedding.events[0]} watermark={false} />
        </div>

        <div className="space-y-6">
          <section className="panel">
            <h2 className="font-serif text-2xl font-semibold text-brand">Your invitations</h2>
            {preparing && (
              <div className="mt-4 flex items-center gap-3 rounded-lg bg-brand-light px-4 py-4 text-sm text-brand" role="status">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                Preparing your high-quality files. This usually takes under a minute; the page updates by itself.
              </div>
            )}
            {expired && (
              <div className="mt-4 rounded-lg bg-stone-100 px-4 py-3 text-sm text-stone-700">
                Files are kept for {RETENTION_DAYS} days after payment, and this order is older than that, so its files have been removed.{' '}
                <a href={help} className="text-brand underline">Message us</a> if you need them again.
              </div>
            )}
            {order.fulfilment === 'FAILED' && !expired && (
              <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                We hit a problem preparing your files. Our team has been alerted and will send them to you on WhatsApp shortly.{' '}
                <a href={help} className="underline">Message us</a>
              </div>
            )}
            {shareAll.length > 1 && (
              <div className="mt-4">
                <ShareFiles primary files={shareAll} label={`Share all ${shareAll.length} images on WhatsApp`} title={`Wedding invitations · ${couple}`} />
              </div>
            )}
            {links.length > 0 && (
              <ul className="mt-4 divide-y divide-stone-100">
                {links.map((l) => (
                  <li key={l.href} className="flex items-center justify-between gap-3 py-3">
                    <span className="text-sm">
                      <span className="mr-2" aria-hidden>{KIND_ICON[l.kind]}</span>
                      {l.label}
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {l.file && <ShareFiles files={[{ href: l.href, filename: l.file.name, type: l.file.type }]} label="Share" title={`${couple} · ${l.label}`} />}
                      <a href={l.href} className="btn-outline !px-4 !py-1.5" target={l.kind === 'VIDEO' ? '_blank' : undefined} rel="noopener">
                        Download
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {awaitingVideo && videoOnItsWay && (
              <p className="mt-4 flex items-center gap-3 rounded-lg bg-brand-light px-4 py-3 text-sm text-brand" role="status">
                <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                Your video invitation is being created and will appear here in a few minutes. Your images and PDF are ready now.
              </p>
            )}
            {awaitingVideo && !videoOnItsWay && (
              <p className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
                🎬 Your video invitation is being crafted and will appear here {express ? 'within 2 hours (9 AM – 9 PM)' : 'within 24 hours'}. We will also message you on WhatsApp.
              </p>
            )}
            {!expired && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 p-4">
                <div className="text-sm">
                  <p className="font-medium">Spotted a mistake?</p>
                  <p className="text-xs text-stone-600">
                    {editsLeft > 0
                      ? `Fix names, dates or venues yourself. You have ${editsLeft} free correction${editsLeft === 1 ? '' : 's'} left.`
                      : 'You have used the free corrections in your plan. Message us and we will help.'}
                  </p>
                </div>
                {editsLeft > 0 ? (
                  <Link href={`/order/${order.id}/edit`} prefetch={false} className="btn-outline !px-4 !py-2">Edit details</Link>
                ) : (
                  <a href={help} className="btn-outline !px-4 !py-2">Message us</a>
                )}
              </div>
            )}
            {versions.length > 0 && (
              <details className="mt-4 rounded-xl border border-stone-200 p-4">
                <summary className="cursor-pointer text-sm font-medium text-brand">Earlier versions ({versions.length})</summary>
                <div className="mt-3 space-y-4">
                  {versions.map((v) => (
                    <div key={v.id}>
                      <p className="text-sm font-medium">
                        Version {v.version} · {v.data.brideName} &amp; {v.data.groomName}
                        <span className="ml-2 text-xs font-normal text-stone-500">
                          replaced {new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date(v.created_at))}
                        </span>
                      </p>
                      {v.links.length === 0 ? (
                        <p className="text-xs text-stone-500">No files were ready for this version.</p>
                      ) : (
                        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                          {v.links.map((l) => (
                            <li key={l.href}>
                              <a href={l.href} className="text-brand underline" rel="noopener">{l.label}</a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </details>
            )}
            {!expired && (
              <div className="mt-5">
                <PrivateLink link={`${env.appUrl()}/order/${order.id}?k=${order.access_token}`} couple={couple} />
              </div>
            )}
            <p className="mt-4 text-xs text-stone-500">
              <a href={`/order/${order.id}/invoice`} className="text-brand underline">Download your invoice (PDF)</a>
              {' · '}
              You can also <Link href="/account" prefetch={false} className="text-brand underline">log in with your email</Link> any time to find everything you have made.
            </p>
          </section>

          {printWindow && (
            <UpsellCard eyebrow="Matching printed cards" title="See this design on real card stock">
              <p>
                {PRINT_SAMPLE_KIT.blurb} Printed cards include a QR code that opens your digital invitation.
              </p>
              <SampleKitForm orderId={order.id} token={order.access_token} priceLabel={formatInr(PRINT_SAMPLE_KIT.pricePaise)} />
              <details className="rounded-lg border border-stone-200 p-3">
                <summary className="cursor-pointer font-medium text-brand">Already know what you need? Get a print quote</summary>
                <div className="mt-3">
                  <LeadForm
                    orderId={order.id}
                    token={order.access_token}
                    kind="PRINT_CARDS"
                    cta="Request my quote"
                    doneMessage="Thank you! Our print team will WhatsApp you a quote within 2 working hours."
                    hidden={{ Design: template.title }}
                    fields={[
                      { name: 'product', label: 'What do you need?', type: 'select', required: true, options: ['Printed cards', 'Gift invite boxes', 'Both cards and boxes'] },
                      { name: 'quantity', label: 'Quantity', type: 'select', required: true, options: ['25–50', '50–100', '100–200', '200–500', '500+'] },
                      { name: 'budget', label: 'Budget per piece', type: 'select', options: ['Under ₹50', '₹50–150', '₹150–400', '₹400+'] },
                      { name: 'notes', label: 'Anything else?', type: 'textarea', placeholder: 'Delivery city, date needed by…' },
                    ]}
                  />
                </div>
              </details>
            </UpsellCard>
          )}

          {productionWindow ? (
            <UpsellCard eyebrow="Photography & films" title="Check our team's availability for your wedding">
              <p>
                Pre-wedding shoots, candid photography and cinematic wedding films
                {weddingDate ? ` for ${formatDate(weddingDate)}` : ''}
                {city ? ` in ${city}` : ''}. Tell us what you need and get a free 15-minute call with our creative lead.
              </p>
              <LeadForm
                orderId={order.id}
                token={order.access_token}
                kind="PRODUCTION"
                cta="Check availability"
                doneMessage="Thank you! Our creative lead will call you within 24 hours to check dates."
                hidden={{ 'Wedding date': weddingDate ?? 'Not given', City: city ?? 'Not given' }}
                fields={[
                  { name: 'service', label: 'What are you looking for?', type: 'select', required: true, options: ['Pre-wedding shoot', 'Wedding photography', 'Wedding film', 'Photo + film package', 'Not sure yet'] },
                  { name: 'budget', label: 'Approximate budget', type: 'select', options: ['Under ₹50,000', '₹50,000 – ₹1.5 lakh', '₹1.5 – ₹5 lakh', '₹5 lakh+'] },
                  { name: 'booked', label: 'Photographer already booked?', type: 'select', options: ['Not yet', 'Yes, but open to add-ons', 'Yes, fully booked'] },
                  { name: 'callTime', label: 'Best time to call', placeholder: 'e.g. evenings after 6 PM' },
                ]}
              />
            </UpsellCard>
          ) : (
            <UpsellCard eyebrow="Last-minute add-ons" title="Make your wedding week unforgettable">
              <p>Your wedding is close, and these can still be booked: Instagram reels, a same-day edit film played at your reception, or drone coverage.</p>
              <LeadForm
                orderId={order.id}
                token={order.access_token}
                kind="ADDON"
                cta="Ask for a quick quote"
                doneMessage="Thank you! We will WhatsApp you options and prices today."
                hidden={{ 'Wedding date': weddingDate ?? 'Not given', City: city ?? 'Not given' }}
                fields={[
                  { name: 'service', label: 'What interests you?', type: 'select', required: true, options: ['Instagram reels package', 'Same-day edit film', 'Drone coverage', 'Extra photographer', 'Something else'] },
                  { name: 'notes', label: 'Anything else?', placeholder: 'Which function, how many hours…' },
                ]}
              />
            </UpsellCard>
          )}
        </div>
      </div>
    </div>
  );
}
