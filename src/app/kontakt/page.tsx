import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';

import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs';
import { ContactForm } from '@/components/contact-form';
import { JsonLd } from '@/components/json-ld';
import { Container, PanelLabel, PlaceholderNote } from '@/components/primitives';
import { DrawnLightLine } from '@/components/reveal';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { serviceAreas, site } from '@/lib/site';

const trail: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Kontakt', path: '/kontakt' },
];

export const metadata: Metadata = pageMetadata({
  title: 'Kontakt — elektrikář Znojmo | Elektro Dušek',
  description:
    'Elektro Dušek, Znojmo. Telefon +420 721 172 057, e-mail dusekelektrikar@gmail.com. Elektroinstalace a revize pro Znojmo a okolí do 50 km.',
  path: '/kontakt',
});

export default function KontaktPage() {
  return (
    <>
      <JsonLd schema={breadcrumbSchema(trail)} />

      <section className="pt-8 lg:pt-12">
        <Container>
          <Breadcrumbs trail={trail} />

          <div className="mt-10 max-w-3xl">
            <PanelLabel className="text-brick">Kontakt</PanelLabel>
            <h1 className="mt-5 text-display">Ozvěte se</h1>
            <DrawnLightLine className="mt-8 max-w-md" />
            <p className="mt-8 text-lg leading-relaxed text-slate">
              Nejrychlejší je telefon — obvykle to zvedneme hned, a když ne,
              voláme zpátky. Když je to složitější, napište a přiložte půdorys
              nebo pár fotek.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            {/* Contact details lead on mobile, where most local traffic lands */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-8">
                <div className="border border-hairline bg-surface p-8">
                  <PanelLabel>Přímý kontakt</PanelLabel>

                  <ul className="mt-6 space-y-6">
                    <li className="flex gap-4">
                      <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-brick" />
                      <div>
                        <p className="text-sm text-slate">Telefon</p>
                        <a
                          href={`tel:${site.phoneHref}`}
                          className="mt-0.5 block font-display text-2xl text-ink underline-offset-4 hover:text-brick hover:underline"
                        >
                          {site.phone}
                        </a>
                      </div>
                    </li>

                    <li className="flex gap-4">
                      <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-brick" />
                      <div className="min-w-0">
                        <p className="text-sm text-slate">E-mail</p>
                        <a
                          href={`mailto:${site.email}`}
                          className="mt-0.5 block break-all text-ink underline-offset-4 hover:text-brick hover:underline"
                        >
                          {site.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex gap-4">
                      <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brick" />
                      <div>
                        <p className="text-sm text-slate">Působíme</p>
                        <p className="mt-0.5">
                          {site.city} a okolí do {site.serviceRadiusKm} km
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="border border-hairline p-8">
                  <PanelLabel>Obce v dosahu</PanelLabel>
                  <p className="mt-5 leading-relaxed text-slate">
                    {serviceAreas.join(' · ')} a další obce znojemského okresu.
                  </p>
                </div>

                <PlaceholderNote>
                  [PLACEHOLDER — ověřit s klientem] Doplnit fakturační adresu,
                  IČO, DIČ a otevírací / provozní dobu. Provozní doba je zároveň
                  potřeba pro pole openingHours ve strukturovaných datech
                  LocalBusiness, které je zatím vynechané.
                </PlaceholderNote>
              </div>
            </div>

            <div className="order-2 lg:order-1 lg:col-span-7">
              <h2 className="text-display-sm">Nezávazná poptávka</h2>
              <p className="mt-4 max-w-prose leading-relaxed text-slate">
                Vyplňte, co potřebujete. Ozveme se zpátky s termínem a s tím, co
                k nacenění ještě potřebujeme vědět.
              </p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
