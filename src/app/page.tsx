import type { Metadata } from 'next';
import Image from 'next/image';

import { CTASection } from '@/components/cta-section';
import { Hero } from '@/components/hero';
import { JsonLd } from '@/components/json-ld';
import { Container } from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import { ServiceAreaMap } from '@/components/service-area-map';
import { ServiceRow } from '@/components/service-row';
import { Testimonials } from '@/components/testimonials';
import { TrustStrip } from '@/components/trust-strip';
import { services } from '@/content/services';
import { TESTIMONIALS_ARE_PLACEHOLDER } from '@/content/testimonials';
import { images } from '@/lib/images';
import { breadcrumbSchema, localBusinessSchema, pageMetadata } from '@/lib/seo';
import { home } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Elektrikář Znojmo: elektroinstalace a revize | Elektro Dušek',
  description:
    'Rodinná elektro firma ze Znojma. Elektroinstalace, revize elektro a revize spotřebičů pro Znojmo a okolí do 50 km. Zavolejte +420 721 172 057.',
  path: '/',
});

const galleryColumns = ['md:col-span-4', 'md:col-span-5', 'md:col-span-3'];
const gallerySizes = [
  '(min-width: 1280px) 380px, (min-width: 768px) 33vw, 100vw',
  '(min-width: 1280px) 480px, (min-width: 768px) 42vw, 100vw',
  '(min-width: 1280px) 290px, (min-width: 768px) 25vw, 100vw',
];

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
      <section className="py-16 lg:py-28">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h2 className="max-w-[18ch] text-display-sm">{home.services.title}</h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-slate">
              {home.services.lead}
            </p>
          </Reveal>

          <Reveal as="div" index={1} className="lg:col-span-8">
            <ul className="border-b border-hairline">
              {services.map((service) => (
                <li key={service.slug}>
                  <ServiceRow service={service} />
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------ Our work */}
      <section className="border-t border-hairline py-16 lg:py-28">
        <Container>
          <Reveal>
            <h2 className="max-w-[18ch] text-display-sm">{home.work.title}</h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-slate">
              {home.work.lead}
            </p>
          </Reveal>

          {/*
            One row at a common height, widths following each photo: the
            finished board (portrait), the bathroom ceiling, the wardrobe.
            The site's one MaskReveal: the row uncovers top to bottom.
          */}
          <Reveal className="reveal-mask mt-10 grid gap-6 md:grid-cols-12 lg:mt-14 lg:gap-8">
            {home.work.shots.map((shot, i) => (
              <figure key={shot.image} className={galleryColumns[i]}>
                <div
                  className={`relative md:aspect-auto md:h-[26rem] lg:h-[32rem] ${
                    i === 0 ? 'aspect-[4/5]' : 'aspect-[3/2]'
                  }`}
                >
                  <Image
                    src={images[shot.image]}
                    alt={shot.alt}
                    fill
                    sizes={gallerySizes[i]}
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-slate">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </Container>
      </section>

      <TrustStrip />

      {/* Placeholder references stay off the page until real ones arrive */}
      {!TESTIMONIALS_ARE_PLACEHOLDER && <Testimonials />}

      <ServiceAreaMap />

      <CTASection />
    </>
  );
}
