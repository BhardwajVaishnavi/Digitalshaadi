import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource/tiro-devanagari-hindi/400.css';
import '@fontsource/noto-sans-gurmukhi/400.css';
import '@fontsource/noto-naskh-arabic/400.css';
// Lettering for illustrated designs. Browsers fetch a font file only when a card uses it.
import '@fontsource/amatic-sc/700.css';
import '@fontsource/kaushan-script/400.css';
import '@fontsource/cinzel-decorative/700.css';
import '@fontsource/abril-fatface/400.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/playfair-display/700-italic.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'Digital Shaadi Cards — Wedding invitations for every function',
    template: '%s · Digital Shaadi Cards',
  },
  description:
    'Fill your wedding details once and get matching invitations for every function — Haldi, Mehendi, Sangeet, Wedding and Reception. Image, PDF and video, ready for WhatsApp.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#7a1f2b' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
