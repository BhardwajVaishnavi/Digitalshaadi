import type { CSSProperties, ReactNode } from 'react';
import type { CardContent } from '../content';
import type { Palette } from '../registry';

/**
 * Every size inside a card is expressed in cqw (1% of the card's width), so the same markup
 * is pixel-identical in a 160px gallery thumbnail and in the 1080px final render.
 */
export const u = (n: number) => `${n}cqw`;

export type LayoutProps = { c: CardContent; p: Palette };

export const FONT = {
  script: '"Great Vibes", "Tiro Devanagari Hindi", cursive',
  serif: '"Cormorant Garamond", "Tiro Devanagari Hindi", Georgia, serif',
  sans: 'Poppins, "Tiro Devanagari Hindi", system-ui, sans-serif',
  indic: '"Tiro Devanagari Hindi", "Noto Sans Gurmukhi", "Noto Naskh Arabic", serif',
  // Lettering for illustrated designs (src/lib/templates/layouts/artwork.tsx).
  playful: '"Amatic SC", "Tiro Devanagari Hindi", sans-serif',
  brush: '"Kaushan Script", "Tiro Devanagari Hindi", cursive',
  royal: '"Cinzel Decorative", "Tiro Devanagari Hindi", serif',
  display: '"Abril Fatface", "Tiro Devanagari Hindi", serif',
  elegant: '"Playfair Display", "Tiro Devanagari Hindi", Georgia, serif',
};

export const fill: CSSProperties = { position: 'absolute', inset: 0 };

/** Names shrink as they get longer so "Ananya" and "Venkataraghavan" both fit one line. */
export function nameSize(c: CardContent, base: number): string {
  const longest = Math.max(c.firstName.length, c.secondName.length);
  const scale = longest <= 8 ? 1 : longest <= 12 ? 0.82 : longest <= 16 ? 0.66 : 0.52;
  return u(base * scale);
}

export function Divider({ color, width = 40 }: { color: string; width?: number }) {
  return (
    <svg viewBox="0 0 200 20" style={{ width: u(width), height: u(width / 10), display: 'block' }} aria-hidden>
      <line x1="0" y1="10" x2="78" y2="10" stroke={color} strokeWidth="1.2" />
      <line x1="122" y1="10" x2="200" y2="10" stroke={color} strokeWidth="1.2" />
      <path d="M100 2 L108 10 L100 18 L92 10 Z" fill="none" stroke={color} strokeWidth="1.4" />
      <circle cx="100" cy="10" r="2.2" fill={color} />
      <circle cx="84" cy="10" r="1.6" fill={color} />
      <circle cx="116" cy="10" r="1.6" fill={color} />
    </svg>
  );
}

/** Location pin. In the PDF the whole venue block is a tappable link to Google Maps. */
export function PinIcon({ color, size = 4 }: { color: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" style={{ width: u(size), height: u(size), display: 'inline-block', verticalAlign: 'middle' }} aria-hidden>
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.800 7-13a7 7 0 0 0-7-7Zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5Z" fill={color} />
    </svg>
  );
}

