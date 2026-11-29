import { InviteCard } from '@/components/InviteCard';
import { CARD_HEIGHT, CARD_WIDTH } from '@/lib/card-size';
import type { WeddingData } from '@/lib/schema';
import type { TemplateDef } from '@/lib/templates/registry';

/**
 * Video frames: each card's text sits in three groups (data-layer a, b, c: hosts, names, details).
 * The video renderer sets data-reveal on <html> to 0–3 and captures the card with that many
 * groups visible; the video then fades from one capture to the next.
 * The "View on Google Maps" button is left out of video frames: it cannot be tapped there.
 */
const REVEAL_CSS = `
html[data-reveal="0"] [data-layer] { opacity: 0; }
html[data-reveal="1"] [data-layer="b"], html[data-reveal="1"] [data-layer="c"] { opacity: 0; }
html[data-reveal="2"] [data-layer="c"] { opacity: 0; }
html[data-reveal] [data-maps-pill] { display: none !important; }`;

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
        <div key={event.id} style={{ width: CARD_WIDTH, height: CARD_HEIGHT, overflow: 'hidden', breakBefore: i > 0 ? 'page' : 'auto', breakInside: 'avoid' }}>
          <InviteCard template={template} wedding={wedding} event={event} watermark={watermark} mapLinkActive />
        </div>
      ))}
    </>
  );
}
