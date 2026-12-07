import type { ReactNode } from 'react';
import { Divider, DressCode, FloralCorner, FONT, fill, Mandala, nameSize, RoyalCorner, u, VenueBlock, type LayoutProps } from './shared';

function Invocation({ text, color }: { text?: string; color: string }) {
  if (!text) return null;
  // No letter-spacing: tracking breaks the headline bar of Devanagari and Gurmukhi and the joins of Arabic script.
  return <div style={{ fontFamily: FONT.indic, fontSize: u(3.8), color }}>{text}</div>;
}

function Hashtag({ text, color }: { text?: string; color: string }) {
  if (!text) return null;
  return <div style={{ fontFamily: FONT.sans, fontSize: u(2.9), color, letterSpacing: '0.18em' }}>{text}</div>;
}

const column = (pad: string, justify: 'space-between' | 'center' = 'space-between') =>
  ({
    ...fill,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: justify,
    textAlign: 'center',
    padding: pad,
  }) as const;

const eyebrow = (color: string) =>
  ({
    fontFamily: FONT.sans,
    fontSize: u(2.7),
    letterSpacing: '0.3em',
    textTransform: 'uppercase',
    color,
  }) as const;

/* ------------------------------ Royal ------------------------------ */

export function RoyalLayout({ c, p }: LayoutProps) {
  return (
    <div style={{ ...fill, background: p.bg, color: p.ink }}>
      <Mandala color={p.accent} style={{ width: u(120), height: u(120), left: u(-10), top: u(24), opacity: 0.13 }} />
      <div style={{ ...fill, margin: u(4), border: `${u(0.35)} solid ${p.accent}`, borderRadius: u(1.5) }} />
      <div style={{ ...fill, margin: u(5.6), border: `${u(0.15)} solid ${p.accent2}`, borderRadius: u(1) }} />
      <RoyalCorner color={p.accent} style={{ left: u(6.5), top: u(6.5) }} />
      <RoyalCorner color={p.accent} style={{ right: u(6.5), top: u(6.5), transform: 'scaleX(-1)' }} />
      <RoyalCorner color={p.accent} style={{ left: u(6.5), bottom: u(6.5), transform: 'scaleY(-1)' }} />
      <RoyalCorner color={p.accent} style={{ right: u(6.5), bottom: u(6.5), transform: 'scale(-1,-1)' }} />

      <div style={column(`${u(20)} ${u(13)} ${u(18)}`)}>
        <div data-layer="a" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(3.5) }}>
          <Invocation text={c.invocation} color={p.accent} />
          <div style={{ fontFamily: FONT.serif, fontSize: u(4.1), lineHeight: 1.3, color: p.ink, fontWeight: 500 }}>{c.hostLine}</div>
          <div style={{ fontFamily: FONT.serif, fontStyle: 'italic', fontSize: u(3.5), lineHeight: 1.35, color: p.soft, maxWidth: u(62) }}>
            {c.inviteLine}
          </div>
        </div>

        <div data-layer="b" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontFamily: FONT.script, fontSize: nameSize(c, 17), lineHeight: 1.05, color: p.accent }}>{c.firstName}</div>
          <div style={{ fontFamily: FONT.serif, fontStyle: 'italic', fontSize: u(5), color: p.soft, margin: `${u(1)} 0` }}>weds</div>
          <div style={{ fontFamily: FONT.script, fontSize: nameSize(c, 17), lineHeight: 1.05, color: p.accent }}>{c.secondName}</div>
        </div>

        <div data-layer="c" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(3) }}>
          <Divider color={p.accent} />
          <div style={{ ...eyebrow(p.accent), fontSize: u(3.4), fontWeight: 500 }}>{c.eventTitle}</div>
          <div>
            <div style={{ fontFamily: FONT.serif, fontSize: u(5.2), fontWeight: 600, lineHeight: 1.2 }}>{c.dateLine}</div>
            {c.timeLine && <div style={{ fontFamily: FONT.serif, fontSize: u(4), color: p.soft, marginTop: u(0.8) }}>{c.timeLine}</div>}
            <DressCode text={c.dressCode} color={p.soft} />
          </div>
          <VenueBlock c={c} ink={p.ink} soft={p.soft} accent={p.accent} pillInk="#2b1608" />
          <Hashtag text={c.hashtag} color={p.soft} />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Floral ------------------------------ */

