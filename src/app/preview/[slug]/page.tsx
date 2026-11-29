import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CardPages } from '@/components/CardPages';
import { otherSide, TRADITIONS } from '@/lib/schema';
import { SAMPLE_WEDDINGS } from '@/lib/templates/content';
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
  searchParams: Promise<{ event?: string; mode?: string; side?: string; sample?: string }>;
}) {
  const [{ slug }, q] = await Promise.all([params, searchParams]);
  const template = getTemplate(slug);
  if (!template) notFound();
  // ?sample=SIKH (or MUSLIM, CHRISTIAN) shows that community's sample names and script.
  const sample = SAMPLE_WEDDINGS[TRADITIONS.find((t) => t === q.sample?.toUpperCase()) ?? 'HINDU'];
  const wedding = q.side === 'other' ? otherSide(sample) : sample;
  return <CardPages template={template} wedding={wedding} eventIndex={q.mode === 'pdf' ? 'all' : Number(q.event ?? 0)} watermark />;
}
