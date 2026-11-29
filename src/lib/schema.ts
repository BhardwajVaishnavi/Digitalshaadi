import { z } from 'zod';

/**
 * The "fill-once" data contract.
 * Everything that renders an invitation (browser preview, PNG, PDF, video variables)
 * reads from this one shape, so details are typed once and reused everywhere.
 */

export const EVENT_TYPES = [
  'SAVE_THE_DATE',
  'ROKA',
  'ENGAGEMENT',
  'HALDI',
  'MEHENDI',
  'SANGEET',
  'WEDDING',
  'RECEPTION',
  'OTHER',
] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const EVENT_LABELS: Record<EventType, string> = {
  SAVE_THE_DATE: 'Save the Date',
  ROKA: 'Roka',
  ENGAGEMENT: 'Engagement',
  HALDI: 'Haldi',
  MEHENDI: 'Mehendi',
  SANGEET: 'Sangeet',
  WEDDING: 'Wedding',
  RECEPTION: 'Reception',
  OTHER: 'Other function',
};

export const TRADITIONS = ['HINDU', 'SIKH', 'MUSLIM', 'CHRISTIAN', 'UNIVERSAL'] as const;
export type Tradition = (typeof TRADITIONS)[number];

export const TRADITION_LABELS: Record<Tradition, string> = {
  HINDU: 'Hindu',
  SIKH: 'Sikh',
  MUSLIM: 'Muslim',
  CHRISTIAN: 'Christian',
  UNIVERSAL: 'Any / Universal',
};

/** Opening line printed at the top of the card. Users can overwrite or clear it. */
export const DEFAULT_INVOCATION: Record<Tradition, string> = {
  HINDU: '॥ श्री गणेशाय नमः ॥',
  SIKH: 'ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ',
  MUSLIM: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  CHRISTIAN: 'With the blessings of the Lord',
  UNIVERSAL: '',
};

/** Which family is sending this set of cards. Decides name order and the host line. */
export const HOSTING_SIDES = ['BRIDE', 'GROOM', 'BOTH'] as const;
export type HostingSide = (typeof HOSTING_SIDES)[number];

const text = (max: number) => z.string().trim().max(max);
/** Optional free text: blank input is stored as "not provided" rather than an empty string. */
const optionalText = (max: number) =>
  text(max)
    .transform((v) => (v === '' ? undefined : v))
    .optional();

