import type { CSSProperties, ReactNode } from 'react';
import { backdropColor, PANEL_OPACITY, readableOn, rgba, SOFT_GLOW_STRENGTH, type Lettering } from '../artwork';
import type { CardContent } from '../content';
import type { ArtworkScene } from '../registry';
import { Divider, FONT, fill, PinIcon } from './shared';

/**
 * Layout for imported artwork. The scene's background fills the card and all text is set
 * inside its text zone, in one of two arrangements:
 *
 *   names  a formal invitation: hosts, the couple's names large, then the function's details
 *   event  a poster: the couple's names small, the function title large, then the details
 *
 * Text sizes are tied to the zone, not the card: each is the smaller of a share of the
 * zone's width and a share of its height, so the same wording fits a tall narrow zone and
 * a short wide one without overflowing.
 *
 * data-layer a/b/c marks the three groups the video reveals in turn; data-maps-pill marks
 * the Maps button, which video frames leave out.
 */
const z = (w: number, h: number) => `min(${w}cqw, ${h}cqh)`;
const pct = (n: number) => `${n}%`;

type LetteringSet = {
  names: CSSProperties;
  /** Size of the names relative to the default script lettering. */
  nameScale: number;
  /** Word between the names on formal cards, and how it is set. */
  joiner: string;
  joinerStyle: CSSProperties;
  /** Function title on poster cards. */
  title: CSSProperties;
  titleScale: number;
};

