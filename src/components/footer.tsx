import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';

import { Logo } from '@/components/logo';
import { Container, PanelLabel } from '@/components/primitives';
import { services } from '@/content/services';
import { primaryNav, serviceAreas, site } from '@/lib/site';

const secondaryNav = primaryNav.filter(
  (item) => !services.some((s) => `/${s.slug}` === item.href),
);

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink text-cream/85">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-12 lg:py-20">
          <div className="md:col-span-5">
            <Logo inverse className="h-14" title="Elektro Dušek" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.tagline}. Rodinná firma ze Znojma pro Znojmo a okolí do{' '}
              {site.serviceRadiusKm} km.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`tel:${site.phoneHref}`}
                className="flex items-center gap-3 text-lg text-cream underline-offset-4 transition-colors duration-150 hover:text-cream hover:underline"
              >
                <Phone aria-hidden="true" className="size-4 shrink-0" />
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 break-all text-cream underline-offset-4 transition-colors duration-150 hover:text-cream hover:underline"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                {site.email}
              </a>
            </div>
          </div>

          <nav aria-label="Služby" className="md:col-span-3">
            <PanelLabel className="text-cream/75">Služby</PanelLabel>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="underline-offset-4 transition-colors duration-150 hover:text-cream hover:underline"
                  >
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Další stránky" className="md:col-span-2">
            <PanelLabel className="text-cream/75">Firma</PanelLabel>
            <ul className="mt-5 space-y-3 text-sm">
              {secondaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="underline-offset-4 transition-colors duration-150 hover:text-cream hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <PanelLabel className="text-cream/75">Působíme v</PanelLabel>
            <p className="mt-5 text-sm leading-relaxed">
              {serviceAreas.slice(0, 6).join(', ')} a okolí.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/10 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Všechna práva vyhrazena.
          </p>
          <p className="font-mono uppercase tracking-[0.14em] text-cream/75">
            Znojmo · Jihomoravský kraj
          </p>
        </div>
      </Container>
    </footer>
  );
}
