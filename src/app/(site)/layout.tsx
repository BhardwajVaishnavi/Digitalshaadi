import { Suspense, type ReactNode } from 'react';
import { MetaPixel } from '@/components/MetaPixel';
import { Footer, Header } from '@/components/SiteChrome';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <MetaPixel />
      <Header />
      <main>
        {/*
          Keep this boundary. Without it, <main> hydrates as a bare host element whose only
          child (the route's router, which carries error.tsx as a lazily loaded module) can
          suspend while its script is still downloading. React then replays <main> from a
          stale hydration position and throws error #418, re-rendering the whole page on the
          client. A Suspense boundary here keeps that replay inside the boundary, where it is
          harmless. It renders nothing of its own.
        */}
        <Suspense fallback={null}>{children}</Suspense>
      </main>
      <Footer />
    </>
  );
}
