'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { InviteCard } from '@/components/InviteCard';
import type { Tradition, WeddingData } from '@/lib/schema';
import { designHasVideo, getTemplate, sceneCount, STYLE_LABELS, type StyleTag } from '@/lib/templates/registry';
import { AUTO_VIDEO } from '@/lib/video-mode';

type Filter = StyleTag | 'ALL' | 'VIDEO';
/** Tiles shown at first and added per "Show more", so a large catalogue stays fast on phones. */
const PAGE = 24;

/**
 * Design gallery. The page decides which designs to offer (`slugs`, already in display
 * order) and whose names appear on the sample cards.
 */
export function Gallery({
  slugs,
  sample,
  tradition,
  initialFilter = 'ALL',
}: {
  slugs: string[];
  sample: WeddingData;
  /** Carried into the builder so the form starts on the right tradition. */
  tradition?: Tradition;
  initialFilter?: Filter;
}) {
  const templates = useMemo(() => slugs.map((s) => getTemplate(s)).filter((t) => t !== undefined), [slugs]);
  const filters = useMemo<Filter[]>(() => {
    const styles = (Object.keys(STYLE_LABELS) as StyleTag[]).filter((s) => templates.some((t) => t.style === s));
    return ['ALL', ...(styles.length > 1 ? styles : []), ...(templates.some(designHasVideo) && !templates.every(designHasVideo) ? (['VIDEO'] as const) : [])];
  }, [templates]);
  const [filter, setFilter] = useState<Filter>(filters.includes(initialFilter) ? initialFilter : 'ALL');
  const [limit, setLimit] = useState(PAGE);

  const shown = templates.filter((t) => (filter === 'ALL' ? true : filter === 'VIDEO' ? designHasVideo(t) : t.style === filter));
  const sampleEvent = sample.events[sample.events.length - 1];

  return (
    <div>
      {filters.length > 1 && (
        <div className="flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => {
                setFilter(f);
                setLimit(PAGE);
              }}
              aria-pressed={filter === f}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                filter === f ? 'border-brand bg-brand text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-brand'
              }`}
            >
              {f === 'ALL' ? 'All designs' : f === 'VIDEO' ? 'Video available' : STYLE_LABELS[f]}
            </button>
          ))}
        </div>
      )}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {shown.slice(0, limit).map((t) => (
          <Link
            key={t.slug}
            href={`/create?template=${t.slug}${tradition ? `&tradition=${tradition}` : ''}`}
            className="group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative">
              <InviteCard template={t} wedding={sample} event={sampleEvent} quality="thumb" />
              {/* With automatic video every design has one, so the badge would say nothing. */}
              {!AUTO_VIDEO && t.video && (
                <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
                  ▶ Video + image
                </span>
              )}
              {sceneCount(t) > 1 && (
                <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand shadow-sm">
                  {sceneCount(t)} scenes · one per function
                </span>
              )}
            </div>
            <div className="flex items-center justify-between gap-2 px-3 py-2.5">
              <span className="truncate text-sm font-medium">{t.title}</span>
              <span className="shrink-0 text-xs font-semibold text-brand group-hover:underline">Customise →</span>
            </div>
          </Link>
        ))}
      </div>
      {shown.length > limit && (
        <div className="mt-8 text-center">
          <button type="button" className="btn-outline" onClick={() => setLimit((n) => n + PAGE)}>
            Show more designs ({shown.length - limit} more)
          </button>
        </div>
      )}
    </div>
  );
}
