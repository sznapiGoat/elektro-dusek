import type { Metadata } from 'next';
import Link from 'next/link';

import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import { Container, PanelLabel, PlaceholderNote } from '@/components/primitives';
import { PricingTable } from '@/components/pricing-table';
import { DrawnLightLine, Reveal } from '@/components/reveal';
import { PRICING_IS_PLACEHOLDER, priceGroups } from '@/content/pricing';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';

const trail: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Ceník', path: '/cenik' },
];

export const metadata: Metadata = pageMetadata({
  title: 'Ceník elektroinstalací a revizí Znojmo | Elektro Dušek',
  description:
    'Orientační ceník elektroinstalačních prací, revizí elektro a revizí spotřebičů ve Znojmě a okolí. Přesnou cenu dostanete po prohlídce.',
  path: '/cenik',
});

export default function CenikPage() {
  return (
    <>
      <JsonLd schema={breadcrumbSchema(trail)} />

      <section className="pt-8 lg:pt-12">
        <Container>
          <Breadcrumbs trail={trail} />

          <div className="mt-10 max-w-3xl">
            <PanelLabel className="text-brick">Ceník</PanelLabel>
            <h1 className="mt-5 text-display">Kolik to bude stát</h1>
            <DrawnLightLine className="mt-8 max-w-md" />
            <p className="mt-8 text-lg leading-relaxed text-slate">
              Ceník níže je orientační. Konečnou cenu vždy dostanete až po
              prohlídce, protože u elektriky rozhoduje stav objektu — jiná práce
              je natáhnout kabel do sádrokartonu a jiná do metrové kamenné zdi.
            </p>
            <p className="mt-4 leading-relaxed text-slate">
              Nabídku dáváme písemně a s rozpadem na materiál a práci. Dokud se
              nezmění zadání, platí.
            </p>
          </div>

          {PRICING_IS_PLACEHOLDER && (
            <div className="mt-10 max-w-3xl">
              <PlaceholderNote>
                [PLACEHOLDER PRICING] Všechny částky na této stránce jsou
                zástupné a slouží jen k ukázce struktury ceníku. Před spuštěním
                webu je nutné doplnit skutečné sazby od klienta — nebo celou
                stránku nahradit textem „ceny na vyžádání“.
              </PlaceholderNote>
            </div>
          )}
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="space-y-20 lg:space-y-24">
            {priceGroups.map((group, i) => (
              <Reveal key={group.id} index={i}>
                <PricingTable group={group} isPlaceholder={PRICING_IS_PLACEHOLDER} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 border border-hairline bg-surface p-8 lg:p-10">
            <h2 className="font-display text-xl">Co ceník neobsahuje</h2>
            <ul className="mt-5 max-w-prose space-y-2.5 leading-relaxed text-slate">
              <li>
                Materiál. Účtujeme ho zvlášť a v nabídce uvidíte, co za co
                platíte.
              </li>
              <li>
                Práce nad padesát kilometrů od Znojma — dopravu domluvíme podle
                rozsahu zakázky.
              </li>
              <li>
                Havarijní výjezdy mimo pracovní dobu. Zavolejte a řekneme cenu
                rovnou do telefonu.
              </li>
            </ul>
            <p className="mt-6 text-slate">
              Nevíte, do které položky vaše zakázka spadá? Projděte si{' '}
              <Link href="/elektroinstalace" className="text-brick underline underline-offset-4">
                elektroinstalace
              </Link>
              ,{' '}
              <Link href="/revize-elektro" className="text-brick underline underline-offset-4">
                revize elektro
              </Link>{' '}
              nebo rovnou{' '}
              <Link href="/kontakt" className="text-brick underline underline-offset-4">
                napište
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Nacenění"
        title="Chcete přesnou cenu, ne odhad?"
        text="Zavolejte nebo pošlete pár fotek a půdorys. Nabídku připravíme s rozpadem na materiál a práci."
      />
    </>
  );
}
