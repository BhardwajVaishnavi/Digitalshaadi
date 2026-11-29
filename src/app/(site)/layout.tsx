import type { ReactNode } from 'react';
import { MetaPixel } from '@/components/MetaPixel';
import { Footer, Header } from '@/components/SiteChrome';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <MetaPixel />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
