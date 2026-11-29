import { InviteCard } from '@/components/InviteCard';
import { BRAND_DOMAIN } from '@/lib/brand';
import { CARD_HEIGHT, CARD_WIDTH } from '@/lib/card-size';
import type { WeddingData } from '@/lib/schema';
import { sceneFor, type TemplateDef } from '@/lib/templates/registry';
import type { EventType } from '@/lib/schema';

/**
 * Video frames: each card's text sits in three groups (data-layer a, b, c: hosts, names, details).
 * The video renderer sets data-reveal on <html> to 0–3 and captures the card with that many
 * groups visible; the video then fades from one capture to the next.
 * The "View on Google Maps" button is left out of video frames: it cannot be tapped there.
 *
 * data-reveal="credit" is the video's closing card: the design with no wedding text,
 * showing only where the invitation was made.
 */
const REVEAL_CSS = `
html[data-reveal="0"] [data-layer] { opacity: 0; }
html[data-reveal="1"] [data-layer="b"], html[data-reveal="1"] [data-layer="c"] { opacity: 0; }
html[data-reveal="2"] [data-layer="c"] { opacity: 0; }
html[data-reveal] [data-maps-pill] { display: none !important; }
html[data-reveal="credit"] [data-layer] { opacity: 0; }
[data-credit] { display: none; }
html[data-reveal="credit"] [data-credit] { display: flex; }`;

/** Closing card text, placed where the wedding text normally sits and in the design's own colours. */
function ClosingCredit({ template, eventType }: { template: TemplateDef; eventType: EventType }) {
  // On artwork designs the credit sits where that function's scene puts its text, in its colours.
  const scene = sceneFor(template, eventType);
  const zone = scene?.textZone ?? { x: 0, y: 0, w: 100, h: 100 };
  const p = scene?.palette ?? template.palette;
  return (
    <div
      data-credit
      style={{
        position: 'absolute',
        left: `${zone.x}%`,
        top: `${zone.y}%`,
        width: `${zone.w}%`,
        height: `${zone.h}%`,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 26,
        textAlign: 'center',
      }}
    >
      <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 27, letterSpacing: '0.3em', textTransform: 'uppercase', color: p.soft }}>Invitation created on</div>
      <div style={{ width: 150, height: 2, background: p.accent }} />
      <div style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: 60, fontWeight: 600, color: p.accent, lineHeight: 1.1 }}>{BRAND_DOMAIN}</div>
    </div>
  );
}

/**
 * Full-size cards laid out for the renderer: one card for a screenshot, or every function
 * stacked one per page for the PDF.
 */
export function CardPages({
  template,
  wedding,
  eventIndex,
  watermark,
}: {
  template: TemplateDef;
  wedding: WeddingData;
  eventIndex: number | 'all';
  watermark: boolean;
}) {
  const events =
    eventIndex === 'all' ? wedding.events : [wedding.events[Number.isInteger(eventIndex) ? Math.min(Math.max(eventIndex, 0), wedding.events.length - 1) : 0]];
  return (
    <>
      <style>{`@page { size: ${CARD_WIDTH}px ${CARD_HEIGHT}px; margin: 0; } html, body { margin: 0; padding: 0; background: #fff; }${REVEAL_CSS}`}</style>
      {events.map((event, i) => (
        // Break before every card except the first, so the PDF has no blank trailing page.
        <div key={event.id} style={{ position: 'relative', width: CARD_WIDTH, height: CARD_HEIGHT, overflow: 'hidden', breakBefore: i > 0 ? 'page' : 'auto', breakInside: 'avoid' }}>
          <InviteCard template={template} wedding={wedding} event={event} watermark={watermark} mapLinkActive />
          <ClosingCredit template={template} eventType={event.type} />
        </div>
      ))}
    </>
  );
}