export function FloralLayout({ c, p }: LayoutProps) {
  return (
    <div style={{ ...fill, background: p.bg, color: p.ink }}>
      <FloralCorner accent={p.accent} accent2={p.accent2} style={{ left: u(-4), top: u(-4) }} />
      <FloralCorner accent={p.accent} accent2={p.accent2} style={{ right: u(-4), top: u(-4), transform: 'scaleX(-1)' }} />
      <FloralCorner accent={p.accent} accent2={p.accent2} style={{ left: u(-4), bottom: u(-4), transform: 'scaleY(-1)' }} />
      <FloralCorner accent={p.accent} accent2={p.accent2} style={{ right: u(-4), bottom: u(-4), transform: 'scale(-1,-1)' }} />
      <div style={{ ...fill, margin: u(6), border: `${u(0.2)} solid ${p.accent}`, borderRadius: u(40), opacity: 0.45 }} />

      <div style={column(`${u(34)} ${u(14)} ${u(32)}`)}>
        <div data-layer="a" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(3) }}>
          <Invocation text={c.invocation} color={p.accent} />
          <div style={{ fontFamily: FONT.serif, fontSize: u(3.9), lineHeight: 1.3, fontWeight: 500 }}>{c.hostLine}</div>
          <div style={{ fontFamily: FONT.serif, fontStyle: 'italic', fontSize: u(3.4), lineHeight: 1.35, color: p.soft, maxWidth: u(58) }}>
            {c.inviteLine}
          </div>
        </div>

        <div data-layer="b" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontFamily: FONT.script, fontSize: nameSize(c, 15.5), lineHeight: 1.05, color: p.accent }}>{c.firstName}</div>
          <div style={{ fontFamily: FONT.script, fontSize: u(7), color: p.soft, lineHeight: 1 }}>&amp;</div>
          <div style={{ fontFamily: FONT.script, fontSize: nameSize(c, 15.5), lineHeight: 1.05, color: p.accent }}>{c.secondName}</div>
        </div>

        <div data-layer="c" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(2.6) }}>
          <div style={{ ...eyebrow(p.accent), fontSize: u(3.2), fontWeight: 500 }}>{c.eventTitle}</div>
          <Divider color={p.accent} width={32} />
          <div>
            <div style={{ fontFamily: FONT.serif, fontSize: u(4.9), fontWeight: 600, lineHeight: 1.2 }}>{c.dateLine}</div>
            {c.timeLine && <div style={{ fontFamily: FONT.serif, fontSize: u(3.8), color: p.soft, marginTop: u(0.8) }}>{c.timeLine}</div>}
            <DressCode text={c.dressCode} color={p.soft} />
          </div>
          <VenueBlock c={c} ink={p.ink} soft={p.soft} accent={p.accent} pillInk="#ffffff" />
          <Hashtag text={c.hashtag} color={p.soft} />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Minimal ------------------------------ */

