import { z } from 'zod';
import { TRADITIONS } from '../schema';

/**
 * Artwork templates: a text-free background image (plus an optional looping video)
 * and a small description of where the text goes. Designers deliver these as a
 * "template pack"; `npm run templates:import` checks the pack and adds it to the catalogue.
 */

export const ARTWORK_STYLES = ['ROYAL', 'FLORAL', 'MINIMAL', 'TRADITIONAL', 'MODERN', 'PHOTO'] as const;

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'must be a 6-digit hex colour like #b8893a');
const percent = z.number().min(0).max(100);

/** A rectangle on the card, in percent of the card's width and height. */
const zoneSchema = z
  .object({ x: percent, y: percent, w: percent, h: percent })
  .refine((z) => z.x + z.w <= 100.5 && z.y + z.h <= 100.5, 'zone runs off the card');
export type Zone = z.infer<typeof zoneSchema>;

const fileName = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/, 'must be a plain file name inside the pack folder');

/** One entry of a pack's manifest.json, as written by the designer or the design chat. */
export const packEntrySchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase letters, numbers and hyphens')
    .max(60),
  title: z.string().trim().min(2).max(40),
  style: z.preprocess((v) => (typeof v === 'string' ? v.toUpperCase() : v), z.enum(ARTWORK_STYLES)),
  // Accept "ALL", ["ALL"] or a list of traditions.
  traditions: z.preprocess(
    (v) => (Array.isArray(v) && v.some((t) => String(t).toUpperCase() === 'ALL') ? 'ALL' : Array.isArray(v) ? v.map((t) => String(t).toUpperCase()) : v),
    z.union([z.literal('ALL'), z.array(z.enum(TRADITIONS)).min(1)]),
  ),
  background: fileName,
  video: fileName.nullish(),
  palette: z.object({ ink: hex, soft: hex, accent: hex, accent2: hex }),
  textZone: zoneSchema.refine((z) => z.w >= 55 && z.h >= 45, 'text zone is too small (needs at least 55% width and 45% height)'),
  photoZone: zoneSchema.and(z.object({ shape: z.enum(['arch', 'circle', 'rect']) })).nullish(),
  /** Lettering for the couple's names. Script suits ornate designs, serif suits modern ones. */
  nameFont: z.enum(['script', 'serif']).optional(),
});
export type PackEntry = z.infer<typeof packEntrySchema>;

/** What the importer writes to artwork-manifest.json: the entry with site-ready file paths. */
export type ArtworkTemplate = Omit<PackEntry, 'background' | 'video'> & {
  /** Full-size background, 1080×1920. */
  src: string;
  /** Small version for gallery thumbnails. */
  thumb: string;
  /** Looping video of the same artwork, when the pack included one. */
  loop?: string;
};

/* ---------- colour checks used by the importer ---------- */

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
