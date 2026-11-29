import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { db, type LeadRow, type OrderRow, type ProjectRow } from '@/lib/db';
import { scoreLead } from '@/lib/leads';
import { formatInr } from '@/lib/pricing';
import { primaryCity, primaryWeddingDate } from '@/lib/schema';
import { attachVideoAction, retryFulfilmentAction, setLeadStatusAction } from './actions';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } };

type OrderWithProject = OrderRow & { projects: ProjectRow };
type LeadWithProject = LeadRow & { projects: ProjectRow };

const when = (iso: string) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date(iso));

const wa = (phone: string, text: string) => `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`;

function Section({ title, count, hint, children }: { title: string; count: number; hint: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">
        {title} <span className="ml-1 rounded-full bg-stone-200 px-2 py-0.5 text-xs">{count}</span>
      </h2>
      <p className="text-sm text-stone-500">{hint}</p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200 bg-white">{children}</div>
    </section>
  );
}

function Who({ p }: { p: ProjectRow }) {
  return (
    <>
      <div className="font-medium">{p.contact_name}</div>
      <div className="text-xs text-stone-500">
        {p.data.brideName} &amp; {p.data.groomName} · {primaryWeddingDate(p.data) ?? 'no date'} · {primaryCity(p.data) ?? 'no city'}
      </div>
    </>
  );
}

const th = 'px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-stone-500';
const td = 'px-3 py-2 align-top text-sm';
const empty = (text: string) => <p className="px-4 py-6 text-sm text-stone-500">{text}</p>;

/**
 * Find a customer's orders by mobile number, email or name, across the whole history.
 * For "I lost my link" and "where is my order" calls.
 */
