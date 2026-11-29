import type { ComponentType } from 'react';
import type { WeddingData, WeddingEvent } from '@/lib/schema';
import { buildCardContent } from '@/lib/templates/content';
import { FloralLayout, MinimalLayout, PhotoLayout, RoyalLayout } from '@/lib/templates/layouts/layouts';
import type { LayoutProps } from '@/lib/templates/layouts/shared';
import type { LayoutId, TemplateDef } from '@/lib/templates/registry';

const LAYOUTS: Record<LayoutId, ComponentType<LayoutProps>> = {
  royal: RoyalLayout,
  floral: FloralLayout,
  minimal: MinimalLayout,
  photo: PhotoLayout,
};

function Watermark() {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: '-30%',
        display: 'flex',
        flexWrap: 'wrap',
        alignContent: 'space-around',
        justifyContent: 'space-around',
        transform: 'rotate(-32deg)',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {Array.from({ length: 28 }, (_, i) => (
        <span
          key={i}
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 600,
            fontSize: '4.2cqw',
            padding: '5cqw 3cqw',
            color: 'rgba(255,255,255,0.34)',
            textShadow: '0 0 0.4cqw rgba(0,0,0,0.5)',
            whiteSpace: 'nowrap',
          }}
        >
          digitalshaadicards.com · PREVIEW
        </span>
      ))}
    </div>
  );
}

/**
 * One invitation card for one function. The exact same component draws the gallery thumbnail,
 * the live preview and the final paid render; only `watermark` differs.
 */
export function InviteCard({
  template,
  wedding,
  event,
  watermark = true,
  mapLinkActive = false,
}: {
  template: TemplateDef;
  wedding: WeddingData;
  event: WeddingEvent;
  watermark?: boolean;
  /** Make the Maps pill a real link. Only for final output: previews sit inside links and buttons. */
  mapLinkActive?: boolean;
}) {
  const Layout = LAYOUTS[template.layout];
  return (
    <div
      style={{
        containerType: 'inline-size',
        position: 'relative',
        width: '100%',
        aspectRatio: '9 / 16',
        overflow: 'hidden',
      }}
    >
      <Layout c={buildCardContent(wedding, event, { mapLinkActive })} p={template.palette} />
      {watermark && <Watermark />}
    </div>
  );
}
