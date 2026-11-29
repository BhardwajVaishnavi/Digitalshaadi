import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { db, type LeadRow, type OrderRow, type ProjectRow } from '@/lib/db';
import { BUMPS, formatInr, TIERS, type BumpId, type TierId } from '@/lib/pricing';
import { buildScorecard, type ScoreLead, type ScoreOrder, type SourceRow } from '@/lib/scorecard';
import { getTemplate } from '@/lib/templates/registry';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Scorecard', robots: { index: false, follow: false } };

const RANGES = [
  ['7', 'Last 7 days'],
  ['30', 'Last 30 days'],
  ['90', 'Last 90 days'],
  ['all', 'All time'],
] as const;

const PAGE = 1000;
const MAX_ROWS = 20_000;

/** Read every row in the period, a page at a time (the API returns at most 1,000 rows per request). */
async function fetchAll<T>(table: 'orders' | 'leads', select: string, since: string | null): Promise<T[]> {
  const rows: T[] = [];
  for (let from = 0; from < MAX_ROWS; from += PAGE) {
    let query = db().from(table).select(select).order('created_at', { ascending: true }).range(from, from + PAGE - 1);
    if (since) query = query.gte('created_at', since);
    const { data, error } = await query;
    if (error) throw new Error(`scorecard ${table}: ${error.message}`);
    rows.push(...((data ?? []) as T[]));
    if (!data || data.length < PAGE) break;
  }
  return rows;
}

const pct = (v: number | null) => (v === null ? '–' : `${Math.round(v * 100)}%`);
const rate = (v: number | null) => (v === null ? '–' : v.toFixed(v < 10 ? 1 : 0));
/** Averages are shown to the nearest rupee. */
const money = (v: number | null) => (v === null ? '–' : formatInr(Math.round(v / 100) * 100));

const LEAD_LABELS: Record<string, string> = {
  PRINT_CARDS: 'Print quote requests',
  GIFT_BOX: 'Gift box requests',
  PRODUCTION: 'Photo & film enquiries',
  ADDON: 'Last-minute add-on requests',
};

