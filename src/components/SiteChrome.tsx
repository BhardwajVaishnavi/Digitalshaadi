import Link from 'next/link';
import { LANDING_PAGES } from '@/lib/landing';

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@digitalshaadicards.com';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="whitespace-nowrap font-serif text-lg font-semibold tracking-wide text-brand sm:text-xl">
          Digital Shaadi Cards
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/#designs" className="hidden text-stone-600 hover:text-brand sm:inline">
            Designs
          </Link>
          <Link href="/#pricing" className="hidden text-stone-600 hover:text-brand sm:inline">
            Pricing
          </Link>
          {/* A person icon on phones, where there is no room for the words. */}
          <Link href="/account" prefetch={false} aria-label="My invitations" className="flex items-center text-stone-600 hover:text-brand">
            <svg viewBox="0 0 24 24" className="h-6 w-6 sm:hidden" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">My invitations</span>
          </Link>
          <Link href="/create" className="btn-primary whitespace-nowrap !px-4 !py-2">
            Create invite
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const links = [
    ['Terms & Conditions', '/legal/terms'],
    ['Privacy Policy', '/legal/privacy'],
    ['Refund & Cancellation', '/legal/refunds'],
    ['Shipping & Delivery', '/legal/shipping'],
    ['Contact Us', '/legal/contact'],
  ] as const;
  return (
    <footer className="mt-20 border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-stone-600">
        <div className="font-serif text-lg font-semibold text-brand">Digital Shaadi Cards</div>
        <p className="mt-1 max-w-md">Wedding invitations for every function — fill your details once.</p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {LANDING_PAGES.map((l) => (
            <li key={l.slug}>
              <Link href={`/${l.slug}`} className="hover:text-brand">
                {l.eyebrow}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-stone-200 pt-5">
          {links.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="hover:text-brand">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-stone-400">© {new Date().getFullYear()} digitalshaadicards.com</p>
      </div>
    </footer>
  );
}
