import type { MetadataRoute } from 'next';
import { LANDING_PAGES } from '@/lib/landing';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '');
  const legal = ['terms', 'privacy', 'refunds', 'shipping', 'contact'];
  return [
    { url: `${base}/`, priority: 1 },
    ...LANDING_PAGES.map((l) => ({ url: `${base}/${l.slug}`, priority: 0.8 })),
    { url: `${base}/create`, priority: 0.6 },
    ...legal.map((s) => ({ url: `${base}/legal/${s}`, priority: 0.2 })),
  ];
}
