import type { LeadKind, Tracking } from './db';
import type { BumpId, Product, TierId } from './pricing';

/**
 * Experiment scorecard: turns raw orders and leads into the numbers that answer the three
 * questions in the PRD. Does the cheap invite sell? Do buyers take an upsell? Do those close?
 * Pure function, so the arithmetic is unit-tested.
 */

export type ScoreOrder = {
  product: Product;
  bumps: BumpId[];
  amountPaise: number;
  paid: boolean;
  phone: string;
  projectId: string;
  templateSlug: string;
  tracking: Tracking;
};

export type ScoreLead = {
  kind: LeadKind;
  status: string;
  score: number;
  wonValuePaise: number | null;
  projectId: string;
};

export type SourceRow = {
  name: string;
  buyers: number;
  digitalPaise: number;
  kits: number;
  leads: number;
  wonPaise: number;
  totalPaise: number;
};

export type Scorecard = {
  /** People who reached payment for a digital invite. */
  checkouts: number;
  /** People who paid for one. */
  buyers: number;
  /** buyers ÷ checkouts, 0–1. Null when nobody has reached checkout. */
  conversion: number | null;
  digitalOrders: number;
  digitalPaise: number;
  averageOrderPaise: number | null;
  tiers: Record<TierId, number>;
  addOns: Record<BumpId, number>;
  kits: number;
  kitPaise: number;
  leads: number;
  hotLeads: number;
  leadsByKind: Array<{ kind: LeadKind; count: number; won: number; wonPaise: number }>;
  leadsByStatus: Record<string, number>;
  wonLeads: number;
  wonPaise: number;
  /** Digital + sample kits + won upsells. */
  totalPaise: number;
  /** The headline number: everything earned, divided by buyers. */
  revenuePerBuyerPaise: number | null;
  /** Per 100 buyers. */
  kitsPer100: number | null;
  leadsPer100: number | null;
  wonPer100: number | null;
  campaigns: SourceRow[];
  landings: SourceRow[];
  designs: Array<{ slug: string; orders: number; paise: number }>;
};

const isDigital = (o: ScoreOrder) => o.product !== 'PRINT_SAMPLE_KIT';
const per100 = (n: number, buyers: number) => (buyers > 0 ? (n / buyers) * 100 : null);

function bySource(key: (t: Tracking) => string, orders: ScoreOrder[], leads: ScoreLead[], sourceOfProject: Map<string, Tracking>): SourceRow[] {
  const rows = new Map<string, SourceRow & { phones: Set<string> }>();
  const row = (name: string) => {
    let r = rows.get(name);
    if (!r) {
      r = { name, buyers: 0, digitalPaise: 0, kits: 0, leads: 0, wonPaise: 0, totalPaise: 0, phones: new Set() };
      rows.set(name, r);
    }
    return r;
  };
  for (const o of orders) {
    if (!o.paid) continue;
    const r = row(key(o.tracking));
    if (isDigital(o)) {
      r.digitalPaise += o.amountPaise;
      r.phones.add(o.phone);
    } else {
      r.kits += 1;
    }
    r.totalPaise += o.amountPaise;
  }
  for (const l of leads) {
    // Sample-kit leads are created by the kit payment, already counted above.
    const r = row(key(sourceOfProject.get(l.projectId) ?? {}));
    if (l.kind !== 'PRINT_SAMPLE') r.leads += 1;
    if (l.status === 'WON' && l.wonValuePaise) {
      r.wonPaise += l.wonValuePaise;
      r.totalPaise += l.wonValuePaise;
    }
  }
  return [...rows.values()]
    .map(({ phones, ...r }) => ({ ...r, buyers: phones.size }))
    .filter((r) => r.buyers > 0 || r.kits > 0 || r.leads > 0 || r.wonPaise > 0)
    .sort((a, b) => b.totalPaise - a.totalPaise || b.buyers - a.buyers);
}

