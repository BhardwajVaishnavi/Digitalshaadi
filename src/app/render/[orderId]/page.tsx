import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CardPages } from '@/components/CardPages';
import { getOrder, getProject, isUuid } from '@/lib/db';
import { env } from '@/lib/env';
import { otherSide } from '@/lib/schema';
import { secretsMatch } from '@/lib/secure';
import { getTemplate } from '@/lib/templates/registry';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * Internal page the headless browser screenshots to produce the final, unwatermarked files.
 * It only renders for a paid order and only with the render secret.
 */
export default async function RenderPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ secret?: string; event?: string; mode?: string; side?: string }>;
}) {
  const [{ orderId }, q] = await Promise.all([params, searchParams]);
  if (!secretsMatch(q.secret, env.renderSecret()) || !isUuid(orderId)) notFound();

  const order = await getOrder(orderId);
  if (!order || order.status !== 'PAID') notFound();
  const project = await getProject(order.project_id);
  const template = getTemplate(project?.template_slug);
  if (!project || !template) notFound();

  const wedding = q.side === 'other' ? otherSide(project.data) : project.data;
  return <CardPages template={template} wedding={wedding} eventIndex={q.mode === 'pdf' ? 'all' : Number(q.event ?? 0)} watermark={false} />;
}
