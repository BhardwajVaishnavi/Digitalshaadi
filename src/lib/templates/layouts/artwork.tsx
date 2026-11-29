import type { CSSProperties } from 'react';
import { readableOn } from '../artwork';
import type { CardContent } from '../content';
import type { TemplateDef } from '../registry';
import { Divider, FONT, fill, PinIcon } from './shared';

/**
 * Layout for imported artwork: the background image fills the card and all text is set
 * inside the template's text zone.
 *
 * Text sizes are tied to the zone, not the card: each is the smaller of a share of the
 * zone's width and a share of its height, so the same wording fits a tall narrow zone
 * and a short wide one without overflowing.
 */
const z = (w: number, h: number) => `min(${w}cqw, ${h}cqh)`;

function nameScale(c: CardContent): number {
  const longest = Math.max(c.firstName.length, c.secondName.length);
  return longest <= 8 ? 1 : longest <= 12 ? 0.82 : longest <= 16 ? 0.66 : 0.52;
}

const pct = (n: number) => `${n}%`;

export function ArtworkLayout({
  c,
  template,
  quality,
  motion,
}: {
  c: CardContent;
  template: TemplateDef;
  /** 'thumb' loads the small image for gallery tiles. */
  quality: 'thumb' | 'full';
  /** Play the looping video behind the text when the design has one. */
  motion: boolean;
}) {
  const art = template.artwork!;
  const p = template.palette;
  const zone = art.textZone;
  const photo = art.photoZone;
  const serifNames = art.nameFont === 'serif';
  const scale = nameScale(c);
  const nameStyle: CSSProperties = serifNames
    ? { fontFamily: FONT.serif, fontSize: z(15 * scale, 8.2 * scale), fontWeight: 500, letterSpacing: '0.03em', textTransform: 'uppercase', lineHeight: 1.05 }
    : { fontFamily: FONT.script, fontSize: z(21 * scale, 11.5 * scale), lineHeight: 1.08 };
  const place = [c.venue, c.city].filter(Boolean).join(', ');
  const pillInk = readableOn(p.accent);
  const cover: CSSProperties = { ...fill, width: '100%', height: '100%', objectFit: 'cover', display: 'block' };

  const venue = (place || c.mapUrl) && (
    <>
      {place && <div style={{ fontFamily: FONT.serif, fontSize: z(5.8, 3.3), fontWeight: 500, lineHeight: 1.25 }}>{place}</div>}
      {c.mapUrl && (
        <div
          data-maps-pill
          style={{
            marginTop: z(2.6, 1.5),
            display: 'inline-flex',
            alignItems: 'center',
            gap: z(1.4, 0.8),
            padding: `${z(1.6, 0.9)} ${z(4.6, 2.6)}`,
            borderRadius: '100cqw',
            background: p.accent,
            color: pillInk,
            fontFamily: FONT.sans,
            fontSize: z(3.2, 1.85),
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          <PinIcon color={pillInk} size={3.6} />
          View on Google Maps
        </div>
      )}
    </>
  );

  return (
    <div style={{ ...fill, background: p.bg, color: p.ink }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={quality === 'thumb' ? art.thumb : art.src} alt="" loading={quality === 'thumb' ? 'lazy' : 'eager'} decoding="async" style={cover} />
      {motion && template.video?.loopUrl && (
        <video src={template.video.loopUrl} poster={art.src} autoPlay loop muted playsInline preload="metadata" style={cover} />
      )}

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

      <div
        style={{
          position: 'absolute',
          left: pct(zone.x),
          top: pct(zone.y),
          width: pct(zone.w),
          height: pct(zone.h),
          containerType: 'size',
        }}
      >
        <div style={{ ...fill, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', textAlign: 'center' }}>
          <div data-layer="a" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: z(3.2, 1.8) }}>
            {c.invocation && <div style={{ fontFamily: FONT.indic, fontSize: z(5.2, 3), color: p.accent, letterSpacing: '0.04em' }}>{c.invocation}</div>}
            <div style={{ fontFamily: FONT.serif, fontSize: z(5.6, 3.2), fontWeight: 500, lineHeight: 1.3 }}>{c.hostLine}</div>
            <div style={{ fontFamily: FONT.serif, fontStyle: 'italic', fontSize: z(4.7, 2.7), lineHeight: 1.35, color: p.soft, maxWidth: '86cqw' }}>{c.inviteLine}</div>
          </div>

          <div data-layer="b" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: p.accent }}>
            <div style={nameStyle}>{c.firstName}</div>
            <div style={{ fontFamily: serifNames ? FONT.script : FONT.serif, fontStyle: serifNames ? 'normal' : 'italic', fontSize: z(serifNames ? 9 : 6.5, serifNames ? 5 : 3.7), color: p.soft, lineHeight: 1.2 }}>
              {serifNames ? 'and' : 'weds'}
            </div>
            <div style={nameStyle}>{c.secondName}</div>
          </div>

          <div data-layer="c" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: z(2.8, 1.6) }}>
            <Divider color={p.accent} width={44} />
            <div style={{ fontFamily: FONT.sans, fontSize: z(4.4, 2.5), fontWeight: 500, letterSpacing: '0.3em', textTransform: 'uppercase', color: p.accent }}>{c.eventTitle}</div>
            <div>
              <div style={{ fontFamily: FONT.serif, fontSize: z(7, 4), fontWeight: 600, lineHeight: 1.2 }}>{c.dateLine}</div>
              {c.timeLine && <div style={{ fontFamily: FONT.serif, fontSize: z(5.2, 3), color: p.soft, marginTop: z(1, 0.6) }}>{c.timeLine}</div>}
            </div>
            {venue && (c.mapUrl && c.mapLinkActive ? <a href={c.mapUrl} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>{venue}</a> : <div>{venue}</div>)}
            {c.hashtag && <div style={{ fontFamily: FONT.sans, fontSize: z(3.8, 2.2), letterSpacing: '0.18em', color: p.soft }}>{c.hashtag}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