async function searchOrders(query: string): Promise<OrderWithProject[]> {
  // Only letters, digits and a few safe characters go into the database filter.
  const clean = query.replace(/[^\p{L}\p{N}@.+_\- ]/gu, '').trim();
  const digits = query.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  const parts: string[] = [];
  if (clean.length >= 2) parts.push(`contact_name.ilike."*${clean}*"`, `email.ilike."*${clean}*"`);
  if (digits.length >= 4) parts.push(`phone.ilike."*${digits}*"`);
  if (parts.length === 0) return [];

  const { data: projects, error } = await db().from('projects').select('id').or(parts.join(',')).limit(100);
  if (error) throw new Error(error.message);
  const ids = ((projects ?? []) as Array<{ id: string }>).map((p) => p.id);
  if (ids.length === 0) return [];
  const { data, error: orderError } = await db().from('orders').select('*, projects(*)').in('project_id', ids).order('created_at', { ascending: false }).limit(100);
  if (orderError) throw new Error(orderError.message);
  return (data ?? []) as OrderWithProject[];
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? '').trim().slice(0, 80);
  const found = q ? await searchOrders(q) : null;
  const since = new Date(Date.now() - 14 * 86_400_000).toISOString();
  const [ordersRes, leadsRes] = await Promise.all([
    db().from('orders').select('*, projects(*)').gte('created_at', since).order('created_at', { ascending: false }).limit(300),
    db().from('leads').select('*, projects(*)').order('created_at', { ascending: false }).limit(200),
  ]);
  if (ordersRes.error) throw new Error(ordersRes.error.message);
  if (leadsRes.error) throw new Error(leadsRes.error.message);
  const orders = (ordersRes.data ?? []) as OrderWithProject[];
  const leads = (leadsRes.data ?? []) as LeadWithProject[];

  const paid = orders.filter((o) => o.status === 'PAID');
  // Orders the automatic renderer is still working on are not the team's job yet.
  // A render still unfinished 20 minutes after payment is treated as stuck and shown to the team too.
  const stuck = (o: OrderWithProject) => Boolean(o.paid_at) && Date.now() - new Date(o.paid_at!).getTime() > 20 * 60_000;
  const videoQueue = paid.filter((o) => o.fulfilment === 'VIDEO_PENDING' && (o.video_status === 'FAILED' || stuck(o)));
  const videoRendering = paid.filter((o) => o.fulfilment === 'VIDEO_PENDING' && !videoQueue.includes(o)).length;
  const failed = paid.filter((o) => o.fulfilment === 'FAILED');
  // Unpaid checkouts whose phone number never went on to pay: the abandoned-cart call list.
  const paidPhones = new Set(paid.map((o) => o.projects.phone));
  const seen = new Set<string>();
  const abandoned = orders.filter((o) => {
    if (o.status !== 'CREATED' || paidPhones.has(o.projects.phone) || seen.has(o.projects.phone)) return false;
    seen.add(o.projects.phone);
    return true;
  });
  const revenue = paid.reduce((sum, o) => sum + o.amount_paise, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Digital Shaadi Cards · Admin</h1>
        <span className="flex flex-wrap gap-2">
          <a href="/admin/invoices.csv" className="btn-outline !px-4 !py-2">Invoice register (CSV)</a>
          <a href="/admin/scorecard" className="btn-outline !px-4 !py-2">Experiment scorecard →</a>
        </span>
      </div>

      <form method="get" action="/admin" className="mt-4 flex flex-wrap gap-2" role="search">
        <input name="q" defaultValue={q} placeholder="Find a customer: mobile number, email or name" aria-label="Find a customer by mobile number, email or name" className="input !w-full sm:!w-96" />
        <button className="btn-primary !px-4 !py-2">Search</button>
        {q && <a href="/admin" className="btn-outline !px-4 !py-2">Clear</a>}
      </form>

      {found && (
        <Section title={`Orders matching “${q}”`} count={found.length} hint="Every order from matching customers, newest first, including ones older than 14 days. Send “open” to a customer who lost their link.">
          {found.length === 0 ? empty('No customer matches that. Try the 10-digit mobile number or the email they used at checkout.') : (
            <table className="w-full">
              <thead><tr><th className={th}>Created</th><th className={th}>Customer</th><th className={th}>Order</th><th className={th}>Status</th></tr></thead>
              <tbody className="divide-y divide-stone-100">
                {found.map((o) => (
                  <tr key={o.id}>
                    <td className={td}>{when(o.created_at)}</td>
                    <td className={td}><Who p={o.projects} /><div className="text-xs text-stone-500">+91 {o.projects.phone} · {o.projects.email ?? 'no email'}</div></td>
                    <td className={td}>{o.product} · {formatInr(o.amount_paise)}{o.version > 1 && <div className="text-xs text-stone-500">version {o.version}</div>}</td>
                    <td className={td}>
                      {o.status === 'PAID' ? o.fulfilment : 'NOT PAID'}
                      {o.files_deleted_at && <span className="text-xs text-stone-500"> · files removed after 60 days</span>}
                      {' · '}
                      <a className="text-brand underline" href={`/order/${o.id}?k=${o.access_token}`} target="_blank">open</a>
                      {o.status === 'PAID' && o.product !== 'PRINT_SAMPLE_KIT' && (
                        <>
                          {' · '}
                          <a className="text-brand underline" href={`/admin/orders/${o.id}`}>correct details</a>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Section>
      )}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Revenue (14 days)', formatInr(revenue)],
          ['Paid orders', String(paid.length)],
          ['Checkout → paid', orders.length ? `${Math.round((paid.length / orders.length) * 100)}%` : '–'],
          ['Open leads', String(leads.filter((l) => !['WON', 'LOST'].includes(l.status)).length)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-stone-200 bg-white p-4">
            <div className="text-xs uppercase tracking-wide text-stone-500">{label}</div>
            <div className="mt-1 text-2xl font-semibold text-brand">{value}</div>
          </div>
        ))}
      </div>

      <Section
        title="Videos to make"
        count={videoQueue.length}
        hint={`Paid orders that need a video made by hand. Paste the link to the finished video (Google Drive, storage URL) to deliver it.${videoRendering ? ` ${videoRendering} more being rendered automatically right now.` : ''}`}
      >
        {videoQueue.length === 0 ? empty('No videos waiting.') : (
          <table className="w-full">
            <thead><tr><th className={th}>Paid</th><th className={th}>Customer</th><th className={th}>Design</th><th className={th}>Deliver</th></tr></thead>
            <tbody className="divide-y divide-stone-100">
              {videoQueue.map((o) => (
                <tr key={o.id}>
                  <td className={td}>
                    {o.paid_at ? when(o.paid_at) : '–'}
                    {o.bumps.includes('EXPRESS') && <div className="mt-1 inline-block rounded bg-red-100 px-1.5 py-0.5 text-xs font-semibold text-red-700">EXPRESS · 2 hrs</div>}
                  </td>
                  <td className={td}><Who p={o.projects} /><a className="text-xs text-brand underline" href={`/order/${o.id}?k=${o.access_token}`} target="_blank">Open order page</a>{' · '}<a className="text-xs text-brand underline" href={`/admin/orders/${o.id}`}>Correct details</a></td>
                  <td className={td}>{o.projects.template_slug}<div className="text-xs text-stone-500">{o.projects.data.events.length} function(s){o.bumps.includes('OTHER_SIDE') ? ' · both families' : ''}</div></td>
                  <td className={td}>
                    <form action={attachVideoAction} className="flex gap-2">
                      <input type="hidden" name="orderId" value={o.id} />
                      <input name="url" type="url" required placeholder="https://…" aria-label="Video link" className="input !w-56 !py-1.5 !text-sm" />
                      <button className="btn-primary !px-3 !py-1.5">Deliver</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Section>

      {failed.length > 0 && (
        <Section title="Failed renders" count={failed.length} hint="These customers have paid but have no files. Retry, then open the order page to trigger rendering.">
          <table className="w-full">
            <tbody className="divide-y divide-stone-100">
              {failed.map((o) => (
                <tr key={o.id}>
                  <td className={td}><Who p={o.projects} /></td>
                  <td className={td}><a className="text-brand underline" href={wa(o.projects.phone, 'Hi! Your invitations are almost ready — we are sending them shortly.')} target="_blank">WhatsApp +91 {o.projects.phone}</a></td>
                  <td className={td}>
                    <form action={retryFulfilmentAction} className="flex items-center gap-3">
                      <input type="hidden" name="orderId" value={o.id} />
                      <button className="btn-outline !px-3 !py-1.5">Retry</button>
                      <a className="text-xs text-brand underline" href={`/order/${o.id}?k=${o.access_token}`} target="_blank">Open order page</a>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      )}

      <Section title="Upsell leads" count={leads.length} hint="Print, gift box and production enquiries, newest first. When a lead is won, enter what it sold for: that feeds the scorecard.">
        {leads.length === 0 ? empty('No leads yet.') : (
          <table className="w-full">
            <thead><tr><th className={th}>When</th><th className={th}>Score</th><th className={th}>Customer</th><th className={th}>Wants</th><th className={th}>Status</th></tr></thead>
            <tbody className="divide-y divide-stone-100">
              {leads.map((l) => (
                <tr key={l.id}>
                  <td className={td}>{when(l.created_at)}</td>
                  <td className={td}><span className={`rounded px-1.5 py-0.5 text-xs font-semibold ${l.score >= 50 ? 'bg-red-100 text-red-700' : 'bg-stone-100 text-stone-600'}`}>{l.score}</span></td>
                  <td className={td}><Who p={l.projects} /><a className="text-xs text-brand underline" href={wa(l.projects.phone, `Hi ${l.projects.contact_name}, this is Digital Shaadi Cards.`)} target="_blank">WhatsApp +91 {l.projects.phone}</a></td>
                  <td className={td}>
                    <div className="font-medium">{l.kind.replace('_', ' ')}</div>
                    <div className="text-xs text-stone-500">{Object.entries(l.details).filter(([, v]) => typeof v === 'string').map(([k, v]) => `${k}: ${v as string}`).join(' · ')}</div>
                  </td>
                  <td className={td}>
                    <form action={setLeadStatusAction} className="flex flex-wrap gap-2">
                      <input type="hidden" name="leadId" value={l.id} />
                      <select name="status" defaultValue={l.status} aria-label="Lead status" className="input !w-36 !py-1.5 !text-sm">
                        {['NEW', 'CONTACTED', 'QUOTE_SENT', 'WON', 'LOST', 'SAMPLE_PAID'].map((s) => <option key={s}>{s}</option>)}
                      </select>
                      <input name="wonValue" inputMode="numeric" defaultValue={l.won_value_paise ? String(l.won_value_paise / 100) : ''} placeholder="Sold for ₹" aria-label="Amount sold for, in rupees (when won)" className="input !w-28 !py-1.5 !text-sm" />
                      <input name="notes" defaultValue={l.notes ?? ''} maxLength={500} placeholder="Notes" aria-label="Notes" className="input !w-40 !py-1.5 !text-sm" />
                      <button className="btn-outline !px-3 !py-1.5">Save</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Section>

      <Section title="Abandoned checkouts" count={abandoned.length} hint="Reached the payment step but did not pay. A WhatsApp nudge within an hour recovers many of these. Only message people who agreed to WhatsApp.">
        {abandoned.length === 0 ? empty('No abandoned checkouts.') : (
          <table className="w-full">
            <thead><tr><th className={th}>When</th><th className={th}>Customer</th><th className={th}>Cart</th><th className={th}>Follow up</th></tr></thead>
            <tbody className="divide-y divide-stone-100">
              {abandoned.map((o) => (
                <tr key={o.id}>
                  <td className={td}>{when(o.created_at)}</td>
                  <td className={td}><Who p={o.projects} /></td>
                  <td className={td}>{o.product} · {formatInr(o.amount_paise)}<div className="text-xs text-stone-500">Lead score {scoreLead(o.projects.data, o.product).score}</div></td>
                  <td className={td}>
                    {o.projects.whatsapp_consent ? (
                      <a className="text-brand underline" href={wa(o.projects.phone, `Hi ${o.projects.contact_name}! Your invitations for ${o.projects.data.brideName} & ${o.projects.data.groomName} are saved. Complete your order here: ${process.env.NEXT_PUBLIC_APP_URL ?? ''}/order/${o.id}?k=${o.access_token}`)} target="_blank">
                        WhatsApp +91 {o.projects.phone}
                      </a>
                    ) : (
                      <span className="text-xs text-stone-500">No WhatsApp consent · +91 {o.projects.phone}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Section>

      <Section title="Recent paid orders" count={paid.length} hint="Last 14 days.">
        {paid.length === 0 ? empty('No paid orders yet.') : (
          <table className="w-full">
            <thead><tr><th className={th}>Paid</th><th className={th}>Customer</th><th className={th}>Order</th><th className={th}>Files</th></tr></thead>
            <tbody className="divide-y divide-stone-100">
              {paid.map((o) => (
                <tr key={o.id}>
                  <td className={td}>{o.paid_at ? when(o.paid_at) : '–'}</td>
                  <td className={td}><Who p={o.projects} /><div className="text-xs text-stone-500">{o.projects.tracking?.utm?.utm_campaign ? `Campaign: ${o.projects.tracking.utm.utm_campaign}` : ''}</div></td>
                  <td className={td}>{o.product} · {formatInr(o.amount_paise)}{o.bumps.length > 0 && <div className="text-xs text-stone-500">+ {o.bumps.join(', ')}</div>}</td>
                  <td className={td}>
                    {o.fulfilment} · <a className="text-brand underline" href={`/order/${o.id}?k=${o.access_token}`} target="_blank">open</a>
                    {' · '}
                    <a className="text-brand underline" href={`/order/${o.id}/invoice?k=${o.access_token}`}>invoice</a>
                    {o.product !== 'PRINT_SAMPLE_KIT' && (
                      <>
                        {' · '}
                        <a className="text-brand underline" href={`/admin/orders/${o.id}`}>correct details</a>
                        {Number(o.meta?.corrections ?? 0) > 0 && <div className="text-xs text-stone-500">{Number(o.meta.corrections)} correction(s) made</div>}
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Section>
    </div>
  );
}
