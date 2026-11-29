import type { Metadata } from 'next';
import { Builder } from '@/components/Builder';
import { TRADITIONS, type Tradition } from '@/lib/schema';

export const metadata: Metadata = { title: 'Create your wedding invitation' };

export default async function CreatePage({ searchParams }: { searchParams: Promise<{ template?: string; tradition?: string }> }) {
  const { template, tradition } = await searchParams;
  const preset = TRADITIONS.find((t) => t === tradition?.toUpperCase()) as Tradition | undefined;
  return <Builder initialTemplate={template} initialTradition={preset} />;
}
