import { z } from 'zod';
import { EVENT_TYPES, TRADITIONS, type EventType } from '../schema';

/**
 * Artwork templates: text-free background images (plus optional looping videos) and a small
 * description of where and how the text goes. Designers deliver these as a "template pack";
 * `npm run templates:import` checks the pack and adds it to the catalogue.
 *
 * A design can be a single background used for every function, or an illustrated set:
 * a main scene plus its own scene for chosen functions (a beach for the Haldi, a lit-up
 * courtyard for the Sangeet…), each with its own text position, colours and lettering.
 */

export const ARTWORK_STYLES = ['ROYAL', 'FLORAL', 'MINIMAL', 'TRADITIONAL', 'MODERN', 'PHOTO', 'ILLUSTRATED'] as const;

/** Lettering sets: which typefaces the names and the function title use. */
export const LETTERINGS = ['script', 'serif', 'playful', 'royal', 'bold'] as const;
export type Lettering = (typeof LETTERINGS)[number];

/** What the card shouts: the couple's names (formal invitation) or the function (poster style). */
export const EMPHASES = ['names', 'event'] as const;
export type Emphasis = (typeof EMPHASES)[number];

export const ALIGNS = ['center', 'left', 'right'] as const;
export type Align = (typeof ALIGNS)[number];

/** What sits behind the text: nothing, a soft glow, or a solid panel (for busy painted scenes). */
export const BACKDROPS = ['none', 'soft', 'panel'] as const;
export type Backdrop = (typeof BACKDROPS)[number];

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'must be a 6-digit hex colour like #b8893a');
const percent = z.number().min(0).max(100);

/** A rectangle on the card, in percent of the card's width and height. */
const zoneSchema = z
  .object({ x: percent, y: percent, w: percent, h: percent })
  .refine((z) => z.x + z.w <= 100.5 && z.y + z.h <= 100.5, 'zone runs off the card');
export type Zone = z.infer<typeof zoneSchema>;

const photoZoneSchema = zoneSchema.and(z.object({ shape: z.enum(['arch', 'circle', 'rect']) }));
export type PhotoZone = z.infer<typeof photoZoneSchema>;

const paletteSchema = z.object({
  ink: hex,
  soft: hex,
  accent: hex,
  accent2: hex,
  /** Colour of the glow or panel behind the text. Defaults to cream or near-black, whichever suits the ink. */
  panel: hex.optional(),
});
export type ScenePalette = z.infer<typeof paletteSchema>;

const fileName = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/, 'must be a plain file name inside the pack folder');
const upperCase = (v: unknown) => (typeof v === 'string' ? v.toUpperCase() : v);

/** An extra scene for some functions. Anything it leaves out is taken from the design's main scene. */
const sceneSchema = z.object({
  functions: z.preprocess((v) => (Array.isArray(v) ? v.map(upperCase) : v), z.array(z.enum(EVENT_TYPES)).min(1)),
  background: fileName,
  video: fileName.nullish(),
  textZone: zoneSchema.optional(),
  palette: paletteSchema.optional(),
  photoZone: photoZoneSchema.nullish(),
  lettering: z.enum(LETTERINGS).optional(),
  emphasis: z.enum(EMPHASES).optional(),
  align: z.enum(ALIGNS).optional(),
  backdrop: z.enum(BACKDROPS).optional(),
});

/** Smallest text zone each kind of card can be set in, as percent of the card. */
const MIN_ZONE: Record<Emphasis, { w: number; h: number }> = {
  names: { w: 55, h: 45 },
  event: { w: 50, h: 30 },
};

/** One entry of a pack's manifest.json, as written by the designer or the design chat. */
export const packEntrySchema = z
  .object({
    slug: z
      .string()
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase letters, numbers and hyphens')
      .max(60),
    title: z.string().trim().min(2).max(40),
    style: z.preprocess(upperCase, z.enum(ARTWORK_STYLES)),
    // Accept "ALL", ["ALL"] or a list of traditions.
    traditions: z.preprocess(
      (v) => (Array.isArray(v) && v.some((t) => String(t).toUpperCase() === 'ALL') ? 'ALL' : Array.isArray(v) ? v.map((t) => String(t).toUpperCase()) : v),
      z.union([z.literal('ALL'), z.array(z.enum(TRADITIONS)).min(1)]),
    ),
    // The main scene, used for every function that has no scene of its own.
    background: fileName,
    video: fileName.nullish(),
    palette: paletteSchema,
    textZone: zoneSchema,
    photoZone: photoZoneSchema.nullish(),
    lettering: z.enum(LETTERINGS).optional(),
    /** Older name for lettering, still accepted: "script" or "serif". */
    nameFont: z.enum(['script', 'serif']).optional(),
    emphasis: z.enum(EMPHASES).default('names'),
    align: z.enum(ALIGNS).default('center'),
    backdrop: z.enum(BACKDROPS).default('none'),
    scenes: z.array(sceneSchema).max(9).default([]),
  })
  .superRefine((entry, ctx) => {
    const seen = new Set<EventType>();
    entry.scenes.forEach((scene, i) => {
      for (const f of scene.functions) {
        if (seen.has(f)) ctx.addIssue({ code: 'custom', path: ['scenes', i, 'functions'], message: `${f} already has a scene earlier in this design` });
        seen.add(f);
      }
    });
    resolveScenes(entry).forEach((scene, i) => {
      const min = MIN_ZONE[scene.emphasis];
      if (scene.textZone.w < min.w || scene.textZone.h < min.h) {
        ctx.addIssue({
          code: 'custom',
          path: i === 0 ? ['textZone'] : ['scenes', i - 1, 'textZone'],
          message: `text zone is too small (needs at least ${min.w}% width and ${min.h}% height for ${scene.emphasis === 'event' ? 'a function-title' : 'a names'} layout)`,
        });
      }
    });
  });