export function buildScorecard(orders: ScoreOrder[], leads: ScoreLead[]): Scorecard {
  const digital = orders.filter(isDigital);
  const paidDigital = digital.filter((o) => o.paid);
  const paidKits = orders.filter((o) => !isDigital(o) && o.paid);
  const buyers = new Set(paidDigital.map((o) => o.phone)).size;
  const checkouts = new Set(digital.map((o) => o.phone)).size;

  const tiers: Record<TierId, number> = { STARTER: 0, BUNDLE: 0, PREMIUM: 0 };
  const addOns: Record<BumpId, number> = { OTHER_SIDE: 0, EXPRESS: 0, EXTRA_REVISION: 0 };
  const designs = new Map<string, { slug: string; orders: number; paise: number }>();
  for (const o of paidDigital) {
    tiers[o.product as TierId] += 1;
    for (const b of o.bumps) if (b in addOns) addOns[b] += 1;
    const d = designs.get(o.templateSlug) ?? { slug: o.templateSlug, orders: 0, paise: 0 };
    d.orders += 1;
    d.paise += o.amountPaise;
    designs.set(o.templateSlug, d);
  }

  // Upsell enquiries, not counting the automatic record a paid sample kit creates.
  const enquiries = leads.filter((l) => l.kind !== 'PRINT_SAMPLE');
  const won = leads.filter((l) => l.status === 'WON');
  const wonPaise = won.reduce((sum, l) => sum + (l.wonValuePaise ?? 0), 0);
  const kinds = new Map<LeadKind, { kind: LeadKind; count: number; won: number; wonPaise: number }>();
  const leadsByStatus: Record<string, number> = {};
  for (const l of leads) {
    const k = kinds.get(l.kind) ?? { kind: l.kind, count: 0, won: 0, wonPaise: 0 };
    k.count += 1;
    if (l.status === 'WON') {
      k.won += 1;
      k.wonPaise += l.wonValuePaise ?? 0;
    }
    kinds.set(l.kind, k);
    leadsByStatus[l.status] = (leadsByStatus[l.status] ?? 0) + 1;
  }

  const digitalPaise = paidDigital.reduce((sum, o) => sum + o.amountPaise, 0);
  const kitPaise = paidKits.reduce((sum, o) => sum + o.amountPaise, 0);
  const totalPaise = digitalPaise + kitPaise + wonPaise;

  const sourceOfProject = new Map(orders.map((o) => [o.projectId, o.tracking]));
  const campaign = (t: Tracking) => t.utm?.utm_campaign || t.utm?.utm_source || '(no campaign)';
  const landing = (t: Tracking) => t.utm?.landing || '(direct)';

  return {
    checkouts,
    buyers,
    conversion: checkouts > 0 ? buyers / checkouts : null,
    digitalOrders: paidDigital.length,
    digitalPaise,
    averageOrderPaise: paidDigital.length > 0 ? Math.round(digitalPaise / paidDigital.length) : null,
    tiers,
    addOns,
    kits: paidKits.length,
    kitPaise,
    leads: enquiries.length,
    hotLeads: enquiries.filter((l) => l.score >= 50).length,
    leadsByKind: [...kinds.values()].sort((a, b) => b.count - a.count),
    leadsByStatus,
    wonLeads: won.length,
    wonPaise,
    totalPaise,
    revenuePerBuyerPaise: buyers > 0 ? Math.round(totalPaise / buyers) : null,
    kitsPer100: per100(paidKits.length, buyers),
    leadsPer100: per100(enquiries.length, buyers),
    wonPer100: per100(won.length, buyers),
    campaigns: bySource(campaign, orders, leads, sourceOfProject),
    landings: bySource(landing, orders, leads, sourceOfProject),
    designs: [...designs.values()].sort((a, b) => b.orders - a.orders || b.paise - a.paise).slice(0, 12),
  };
}
