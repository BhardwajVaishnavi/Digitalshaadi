import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LogoutButton } from '@/components/LoginForm';
import { getAccount } from '@/lib/auth';
import { db, type OrderRow, type ProjectRow } from '@/lib/db';
import { correctionsLeft, isExpired } from '@/lib/orders';
import { formatInr, PRINT_SAMPLE_KIT, RETENTION_DAYS, TIERS, type TierId } from '@/lib/pricing';
import { templateOrDefault } from '@/lib/templates/registry';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'My invitations', robots: { index: false, follow: false } };

const day = (iso: string) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));

/** Everything this account has made in the last 60 days: paid orders first, then unfinished checkouts. */
export default async function AccountPage() {
  const account = await getAccount();
  if (!account) redirect('/login?next=/account');

  const { data: projectRows, error: projectError } = await db().from('projects').select('*').eq('account_id', account.id);
  if (projectError) throw new Error(projectError.message);
  const projects = new Map(((projectRows ?? []) as ProjectRow[]).map((p) => [p.id, p]));

  let orders: OrderRow[] = [];
  if (projects.size > 0) {
    const since = new Date(Date.now() - RETENTION_DAYS * 86_400_000).toISOString();
    const { data, error } = await db()
      .from('orders')
      .select('*')
      .in('project_id', [...projects.keys()])
      .gte('created_at', since)
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    orders = (data ?? []) as OrderRow[];
  }

  const paid = orders.filter((o) => o.status === 'PAID' && !isExpired(o));
  // One unfinished checkout per wedding and design is enough (the newest is first), and none
  // for something they went on to pay for.
  const sameThing = (o: OrderRow) => {
    const p = projects.get(o.project_id)!;
    return `${p.data.brideName}|${p.data.groomName}|${p.template_slug}|${o.product}`;
  };
  const seen = new Set(orders.filter((o) => o.status === 'PAID').map(sameThing));
  const unfinished = orders.filter((o) => {
    const key = sameThing(o);
    if (o.status !== 'CREATED' || o.product === 'PRINT_SAMPLE_KIT' || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-brand">My invitations</h1>
          <p className="mt-1 text-sm text-stone-600">Logged in as {account.email}. Files and earlier versions are kept for {RETENTION_DAYS} days after payment.</p>
        </div>
        <LogoutButton />
      </div>

      {paid.length === 0 && unfinished.length === 0 && (
        <div className="panel mt-8 text-center">
          <p className="text-stone-600">Nothing here yet. Invitations you pay for with this email address appear on this page.</p>
          <Link href="/create" className="btn-primary mt-4">Create an invitation</Link>
        </div>
      )}

      {paid.length > 0 && (
        <ul className="mt-8 space-y-4">
          {paid.map((o) => {
            const p = projects.get(o.project_id)!;
            const isKit = o.product === 'PRINT_SAMPLE_KIT';
            const left = correctionsLeft(o);
            const status =
              isKit ? 'Sample kit confirmed'
              : o.fulfilment === 'DELIVERED' ? 'Ready to download'
              : o.fulfilment === 'VIDEO_PENDING' ? 'Images ready · video on its way'
              : o.fulfilment === 'FAILED' ? 'Being fixed by our team'
              : 'Being prepared';
            return (
              <li key={o.id} className="panel">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold">{p.data.brideName} &amp; {p.data.groomName}</h2>
                    <p className="text-sm text-stone-600">
                      {isKit ? PRINT_SAMPLE_KIT.label : `${TIERS[o.product as TierId].label} · ${templateOrDefault(p.template_slug).title} · ${p.data.events.length} function${p.data.events.length === 1 ? '' : 's'}`}
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Paid {o.paid_at ? day(o.paid_at) : ''} · {formatInr(o.amount_paise)}
                      {!isKit && ` · version ${o.version}`}
                      {!isKit && o.expires_at && ` · available until ${day(o.expires_at)}`}
                    </p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${o.fulfilment === 'DELIVERED' || isKit ? 'bg-green-50 text-green-800' : 'bg-amber-50 text-amber-800'}`}>{status}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/order/${o.id}`} prefetch={false} className="btn-primary !px-4 !py-2">{isKit ? 'View' : 'Open and download'}</Link>
                  {!isKit && left > 0 && (
                    <Link href={`/order/${o.id}/edit`} prefetch={false} className="btn-outline !px-4 !py-2">
                      Edit details ({left} free correction{left === 1 ? '' : 's'} left)
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {unfinished.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold">Not finished yet</h2>
          <p className="text-sm text-stone-600">You reached payment for these but did not complete it. Your details are saved.</p>
          <ul className="mt-3 space-y-3">
            {unfinished.map((o) => {
              const p = projects.get(o.project_id)!;
              return (
                <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-stone-300 bg-white p-4">
                  <div>
                    <div className="font-medium">{p.data.brideName} &amp; {p.data.groomName}</div>
                    <div className="text-xs text-stone-500">{TIERS[o.product as TierId].label} · {templateOrDefault(p.template_slug).title} · started {day(o.created_at)}</div>
                  </div>
                  <Link href={`/order/${o.id}`} prefetch={false} className="btn-outline !px-4 !py-2">Complete payment · {formatInr(o.amount_paise)}</Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