export type PackEntry = z.infer<typeof packEntrySchema>;

/** A scene with everything filled in. The first one is the main scene (no functions of its own). */
export type ResolvedScene = {
  functions: EventType[];
  background: string;
  video?: string | null;
  textZone: Zone;
  palette: ScenePalette;
  photoZone: PhotoZone | null;
  lettering: Lettering;
  emphasis: Emphasis;
  align: Align;
  backdrop: Backdrop;
};

type EntryShape = {
  background: string;
  video?: string | null;
  textZone: Zone;
  palette: ScenePalette;
  photoZone?: PhotoZone | null;
  lettering?: Lettering;
  nameFont?: 'script' | 'serif';
  emphasis: Emphasis;
  align: Align;
  backdrop: Backdrop;
  scenes: Array<z.infer<typeof sceneSchema>>;
};

/** The main scene followed by each extra scene, with the gaps filled from the main scene. */
export function resolveScenes(entry: EntryShape): ResolvedScene[] {
  const main: ResolvedScene = {
    functions: [],
    background: entry.background,
    video: entry.video,
    textZone: entry.textZone,
    palette: entry.palette,
    photoZone: entry.photoZone ?? null,
    lettering: entry.lettering ?? entry.nameFont ?? 'script',
    emphasis: entry.emphasis,
    align: entry.align,
    backdrop: entry.backdrop,
  };
  return [
    main,
    ...entry.scenes.map((s) => ({
      functions: s.functions,
      background: s.background,
      // A scene's own loop only: the main scene's loop belongs to the main artwork.
      video: s.video,
      textZone: s.textZone ?? main.textZone,
      palette: s.palette ?? main.palette,
      photoZone: s.photoZone === undefined ? main.photoZone : s.photoZone,
      lettering: s.lettering ?? main.lettering,
      emphasis: s.emphasis ?? main.emphasis,
      align: s.align ?? main.align,
      backdrop: s.backdrop ?? main.backdrop,
    })),
  ];
}

/** A scene as the importer writes it to artwork-manifest.json: site-ready file paths instead of pack file names. */
export type ManifestScene = Omit<ResolvedScene, 'background' | 'video'> & {
  /** Full-size background, 1080×1920. */
  src: string;
  /** Small version for gallery thumbnails. */
  thumb: string;
  /** Looping video of the same artwork, when the pack included one. */
  loop?: string;
};

/** What the importer writes to artwork-manifest.json for one design. scenes[0] is the main scene. */
export type ArtworkTemplate = Pick<PackEntry, 'slug' | 'title' | 'style' | 'traditions'> & { scenes: ManifestScene[] };

/* ---------- colours ---------- */

function channel(v: number): number {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function luminance(rgb: [number, number, number]): number {
  return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
}

export function hexToRgb(value: string): [number, number, number] {
  const n = parseInt(value.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** WCAG contrast ratio between two colours (1 = identical, 21 = black on white). */
export function contrastRatio(a: [number, number, number], b: [number, number, number]): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Black or white, whichever reads better on the given colour. */
export function readableOn(background: string): string {
  return luminance(hexToRgb(background)) > 0.4 ? '#22160c' : '#ffffff';
}

/** Colour of the glow or panel behind the text: the scene's own, or cream behind dark ink and near-black behind light ink. */
export function backdropColor(palette: Pick<ScenePalette, 'ink' | 'panel'>): string {
  return palette.panel ?? (luminance(hexToRgb(palette.ink)) < 0.4 ? '#fffaf0' : '#1c1410');
}

/** How strongly the soft glow covers the artwork at its centre (0–1). Shared by the layout and the importer's checks. */
export const SOFT_GLOW_STRENGTH = 0.78;
/** Opacity of the panel behind the text. */
export const PANEL_OPACITY = 0.9;

export function mixRgb(a: [number, number, number], b: [number, number, number], amountOfB: number): [number, number, number] {
  return [0, 1, 2].map((i) => Math.round(a[i] * (1 - amountOfB) + b[i] * amountOfB)) as [number, number, number];
}

export function rgba(hexColor: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hexColor);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