export function MinimalLayout({ c, p }: LayoutProps) {
  const [weekday, ...rest] = c.dateLine.split(', ');
  return (
    <div style={{ ...fill, background: p.bg, color: p.ink }}>
      <div style={{ ...fill, margin: u(5), border: `${u(0.2)} solid ${p.accent2}` }} />
      <div style={column(`${u(16)} ${u(12)} ${u(15)}`)}>
        <div data-layer="a" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(3) }}>
          <Invocation text={c.invocation} color={p.accent} />
          <div style={eyebrow(p.soft)}>{c.eventTitle}</div>
        </div>

        <div data-layer="b" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(1) }}>
          <div style={{ fontFamily: FONT.serif, fontSize: nameSize(c, 16), lineHeight: 1, fontWeight: 500, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
            {c.firstName}
          </div>
          <div style={{ fontFamily: FONT.script, fontSize: u(9), color: p.accent, lineHeight: 1.1 }}>and</div>
          <div style={{ fontFamily: FONT.serif, fontSize: nameSize(c, 16), lineHeight: 1, fontWeight: 500, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
            {c.secondName}
          </div>
        </div>

        <div data-layer="c" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(3.2), width: '100%' }}>
          <div style={{ fontFamily: FONT.serif, fontSize: u(3.6), lineHeight: 1.4, color: p.soft, maxWidth: u(64) }}>
            {c.hostLine} {c.inviteLine.replace(/ of( their (daughter|son))?$/, '')}
          </div>
          <div style={{ width: '100%', borderTop: `${u(0.2)} solid ${p.accent}`, borderBottom: `${u(0.2)} solid ${p.accent}`, padding: `${u(3)} 0` }}>
            <div style={eyebrow(p.accent)}>{weekday}</div>
            <div style={{ fontFamily: FONT.serif, fontSize: u(6.2), fontWeight: 600, lineHeight: 1.2, marginTop: u(0.8) }}>{rest.join(', ') || c.dateLine}</div>
            {c.timeLine && <div style={{ fontFamily: FONT.sans, fontSize: u(2.8), color: p.soft, marginTop: u(1), letterSpacing: '0.1em' }}>{c.timeLine}</div>}
            <DressCode text={c.dressCode} color={p.soft} />
          </div>
          <VenueBlock c={c} ink={p.ink} soft={p.soft} accent={p.accent} pillInk={p.bg} />
          <Hashtag text={c.hashtag} color={p.soft} />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Photo arch ------------------------------ */

export function PhotoLayout({ c, p }: LayoutProps) {
  const arch: ReactNode = c.photoUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={c.photoUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
  ) : (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: p.accent2,
        color: p.ink,
        fontFamily: FONT.sans,
        fontSize: u(3),
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        opacity: 0.8,
      }}
    >
      Your photo here
    </div>
  );
  return (
    <div style={{ ...fill, background: p.bg, color: p.ink }}>
      <div style={{ ...fill, margin: u(4), border: `${u(0.3)} solid ${p.accent}`, borderRadius: u(1.5) }} />
      <div style={column(`${u(11)} ${u(11)} ${u(12)}`)}>
        <div data-layer="a" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(3) }}>
          <Invocation text={c.invocation} color={p.accent} />
          <div
            style={{
              width: u(56),
              height: u(68),
              borderRadius: `${u(28)} ${u(28)} ${u(1.5)} ${u(1.5)}`,
              overflow: 'hidden',
              border: `${u(0.5)} solid ${p.accent}`,
              boxShadow: `0 0 0 ${u(1.2)} ${p.bg.startsWith('#') ? p.bg : 'transparent'}, 0 0 0 ${u(1.45)} ${p.accent}`,
            }}
          >
            {arch}
          </div>
        </div>

        <div data-layer="b" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(1.5) }}>
          <div style={{ fontFamily: FONT.serif, fontStyle: 'italic', fontSize: u(3.3), lineHeight: 1.35, color: p.soft, maxWidth: u(66) }}>
            {c.hostLine} {c.inviteLine}
          </div>
          <div style={{ fontFamily: FONT.script, fontSize: nameSize(c, 12.5), lineHeight: 1.15, color: p.accent }}>
            {c.firstName} <span style={{ fontSize: '0.6em', color: p.soft }}>&amp;</span> {c.secondName}
          </div>
        </div>

        <div data-layer="c" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(2.4) }}>
          <div style={{ ...eyebrow(p.accent), fontSize: u(3.2), fontWeight: 500 }}>{c.eventTitle}</div>
          <Divider color={p.accent} width={32} />
          <div>
            <div style={{ fontFamily: FONT.serif, fontSize: u(4.8), fontWeight: 600, lineHeight: 1.2 }}>{c.dateLine}</div>
            {c.timeLine && <div style={{ fontFamily: FONT.serif, fontSize: u(3.7), color: p.soft, marginTop: u(0.6) }}>{c.timeLine}</div>}
            <DressCode text={c.dressCode} color={p.soft} />
          </div>
          <VenueBlock c={c} ink={p.ink} soft={p.soft} accent={p.accent} pillInk="#2b1608" />
          <Hashtag text={c.hashtag} color={p.soft} />
        </div>
      </div>
    </div>
  );
}
