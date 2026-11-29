import type { Tradition, WeddingData } from './schema';
import { SAMPLE_WEDDING, SAMPLE_WEDDINGS, SAVE_THE_DATE_SAMPLE } from './templates/content';
import { templatesFor, TEMPLATES, type StyleTag, type TemplateDef } from './templates/registry';

/**
 * Landing pages for ad campaigns. Each ad set points at the page that matches its
 * audience, so the visitor immediately sees designs and sample names from their own
 * community or taste. Add a page by adding an entry here.
 */
export type LandingConfig = {
  /** URL path segment; '' is the home page. */
  slug: string;
  eyebrow: string;
  headline: string;
  sub: string;
  metaTitle: string;
  metaDescription: string;
  /** Gallery section heading. */
  galleryTitle: string;
  tradition?: Tradition;
  style?: StyleTag;
  videoOnly?: boolean;
  /** Names and functions shown on the sample cards. */
  sample: WeddingData;
};

const FILL_ONCE = 'Fill your details once and get a matching invitation for every function, ready to send on WhatsApp in minutes.';

export const HOME: LandingConfig = {
  slug: '',
  eyebrow: 'Wedding invitations',
  headline: 'Fill your details once. Get an invitation for every function.',
  sub: 'Haldi, Mehendi, Sangeet, Wedding and Reception in one matching design. Image, PDF and video, ready to send on WhatsApp in minutes.',
  metaTitle: 'Digital Shaadi Cards — Wedding invitations for every function',
  metaDescription:
    'Fill your wedding details once and get matching invitations for every function — Haldi, Mehendi, Sangeet, Wedding and Reception. Image, PDF and video, ready for WhatsApp.',
  galleryTitle: 'Choose a design',
  sample: SAMPLE_WEDDING,
};

