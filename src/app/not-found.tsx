import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Page not found</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-brand">We could not find that page</h1>
      <p className="mt-3 text-stone-600">
        The link may be incomplete or out of date. If you are looking for your order, open the private link we showed you after payment, or message us on WhatsApp and we will send it again.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Go to the home page</Link>
        <Link href="/legal/contact" className="btn-outline">Contact us</Link>
      </div>
    </main>
  );
}
