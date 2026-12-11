import type { Metadata, Viewport } from 'next';
import { Gabarito, IBM_Plex_Mono, Source_Sans_3 } from 'next/font/google';

import './globals.css';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { MobileCallBar } from '@/components/mobile-call-bar';
import { BASE_URL } from '@/lib/seo';
import { site } from '@/lib/site';

/*
 * Gabarito is a grotesk with enough character for headings on a trade site
 * (the Řemeslo style rules out a serif without a reason). Source Sans 3 sets
 * long Czech body copy comfortably, and IBM Plex Mono supplies the
 * panel-label voice. All three ship latin-ext, which Czech diacritics require.
 */
/*
 * Font payload is the single biggest lever on mobile LCP here, so each family
 * ships only what the design actually uses:
 *  - Gabarito as one variable file, no extra axes
 *  - IBM Plex Mono at one weight, unpreloaded — it only sets small labels,
 *    so letting it swap in keeps it out of the critical path
 */
const display = Gabarito({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-display',
});

const body = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-body',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-mono',
  preload: false,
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
      className={`${display.variable} ${body.variable} ${mono.variable}`}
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
