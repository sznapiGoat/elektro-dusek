import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import { Container, PanelLabel, PlaceholderNote } from '@/components/primitives';
import { DrawnLightLine, Reveal } from '@/components/reveal';
import { images } from '@/lib/images';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { serviceAreas, site } from '@/lib/site';

const trail: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'O nás', path: '/o-nas' },
];

export const metadata: Metadata = pageMetadata({
  title: 'O nás — rodinná elektro firma ze Znojma | Elektro Dušek',
  description:
    'Elektro Dušek je rodinná firma ze Znojma s dlouholetou tradicí v oboru. Elektroinstalace, revize a poradenství pro Znojmo a okolí do 50 km.',
  path: '/o-nas',
});

export default function ONasPage() {
  return (
    <>
      <JsonLd schema={breadcrumbSchema(trail)} />

      <section className="pt-8 lg:pt-12">
        <Container>
          <Breadcrumbs trail={trail} />

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <PanelLabel className="text-brick">O nás</PanelLabel>
              <h1 className="mt-5 text-display">
                Rodinná firma ze Znojma
              </h1>
              <DrawnLightLine className="mt-8 max-w-md" />
              <p className="mt-8 max-w-prose text-lg leading-relaxed text-slate">
                {site.tagline}. Děláme elektriku ve Znojmě a okolí — bez
                dispečinku, bez subdodavatelů a bez toho, aby vám na stavbu
                pokaždé přijel někdo jiný.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <Image
                  src={images.van}
                  alt="Servisní dodávka Elektro Dušek s firemním polepem a telefonním číslem, připravená na výjezd"
                  sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
                  placeholder="blur"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="mt-3 font-mono text-label uppercase text-slate">
                  Na cestě po znojemském okrese
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="space-y-6 lg:col-span-7">
              <Reveal>
                <h2 className="text-display-sm">Dlouholetá tradice v oboru</h2>
              </Reveal>

              {[
                'Elektrikařinu děláme v rodině dlouho a předává se u nás dál. To není marketingová věta — je to hlavní důvod, proč pracujeme tak, jak pracujeme. Když víte, že se za vámi za deset let někdo přijede podívat do rozvaděče, popisujete jističe pořádně hned napoprvé.',
                'Jsme malá firma a chceme jí zůstat. Zakázku vede od prohlídky po předání stejný člověk, takže se nestane, že by vám na dotaz nikdo neuměl odpovědět. Práci nepředáváme dál subdodavatelům, protože pak už nemáme na kvalitu vliv a přesto za ni ručíme.',
                'Většinu zakázek nám dnes přinesou doporučení od lidí, pro které jsme už něco dělali. To je u řemesla ta nejlepší i nejnemilosrdnější zpětná vazba — jedna odbytá zakázka se v okrese roznese rychleji než deset povedených.',
                'Za ta léta jsme se posunuli od klasických rozvodů k instalacím, kde se řeší podsvícené podhledy, řízené větrání, tepelná čerpadla a sběrnicové systémy propojující světla, žaluzie a vytápění do jednoho celku. Základ ale zůstává stejný: čistě natažená kabeláž, správně dimenzované jištění a rozvaděč, ve kterém se dá vyznat.',
              ].map((paragraph, i) => (
                <Reveal key={i} index={i}>
                  <p className="max-w-prose text-[1.0625rem] leading-[1.75] text-ink/85">
                    {paragraph}
                  </p>
                </Reveal>
              ))}

              <Reveal className="pt-4">
                <PlaceholderNote>
                  [PLACEHOLDER — ověřit s klientem] Doplnit konkrétní údaje,
                  které tuhle stránku prodají: rok založení, počet lidí ve
                  firmě, jména a role členů rodiny, čísla osvědčení revizních
                  techniků, certifikace partnerů (např. Loxone) a IČO / DIČ do
                  patičky. Dokud je nemáme potvrzené, žádná čísla ani
                  certifikace na webu nejsou.
                </PlaceholderNote>
              </Reveal>
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-8">
                <div className="border border-hairline bg-surface p-8">
                  <PanelLabel>Kde nás najdete</PanelLabel>
                  <dl className="mt-6 space-y-5">
                    <div>
                      <dt className="text-sm text-slate">Sídlo</dt>
                      <dd className="mt-1 font-display text-lg">
                        {site.city}, {site.region}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-slate">Působnost</dt>
                      <dd className="mt-1">
                        Znojmo a okolí do {site.serviceRadiusKm} km
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-slate">Telefon</dt>
                      <dd className="mt-1">
                        <a
                          href={`tel:${site.phoneHref}`}
                          className="font-display text-lg text-brick underline-offset-4 hover:underline"
                        >
                          {site.phone}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-slate">E-mail</dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${site.email}`}
                          className="break-all text-brick underline-offset-4 hover:underline"
                        >
                          {site.email}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="border border-hairline p-8">
                  <PanelLabel>Jezdíme do obcí</PanelLabel>
                  <p className="mt-5 leading-relaxed text-slate">
                    {serviceAreas.join(' · ')} a dalších obcí znojemského
                    okresu.
                  </p>
                  <p className="mt-5 text-sm text-slate">
                    Vaše obec chybí?{' '}
                    <Link
                      href="/kontakt"
                      className="text-brick underline underline-offset-4"
                    >
                      Zeptejte se
                    </Link>
                    , skoro jistě k vám dojedeme.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Spolupráce"
        title="Stavíte, rekonstruujete nebo potřebujete revizi?"
        text="Zavolejte a řekněte, o co jde. Domluvíme prohlídku a dáme vám termín, se kterým se dá počítat."
      />
    </>
  );
}
