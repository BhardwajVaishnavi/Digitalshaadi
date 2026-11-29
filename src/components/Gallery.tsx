'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { InviteCard } from '@/components/InviteCard';
import { SAMPLE_WEDDING } from '@/lib/templates/content';
import { STYLE_LABELS, STYLES_IN_USE, TEMPLATES, type StyleTag } from '@/lib/templates/registry';

const SAMPLE_EVENT = SAMPLE_WEDDING.events[2];
const FILTERS: Array<StyleTag | 'ALL' | 'VIDEO'> = ['ALL', ...STYLES_IN_USE, ...(TEMPLATES.some((t) => t.video) ? (['VIDEO'] as const) : [])];
/** Tiles shown at first and added per "Show more", so a large catalogue stays fast on phones. */
const PAGE = 24;

export function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('ALL');
  const [limit, setLimit] = useState(PAGE);
  const shown = useMemo(
    () => TEMPLATES.filter((t) => (filter === 'ALL' ? true : filter === 'VIDEO' ? Boolean(t.video) : t.style === filter)),
    [filter],
  );
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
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
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {shown.slice(0, limit).map((t) => (
          <Link
            key={t.slug}
            href={`/create?template=${t.slug}`}
            className="group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative">
              <InviteCard template={t} wedding={SAMPLE_WEDDING} event={SAMPLE_EVENT} quality="thumb" />
              {t.video && (
                <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
                  ▶ Video + image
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
