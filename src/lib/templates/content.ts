import { EVENT_LABELS, formatDate, formatTime, orderedNames, type Tradition, type WeddingData, type WeddingEvent } from '../schema';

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
  dressCode?: string;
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
  // A renamed function ("Nikah", "Anand Karaj", "Walima") is invited to by its own name.
  const renamed = e.title.trim().toLowerCase() !== EVENT_LABELS[e.type].toLowerCase();
  switch (e.type) {
    case 'SAVE_THE_DATE':
      return 'ask you to save the date for the wedding of';
    case 'WEDDING':
      return `invite you to the ${renamed ? e.title : 'wedding'} ceremony ${whose}`;
    case 'RECEPTION':
      return `invite you to the ${renamed ? e.title : 'wedding reception'} ${whose}`;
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
    dressCode: e.dressCode,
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
    { id: 's1', type: 'HALDI', title: 'Haldi', date: '2027-02-12', time: '10:00', venue: 'Sharma Residence', city: 'Jaipur', mapUrl: 'https://maps.google.com/?q=Jaipur', dressCode: 'Yellows & oranges' },
    { id: 's2', type: 'SANGEET', title: 'Sangeet', date: '2027-02-13', time: '19:00', venue: 'The Raj Mahal Lawns', city: 'Jaipur', mapUrl: 'https://maps.google.com/?q=Jaipur', dressCode: 'Indo-western' },
    { id: 's3', type: 'WEDDING', title: 'Wedding', date: '2027-02-14', time: '18:30', venue: 'Rambagh Palace', city: 'Jaipur', mapUrl: 'https://maps.google.com/?q=Rambagh+Palace+Jaipur' },
  ],
};

const SIKH_SAMPLE: WeddingData = {
  brideName: 'Simran',
  groomName: 'Harpreet',
  hostingSide: 'BRIDE',
  brideParents: 'Sardarni Jasleen Kaur & Sardar Gurpreet Singh',
  groomParents: 'Sardarni Manjit Kaur & Sardar Balwinder Singh',
  tradition: 'SIKH',
  invocation: 'ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ',
  hashtag: '#SimranDaHarpreet',
  events: [
    { id: 'k1', type: 'MEHENDI', title: 'Mehendi', date: '2027-01-21', time: '16:00', venue: 'Singh Farmhouse', city: 'Chandigarh', mapUrl: 'https://maps.google.com/?q=Chandigarh' },
    { id: 'k2', type: 'SANGEET', title: 'Jaggo & Sangeet', date: '2027-01-22', time: '19:30', venue: 'The Lalit', city: 'Chandigarh', mapUrl: 'https://maps.google.com/?q=Chandigarh' },
    { id: 'k3', type: 'WEDDING', title: 'Anand Karaj', date: '2027-01-23', time: '09:30', venue: 'Gurudwara Sahib, Sector 34', city: 'Chandigarh', mapUrl: 'https://maps.google.com/?q=Chandigarh' },
  ],
};

const MUSLIM_SAMPLE: WeddingData = {
  brideName: 'Ayesha',
  groomName: 'Zaid',
  hostingSide: 'BRIDE',
  brideParents: 'Mrs. Shabana & Mr. Imran Khan',
  groomParents: 'Mrs. Rukhsar & Mr. Farhan Ahmed',
  tradition: 'MUSLIM',
  invocation: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  hashtag: '#AyeshaZaidNikah',
  events: [
    { id: 'm1', type: 'MEHENDI', title: 'Mehndi', date: '2027-02-04', time: '18:00', venue: 'Khan Residence', city: 'Lucknow', mapUrl: 'https://maps.google.com/?q=Lucknow' },
    { id: 'm2', type: 'RECEPTION', title: 'Walima', date: '2027-02-06', time: '20:00', venue: 'Taj Mahal Hotel', city: 'Lucknow', mapUrl: 'https://maps.google.com/?q=Lucknow' },
    { id: 'm3', type: 'WEDDING', title: 'Nikah', date: '2027-02-05', time: '17:00', venue: 'Royal Orchid Banquets', city: 'Lucknow', mapUrl: 'https://maps.google.com/?q=Lucknow' },
  ],
};

const CHRISTIAN_SAMPLE: WeddingData = {
  brideName: 'Sarah',
  groomName: 'Daniel',
  hostingSide: 'BOTH',
  brideParents: "Mrs. Mary & Mr. Thomas D'Souza",
  groomParents: 'Mrs. Anita & Mr. Joseph Fernandes',
  tradition: 'CHRISTIAN',
  invocation: 'With the blessings of the Lord',
  hashtag: '#SarahAndDaniel',
  events: [
    { id: 'c1', type: 'ENGAGEMENT', title: 'Engagement', date: '2026-12-27', time: '18:00', venue: "D'Souza Residence", city: 'Goa', mapUrl: 'https://maps.google.com/?q=Goa' },
    { id: 'c2', type: 'RECEPTION', title: 'Reception', date: '2027-01-09', time: '19:30', venue: 'Taj Fort Aguada', city: 'Goa', mapUrl: 'https://maps.google.com/?q=Goa' },
    { id: 'c3', type: 'WEDDING', title: 'Wedding', date: '2027-01-09', time: '16:00', venue: 'Our Lady of the Immaculate Conception Church', city: 'Goa', mapUrl: 'https://maps.google.com/?q=Goa' },
  ],
};

/** A believable sample per tradition, so each community's landing page shows cards that look like theirs. */
export const SAMPLE_WEDDINGS: Record<Tradition, WeddingData> = {
  HINDU: SAMPLE_WEDDING,
  SIKH: SIKH_SAMPLE,
  MUSLIM: MUSLIM_SAMPLE,
  CHRISTIAN: CHRISTIAN_SAMPLE,
  UNIVERSAL: SAMPLE_WEDDING,
};

/** Sample for "Save the Date" marketing: the same couple, announcing early. */
export const SAVE_THE_DATE_SAMPLE: WeddingData = {
  ...SAMPLE_WEDDING,
  hostingSide: 'BOTH',
  events: [
    { id: 'd1', type: 'ENGAGEMENT', title: 'Engagement', date: '2026-12-20', time: '18:00', venue: 'The Oberoi', city: 'Jaipur', mapUrl: 'https://maps.google.com/?q=Jaipur' },
    { id: 'd2', type: 'ROKA', title: 'Roka', date: '2026-12-12', time: '11:00', venue: 'Sharma Residence', city: 'Jaipur', mapUrl: 'https://maps.google.com/?q=Jaipur' },
    { id: 'd3', type: 'SAVE_THE_DATE', title: 'Save the Date', date: '2027-02-14', venue: 'Rambagh Palace', city: 'Jaipur' },
  ],
};
