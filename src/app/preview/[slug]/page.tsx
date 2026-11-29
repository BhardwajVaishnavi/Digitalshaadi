import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CardPages } from '@/components/CardPages';
import { otherSide } from '@/lib/schema';
import { SAMPLE_WEDDING } from '@/lib/templates/content';
import { getTemplate } from '@/lib/templates/registry';

export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * Full-size, always-watermarked sample of a design. Used by designers to check a template
 * and by `npm run render:sample` to exercise the render pipeline without a database.
 */
export default async function PreviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ event?: string; mode?: string; side?: string }>;
}) {
  const [{ slug }, q] = await Promise.all([params, searchParams]);
  const template = getTemplate(slug);
  if (!template) notFound();
  const wedding = q.side === 'other' ? otherSide(SAMPLE_WEDDING) : SAMPLE_WEDDING;
  return <CardPages template={template} wedding={wedding} eventIndex={q.mode === 'pdf' ? 'all' : Number(q.event ?? 0)} watermark />;
}
