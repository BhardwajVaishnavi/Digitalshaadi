import Link from 'next/link';
import { Gallery } from '@/components/Gallery';
import { InviteCard } from '@/components/InviteCard';
import { formatInr, TIER_IDS, TIERS } from '@/lib/pricing';
import { SAMPLE_WEDDING } from '@/lib/templates/content';
import { templateOrDefault, TEMPLATES } from '@/lib/templates/registry';

const HERO = [
  { template: templateOrDefault('floral-blush'), event: SAMPLE_WEDDING.events[0], tilt: '-rotate-6 translate-y-6' },
  { template: templateOrDefault('royal-maroon'), event: SAMPLE_WEDDING.events[2], tilt: 'z-10 scale-110' },
  { template: templateOrDefault('minimal-cream'), event: SAMPLE_WEDDING.events[1], tilt: 'rotate-6 translate-y-6' },
];

const STEPS = [
  ['Fill your details once', 'Names, functions, dates and venues. Type them a single time.'],
  ['See every card instantly', 'Switch between designs with one tap. Your details move with you.'],
  ['Pay and download', 'Get HD images and a PDF with tappable Google Maps links, ready for WhatsApp.'],
];

const FAQ = [
  ['How fast will I get my invitations?', 'Images and the PDF are ready within a few minutes of payment. Video invitations are delivered within 24 hours, or within 2 hours with express delivery.'],
  ['Can I make changes after paying?', 'Yes. Every plan includes free corrections for spelling, dates and venues. Message us on WhatsApp with your order link.'],
  ['Can I write names in Hindi or Punjabi?', 'Yes. Type in any script and the card will show it exactly as entered.'],
  ['Do you also print cards?', 'Yes. After you buy a digital invite you can order a printed sample kit, or request a quote for printed cards and gift invite boxes in the same design.'],
];

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-light to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Wedding invitations</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-brand sm:text-5xl">
              Fill your details once. Get an invitation for every function.
            </h1>
            <p className="mt-4 max-w-lg text-stone-600">
              Haldi, Mehendi, Sangeet, Wedding and Reception in one matching design. Image, PDF and video, ready to send on WhatsApp in minutes.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/create" className="btn-primary">
                Create my invitation
              </Link>
              <Link href="#designs" className="btn-outline">
                Browse {TEMPLATES.length} designs
              </Link>
            </div>
            <p className="mt-4 text-sm text-stone-500">Free preview · Pay only when you love it · From {formatInr(TIERS.STARTER.pricePaise)}</p>
          </div>
          <div className="flex justify-center px-6">
            {HERO.map(({ template, event, tilt }) => (
              <div key={template.slug} className={`w-1/3 max-w-[190px] overflow-hidden rounded-lg shadow-xl ${tilt}`}>
                <InviteCard template={template} wedding={SAMPLE_WEDDING} event={event} watermark={false} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center font-serif text-3xl font-semibold text-brand">How it works</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-3">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="panel">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-stone-600">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="designs" className="scroll-mt-20 bg-stone-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-serif text-3xl font-semibold text-brand">Choose a design</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-stone-600">
            Pick any design to start. You can switch later without typing anything again.
          </p>
          <div className="mt-8">
            <Gallery />
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
        <h2 className="text-center font-serif text-3xl font-semibold text-brand">Simple pricing</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {TIER_IDS.map((id) => {
            const tier = TIERS[id];
            const popular = id === 'BUNDLE';
            return (
              <div key={id} className={`panel relative flex flex-col ${popular ? 'border-brand ring-2 ring-brand/20' : ''}`}>
                {popular && (
                  <span className="absolute -top-3 left-5 rounded-full bg-brand px-3 py-0.5 text-xs font-semibold text-white">Most popular</span>
                )}
                <h3 className="font-semibold">{tier.label}</h3>
                <p className="mt-2 font-serif text-4xl font-semibold text-brand">{formatInr(tier.pricePaise)}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-stone-600">
                  {tier.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-gold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/create" className={`mt-6 ${popular ? 'btn-primary' : 'btn-outline'}`}>
                  Start free preview
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-brand py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-serif text-3xl font-semibold">Printed cards, gift invite boxes and wedding films</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/80">
            Love your design? We can print it on premium card stock, pack it in a gift invite box, and capture your wedding with our photo and film teams.
          </p>
          <Link href="/create" className="btn-gold mt-6">
            Start with your digital invite
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="text-center font-serif text-3xl font-semibold text-brand">Questions</h2>
        <div className="mt-6 divide-y divide-stone-200 rounded-2xl border border-stone-200">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-medium marker:hidden">
                <span className="mr-2 text-gold group-open:hidden">+</span>
                <span className="mr-2 hidden text-gold group-open:inline">−</span>
                {q}
              </summary>
              <p className="mt-2 text-sm text-stone-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
