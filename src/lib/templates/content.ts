import { formatDate, formatTime, orderedNames, type WeddingData, type WeddingEvent } from '../schema';

/** The words that go on one card, already resolved, so every layout prints the same thing. */
export type CardContent = {
  invocation?: string;
  hostLine: string;
  inviteLine: string;
  firstName: string;
  secondName: string;
  eventTitle: string;
  dateLine: string;
  timeLine: string;
  venue?: string;
  city?: string;
  /** Set when the function has a Maps link: layouts show the "View on Google Maps" pill. */
  mapUrl?: string;
  /** True only in final output, where the pill is a real tappable link. Previews stay inert. */
  mapLinkActive: boolean;
  hashtag?: string;
  photoUrl?: string;
};

function hostLine(w: WeddingData): string {
  const fallback = 'Together with their families';
  if (w.hostingSide === 'BRIDE') return w.brideParents || fallback;
  if (w.hostingSide === 'GROOM') return w.groomParents || fallback;
  if (w.brideParents && w.groomParents) return `${w.brideParents} & ${w.groomParents}`;
  return fallback;
}

function inviteLine(w: WeddingData, e: WeddingEvent): string {
  const named = w.hostingSide === 'BRIDE' ? w.brideParents : w.hostingSide === 'GROOM' ? w.groomParents : undefined;
  const whose =
    w.hostingSide === 'BRIDE' && named ? 'of their daughter' : w.hostingSide === 'GROOM' && named ? 'of their son' : 'of';
  switch (e.type) {
    case 'SAVE_THE_DATE':
      return 'ask you to save the date for the wedding of';
    case 'WEDDING':
      return `invite you to the wedding ceremony ${whose}`;
    case 'RECEPTION':
      return `invite you to the wedding reception ${whose}`;
    default:
      return `invite you to the ${e.title} ceremony ${whose}`;
  }
}

export function buildCardContent(w: WeddingData, e: WeddingEvent, opts: { mapLinkActive?: boolean } = {}): CardContent {
  const [firstName, secondName] = orderedNames(w);
  return {
    invocation: w.invocation || undefined,
    hostLine: hostLine(w),
    inviteLine: inviteLine(w, e),
    firstName,
    secondName,
    eventTitle: e.type === 'SAVE_THE_DATE' ? 'Save the Date' : e.title,
    dateLine: formatDate(e.date),
    timeLine: formatTime(e.time),
    venue: e.venue,
    city: e.city,
    mapUrl: e.mapUrl,
    mapLinkActive: Boolean(opts.mapLinkActive),
    hashtag: w.hashtag ? (w.hashtag.startsWith('#') ? w.hashtag : `#${w.hashtag}`) : undefined,
    photoUrl: w.photoUrl,
  };
}

/** Realistic sample used for gallery thumbnails and design previews. */
export const SAMPLE_WEDDING: WeddingData = {
  brideName: 'Ananya',
  groomName: 'Aarav',
  hostingSide: 'BRIDE',
  brideParents: 'Mrs. Sunita & Mr. Rajesh Sharma',
  groomParents: 'Mrs. Kavita & Mr. Anil Mehta',
  tradition: 'HINDU',
  invocation: '॥ श्री गणेशाय नमः ॥',
  hashtag: '#AaravKiAnanya',
  events: [
    { id: 's1', type: 'HALDI', title: 'Haldi', date: '2027-02-12', time: '10:00', venue: 'Sharma Residence', city: 'Jaipur', mapUrl: 'https://maps.google.com/?q=Jaipur' },
    { id: 's2', type: 'SANGEET', title: 'Sangeet', date: '2027-02-13', time: '19:00', venue: 'The Raj Mahal Lawns', city: 'Jaipur', mapUrl: 'https://maps.google.com/?q=Jaipur' },
    { id: 's3', type: 'WEDDING', title: 'Wedding', date: '2027-02-14', time: '18:30', venue: 'Rambagh Palace', city: 'Jaipur', mapUrl: 'https://maps.google.com/?q=Rambagh+Palace+Jaipur' },
  ],
};
