import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Landing } from '@/components/Landing';
import { getLanding, LANDING_PAGES } from '@/lib/landing';
import { landingMetadata } from '@/lib/landing-meta';

/** Ad landing pages (see src/lib/landing.ts). Only the listed slugs exist; anything else is a 404. */
export function generateStaticParams() {
  return LANDING_PAGES.map((l) => ({ landing: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ landing: string }> }): Promise<Metadata> {
  const config = getLanding((await params).landing);
  return config ? landingMetadata(config) : {};
}

export default async function LandingPage({ params }: { params: Promise<{ landing: string }> }) {
  const config = getLanding((await params).landing);
  if (!config) notFound();
  return <Landing config={config} />;
}
