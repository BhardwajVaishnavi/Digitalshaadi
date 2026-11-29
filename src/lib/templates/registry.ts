import type { EventType, Tradition } from '../schema';
import { AUTO_VIDEO } from '../video-mode';
import type { Align, ArtworkTemplate, Backdrop, Emphasis, Lettering, PhotoZone, Zone } from './artwork';
import artworkManifest from './artwork-manifest.json';

/**
 * Template catalogue.
 * A template = one layout (a React component) + one palette. Adding a colourway is one entry
 * here; adding a new look is one new layout component plus its entries.
 */

export type LayoutId = 'royal' | 'floral' | 'minimal' | 'photo' | 'artwork';

export type Palette = {
  /** Card background (CSS colour or gradient). */
  bg: string;
  /** Main text colour. */
  ink: string;
  /** Secondary text colour. */
  soft: string;
  /** Borders, ornaments, names. */
  accent: string;
  /** Second ornament colour (petals, fills). */
  accent2: string;
  /** Colour behind the text on artwork scenes with a glow or panel. */
  panel?: string;
};

/** One background of an artwork design and how text is set on it. */
export type ArtworkScene = {
  /** Functions this scene is for. Empty on the main scene, which covers every other function. */
  functions: EventType[];
  src: string;
  thumb: string;
  loop?: string;
  textZone: Zone;
  photoZone: PhotoZone | null;
  palette: Palette;
  lettering: Lettering;
  emphasis: Emphasis;
  align: Align;
  backdrop: Backdrop;
};

export type StyleTag = 'ROYAL' | 'FLORAL' | 'MINIMAL' | 'TRADITIONAL' | 'MODERN' | 'PHOTO' | 'ILLUSTRATED';

export type TemplateDef = {
  slug: string;
  title: string;
  layout: LayoutId;
  style: StyleTag;
  palette: Palette;
  /** Traditions this design is suggested for. 'ALL' shows everywhere. */
  traditions: Tradition[] | 'ALL';
  /** True when the design uses the couple photo. */
  usesPhoto?: boolean;
  /**
   * Present when a matching video version exists.
   * With a creatomateTemplateId (and the API key set) the video renders automatically;
   * otherwise the order lands in the manual video queue in /admin.
   */
  video?: { sampleUrl?: string; creatomateTemplateId?: string; loopUrl?: string };
  /** Present on artwork templates (layout 'artwork'). scenes[0] is the main scene. */
  artwork?: { scenes: ArtworkScene[] };
};

const royal = (slug: string, title: string, palette: Palette, extra: Partial<TemplateDef> = {}): TemplateDef => ({
  slug,
  title,
  layout: 'royal',
  style: 'ROYAL',
  palette,
  traditions: 'ALL',
  ...extra,
});
const floral = (slug: string, title: string, palette: Palette, extra: Partial<TemplateDef> = {}): TemplateDef => ({
  slug,
  title,
  layout: 'floral',
  style: 'FLORAL',
  palette,
  traditions: 'ALL',
  ...extra,
});
const minimal = (slug: string, title: string, palette: Palette, extra: Partial<TemplateDef> = {}): TemplateDef => ({
  slug,
  title,
  layout: 'minimal',
  style: 'MINIMAL',
  palette,
  traditions: 'ALL',
  ...extra,
});
const photo = (slug: string, title: string, palette: Palette, extra: Partial<TemplateDef> = {}): TemplateDef => ({
  slug,
  title,
  layout: 'photo',
  style: 'PHOTO',
  palette,
  traditions: 'ALL',
  usesPhoto: true,
  ...extra,
});

