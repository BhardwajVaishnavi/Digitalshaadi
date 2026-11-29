'use client';

import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { InviteCard } from '@/components/InviteCard';
import { blankEvent, HOSTING_LABELS, newEventId, previewData, toDraft, withTradition, type Draft, type DraftEvent } from '@/lib/draft';
import { EVENT_LABELS, EVENT_TYPES, HOSTING_SIDES, TRADITION_LABELS, TRADITIONS, type EventType, type HostingSide, type Tradition, type WeddingData } from '@/lib/schema';
import { designHasVideo, templateOrDefault, TEMPLATES } from '@/lib/templates/registry';

export type SaveCorrection = (wedding: unknown, templateSlug: string) => Promise<{ ok: true } | { ok: false; error: string }>;

/**
 * Edit an order's details after payment and render the files again. Used by the team
 * (who may also change the design) and by customers correcting their own invitation.
 * Shows the corrected card live, without a watermark, before anything is saved.
 */
export function CorrectionEditor({
  save: saveCorrection,
  initial,
  initialTemplate,
  maxEvents,
  allowDesignChange,
  saveLabel = 'Save correction and re-render',
  savedMessage = "Saved. New files are being prepared and will replace the old ones on the customer's order page in about a minute.",
  onSavedHref,
}: {
  /** Server action that stores the correction. */
  save: SaveCorrection;
  initial: WeddingData;
  initialTemplate: string;
  maxEvents: number;
  allowDesignChange: boolean;
  saveLabel?: string;
  savedMessage?: string;
  /** Where to send the person after a successful save (customers go back to their order). */
  onSavedHref?: string;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(() => toDraft(initial));
  const [templateSlug, setTemplateSlug] = useState(initialTemplate);
  const [activeEvent, setActiveEvent] = useState(0);
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [error, setError] = useState<string | null>(null);

  const template = templateOrDefault(templateSlug);
  const wedding = useMemo(() => previewData(draft, initial.photoUrl ?? null), [draft, initial.photoUrl]);
  const eventIndex = Math.min(activeEvent, wedding.events.length - 1);

  const edit = (patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setState('idle');
  };
  const editEvent = (i: number, patch: Partial<DraftEvent>) => edit({ events: draft.events.map((e, idx) => (idx === i ? { ...e, ...patch } : e)) });
  const moveEvent = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= draft.events.length) return;
    const events = [...draft.events];
    [events[i], events[j]] = [events[j], events[i]];
    edit({ events });
  };

  const save = async () => {
    setState('saving');
    setError(null);
    try {
      const result = await saveCorrection(draft, templateSlug);
      if (!result.ok) {
        setError(result.error);
        setState('idle');
        return;
      }
      setState('saved');
      if (onSavedHref) router.push(onSavedHref);
      router.refresh();
    } catch {
      setError('Could not reach the server. Please try again.');
      setState('idle');
    }
  };

  const text = (label: string, key: 'brideName' | 'groomName' | 'brideParents' | 'groomParents' | 'invocation' | 'hashtag', max: number) => (
    <div>
      <label className="label" htmlFor={`c-${key}`}>{label}</label>
      <input id={`c-${key}`} className="input" value={draft[key]} maxLength={max} onChange={(e) => edit({ [key]: e.target.value })} />
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-5">
        <section className="panel">
          <h2 className="font-semibold">Couple and hosts</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {text("Bride's name", 'brideName', 60)}
            {text("Groom's name", 'groomName', 60)}
            {text("Bride's parents", 'brideParents', 120)}
            {text("Groom's parents", 'groomParents', 120)}
            <div>
              <label className="label" htmlFor="c-side">Sent by</label>
              <select id="c-side" className="input" value={draft.hostingSide} onChange={(e) => edit({ hostingSide: e.target.value as HostingSide })}>
                {HOSTING_SIDES.map((s) => <option key={s} value={s}>{HOSTING_LABELS[s]}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="c-tradition">Tradition</label>
              <select
                id="c-tradition"
                className="input"
                value={draft.tradition}
                onChange={(e) => {
                  setDraft((d) => withTradition(d, e.target.value as Tradition));
                  setState('idle');
                }}
              >
                {TRADITIONS.map((t) => <option key={t} value={t}>{TRADITION_LABELS[t]}</option>)}
              </select>
            </div>
            {text('Opening line', 'invocation', 80)}
            {text('Hashtag', 'hashtag', 40)}
            {allowDesignChange && (
              <div className="sm:col-span-2">
                <label className="label" htmlFor="c-template">Design</label>
                <select id="c-template" className="input" value={templateSlug} onChange={(e) => { setTemplateSlug(e.target.value); setState('idle'); }}>
                  {TEMPLATES.map((t) => <option key={t.slug} value={t.slug}>{t.title}{designHasVideo(t) ? ' (video)' : ''}</option>)}
                </select>
              </div>
            )}
          </div>
        </section>

        <section className="panel">
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold">Functions</h2>
            <span className={`text-xs ${draft.events.length > maxEvents ? 'font-semibold text-red-600' : 'text-stone-500'}`}>
              {draft.events.length} of {maxEvents} in this plan
            </span>
          </div>
          <div className="mt-3 space-y-3">
            {draft.events.map((e, i) => (
              <fieldset key={e.id} className="rounded-xl border border-stone-200 bg-stone-50/60 p-3">
                <legend className="sr-only">Function {i + 1}</legend>
                <div className="flex items-center justify-between text-xs">
                  <button type="button" className="font-semibold text-brand underline-offset-2 hover:underline" onClick={() => setActiveEvent(i)}>
                    Function {i + 1} · show in preview
                  </button>
                  <span className="flex gap-1">
                    <button type="button" className="rounded px-2 py-1 hover:bg-stone-200 disabled:opacity-30" disabled={i === 0} onClick={() => moveEvent(i, -1)} aria-label={`Move function ${i + 1} up`}>↑</button>
                    <button type="button" className="rounded px-2 py-1 hover:bg-stone-200 disabled:opacity-30" disabled={i === draft.events.length - 1} onClick={() => moveEvent(i, 1)} aria-label={`Move function ${i + 1} down`}>↓</button>
                    <button type="button" className="rounded px-2 py-1 text-red-600 hover:bg-red-50 disabled:opacity-30" disabled={draft.events.length === 1} onClick={() => edit({ events: draft.events.filter((_, idx) => idx !== i) })}>Remove</button>
                  </span>
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  <select className="input" aria-label="Type" value={e.type} onChange={(ev) => editEvent(i, { type: ev.target.value as EventType })}>
                    {EVENT_TYPES.map((t) => <option key={t} value={t}>{EVENT_LABELS[t]}</option>)}
                  </select>
                  <input className="input" aria-label="Name on card" placeholder="Name on card" value={e.title} maxLength={60} onChange={(ev) => editEvent(i, { title: ev.target.value })} />
                  <input className="input" aria-label="Date" type="date" value={e.date} onChange={(ev) => editEvent(i, { date: ev.target.value })} />
                  <input className="input" aria-label="Time" type="time" value={e.time} onChange={(ev) => editEvent(i, { time: ev.target.value })} />
                  <input className="input" aria-label="Venue" placeholder="Venue" value={e.venue} maxLength={120} onChange={(ev) => editEvent(i, { venue: ev.target.value })} />
                  <input className="input" aria-label="City" placeholder="City" value={e.city} maxLength={60} onChange={(ev) => editEvent(i, { city: ev.target.value })} />
                  <input className="input sm:col-span-2" aria-label="Google Maps link" type="url" placeholder="Google Maps link (https://…)" value={e.mapUrl} maxLength={500} onChange={(ev) => editEvent(i, { mapUrl: ev.target.value })} />
                  <input className="input" aria-label="Dress code" placeholder="Dress code" value={e.dressCode} maxLength={80} onChange={(ev) => editEvent(i, { dressCode: ev.target.value })} />
                </div>
              </fieldset>
            ))}
          </div>
          <button
            type="button"
            className="mt-3 rounded-full border border-dashed border-brand/40 px-3 py-1.5 text-sm text-brand hover:bg-brand-light disabled:opacity-40"
            disabled={draft.events.length >= maxEvents}
            onClick={() => edit({ events: [...draft.events, blankEvent('OTHER', newEventId(), draft.events.at(-1)?.city ?? '')] })}
          >
            + Add function
          </button>
        </section>

        {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        {state === 'saved' && (
          <div role="status" className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            ✓ {savedMessage}
          </div>
        )}
        <button type="button" className="btn-primary" onClick={save} disabled={state === 'saving'}>
          {state === 'saving' ? 'Saving…' : saveLabel}
        </button>
      </div>

      <aside>
        <div className="sticky top-6">
          {wedding.events.length > 1 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {wedding.events.map((e, i) => (
                <button key={e.id} type="button" onClick={() => setActiveEvent(i)} aria-pressed={i === eventIndex} className={`rounded-full border px-2.5 py-0.5 text-xs ${i === eventIndex ? 'border-brand bg-brand text-white' : 'border-stone-300 bg-white'}`}>
                  {e.title}
                </button>
              ))}
            </div>
          )}
          <div className="overflow-hidden rounded-xl shadow-lg ring-1 ring-black/5">
            <InviteCard template={template} wedding={wedding} event={wedding.events[eventIndex]} watermark={false} />
          </div>
          <p className="mt-2 text-center text-xs text-stone-500">Live preview of the corrected card</p>
        </div>
      </aside>
    </div>
  );
}
