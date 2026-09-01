import type { Metadata } from 'next';
import Image from 'next/image';

import { CTASection } from '@/components/cta-section';
import { Hero } from '@/components/hero';
import { JsonLd } from '@/components/json-ld';
import { Container, PanelLabel } from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import { ServiceAreaMap } from '@/components/service-area-map';
import { ServiceCard } from '@/components/service-card';
import { Testimonials } from '@/components/testimonials';
import { TrustStrip } from '@/components/trust-strip';
import { services } from '@/content/services';
import { images } from '@/lib/images';
import { breadcrumbSchema, localBusinessSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Elektrikář Znojmo — elektroinstalace a revize | Elektro Dušek',
  description:
    'Rodinná elektro firma ze Znojma. Elektroinstalace, revize elektro a revize spotřebičů pro Znojmo a okolí do 50 km. Zavolejte +420 721 172 057.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        schema={[
          localBusinessSchema(),
          breadcrumbSchema([{ name: 'Domů', path: '/' }]),
        ]}
      />

      <Hero />

      {/* ------------------------------------------------------- Services */}
      <section className="py-20 lg:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <PanelLabel>Služby</PanelLabel>
            <h2 className="mt-5 text-display-sm">
              Čtyři věci, které umíme pořádně
            </h2>
            <p className="mt-6 leading-relaxed text-slate">
              Neděláme všechno. Držíme se elektroinstalací, revizí a poradenství
              — a v tom se snažíme být lepší než firma, která bere každou práci.
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <Reveal as="li" key={service.slug} index={i}>
                <ServiceCard service={service} index={i} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <TrustStrip />

      {/* ------------------------------------------------------ Our work */}
      <section className="border-t border-hairline py-20 lg:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <PanelLabel>Z realizací</PanelLabel>
            <h2 className="mt-5 text-display-sm">
              Velká část naší práce je světlo
            </h2>
            <p className="mt-6 leading-relaxed text-slate">
              Lineární profily v podhledech, nasvícené niky, podsvícené stropy.
              Vypadá to jednoduše až potom — plánuje se to dřív, než se postaví
              sádrokarton.
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                key: 'coveLight' as const,
                alt: 'Lineární LED profil zapuštěný do stropního podhledu u prosklené stěny obytného prostoru',
                caption: 'Zapuštěný profil ve stropním podhledu',
              },
              {
                key: 'bathroom' as const,
                alt: 'Podsvícený strop nad koupelnou s travertinovým obkladem po dokončené elektroinstalaci',
                caption: 'Podsvícený strop nad koupelnou',
              },
              {
                key: 'hallway' as const,
                alt: 'Vestavěná skříň s LED osvětlením a zapojenými vypínači v chodbě rodinného domu',
                caption: 'Osvětlení vestavěného nábytku',
              },
            ].map((shot, i) => (
              <Reveal as="li" key={shot.key} index={i}>
                <figure>
                  <Image
                    src={images[shot.key]}
                    alt={shot.alt}
                    sizes="(min-width: 1280px) 390px, (min-width: 768px) 31vw, 100vw"
                    placeholder="blur"
                    className="aspect-[3/2] w-full object-cover"
                  />
                  <figcaption className="mt-3 font-mono text-label uppercase text-slate">
                    {shot.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <Testimonials />

      <ServiceAreaMap />

      <CTASection />
    </>
  );
}
