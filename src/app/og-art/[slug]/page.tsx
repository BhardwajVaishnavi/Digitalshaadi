import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { InviteCard } from '@/components/InviteCard';
import { getLanding, heroTemplates, HOME } from '@/lib/landing';
import { formatInr, TIERS } from '@/lib/pricing';

export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * 1200×630 artboard captured by `npm run og:build` to make the link-preview image
 * that WhatsApp, Facebook and Instagram show when a page is shared.
 */
export default async function OgPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const config = slug === 'home' ? HOME : getLanding(slug);
  if (!config) notFound();
  const hero = heroTemplates(config);
  const events = config.sample.events;
  const heroEvents = [events[0], events[events.length - 1], events[Math.min(1, events.length - 1)]];
  const placement = [
    { left: 0, top: 70, rotate: -7, z: 1 },
    { left: 150, top: 22, rotate: 0, z: 3 },
    { left: 300, top: 70, rotate: 7, z: 2 },
  ];

  return (
    <div
      style={{
        width: 1200,
        height: 630,
        overflow: 'hidden',
        position: 'relative',
        background: 'linear-gradient(120deg, #fbf1ea 0%, #f6e3d8 55%, #f1d6c8 100%)',
        fontFamily: 'Poppins, sans-serif',
      }}
    >
      <style>{`html, body { margin: 0; padding: 0; }`}</style>
      <div style={{ position: 'absolute', left: 64, top: 64, width: 560 }}>
        <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#b8893a' }}>{config.eyebrow}</div>
        <div style={{ marginTop: 20, fontFamily: '"Cormorant Garamond", serif', fontSize: config.headline.length > 52 ? 54 : 62, lineHeight: 1.08, fontWeight: 600, color: '#7a1f2b' }}>
          {config.headline}
        </div>
        <div style={{ marginTop: 28, fontSize: 26, color: '#5b4a44' }}>
          Free preview · From {formatInr(TIERS.STARTER.pricePaise)}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 64, bottom: 54, fontFamily: '"Cormorant Garamond", serif', fontSize: 34, fontWeight: 600, color: '#7a1f2b' }}>
        digitalshaadicards.com
      </div>
      <div style={{ position: 'absolute', left: 660, top: 0, width: 540, height: 630 }}>
        {hero.map((template, i) => (
          <div
            key={template.slug}
            style={{
              position: 'absolute',
              left: placement[i].left,
              top: placement[i].top,
              width: i === 1 ? 250 : 220,
              transform: `rotate(${placement[i].rotate}deg)`,
              zIndex: placement[i].z,
              borderRadius: 12,
              overflow: 'hidden',
              boxShadow: '0 18px 40px rgba(60, 20, 20, 0.28)',
            }}
          >
            <InviteCard template={template} wedding={config.sample} event={heroEvents[i]} watermark={false} />
          </div>
        ))}
      </div>
    </div>
  );
}
