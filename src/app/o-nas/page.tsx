import type { Metadata } from 'next';
import Link from 'next/link';

import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import {
  Container,
  DrawnLightLine,
  PanelLabel,
  PlaceholderImage,
  PlaceholderNote,
} from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import { Testimonials } from '@/components/testimonials';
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
              <PlaceholderImage
                ratio="aspect-[4/3]"
                brief="Fotka rodiny nebo majitele — ideálně na stavbě v pracovním, ne portrét v ateliéru. Tohle je na stránce o rodinné firmě nejdůležitější obrázek."
              />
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

      {/* ------------------------------------------------- Who turns up */}
      <section className="border-t border-hairline py-20 lg:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <PanelLabel>Lidé</PanelLabel>
            <h2 className="mt-5 text-display-sm">Kdo k vám přijede</h2>
            <p className="mt-6 leading-relaxed text-slate">
              Malá firma znamená, že víte, kdo vám stojí v obýváku. Zakázku
              vede od prohlídky po předání stejný člověk.
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Majitel — jméno, role, kolik let v oboru, co má na starosti.',
              'Revizní technik — jméno, číslo osvědčení a jeho rozsah.',
              'Další člen týmu — případně vynechat, pokud je firma dvoučlenná.',
            ].map((brief, i) => (
              <Reveal as="li" key={i} index={i}>
                <PlaceholderImage
                  ratio="aspect-[4/5]"
                  brief={`Portrét: ${brief}`}
                />
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10 max-w-2xl">
            <PlaceholderNote>
              [PLACEHOLDER — chybí podklady] Tahle sekce je pro důvěru
              nejdůležitější na celém webu a zatím na ni nemáme ani jednu
              fotku ani jméno. Bez nich ji před spuštěním raději odstraňte,
              než abyste ji plnili fotkami ze stocku.
            </PlaceholderNote>
          </Reveal>
        </Container>
      </section>

      <Testimonials />

      <CTASection
        eyebrow="Spolupráce"
        title="Stavíte, rekonstruujete nebo potřebujete revizi?"
        text="Zavolejte a řekněte, o co jde. Domluvíme prohlídku a dáme vám termín, se kterým se dá počítat."
      />
    </>
  );
}