function Tile({ label, value, note, strong }: { label: string; value: string; note?: string; strong?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 ${strong ? 'border-brand bg-brand-light' : 'border-stone-200 bg-white'}`}>
      <div className="text-xs uppercase tracking-wide text-stone-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-brand">{value}</div>
      {note && <div className="mt-1 text-xs text-stone-500">{note}</div>}
    </div>
  );
}

function Block({ title, question, children }: { title: string; question: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-stone-500">{question}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}

const th = 'px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-stone-500';
const thR = `${th} text-right`;
const td = 'px-3 py-2 text-sm';
const tdR = `${td} text-right tabular-nums`;

function SourceTable({ rows, first }: { rows: SourceRow[]; first: string }) {
  if (rows.length === 0) return <p className="rounded-xl border border-stone-200 bg-white px-4 py-6 text-sm text-stone-500">No paid orders in this period yet.</p>;
  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
      <table className="w-full">
        <thead>
          <tr>
            <th className={th}>{first}</th>
            <th className={thR}>Buyers</th>
            <th className={thR}>Invites</th>
            <th className={thR}>Sample kits</th>
            <th className={thR}>Upsell leads</th>
            <th className={thR}>Upsells won</th>
            <th className={thR}>Total</th>
            <th className={thR}>Per buyer</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {rows.map((r) => (
            <tr key={r.name}>
              <td className={`${td} max-w-[260px] truncate font-medium`} title={r.name}>{r.name}</td>
              <td className={tdR}>{r.buyers}</td>
              <td className={tdR}>{formatInr(r.digitalPaise)}</td>
              <td className={tdR}>{r.kits}</td>
              <td className={tdR}>{r.leads}</td>
              <td className={tdR}>{formatInr(r.wonPaise)}</td>
              <td className={`${tdR} font-semibold`}>{formatInr(r.totalPaise)}</td>
              <td className={tdR}>{r.buyers > 0 ? money(r.totalPaise / r.buyers) : '–'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function ScorecardPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const { days } = await searchParams;
  const range = RANGES.find(([v]) => v === days)?.[0] ?? '30';
  const since = range === 'all' ? null : new Date(Date.now() - Number(range) * 86_400_000).toISOString();

  const [orderRows, leadRows] = await Promise.all([
    fetchAll<OrderRow & { projects: ProjectRow }>('orders', '*, projects(*)', since),
    fetchAll<LeadRow>('leads', '*', since),
  ]);

  const orders: ScoreOrder[] = orderRows.map((o) => ({
    product: o.product,
    bumps: o.bumps,
    amountPaise: o.amount_paise,
    paid: o.status === 'PAID',
    phone: o.projects.phone,
    projectId: o.project_id,
    templateSlug: o.projects.template_slug,
    tracking: o.projects.tracking ?? {},
  }));
  const leads: ScoreLead[] = leadRows.map((l) => ({ kind: l.kind, status: l.status, score: l.score, wonValuePaise: l.won_value_paise, projectId: l.project_id }));
  const s = buildScorecard(orders, leads);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/admin" className="text-sm text-brand underline">← Back to admin</Link>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-2xl font-semibold">Experiment scorecard</h1>
        <nav className="flex gap-1 text-sm" aria-label="Period">
          {RANGES.map(([value, label]) => (
            <Link key={value} href={`/admin/scorecard?days=${value}`} aria-current={value === range ? 'page' : undefined} className={`rounded-full border px-3 py-1 ${value === range ? 'border-brand bg-brand text-white' : 'border-stone-300 bg-white text-stone-700'}`}>
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Tile strong label="Revenue per buyer" value={money(s.revenuePerBuyerPaise)} note="Invites + sample kits + upsells won, per buyer. Compare with your ad cost per purchase." />
        <Tile label="Total revenue" value={formatInr(s.totalPaise)} note={`Invites ${formatInr(s.digitalPaise)} · kits ${formatInr(s.kitPaise)} · upsells ${formatInr(s.wonPaise)}`} />
        <Tile label="Buyers" value={String(s.buyers)} note={`${s.checkouts} reached payment`} />
        <Tile label="Checkout → paid" value={pct(s.conversion)} />
      </div>

      <Block title="1. Does the invite sell?" question="Will families pay ₹499–₹1,499 for a self-serve invite?">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile label="Paid invite orders" value={String(s.digitalOrders)} />
          <Tile label="Average order" value={money(s.averageOrderPaise)} />
          {(Object.keys(TIERS) as TierId[]).map((id) => (
            <Tile key={id} label={TIERS[id].label} value={String(s.tiers[id])} note={s.digitalOrders ? `${Math.round((s.tiers[id] / s.digitalOrders) * 100)}% of orders` : undefined} />
          ))}
          {(Object.keys(BUMPS) as BumpId[]).map((id) => (
            <Tile key={id} label={`Add-on: ${BUMPS[id].label}`} value={String(s.addOns[id])} note={s.digitalOrders ? `${Math.round((s.addOns[id] / s.digitalOrders) * 100)}% of orders` : undefined} />
          ))}
        </div>
      </Block>

      <Block title="2. Do buyers take an upsell?" question="How many of every 100 buyers go on to a sample kit or an enquiry?">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile label="Sample kits per 100 buyers" value={rate(s.kitsPer100)} note={`${s.kits} sold · ${formatInr(s.kitPaise)}`} />
          <Tile label="Upsell leads per 100 buyers" value={rate(s.leadsPer100)} note={`${s.leads} enquiries · ${s.hotLeads} hot`} />
          {s.leadsByKind.filter((k) => k.kind !== 'PRINT_SAMPLE').map((k) => (
            <Tile key={k.kind} label={LEAD_LABELS[k.kind] ?? k.kind} value={String(k.count)} note={`${k.won} won · ${formatInr(k.wonPaise)}`} />
          ))}
        </div>
      </Block>

      <Block title="3. Do the leads close?" question="Record the amount when you mark a lead as WON on the admin page; it is counted here.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Tile label="Upsells won" value={String(s.wonLeads)} note={`${rate(s.wonPer100)} per 100 buyers`} />
          <Tile label="Upsell revenue" value={formatInr(s.wonPaise)} />
          {['NEW', 'CONTACTED', 'QUOTE_SENT', 'LOST'].map((status) => (
            <Tile key={status} label={`Leads: ${status.replace('_', ' ').toLowerCase()}`} value={String(s.leadsByStatus[status] ?? 0)} />
          ))}
        </div>
      </Block>

      <Block title="Which ads bring the best buyers?" question="By campaign. A campaign with fewer buyers can still win if its buyers take upsells.">
        <SourceTable rows={s.campaigns} first="Campaign" />
      </Block>

      <Block title="Which landing pages work?" question="By the first page the buyer arrived on.">
        <SourceTable rows={s.landings} first="Landing page" />
      </Block>

      <Block title="Which designs sell?" question="Top designs by paid orders. Make more like the ones at the top.">
        {s.designs.length === 0 ? (
          <p className="rounded-xl border border-stone-200 bg-white px-4 py-6 text-sm text-stone-500">No paid orders in this period yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table className="w-full">
              <thead><tr><th className={th}>Design</th><th className={th}>Style</th><th className={thR}>Paid orders</th><th className={thR}>Revenue</th></tr></thead>
              <tbody className="divide-y divide-stone-100">
                {s.designs.map((d) => {
                  const t = getTemplate(d.slug);
                  return (
                    <tr key={d.slug}>
                      <td className={`${td} font-medium`}>{t?.title ?? d.slug}</td>
                      <td className={td}>{t?.style.toLowerCase() ?? '–'}</td>
                      <td className={tdR}>{d.orders}</td>
                      <td className={tdR}>{formatInr(d.paise)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Block>
      {orderRows.length >= MAX_ROWS && <p className="mt-6 text-xs text-amber-700">Showing the first {MAX_ROWS.toLocaleString('en-IN')} orders of this period. Choose a shorter period for exact totals.</p>}
    </div>
  );
}
