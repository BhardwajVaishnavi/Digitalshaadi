import { DEFAULT_INVOCATION, EVENT_LABELS, type EventType, type HostingSide, type Tradition, type WeddingData } from './schema';

/**
 * The editable form of a wedding. Forms keep plain strings while someone types;
 * the draft is validated into WeddingData (weddingSchema) when they continue or save.
 * Shared by the customer builder and the team's corrections editor.
 */
export type DraftEvent = { id: string; type: EventType; title: string; date: string; time: string; venue: string; city: string; mapUrl: string; dressCode: string };
export type Draft = {
  brideName: string;
  groomName: string;
  hostingSide: HostingSide;
  brideParents: string;
  groomParents: string;
  tradition: Tradition;
  invocation: string;
  hashtag: string;
  events: DraftEvent[];
};

export const HOSTING_LABELS: Record<HostingSide, string> = { BRIDE: "Bride's family", GROOM: "Groom's family", BOTH: 'Both families together' };

export const blankEvent = (type: EventType, id: string, city = ''): DraftEvent => ({
  id,
  type,
  title: EVENT_LABELS[type],
  date: '',
  time: '',
  venue: '',
  city,
  mapUrl: '',
  dressCode: '',
});

export const EMPTY_DRAFT: Draft = {
  brideName: '',
  groomName: '',
  hostingSide: 'BRIDE',
  brideParents: '',
  groomParents: '',
  tradition: 'HINDU',
  invocation: DEFAULT_INVOCATION.HINDU,
  hashtag: '',
  events: [blankEvent('WEDDING', 'e1')],
};

export const newEventId = () => Math.random().toString(36).slice(2, 10);

/** Switch tradition, replacing the opening line only if the user has not written their own. */
export function withTradition(d: Draft, tradition: Tradition): Draft {
  const untouched = d.invocation.trim() === '' || Object.values(DEFAULT_INVOCATION).includes(d.invocation);
  return { ...d, tradition, invocation: untouched ? DEFAULT_INVOCATION[tradition] : d.invocation };
}

/** Saved wedding → editable draft. */
export function toDraft(w: WeddingData): Draft {
  return {
    brideName: w.brideName,
    groomName: w.groomName,
    hostingSide: w.hostingSide,
    brideParents: w.brideParents ?? '',
    groomParents: w.groomParents ?? '',
    tradition: w.tradition,
    invocation: w.invocation ?? '',
    hashtag: w.hashtag ?? '',
    events: w.events.map((e) => ({
      id: e.id,
      type: e.type,
      title: e.title,
      date: e.date,
      time: e.time ?? '',
      venue: e.venue ?? '',
      city: e.city ?? '',
      mapUrl: e.mapUrl ?? '',
      dressCode: e.dressCode ?? '',
    })),
  };
}

/** Preview data: blanks fall back to friendly placeholders so the card never looks broken. */
export function previewData(d: Draft, photo: string | null): WeddingData {
  return {
    brideName: d.brideName.trim() || 'Bride',
    groomName: d.groomName.trim() || 'Groom',
    hostingSide: d.hostingSide,
    brideParents: d.brideParents.trim() || undefined,
    groomParents: d.groomParents.trim() || undefined,
    tradition: d.tradition,
    invocation: d.invocation.trim() || undefined,
    hashtag: d.hashtag.trim() || undefined,
    photoUrl: photo ?? undefined,
    events: d.events.map((e) => ({
      id: e.id,
      type: e.type,
      title: e.title.trim() || EVENT_LABELS[e.type],
      date: e.date,
      time: e.time || undefined,
      venue: e.venue.trim() || undefined,
      city: e.city.trim() || undefined,
      mapUrl: /^https:\/\/\S+$/i.test(e.mapUrl.trim()) ? e.mapUrl.trim() : undefined,
      dressCode: (e.dressCode ?? '').trim() || undefined,
    })),
  };
}