const LETTERING: Record<Lettering, LetteringSet> = {
  script: {
    names: { fontFamily: FONT.script },
    nameScale: 1,
    joiner: 'weds',
    joinerStyle: { fontFamily: FONT.serif, fontStyle: 'italic' },
    title: { fontFamily: FONT.serif, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' },
    titleScale: 0.72,
  },
  serif: {
    names: { fontFamily: FONT.serif, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.03em' },
    nameScale: 0.72,
    joiner: 'and',
    joinerStyle: { fontFamily: FONT.script },
    title: { fontFamily: FONT.serif, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' },
    titleScale: 0.75,
  },
  playful: {
    names: { fontFamily: FONT.brush },
    nameScale: 0.78,
    joiner: '&',
    joinerStyle: { fontFamily: FONT.brush },
    title: { fontFamily: FONT.playful, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' },
    titleScale: 1.15,
  },
  royal: {
    names: { fontFamily: FONT.script },
    nameScale: 1,
    joiner: 'weds',
    joinerStyle: { fontFamily: FONT.serif, fontStyle: 'italic' },
    title: { fontFamily: FONT.royal, fontWeight: 700, letterSpacing: '0.02em' },
    titleScale: 0.7,
  },
  bold: {
    names: { fontFamily: FONT.elegant, fontStyle: 'italic', fontWeight: 700 },
    nameScale: 0.74,
    joiner: '&',
    joinerStyle: { fontFamily: FONT.elegant, fontStyle: 'italic' },
    title: { fontFamily: FONT.display, letterSpacing: '0.01em' },
    titleScale: 0.85,
  },
};

/** Long names and titles step down in size so they stay on one line where possible. */
function lengthScale(length: number, short: number, medium: number, long: number): number {
  return length <= short ? 1 : length <= medium ? 0.82 : length <= long ? 0.66 : 0.52;
}

export function ArtworkLayout({
  c,
  scene,
  quality,
  motion,
}: {
  c: CardContent;
  /** The scene for this function (see sceneFor in the registry). */
  scene: ArtworkScene;
  /** 'thumb' loads the small image for gallery tiles. */
  quality: 'thumb' | 'full';
  /** Play the scene's looping video behind the text when it has one. */
  motion: boolean;
}) {
  const p = scene.palette;
  const zone = scene.textZone;
  const photo = scene.photoZone;
  const set = LETTERING[scene.lettering];
  const alignItems = scene.align === 'left' ? 'flex-start' : scene.align === 'right' ? 'flex-end' : 'center';
  const glow = backdropColor(p);
  const cover: CSSProperties = { ...fill, width: '100%', height: '100%', objectFit: 'cover', display: 'block' };
  const column: CSSProperties = { display: 'flex', flexDirection: 'column', alignItems };

  const place = [c.venue, c.city].filter(Boolean).join(', ');
  const pillInk = readableOn(p.accent);
  const venue = (place || c.mapUrl) && (
    <>
      {place && <div style={{ fontFamily: FONT.serif, fontSize: z(6.2, 3.9), fontWeight: 500, lineHeight: 1.25 }}>{place}</div>}
      {c.mapUrl && (
        <div
          data-maps-pill
          style={{
            marginTop: z(2.4, 1.5),
            display: 'inline-flex',
            alignItems: 'center',
            gap: z(1.4, 0.8),
            padding: `${z(1.6, 0.9)} ${z(4.6, 2.6)}`,
            borderRadius: '100cqw',
            background: p.accent,
            color: pillInk,
            fontFamily: FONT.sans,
            fontSize: z(3.2, 1.9),
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            textShadow: 'none',
          }}
        >
          <PinIcon color={pillInk} size={3.6} />
          View on Google Maps
        </div>
      )}
    </>
  );
  const venueBlock = venue && (c.mapUrl && c.mapLinkActive ? <a href={c.mapUrl} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>{venue}</a> : <div>{venue}</div>);
  const dress = c.dressCode && (
    <div style={{ fontFamily: FONT.serif, fontSize: z(5, 3.2), lineHeight: 1.3, color: p.soft }}>
      <span style={{ fontFamily: FONT.sans, fontSize: '0.72em', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Dress code · </span>
      <span style={{ fontStyle: 'italic' }}>{c.dressCode}</span>
    </div>
  );
  const hashtag = c.hashtag && <div style={{ fontFamily: FONT.sans, fontSize: z(4, 2.6), letterSpacing: '0.18em', color: p.soft }}>{c.hashtag}</div>;
  // No letter-spacing: tracking breaks the headline bar of Devanagari and Gurmukhi and the joins of Arabic script.
  const invocation = c.invocation && <div style={{ fontFamily: FONT.indic, fontSize: z(5.2, 3.1), color: p.accent }}>{c.invocation}</div>;
  const nameLength = Math.max(c.firstName.length, c.secondName.length);

  let text: ReactNode;
  if (scene.emphasis === 'event') {
    // Poster: names small at the top, the function as the headline, details beneath.
    // Sized to fill most of a 50%×30% zone; the title steps down sooner than names do
    // because display lettering is wide.
    const names = set.nameScale * lengthScale(c.firstName.length + c.secondName.length, 14, 20, 28);
    const title = set.titleScale * lengthScale(c.eventTitle.length, 6, 10, 14);
    text = (
      <div style={{ ...fill, ...column, justifyContent: 'center', gap: z(3.4, 2.6), textAlign: scene.align }}>
        <div data-layer="a" style={{ ...column, gap: z(1.8, 1.3) }}>
          {invocation}
          <div style={{ fontFamily: FONT.serif, fontSize: z(5, 3.3), color: p.soft, lineHeight: 1.3 }}>{c.hostLine}</div>
          <div style={{ ...set.names, fontSize: z(12.5 * names, 8.6 * names), color: p.accent, lineHeight: 1.1 }}>
            {c.firstName} <span style={{ ...set.joinerStyle, fontSize: '0.6em', color: p.soft }}>&amp;</span> {c.secondName}
          </div>
        </div>
        <div data-layer="b" style={{ ...set.title, fontSize: z(28 * title, 19 * title), lineHeight: 0.95, color: p.accent }}>
          {c.eventTitle}
        </div>
        <div data-layer="c" style={{ ...column, gap: z(2.6, 1.8) }}>
          <div>
            <div style={{ fontFamily: FONT.serif, fontSize: z(8.4, 5.4), fontWeight: 600, lineHeight: 1.2 }}>{c.dateLine}</div>
            {c.timeLine && <div style={{ fontFamily: FONT.serif, fontSize: z(6, 3.9), color: p.soft, marginTop: z(0.8, 0.5) }}>{c.timeLine}</div>}
          </div>
          {venueBlock}
          {dress}
          {hashtag}
        </div>
      </div>
    );
  } else {
    // Formal invitation: hosts, the couple's names large, then the function's details.
    const serifNames = scene.lettering === 'serif';
    const scale = set.nameScale * lengthScale(nameLength, 8, 12, 16);
    text = (
      <div style={{ ...fill, ...column, justifyContent: 'space-between', textAlign: scene.align }}>
        <div data-layer="a" style={{ ...column, gap: z(3.2, 1.8) }}>
          {invocation}
          <div style={{ fontFamily: FONT.serif, fontSize: z(5.6, 3.2), fontWeight: 500, lineHeight: 1.3 }}>{c.hostLine}</div>
          <div style={{ fontFamily: FONT.serif, fontStyle: 'italic', fontSize: z(4.7, 2.7), lineHeight: 1.35, color: p.soft, maxWidth: '86cqw' }}>{c.inviteLine}</div>
        </div>

        <div data-layer="b" style={{ ...column, color: p.accent }}>
          <div style={{ ...set.names, fontSize: z(21 * scale, 11.5 * scale), lineHeight: serifNames ? 1.05 : 1.08 }}>{c.firstName}</div>
          <div style={{ ...set.joinerStyle, fontSize: z(serifNames ? 9 : 6.5, serifNames ? 5 : 3.7), color: p.soft, lineHeight: 1.2 }}>{set.joiner}</div>
          <div style={{ ...set.names, fontSize: z(21 * scale, 11.5 * scale), lineHeight: serifNames ? 1.05 : 1.08 }}>{c.secondName}</div>
        </div>

        <div data-layer="c" style={{ ...column, gap: z(2.8, 1.6) }}>
          {scene.align === 'center' && <Divider color={p.accent} width={44} />}
          <div style={{ ...set.title, fontSize: z(5.4, 3.1), fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: p.accent }}>{c.eventTitle}</div>
          <div>
            <div style={{ fontFamily: FONT.serif, fontSize: z(7, 4), fontWeight: 600, lineHeight: 1.2 }}>{c.dateLine}</div>
            {c.timeLine && <div style={{ fontFamily: FONT.serif, fontSize: z(5.2, 3), color: p.soft, marginTop: z(1, 0.6) }}>{c.timeLine}</div>}
          </div>
          {venueBlock}
          {dress}
          {hashtag}
        </div>
      </div>
    );
  }

  return (
    <div style={{ ...fill, background: p.bg, color: p.ink }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={quality === 'thumb' ? scene.thumb : scene.src} alt="" loading={quality === 'thumb' ? 'lazy' : 'eager'} decoding="async" style={cover} />
      {motion && scene.loop && <video src={scene.loop} poster={scene.src} autoPlay loop muted playsInline preload="metadata" style={cover} />}

      {photo && (
        <div
          style={{
            position: 'absolute',
            left: pct(photo.x),
            top: pct(photo.y),
            width: pct(photo.w),
            height: pct(photo.h),
            overflow: 'hidden',
            borderRadius: photo.shape === 'circle' ? '50%' : photo.shape === 'arch' ? '50cqw 50cqw 1.5cqw 1.5cqw' : '1.5cqw',
            border: `0.5cqw solid ${p.accent}`,
            background: p.accent2,
          }}
        >
          {c.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.photoUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          ) : (
            <div
              style={{
                ...fill,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT.sans,
                fontSize: '2.8cqw',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: readableOn(p.accent2),
                opacity: 0.8,
              }}
            >
              Your photo here
            </div>
          )}
        </div>
      )}

      <div data-text-zone style={{ position: 'absolute', left: pct(zone.x), top: pct(zone.y), width: pct(zone.w), height: pct(zone.h), containerType: 'size' }}>
        {scene.backdrop === 'soft' && (
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: '-8%',
              background: `radial-gradient(ellipse at center, ${rgba(glow, SOFT_GLOW_STRENGTH)} 0%, ${rgba(glow, SOFT_GLOW_STRENGTH * 0.85)} 45%, ${rgba(glow, 0)} 72%)`,
            }}
          />
        )}
        {scene.backdrop === 'panel' && (
          <div aria-hidden style={{ ...fill, background: rgba(glow, PANEL_OPACITY), borderRadius: '3cqw', border: `0.45cqw solid ${p.accent}` }} />
        )}
        {/* Content box: inset from a panel's edge, and its own size reference for the text. */}
        <div
          style={{
            position: 'absolute',
            inset: scene.backdrop === 'panel' ? '6cqh 7cqw' : 0,
            containerType: 'size',
            textShadow: scene.backdrop === 'soft' ? `0 0 0.8cqw ${rgba(glow, 0.9)}` : undefined,
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
}