const BUILT_IN: TemplateDef[] = [
  royal(
    'royal-maroon',
    'Royal Maroon',
    { bg: 'radial-gradient(circle at 50% 30%, #8a2433 0%, #5c1420 60%, #3f0c15 100%)', ink: '#fbf1dc', soft: '#e9d3a8', accent: '#e2bd6b', accent2: '#c4953f' },
    { video: {} },
  ),
  royal(
    'royal-navy',
    'Midnight Navy',
    { bg: 'radial-gradient(circle at 50% 30%, #1f3460 0%, #14234a 60%, #0b1530 100%)', ink: '#f7f1e3', soft: '#d9cba6', accent: '#dcbb72', accent2: '#b89246' },
    { video: {} },
  ),
  royal('royal-emerald', 'Emerald Palace', {
    bg: 'radial-gradient(circle at 50% 30%, #1d5a48 0%, #114234 60%, #092a21 100%)',
    ink: '#f8f3e2',
    soft: '#dbd0a8',
    accent: '#e0c173',
    accent2: '#b9974a',
  }),
  royal('royal-ivory', 'Ivory & Gold', {
    bg: 'linear-gradient(180deg, #fffaf0 0%, #f6ead2 100%)',
    ink: '#4a2c18',
    soft: '#7b5a3c',
    accent: '#b0842f',
    accent2: '#d7b56a',
  }),
  royal(
    'royal-plum',
    'Regal Plum',
    { bg: 'radial-gradient(circle at 50% 30%, #5b2a62 0%, #3e1a45 60%, #26102b 100%)', ink: '#fbf0e6', soft: '#e3cdb4', accent: '#e6c17a', accent2: '#c0984d' },
    { traditions: ['HINDU', 'SIKH', 'UNIVERSAL'] },
  ),

  floral(
    'floral-blush',
    'Blush Garden',
    { bg: 'linear-gradient(180deg, #fff6f4 0%, #fde9e6 100%)', ink: '#5a2f3a', soft: '#8b5f68', accent: '#c9697f', accent2: '#8fae8b' },
    { video: {} },
  ),
  floral('floral-sage', 'Sage Meadow', {
    bg: 'linear-gradient(180deg, #f8faf3 0%, #e9f0e0 100%)',
    ink: '#33432f',
    soft: '#62745c',
    accent: '#7f9a6c',
    accent2: '#d9a08b',
  }),
  floral('floral-marigold', 'Marigold Morning', {
    bg: 'linear-gradient(180deg, #fffaec 0%, #ffefc9 100%)',
    ink: '#5c3410',
    soft: '#8a5a28',
    accent: '#e08a1e',
    accent2: '#c2452d',
  }),
  floral('floral-lavender', 'Lavender Dusk', {
    bg: 'linear-gradient(180deg, #faf7ff 0%, #ece4fa 100%)',
    ink: '#3f3160',
    soft: '#6d5f8f',
    accent: '#8c72c4',
    accent2: '#d98fb0',
  }),

  minimal('minimal-cream', 'Modern Cream', {
    bg: '#fbf8f1',
    ink: '#221d18',
    soft: '#6f665b',
    accent: '#a57c3c',
    accent2: '#d8cdb8',
  }),
  minimal('minimal-charcoal', 'Charcoal Luxe', {
    bg: '#1e1d1f',
    ink: '#f5f0e6',
    soft: '#b9b0a2',
    accent: '#d6b46e',
    accent2: '#4a4744',
  }),
  minimal('minimal-rose', 'Rose Line', {
    bg: '#fff5f3',
    ink: '#3d2226',
    soft: '#86646a',
    accent: '#c2586c',
    accent2: '#f0cfd2',
  }),

  photo(
    'photo-arch-ivory',
    'Portrait Arch · Ivory',
    { bg: 'linear-gradient(180deg, #fffaf2 0%, #f5e9d6 100%)', ink: '#44291a', soft: '#7c5d45', accent: '#b0842f', accent2: '#e6d3ad' },
    { video: {} },
  ),
  photo('photo-arch-maroon', 'Portrait Arch · Maroon', {
    bg: 'linear-gradient(180deg, #6d1b28 0%, #45101a 100%)',
    ink: '#fbf1dc',
    soft: '#e6d0a6',
    accent: '#e2bd6b',
    accent2: '#8a2f3c',
  }),
];

/** Designs imported from template packs (see docs/template-packs.md). */
const FROM_PACKS: TemplateDef[] = (artworkManifest as unknown as ArtworkTemplate[]).map((a) => {
  const scenes: ArtworkScene[] = a.scenes.map((s) => ({ ...s, palette: { bg: '#ffffff', ...s.palette } }));
  return {
    slug: a.slug,
    title: a.title,
    layout: 'artwork',
    style: a.style,
    palette: scenes[0].palette,
    traditions: a.traditions,
    usesPhoto: scenes.some((s) => s.photoZone),
    video: scenes[0].loop ? { loopUrl: scenes[0].loop } : undefined,
    artwork: { scenes },
  };
});

/** The scene an artwork design uses for this function: its own scene if it has one, else the main scene. */
export function sceneFor(t: Pick<TemplateDef, 'artwork'>, type: EventType): ArtworkScene | undefined {
  const scenes = t.artwork?.scenes;
  if (!scenes || scenes.length === 0) return undefined;
  return scenes.find((s, i) => i > 0 && s.functions.includes(type)) ?? scenes[0];
}

/** Number of different scenes in a design (1 for a single background or a coded layout). */
export const sceneCount = (t: Pick<TemplateDef, 'artwork'>) => t.artwork?.scenes.length ?? 1;

/** Pack designs first: they are the real catalogue; built-ins are the starter set. */
export const TEMPLATES: TemplateDef[] = [...FROM_PACKS, ...BUILT_IN.filter((b) => !FROM_PACKS.some((p) => p.slug === b.slug))];

/** Does an order for this design include a video? With automatic video on, every design does. */
export function designHasVideo(t: Pick<TemplateDef, 'video'>): boolean {
  return AUTO_VIDEO || Boolean(t.video);
}

export const DEFAULT_TEMPLATE_SLUG = 'royal-maroon';

export function getTemplate(slug: string | null | undefined): TemplateDef | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}

export function templateOrDefault(slug: string | null | undefined): TemplateDef {
  return getTemplate(slug) ?? getTemplate(DEFAULT_TEMPLATE_SLUG) ?? TEMPLATES[0];
}

export const STYLE_LABELS: Record<StyleTag, string> = {
  ROYAL: 'Royal',
  FLORAL: 'Floral',
  MINIMAL: 'Minimal',
  TRADITIONAL: 'Traditional',
  MODERN: 'Modern',
  PHOTO: 'With photo',
  ILLUSTRATED: 'Illustrated',
};

/** Styles that have at least one design, in display order. */
export const STYLES_IN_USE = (Object.keys(STYLE_LABELS) as StyleTag[]).filter((s) => TEMPLATES.some((t) => t.style === s));

/**
 * Designs for this tradition first, then universal ones, then the rest.
 * With `only`, designs made specifically for other traditions are left out.
 */
export function templatesFor(tradition: Tradition, opts: { only?: boolean } = {}): TemplateDef[] {
  const rank = (t: TemplateDef) => (t.traditions === 'ALL' ? 1 : t.traditions.includes(tradition) ? 0 : 2);
  const sorted = [...TEMPLATES].sort((a, b) => rank(a) - rank(b));
  return opts.only ? sorted.filter((t) => rank(t) < 2) : sorted;
}