/** "Dress code: …" line, shown under the time when a function has one. */
export function DressCode({ text, color, size = 3.3 }: { text?: string; color: string; size?: number }) {
  if (!text) return null;
  return (
    <div style={{ fontFamily: FONT.serif, fontSize: u(size), lineHeight: 1.3, color, marginTop: u(0.6) }}>
      <span style={{ fontFamily: FONT.sans, fontSize: '0.72em', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Dress code · </span>
      <span style={{ fontStyle: 'italic' }}>{text}</span>
    </div>
  );
}

export function VenueBlock({
  c,
  ink,
  soft,
  accent,
  pillInk,
}: {
  c: CardContent;
  ink: string;
  soft: string;
  accent: string;
  pillInk: string;
}) {
  const place = [c.venue, c.city].filter(Boolean).join(', ');
  if (!place && !c.mapUrl) return null;
  const body: ReactNode = (
    <>
      {place && (
        <div style={{ fontFamily: FONT.serif, fontSize: u(4.4), lineHeight: 1.25, color: ink, fontWeight: 500 }}>{place}</div>
      )}
      {c.mapUrl && (
        <div
          data-maps-pill
          style={{
            marginTop: u(2.4),
            display: 'inline-flex',
            alignItems: 'center',
            gap: u(1.2),
            padding: `${u(1.3)} ${u(3.6)}`,
            borderRadius: u(6),
            background: accent,
            color: pillInk,
            fontFamily: FONT.sans,
            fontSize: u(2.5),
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: 500,
          }}
        >
          <PinIcon color={pillInk} size={3} />
          View on Google Maps
        </div>
      )}
    </>
  );
  return c.mapUrl && c.mapLinkActive ? (
    <a href={c.mapUrl} style={{ display: 'block', textDecoration: 'none', color: soft }}>
      {body}
    </a>
  ) : (
    <div>{body}</div>
  );
}

/** Floral corner used by the floral layout; rotate it for the other corners. */
export function FloralCorner({ accent, accent2, style }: { accent: string; accent2: string; style?: CSSProperties }) {
  const petal = 'M0 0 C 14 -10, 30 -10, 40 0 C 30 10, 14 10, 0 0 Z';
  return (
    <svg viewBox="0 0 200 200" style={{ position: 'absolute', width: u(42), height: u(42), ...style }} aria-hidden>
      <g opacity="0.9">
        <path d="M10 190 C 40 120, 90 70, 190 20" fill="none" stroke={accent2} strokeWidth="2.2" />
        <path d="M30 150 C 60 140, 80 120, 92 96" fill="none" stroke={accent2} strokeWidth="1.6" />
        {[
          [52, 152, -30],
          [80, 112, -55],
          [118, 74, -20],
          [150, 44, -60],
          [40, 120, 35],
          [100, 60, 40],
        ].map(([x, y, r], i) => (
          <path key={i} d={petal} transform={`translate(${x} ${y}) rotate(${r}) scale(0.7)`} fill={accent2} opacity="0.75" />
        ))}
      </g>
      {[
        [58, 58, 1],
        [112, 122, 0.72],
        [150, 86, 0.5],
      ].map(([cx, cy, s], i) => (
        <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`}>
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse key={r} cx="0" cy="-20" rx="13" ry="22" fill={accent} opacity="0.55" transform={`rotate(${r})`} />
          ))}
          {[30, 90, 150, 210, 270, 330].map((r) => (
            <ellipse key={r} cx="0" cy="-12" rx="8" ry="14" fill={accent} opacity="0.85" transform={`rotate(${r})`} />
          ))}
          <circle r="6" fill="#fff" opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

/** Ornamental corner for the royal layout. */
export function RoyalCorner({ color, style }: { color: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 120" style={{ position: 'absolute', width: u(20), height: u(20), ...style }} aria-hidden>
      <g fill="none" stroke={color} strokeWidth="1.6">
        <path d="M4 116 V40 C4 20 20 4 40 4 H116" />
        <path d="M14 116 V46 C14 28 28 14 46 14 H116" opacity="0.6" />
        <path d="M4 60 C 30 60, 60 30, 60 4" />
        <path d="M4 84 C 44 84, 84 44, 84 4" opacity="0.6" />
        <circle cx="34" cy="34" r="9" />
        <circle cx="34" cy="34" r="3.200" fill={color} />
      </g>
    </svg>
  );
}

/** Radiating mandala, used large and faint behind the names. */
export function Mandala({ color, style }: { color: string; style?: CSSProperties }) {
  const rays = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="-100 -100 200 200" style={{ position: 'absolute', ...style }} aria-hidden>
      <g fill="none" stroke={color} strokeWidth="0.7">
        <circle r="96" />
        <circle r="78" />
        <circle r="46" />
        {rays.map((r) => (
          <path key={r} d="M0 -46 C 9 -60, 9 -70, 0 -78 C -9 -70, -9 -60, 0 -46 Z" transform={`rotate(${r})`} />
        ))}
        {rays.map((r) => (
          <path key={`o${r}`} d="M0 -78 C 7 -86, 7 -92, 0 -96 C -7 -92, -7 -86, 0 -78 Z" transform={`rotate(${r + 7.5})`} />
        ))}
      </g>
    </svg>
  );
}
