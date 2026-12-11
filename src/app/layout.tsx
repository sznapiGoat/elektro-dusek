import type { Metadata, Viewport } from 'next';
import { Barlow, Barlow_Semi_Condensed } from 'next/font/google';

import './globals.css';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { MobileCallBar } from '@/components/mobile-call-bar';
import { BASE_URL } from '@/lib/seo';
import { site } from '@/lib/site';

/*
 * Barlow is drawn after DIN, the lettering of German standards, device
 * labels and road signs, which is the world an electrician works in. The
 * semi-condensed cut sets the headings, the normal width the body copy.
 * Two families, no mono: small labels use the body face in sentence case.
 * Both ship latin-ext, which Czech diacritics require.
 *
 * Neither is variable, so only the weights the design uses are loaded.
 */
const display = Barlow_Semi_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--font-display',
});

const body = Barlow({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${site.name} | Elektroinstalace a revize Znojmo`,
    template: `%s`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: true, address: true, email: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export const viewport: Viewport = {
  /* Same value as the paper token; viewport metadata can't read Tailwind */
  themeColor: '#F4F4F2',
  viewportFit: 'cover',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="cs"
      className={`${display.variable} ${body.variable}`}
    >
      <head>
        {/* Without JS the observer never runs, so unhide everything */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important;clip-path:none !important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <a
          href="#obsah"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Přeskočit na obsah
        </a>
        <Header />
        <main id="obsah" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
