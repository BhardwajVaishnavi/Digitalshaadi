import type { Metadata } from 'next';
import { Builder } from '@/components/Builder';

export const metadata: Metadata = { title: 'Create your wedding invitation' };

export default async function CreatePage({ searchParams }: { searchParams: Promise<{ template?: string }> }) {
  const { template } = await searchParams;
  return <Builder initialTemplate={template} />;
}
