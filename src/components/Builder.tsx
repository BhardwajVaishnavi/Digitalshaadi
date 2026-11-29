'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { InviteCard } from '@/components/InviteCard';
import { pixel, trackingPayload } from '@/lib/client-tracking';
import { openCashfreeCheckout } from '@/lib/pay-client';
import { BUMP_IDS, BUMPS, digitalOrderTotalPaise, formatInr, smallestTierFor, TIER_IDS, TIERS, type BumpId, type TierId } from '@/lib/pricing';
import {
  contactSchema,
  DEFAULT_INVOCATION,
  EVENT_LABELS,
  EVENT_TYPES,
  HOSTING_SIDES,
  MAX_EVENTS,
  TRADITION_LABELS,
  TRADITIONS,
  weddingSchema,
  type EventType,
  type HostingSide,
  type Tradition,
  type WeddingData,
} from '@/lib/schema';
import { STYLE_LABELS, STYLES_IN_USE, templateOrDefault, templatesFor, type StyleTag } from '@/lib/templates/registry';

/* The form keeps plain strings while typing; it is validated into WeddingData on "next". */
type DraftEvent = { id: string; type: EventType; title: string; date: string; time: string; venue: string; city: string; mapUrl: string };
type Draft = {
  brideName: string;
  groomName: string;
  hostingSide: HostingSide;
  brideParents: string;
  groomParents: string;
  tradition: Tradition;
  invocation: string;
  hashtag: string;
  events: DraftEvent[];
};

const DRAFT_KEY = 'dsc_draft_v1';
const HOSTING_LABELS: Record<HostingSide, string> = { BRIDE: "Bride's family", GROOM: "Groom's family", BOTH: 'Both families together' };
/** Design tiles shown at first and added per "Show more". */
const DESIGN_PAGE = 24;
const QUICK_ADD: EventType[] = ['SAVE_THE_DATE', 'HALDI', 'MEHENDI', 'SANGEET', 'WEDDING', 'RECEPTION'];

const blankEvent = (type: EventType, id: string, city = ''): DraftEvent => ({ id, type, title: EVENT_LABELS[type], date: '', time: '', venue: '', city, mapUrl: '' });

const EMPTY: Draft = {
  brideName: '',
  groomName: '',
  hostingSide: 'BRIDE',
  brideParents: '',
  groomParents: '',
  tradition: 'HINDU',
  invocation: DEFAULT_INVOCATION.HINDU,
  hashtag: '',
  events: [blankEvent('WEDDING', 'e1')],
};

const newId = () => Math.random().toString(36).slice(2, 10);

/** Preview data: blanks fall back to friendly placeholders so the card never looks broken. */
function previewData(d: Draft, photo: string | null): WeddingData {
  return {
    brideName: d.brideName.trim() || 'Bride',
    groomName: d.groomName.trim() || 'Groom',
    hostingSide: d.hostingSide,
    brideParents: d.brideParents.trim() || undefined,
    groomParents: d.groomParents.trim() || undefined,
    tradition: d.tradition,
    invocation: d.invocation.trim() || undefined,
    hashtag: d.hashtag.trim() || undefined,
    photoUrl: photo ?? undefined,
    events: d.events.map((e) => ({
      id: e.id,
      type: e.type,
      title: e.title.trim() || EVENT_LABELS[e.type],
      date: e.date,
      time: e.time || undefined,
      venue: e.venue.trim() || undefined,
      city: e.city.trim() || undefined,
      mapUrl: /^https:\/\/\S+$/i.test(e.mapUrl.trim()) ? e.mapUrl.trim() : undefined,
    })),
  };
}

/** Shrink a phone photo in the browser so uploads stay small and fast on mobile data. */
async function downscale(file: File, maxSide = 1400): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
}