export const LANDING_PAGES: LandingConfig[] = [
  {
    slug: 'hindu-wedding-invitations',
    eyebrow: 'Hindu wedding invitations',
    headline: 'Shaadi cards for every function, in one matching design.',
    sub: `Haldi, Mehendi, Sangeet, Phere and Reception. ${FILL_ONCE}`,
    metaTitle: 'Hindu Wedding Invitation Cards Online — Image, PDF & Video',
    metaDescription: 'Create Hindu wedding invitations for Haldi, Mehendi, Sangeet, Wedding and Reception. Type your details once, preview free, download for WhatsApp.',
    galleryTitle: 'Designs for Hindu weddings',
    tradition: 'HINDU',
    sample: SAMPLE_WEDDINGS.HINDU,
  },
  {
    slug: 'sikh-wedding-invitations',
    eyebrow: 'Sikh wedding invitations',
    headline: 'Anand Karaj invitations, with every function to match.',
    sub: `Mehendi, Jaggo, Sangeet, Anand Karaj and Reception. ${FILL_ONCE}`,
    metaTitle: 'Sikh Wedding & Anand Karaj Invitation Cards Online',
    metaDescription: 'Create Sikh wedding invitations for Anand Karaj, Jaggo, Sangeet and Reception. Punjabi and English text, free preview, download for WhatsApp.',
    galleryTitle: 'Designs for Sikh weddings',
    tradition: 'SIKH',
    sample: SAMPLE_WEDDINGS.SIKH,
  },
  {
    slug: 'muslim-wedding-invitations',
    eyebrow: 'Muslim wedding invitations',
    headline: 'Nikah and Walima invitations in one elegant design.',
    sub: `Mehndi, Nikah and Walima. ${FILL_ONCE}`,
    metaTitle: 'Nikah & Walima Invitation Cards Online — Muslim Wedding Invites',
    metaDescription: 'Create Muslim wedding invitations for Nikah, Walima and Mehndi. Urdu and English text, free preview, download for WhatsApp.',
    galleryTitle: 'Designs for Nikah and Walima',
    tradition: 'MUSLIM',
    sample: SAMPLE_WEDDINGS.MUSLIM,
  },
  {
    slug: 'christian-wedding-invitations',
    eyebrow: 'Christian wedding invitations',
    headline: 'Wedding and reception invitations, beautifully matched.',
    sub: `Engagement, Wedding and Reception. ${FILL_ONCE}`,
    metaTitle: 'Christian Wedding Invitation Cards Online — Image, PDF & Video',
    metaDescription: 'Create Christian wedding invitations for your engagement, church wedding and reception. Free preview, download for WhatsApp.',
    galleryTitle: 'Designs for Christian weddings',
    tradition: 'CHRISTIAN',
    sample: SAMPLE_WEDDINGS.CHRISTIAN,
  },
  {
    slug: 'royal-wedding-invitations',
    eyebrow: 'Royal wedding invitations',
    headline: 'Royal invitations with a palace feel, for every function.',
    sub: `Rich colours, gold detailing and classic lettering. ${FILL_ONCE}`,
    metaTitle: 'Royal Wedding Invitation Cards Online — Gold & Palace Designs',
    metaDescription: 'Royal-style wedding invitations in maroon, navy, emerald and gold. One design for every function. Free preview, download for WhatsApp.',
    galleryTitle: 'Royal designs',
    style: 'ROYAL',
    sample: SAMPLE_WEDDING,
  },
  {
    slug: 'floral-wedding-invitations',
    eyebrow: 'Floral wedding invitations',
    headline: 'Soft floral invitations for every function.',
    sub: `Pastel flowers and graceful lettering. ${FILL_ONCE}`,
    metaTitle: 'Floral Wedding Invitation Cards Online — Pastel Designs',
    metaDescription: 'Floral wedding invitations in blush, sage, marigold and lavender. One design for every function. Free preview, download for WhatsApp.',
    galleryTitle: 'Floral designs',
    style: 'FLORAL',
    sample: SAMPLE_WEDDING,
  },
  {
    slug: 'minimal-wedding-invitations',
    eyebrow: 'Modern wedding invitations',
    headline: 'Clean, modern invitations for every function.',
    sub: `Simple layouts and elegant type, nothing extra. ${FILL_ONCE}`,
    metaTitle: 'Minimal & Modern Wedding Invitation Cards Online',
    metaDescription: 'Minimal, modern wedding invitations. One clean design for every function. Free preview, download for WhatsApp.',
    galleryTitle: 'Minimal designs',
    style: 'MINIMAL',
    sample: SAMPLE_WEDDING,
  },
  {
    slug: 'wedding-invitations-with-photo',
    eyebrow: 'Photo wedding invitations',
    headline: 'Put your photo on every invitation.',
    sub: `Upload one couple photo and see it on the card for each function. ${FILL_ONCE}`,
    metaTitle: 'Wedding Invitation Cards With Photo — Create Online',
    metaDescription: 'Wedding invitations with your couple photo. One design for every function. Free preview, download for WhatsApp.',
    galleryTitle: 'Designs with your photo',
    style: 'PHOTO',
    sample: SAMPLE_WEDDING,
  },
  {
    slug: 'wedding-video-invitations',
    eyebrow: 'Wedding video invitations',
    headline: 'A video invitation, plus matching cards for every function.',
    sub: 'Pick a video design, fill your details once, and get your video invite within 24 hours along with images and a PDF you can download in minutes.',
    metaTitle: 'Wedding Video Invitation Online — With Matching Cards',
    metaDescription: 'Wedding video invitations with matching image and PDF cards for every function. Free preview, video delivered within 24 hours.',
    galleryTitle: 'Designs with a video invitation',
    videoOnly: true,
    sample: SAMPLE_WEDDING,
  },
  {
    slug: 'save-the-date-invitations',
    eyebrow: 'Save the Date',
    headline: 'Announce your wedding date in minutes.',
    sub: 'Create a Save the Date card now, then add Roka, Engagement and every wedding function later in the same design without retyping a thing.',
    metaTitle: 'Save the Date Cards Online — Indian Wedding',
    metaDescription: 'Create a Save the Date card for your wedding in minutes. Free preview, download for WhatsApp, matching cards for every function.',
    galleryTitle: 'Save the Date designs',
    sample: SAVE_THE_DATE_SAMPLE,
  },
];

export function getLanding(slug: string): LandingConfig | undefined {
  return LANDING_PAGES.find((l) => l.slug === slug);
}

/** The designs a landing page shows, best match first. */
export function landingTemplates(config: Pick<LandingConfig, 'tradition' | 'style' | 'videoOnly'>): TemplateDef[] {
  let list = config.tradition ? templatesFor(config.tradition, { only: true }) : TEMPLATES;
  if (config.style) list = list.filter((t) => t.style === config.style);
  if (config.videoOnly) list = list.filter((t) => t.video);
  // Never show an empty page: fall back to the whole catalogue.
  return list.length > 0 ? list : TEMPLATES;
}

/** Three varied designs for the fanned cards in the page header and link preview. */
export function heroTemplates(config: Pick<LandingConfig, 'tradition' | 'style' | 'videoOnly'>): TemplateDef[] {
  const pool = landingTemplates(config);
  const picks: TemplateDef[] = [];
  // Prefer three different styles so the fan shows range.
  for (const t of pool) {
    if (picks.length < 3 && !picks.some((p) => p.style === t.style)) picks.push(t);
  }
  for (const t of pool) {
    if (picks.length < 3 && !picks.includes(t)) picks.push(t);
  }
  for (const t of TEMPLATES) {
    if (picks.length < 3 && !picks.includes(t)) picks.push(t);
  }
  return picks;
}
