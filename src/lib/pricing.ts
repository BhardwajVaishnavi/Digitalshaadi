import { VIDEO_COPY } from './video-mode';

/**
 * Single source of truth for what we sell and what it costs.
 * Amounts are in paise. The server always recomputes the total from these tables,
 * so a price sent by the browser is never trusted.
 */

export const TIERS = {
  STARTER: {
    label: 'Single Function',
    pricePaise: 49_900,
    maxEvents: 1,
    includesVideo: false,
    corrections: 1,
    blurb: '1 function · HD image + clickable PDF',
    features: ['1 function (Save the Date or Wedding card)', 'HD image for WhatsApp (1080×1920)', 'PDF with tappable Google Maps link', '1 free correction'],
  },
  BUNDLE: {
    label: 'Complete Wedding Bundle',
    pricePaise: 99_900,
    maxEvents: 6,
    includesVideo: true,
    corrections: 2,
    blurb: 'Up to 6 functions · image + PDF + video',
    features: ['Up to 6 functions in one matching design', 'HD image for every function', 'Multi-page PDF with tappable Maps links', VIDEO_COPY.feature, '2 free corrections'],
  },
  PREMIUM: {
    label: 'Premium Bundle',
    pricePaise: 149_900,
    maxEvents: 12,
    includesVideo: true,
    corrections: 4,
    blurb: 'Up to 12 functions · priority delivery',
    features: ['Up to 12 functions', 'Everything in the Complete Bundle', 'Priority video delivery', '4 free corrections', 'Dedicated WhatsApp support'],
  },
} as const;
export type TierId = keyof typeof TIERS;
export const TIER_IDS = Object.keys(TIERS) as TierId[];

export const BUMPS = {
  OTHER_SIDE: {
    label: "Second set for the other family",
    pricePaise: 24_900,
    blurb: "Same design with names and hosts swapped for the other side of the family.",
  },
  EXPRESS: {
    label: 'Express video delivery',
    pricePaise: 14_900,
    blurb: 'Video delivered within 2 hours (9 AM – 9 PM).',
  },
  EXTRA_REVISION: {
    label: 'Extra corrections pack',
    pricePaise: 14_900,
    extraCorrections: 3,
    blurb: '3 more corrections after delivery.',
  },
} as const;
export type BumpId = keyof typeof BUMPS;
export const BUMP_IDS = Object.keys(BUMPS) as BumpId[];

export const PRINT_SAMPLE_KIT = {
  label: 'Printed Card Sample Kit',
  pricePaise: 99_900,
  blurb: '5 sample cards in different papers and finishes, delivered to your home. Full amount adjusted against your bulk print order.',
} as const;

export type Product = TierId | 'PRINT_SAMPLE_KIT';

/** How long a customer's files, versions and history are kept after payment. */
export const RETENTION_DAYS = 60;

export function digitalOrderTotalPaise(tier: TierId, bumps: BumpId[]): number {
  const unique = Array.from(new Set(bumps));
  return TIERS[tier].pricePaise + unique.reduce((sum, b) => sum + BUMPS[b].pricePaise, 0);
}

export function formatInr(paise: number): string {
  const rupees = paise / 100;
  return `₹${rupees.toLocaleString('en-IN', { maximumFractionDigits: rupees % 1 === 0 ? 0 : 2 })}`;
}

/** Free corrections included with an order: the plan's allowance plus the extra pack if bought. */
export function correctionsAllowed(tier: TierId, bumps: readonly string[]): number {
  return TIERS[tier].corrections + (bumps.includes('EXTRA_REVISION') ? BUMPS.EXTRA_REVISION.extraCorrections : 0);
}

/** The cheapest tier that fits this many functions. */
export function smallestTierFor(eventCount: number): TierId {
  return TIER_IDS.find((t) => TIERS[t].maxEvents >= eventCount) ?? 'PREMIUM';
}