export function Builder({ initialTemplate }: { initialTemplate?: string }) {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [templateSlug, setTemplateSlug] = useState(templateOrDefault(initialTemplate).slug);
  const [photo, setPhoto] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [activeEvent, setActiveEvent] = useState(0);
  const [styleFilter, setStyleFilter] = useState<StyleTag | 'ALL'>('ALL');
  const [designLimit, setDesignLimit] = useState(DESIGN_PAGE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [tier, setTier] = useState<TierId>('BUNDLE');
  const [bumps, setBumps] = useState<BumpId[]>([]);
  const [contact, setContact] = useState({ name: '', phone: '', email: '' });
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const loaded = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);

  // Restore a saved draft so nobody has to type their details twice.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { draft?: Draft; templateSlug?: string };
        if (saved.draft?.events?.length) setDraft({ ...EMPTY, ...saved.draft });
        if (!initialTemplate && saved.templateSlug) setTemplateSlug(templateOrDefault(saved.templateSlug).slug);
      }
    } catch {
      /* ignore a corrupt draft */
    }
    loaded.current = true;
    pixel('ViewContent', { content_type: 'product', content_ids: [templateOrDefault(initialTemplate).slug] });
  }, [initialTemplate]);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ draft, templateSlug }));
    } catch {
      /* storage full or blocked: the form still works */
    }
  }, [draft, templateSlug]);

  const template = templateOrDefault(templateSlug);
  const wedding = useMemo(() => previewData(draft, photo), [draft, photo]);
  // Designs made for the family's tradition come first; the chosen design is always visible.
  const designs = useMemo(() => {
    const list = templatesFor(draft.tradition).filter((t) => styleFilter === 'ALL' || t.style === styleFilter);
    const chosen = list.findIndex((t) => t.slug === templateSlug);
    return chosen >= designLimit ? [list[chosen], ...list.filter((_, i) => i !== chosen)] : list;
  }, [draft.tradition, styleFilter, templateSlug, designLimit]);
  const eventIndex = Math.min(activeEvent, wedding.events.length - 1);
  const eventCount = draft.events.length;
  const minTier = smallestTierFor(eventCount);

  // Never leave a tier selected that cannot hold the functions entered.
  useEffect(() => {
    if (TIERS[tier].maxEvents < eventCount) setTier(minTier);
  }, [eventCount, tier, minTier]);

  const videoOffered = TIERS[tier].includesVideo && Boolean(template.video);
  const activeBumps = bumps.filter((b) => b !== 'EXPRESS' || videoOffered);
  const total = digitalOrderTotalPaise(tier, activeBumps);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((d) => ({ ...d, [key]: value }));
  const setEvent = (i: number, patch: Partial<DraftEvent>) =>
    setDraft((d) => ({ ...d, events: d.events.map((e, idx) => (idx === i ? { ...e, ...patch } : e)) }));

  const changeTradition = (t: Tradition) =>
    setDraft((d) => {
      const untouched = d.invocation.trim() === '' || Object.values(DEFAULT_INVOCATION).includes(d.invocation);
      return { ...d, tradition: t, invocation: untouched ? DEFAULT_INVOCATION[t] : d.invocation };
    });

  const addEvent = (type: EventType) => {
    setDraft((d) => {
      if (d.events.length >= MAX_EVENTS) return d;
      return { ...d, events: [...d.events, blankEvent(type, newId(), d.events.at(-1)?.city ?? '')] };
    });
  };
  const removeEvent = (i: number) => setDraft((d) => (d.events.length <= 1 ? d : { ...d, events: d.events.filter((_, idx) => idx !== i) }));
  const moveEvent = (i: number, dir: -1 | 1) =>
    setDraft((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.events.length) return d;
      const events = [...d.events];
      [events[i], events[j]] = [events[j], events[i]];
      return { ...d, events };
    });

  const goTo = (next: 1 | 2 | 3) => {
    setStep(next);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validateDetails = (): boolean => {
    const parsed = weddingSchema.safeParse(draft);
    if (parsed.success) {
      setErrors({});
      return true;
    }
    const map: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join('.');
      if (!map[key]) map[key] = issue.message;
    }
    setErrors(map);
    return false;
  };

  const continueFromDetails = () => {
    if (validateDetails()) goTo(2);
    else topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const continueToCheckout = () => {
    if (!validateDetails()) {
      goTo(1);
      return;
    }
    pixel('InitiateCheckout', { currency: 'INR', value: total / 100, content_ids: [tier] });
    goTo(3);
  };

  const pay = async () => {
    setPayError(null);
    const parsedContact = contactSchema.safeParse(contact);
    if (!parsedContact.success) {
      const map: Record<string, string> = {};
      for (const issue of parsedContact.error.issues) map[`contact.${issue.path.join('.')}`] = issue.message;
      setErrors(map);
      return;
    }
    if (!validateDetails()) {
      goTo(1);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          templateSlug,
          wedding: draft,
          tier,
          bumps: activeBumps,
          contact,
          whatsappConsent: consent,
          photoDataUrl: template.usesPhoto ? (photo ?? undefined) : undefined,
          tracking: trackingPayload(),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; paymentSessionId?: string };
      if (!res.ok || !json.paymentSessionId) {
        setPayError(json.error || 'Something went wrong while starting the payment. Please try again.');
        return;
      }
      pixel('AddPaymentInfo', { currency: 'INR', value: total / 100 });
      const failure = await openCashfreeCheckout(json.paymentSessionId);
      if (failure) setPayError(failure);
    } catch {
      setPayError('Could not reach the server. Please check your connection and try again.');
    } finally {
      setBusy(false);
    }
  };

  const onPhoto = async (file: File | undefined) => {
    if (!file) return;
    try {
      setPhoto(await downscale(file));
    } catch {
      setErrors((e) => ({ ...e, photo: 'Could not read that photo. Please try a JPG or PNG.' }));
    }
  };

  const err = (key: string) => (errors[key] ? <p className="field-error">{errors[key]}</p> : null);
  const errorCount = Object.keys(errors).filter((k) => !k.startsWith('contact.')).length;

  const previewPane = (
    <div>
      {wedding.events.length > 1 && (
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {wedding.events.map((e, i) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setActiveEvent(i)}
              aria-pressed={i === eventIndex}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                i === eventIndex ? 'border-brand bg-brand text-white' : 'border-stone-300 bg-white text-stone-700'
              }`}
            >
              {e.title}
            </button>
          ))}
        </div>
      )}
      <div className="mx-auto max-w-[340px] overflow-hidden rounded-xl shadow-lg ring-1 ring-black/5">
        <InviteCard template={template} wedding={wedding} event={wedding.events[eventIndex]} motion />
      </div>
      <p className="mt-2 text-center text-xs text-stone-500">Preview only. The watermark is removed after payment.</p>
    </div>
  );

  return (
    <div ref={topRef} className={`mx-auto max-w-6xl scroll-mt-20 px-4 py-6 ${step === 1 ? 'pb-24 lg:pb-6' : ''}`}>
      <ol className="mb-6 flex items-center justify-center gap-2 text-xs font-medium sm:text-sm">
        {(['Your details', 'Choose design', 'Checkout'] as const).map((label, i) => {
          const n = (i + 1) as 1 | 2 | 3;
          return (
            <li key={label} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => (n < step ? goTo(n) : undefined)}
                disabled={n >= step}
                className={`flex items-center gap-2 rounded-full px-3 py-1.5 ${
                  n === step ? 'bg-brand text-white' : n < step ? 'bg-brand-light text-brand' : 'bg-stone-100 text-stone-400'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25 text-[11px]">{n}</span>
                {label}
              </button>
              {i < 2 && <span className="text-stone-300">›</span>}
            </li>
          );
        })}
      </ol>

      <div className={`grid gap-8 ${step === 2 ? '' : 'lg:grid-cols-[minmax(0,1fr)_360px]'}`}>
        <div>
          {/* ------------------------- Step 1: details ------------------------- */}
          {step === 1 && (
            <div className="space-y-5">
              {errorCount > 0 && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  Please fix the highlighted fields below to continue.
                </div>
              )}

              <section className="panel">
                <h2 className="font-serif text-2xl font-semibold text-brand">The couple</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="brideName">Bride&apos;s name</label>
                    <input id="brideName" className="input" value={draft.brideName} maxLength={60} onChange={(e) => set('brideName', e.target.value)} placeholder="Ananya" />
                    {err('brideName')}
                  </div>
                  <div>
                    <label className="label" htmlFor="groomName">Groom&apos;s name</label>
                    <input id="groomName" className="input" value={draft.groomName} maxLength={60} onChange={(e) => set('groomName', e.target.value)} placeholder="Aarav" />
                    {err('groomName')}
                  </div>
                  <div className="sm:col-span-2">
                    <span className="label">Who is sending these invitations?</span>
                    <div className="flex flex-wrap gap-2">
                      {HOSTING_SIDES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => set('hostingSide', s)}
                          aria-pressed={draft.hostingSide === s}
                          className={`rounded-full border px-4 py-2 text-sm transition ${
                            draft.hostingSide === s ? 'border-brand bg-brand text-white' : 'border-stone-300 bg-white text-stone-700'
                          }`}
                        >
                          {HOSTING_LABELS[s]}
                        </button>
                      ))}
                    </div>
                    <p className="mt-1.5 text-xs text-stone-500">This decides whose name comes first and which parents are named as hosts.</p>
                  </div>
                  <div>
                    <label className="label" htmlFor="brideParents">Bride&apos;s parents (optional)</label>
                    <input id="brideParents" className="input" value={draft.brideParents} maxLength={120} onChange={(e) => set('brideParents', e.target.value)} placeholder="Mrs. Sunita & Mr. Rajesh Sharma" />
                  </div>
                  <div>
                    <label className="label" htmlFor="groomParents">Groom&apos;s parents (optional)</label>
                    <input id="groomParents" className="input" value={draft.groomParents} maxLength={120} onChange={(e) => set('groomParents', e.target.value)} placeholder="Mrs. Kavita & Mr. Anil Mehta" />
                  </div>
                  <div>
                    <label className="label" htmlFor="tradition">Tradition</label>
                    <select id="tradition" className="input" value={draft.tradition} onChange={(e) => changeTradition(e.target.value as Tradition)}>
                      {TRADITIONS.map((t) => (
                        <option key={t} value={t}>{TRADITION_LABELS[t]}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="invocation">Opening line (optional)</label>
                    <input id="invocation" className="input" value={draft.invocation} maxLength={80} onChange={(e) => set('invocation', e.target.value)} placeholder="॥ श्री गणेशाय नमः ॥" />
                  </div>
                  <div>
                    <label className="label" htmlFor="hashtag">Wedding hashtag (optional)</label>
                    <input id="hashtag" className="input" value={draft.hashtag} maxLength={40} onChange={(e) => set('hashtag', e.target.value)} placeholder="#AaravKiAnanya" />
                  </div>
                  <div>
                    <label className="label" htmlFor="photo">Couple photo (optional)</label>
                    <input id="photo" type="file" accept="image/jpeg,image/png,image/webp" className="block w-full text-sm text-stone-600 file:mr-3 file:rounded-full file:border-0 file:bg-brand-light file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand" onChange={(e) => onPhoto(e.target.files?.[0])} />
                    <p className="mt-1 text-xs text-stone-500">{photo ? 'Photo added. It appears on “With photo” designs.' : 'Used on “With photo” designs.'}</p>
                    {err('photo')}
                  </div>
                </div>
              </section>

              <section className="panel">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-serif text-2xl font-semibold text-brand">Functions</h2>
                  <span className="text-xs text-stone-500">{eventCount} of {MAX_EVENTS}</span>
                </div>
                <p className="mt-1 text-sm text-stone-600">Add every function you want a card for. Each one gets its own invitation in the same design.</p>
                {err('events')}

                <div className="mt-4 space-y-4">
                  {draft.events.map((e, i) => (
                    <fieldset key={e.id} className="rounded-xl border border-stone-200 bg-stone-50/60 p-4">
                      <legend className="sr-only">Function {i + 1}</legend>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-brand">Function {i + 1}</span>
                        <div className="flex items-center gap-1 text-xs">
                          <button type="button" className="rounded px-2 py-1 text-stone-600 hover:bg-stone-200 disabled:opacity-30" onClick={() => moveEvent(i, -1)} disabled={i === 0} aria-label={`Move function ${i + 1} up`}>↑</button>
                          <button type="button" className="rounded px-2 py-1 text-stone-600 hover:bg-stone-200 disabled:opacity-30" onClick={() => moveEvent(i, 1)} disabled={i === eventCount - 1} aria-label={`Move function ${i + 1} down`}>↓</button>
                          <button type="button" className="rounded px-2 py-1 text-red-600 hover:bg-red-50 disabled:opacity-30" onClick={() => removeEvent(i)} disabled={eventCount === 1}>Remove</button>
                        </div>
                      </div>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="label" htmlFor={`type-${e.id}`}>Type</label>
                          <select
                            id={`type-${e.id}`}
                            className="input"
                            value={e.type}
                            onChange={(ev) => {
                              const type = ev.target.value as EventType;
                              // Keep a custom title; only replace one that still matches the old type.
                              const title = e.title === EVENT_LABELS[e.type] || e.title.trim() === '' ? EVENT_LABELS[type] : e.title;
                              setEvent(i, { type, title });
                            }}
                          >
                            {EVENT_TYPES.map((t) => (
                              <option key={t} value={t}>{EVENT_LABELS[t]}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="label" htmlFor={`title-${e.id}`}>Name on card</label>
                          <input id={`title-${e.id}`} className="input" value={e.title} maxLength={60} onChange={(ev) => setEvent(i, { title: ev.target.value })} />
                          {err(`events.${i}.title`)}
                        </div>
                        <div>
                          <label className="label" htmlFor={`date-${e.id}`}>Date</label>
                          <input id={`date-${e.id}`} type="date" className="input" value={e.date} onChange={(ev) => setEvent(i, { date: ev.target.value })} />
                          {err(`events.${i}.date`)}
                        </div>
                        <div>
                          <label className="label" htmlFor={`time-${e.id}`}>Time (optional)</label>
                          <input id={`time-${e.id}`} type="time" className="input" value={e.time} onChange={(ev) => setEvent(i, { time: ev.target.value })} />
                        </div>
                        <div>
                          <label className="label" htmlFor={`venue-${e.id}`}>Venue (optional)</label>
                          <input id={`venue-${e.id}`} className="input" value={e.venue} maxLength={120} onChange={(ev) => setEvent(i, { venue: ev.target.value })} placeholder="Rambagh Palace" />
                        </div>
                        <div>
                          <label className="label" htmlFor={`city-${e.id}`}>City (optional)</label>
                          <input id={`city-${e.id}`} className="input" value={e.city} maxLength={60} onChange={(ev) => setEvent(i, { city: ev.target.value })} placeholder="Jaipur" />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="label" htmlFor={`map-${e.id}`}>Google Maps link (optional)</label>
                          <input id={`map-${e.id}`} type="url" inputMode="url" className="input" value={e.mapUrl} maxLength={500} onChange={(ev) => setEvent(i, { mapUrl: ev.target.value })} placeholder="https://maps.app.goo.gl/…" />
                          {err(`events.${i}.mapUrl`)}
                        </div>
                      </div>
                    </fieldset>
                  ))}
                </div>

                {eventCount < MAX_EVENTS && (
                  <div className="mt-4">
                    <span className="label">Add a function</span>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_ADD.map((t) => (
                        <button key={t} type="button" onClick={() => addEvent(t)} className="rounded-full border border-dashed border-brand/40 px-3 py-1.5 text-sm text-brand hover:bg-brand-light">
                          + {EVENT_LABELS[t]}
                        </button>
                      ))}
                      <button type="button" onClick={() => addEvent('OTHER')} className="rounded-full border border-dashed border-stone-400 px-3 py-1.5 text-sm text-stone-600 hover:bg-stone-100">
                        + Other
                      </button>
                    </div>
                  </div>
                )}
              </section>

              <div className="hidden justify-end lg:flex">
                <button type="button" className="btn-primary" onClick={continueFromDetails}>
                  See my invitations →
                </button>
              </div>
            </div>
          )}

          {/* ------------------------- Step 2: design ------------------------- */}
          {step === 2 && (
            <div className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
              <div className="lg:sticky lg:top-24 lg:self-start">{previewPane}</div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-brand">Choose your design</h2>
                <p className="mt-1 text-sm text-stone-600">Tap any design. Your details are already filled in.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(['ALL', ...STYLES_IN_USE] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        setStyleFilter(f);
                        setDesignLimit(DESIGN_PAGE);
                      }}
                      aria-pressed={styleFilter === f}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                        styleFilter === f ? 'border-brand bg-brand text-white' : 'border-stone-300 bg-white text-stone-700'
                      }`}
                    >
                      {f === 'ALL' ? 'All' : STYLE_LABELS[f]}
                    </button>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {designs.slice(0, designLimit).map((t) => (
                    <button
                      key={t.slug}
                      type="button"
                      onClick={() => setTemplateSlug(t.slug)}
                      aria-pressed={t.slug === templateSlug}
                      className={`overflow-hidden rounded-lg border-2 text-left transition ${
                        t.slug === templateSlug ? 'border-brand shadow-md' : 'border-transparent ring-1 ring-stone-200 hover:ring-brand/50'
                      }`}
                    >
                      <div className="relative">
                        <InviteCard template={t} wedding={wedding} event={wedding.events[eventIndex]} watermark={false} quality="thumb" />
                        {t.video && <span className="absolute left-1 top-1 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-medium text-white">▶ Video</span>}
                      </div>
                      <div className="truncate px-1.5 py-1 text-[11px] font-medium">{t.title}</div>
                    </button>
                  ))}
                </div>
                {designs.length > designLimit && (
                  <div className="mt-4 text-center">
                    <button type="button" className="btn-outline" onClick={() => setDesignLimit((n) => n + DESIGN_PAGE)}>
                      Show more designs ({designs.length - designLimit} more)
                    </button>
                  </div>
                )}
                <div className="mt-6 flex items-center justify-between gap-3">
                  <button type="button" className="btn-outline" onClick={() => goTo(1)}>← Edit details</button>
                  <button type="button" className="btn-primary" onClick={continueToCheckout}>Continue to checkout →</button>
                </div>
              </div>
            </div>
          )}

          {/* ------------------------- Step 3: checkout ------------------------- */}
          {step === 3 && (
            <div className="space-y-5">
              <section className="panel">
                <h2 className="font-serif text-2xl font-semibold text-brand">Choose your plan</h2>
                <div className="mt-4 space-y-3">
                  {TIER_IDS.map((id) => {
                    const t = TIERS[id];
                    const tooSmall = t.maxEvents < eventCount;
                    return (
                      <label
                        key={id}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                          tier === id ? 'border-brand bg-brand-light/60 ring-1 ring-brand/30' : 'border-stone-200'
                        } ${tooSmall ? 'cursor-not-allowed opacity-50' : ''}`}
                      >
                        <input type="radio" name="tier" className="mt-1 accent-[#7a1f2b]" checked={tier === id} disabled={tooSmall} onChange={() => setTier(id)} />
                        <span className="flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="font-semibold">
                              {t.label}
                              {id === 'BUNDLE' && <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase text-white">Most popular</span>}
                            </span>
                            <span className="font-serif text-xl font-semibold text-brand">{formatInr(t.pricePaise)}</span>
                          </span>
                          <span className="mt-0.5 block text-sm text-stone-600">
                            {tooSmall ? `Covers ${t.maxEvents} function${t.maxEvents === 1 ? '' : 's'}; you have added ${eventCount}.` : t.blurb}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {TIERS[tier].includesVideo && !template.video && (
                  <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                    “{template.title}” is an image and PDF design. To also get a video invite, go back and pick a design marked “▶ Video”.
                  </p>
                )}
              </section>

              <section className="panel">
                <h2 className="font-semibold">Popular add-ons</h2>
                <div className="mt-3 space-y-3">
                  {BUMP_IDS.filter((b) => b !== 'EXPRESS' || videoOffered).map((id) => (
                    <label key={id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-dashed border-gold/60 bg-amber-50/40 p-3">
                      <input
                        type="checkbox"
                        className="mt-1 accent-[#7a1f2b]"
                        checked={bumps.includes(id)}
                        onChange={(e) => setBumps((b) => (e.target.checked ? [...b, id] : b.filter((x) => x !== id)))}
                      />
                      <span className="flex-1 text-sm">
                        <span className="flex justify-between gap-2 font-medium">
                          {BUMPS[id].label}
                          <span className="text-brand">+{formatInr(BUMPS[id].pricePaise)}</span>
                        </span>
                        <span className="text-stone-600">{BUMPS[id].blurb}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </section>

              <section className="panel">
                <h2 className="font-semibold">Where should we send your invitations?</h2>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="c-name">Your name</label>
                    <input id="c-name" className="input" autoComplete="name" value={contact.name} maxLength={80} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
                    {err('contact.name')}
                  </div>
                  <div>
                    <label className="label" htmlFor="c-phone">WhatsApp number</label>
                    <input id="c-phone" className="input" type="tel" inputMode="numeric" autoComplete="tel" value={contact.phone} maxLength={14} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="98765 43210" />
                    {err('contact.phone')}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="c-email">Email (optional)</label>
                    <input id="c-email" className="input" type="email" autoComplete="email" value={contact.email} maxLength={120} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                    {err('contact.email')}
                  </div>
                </div>
                <label className="mt-4 flex cursor-pointer items-start gap-2 text-sm text-stone-600">
                  <input type="checkbox" className="mt-0.5 accent-[#7a1f2b]" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                  Send my invitations and wedding offers (printed cards, photography) on WhatsApp.
                </label>
              </section>

              {payError && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {payError}
                </div>
              )}

              <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                <button type="button" className="btn-outline" onClick={() => goTo(2)}>← Change design</button>
                <button type="button" className="btn-primary !px-8 !py-3.5 !text-base" onClick={pay} disabled={busy}>
                  {busy ? 'Opening secure payment…' : `Pay ${formatInr(total)} and remove watermark`}
                </button>
              </div>
              <p className="text-center text-xs text-stone-500">
                Secure payment by Cashfree · UPI, cards and net banking · By paying you agree to our{' '}
                <a className="underline" href="/legal/terms" target="_blank">Terms</a> and{' '}
                <a className="underline" href="/legal/refunds" target="_blank">Refund Policy</a>.
              </p>
            </div>
          )}
        </div>

        {step !== 2 && <aside className="hidden lg:block"><div className="sticky top-24">{previewPane}</div></aside>}
      </div>

      {step === 1 && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-stone-200 bg-white/95 p-3 backdrop-blur lg:hidden">
          <button type="button" className="btn-primary w-full" onClick={continueFromDetails}>
            See my invitations →
          </button>
        </div>
      )}
    </div>
  );
}