export const eventSchema = z.object({
  id: z.string().min(1).max(40),
  type: z.enum(EVENT_TYPES),
  /** Display name on the card. Defaults to the type label but stays editable ("Haldi & Mehendi"). */
  title: text(60).min(1, 'Give this function a name'),
  /** ISO calendar date, YYYY-MM-DD. The weekday is always derived, never stored. */
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick a date'),
  /** 24h HH:mm. Optional because Save the Date cards often have no time. */
  time: z
    .string()
    .regex(/^\d{2}:\d{2}$/)
    .optional()
    .or(z.literal('').transform(() => undefined)),
  venue: optionalText(120),
  city: optionalText(60),
  mapUrl: z
    .string()
    .trim()
    .url('Paste a full Google Maps link')
    .max(500)
    .refine((u) => /^https:\/\//i.test(u), 'Link must start with https://')
    .optional()
    .or(z.literal('').transform(() => undefined)),
  /** Optional theme for guests, e.g. "Yellows & oranges" or "Indo-western". */
  dressCode: optionalText(80),
});
export type WeddingEvent = z.infer<typeof eventSchema>;

export const MAX_EVENTS = 12;

export const weddingSchema = z.object({
  brideName: text(60).min(1, "Enter the bride's name"),
  groomName: text(60).min(1, "Enter the groom's name"),
  hostingSide: z.enum(HOSTING_SIDES),
  /** Overrides the name order implied by hostingSide. Set by otherSide() for jointly hosted cards. */
  nameOrder: z.enum(['BRIDE_FIRST', 'GROOM_FIRST']).optional(),
  brideParents: optionalText(120),
  groomParents: optionalText(120),
  tradition: z.enum(TRADITIONS),
  invocation: optionalText(80),
  hashtag: optionalText(40),
  /** Public URL of the couple photo, set by the server after upload. */
  photoUrl: z.string().url().max(600).optional(),
  events: z.array(eventSchema).min(1, 'Add at least one function').max(MAX_EVENTS),
});
export type WeddingData = z.infer<typeof weddingSchema>;

export const contactSchema = z.object({
  name: text(80).min(2, 'Enter your name'),
  phone: z
    .string()
    .transform((v) => v.replace(/[^\d]/g, '').replace(/^(91|0)(?=\d{10}$)/, ''))
    .refine((v) => /^[6-9]\d{9}$/.test(v), 'Enter a valid 10-digit mobile number'),
  /** Required: it is the customer's login and where their download link is sent. */
  email: z.string().trim().toLowerCase().min(1, 'Enter your email').email('Enter a valid email').max(120),
});
export type Contact = z.infer<typeof contactSchema>;

/* ---------- helpers shared by preview, renderer and messaging ---------- */

export function newEvent(type: EventType, id: string): WeddingEvent {
  return { id, type, title: EVENT_LABELS[type], date: '', time: undefined, venue: undefined, city: undefined, mapUrl: undefined, dressCode: undefined };
}

/** Parse YYYY-MM-DD as a calendar date without any timezone shifting. */
function parseDate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDate(iso: string): string {
  const d = parseDate(iso);
  if (!d) return 'Date to be announced';
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

export function formatTime(hhmm?: string): string {
  if (!hhmm) return '';
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${suffix} onwards`;
}

/** The main wedding date: the WEDDING function if present, otherwise the latest dated function. */
export function primaryWeddingDate(w: Pick<WeddingData, 'events'>): string | null {
  const dated = w.events.filter((e) => parseDate(e.date));
  if (dated.length === 0) return null;
  const wedding = dated.find((e) => e.type === 'WEDDING');
  if (wedding) return wedding.date;
  return dated.map((e) => e.date).sort().at(-1) ?? null;
}

export function primaryCity(w: Pick<WeddingData, 'events'>): string | null {
  const wedding = w.events.find((e) => e.type === 'WEDDING' && e.city);
  return wedding?.city ?? w.events.find((e) => e.city)?.city ?? null;
}

export function daysUntil(iso: string | null, now: Date = new Date()): number | null {
  if (!iso) return null;
  const d = parseDate(iso);
  if (!d) return null;
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.round((d.getTime() - today) / 86_400_000);
}

/** Names in the order this family prints them. */
export function orderedNames(w: Pick<WeddingData, 'brideName' | 'groomName' | 'hostingSide' | 'nameOrder'>): [string, string] {
  const groomFirst = w.nameOrder ? w.nameOrder === 'GROOM_FIRST' : w.hostingSide === 'GROOM';
  return groomFirst ? [w.groomName, w.brideName] : [w.brideName, w.groomName];
}

/**
 * The same wedding as the other family would send it: hosts and name order swapped.
 * Powers the "second set for the other family" add-on.
 */
export function otherSide(w: WeddingData): WeddingData {
  if (w.hostingSide === 'BRIDE') return { ...w, hostingSide: 'GROOM', nameOrder: undefined };
  if (w.hostingSide === 'GROOM') return { ...w, hostingSide: 'BRIDE', nameOrder: undefined };
  const [first] = orderedNames(w);
  return { ...w, nameOrder: first === w.brideName ? 'GROOM_FIRST' : 'BRIDE_FIRST' };
}

/**
 * Flat key/value view of the same data for tools that take simple variables
 * (video template APIs, WhatsApp message templates): bride_name, event_1_title, ...
 */
export function toFlatVariables(w: WeddingData): Record<string, string> {
  const [first, second] = orderedNames(w);
  const vars: Record<string, string> = {
    bride_name: w.brideName,
    groom_name: w.groomName,
    first_name: first,
    second_name: second,
    bride_parents: w.brideParents ?? '',
    groom_parents: w.groomParents ?? '',
    invocation: w.invocation ?? '',
    hashtag: w.hashtag ?? '',
    photo_url: w.photoUrl ?? '',
    event_count: String(w.events.length),
  };
  w.events.forEach((e, i) => {
    const n = i + 1;
    vars[`event_${n}_title`] = e.title;
    vars[`event_${n}_date`] = formatDate(e.date);
    vars[`event_${n}_time`] = formatTime(e.time);
    vars[`event_${n}_venue`] = e.venue ?? '';
    vars[`event_${n}_city`] = e.city ?? '';
    vars[`event_${n}_map_url`] = e.mapUrl ?? '';
    vars[`event_${n}_dress_code`] = e.dressCode ?? '';
  });
  return vars;
}
