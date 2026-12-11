import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Phone } from 'lucide-react';

import { Breadcrumbs, type Crumb } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';
import { JsonLd } from '@/components/json-ld';
import { Container, PanelLabel, PlaceholderNote } from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import { ServiceRow } from '@/components/service-row';
import { Button } from '@/components/ui/button';
import type { Service } from '@/content/services';
import { services } from '@/content/services';
import { images } from '@/lib/images';
import { breadcrumbSchema, serviceSchema } from '@/lib/seo';
import { site } from '@/lib/site';

/**
 * Shared layout for all four service routes. Deliberately lean — one hero,
 * one prose column with the process beside it, the other services and a CTA.
 * The hero links to /kontakt, the process box to /cenik.
 */
export function ServicePageTemplate({
  service,
  note,
}: {
  service: Service;
  /* Optional client-confirmation flag rendered under the intro */
  note?: string;
}) {
  const trail: Crumb[] = [
    { name: 'Domů', path: '/' },
    { name: service.navLabel, path: `/${service.slug}` },
  ];

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        schema={[
          serviceSchema({
            name: service.h1,
            description: service.metaDescription,
            path: `/${service.slug}`,
          }),
          breadcrumbSchema(trail),
        ]}
      />

      {/* ---------------------------------------------------------- Hero */}
      <section className="pt-8 lg:pt-12">
        <Container>
          <Breadcrumbs trail={trail} />

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h1 className="text-display">{service.h1}</h1>
              <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-slate">
                {service.intro}
              </p>

              {note && (
                <div className="mt-8 max-w-prose">
                  <PlaceholderNote>{note}</PlaceholderNote>
                </div>
              )}

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <a href={`tel:${site.phoneHref}`}>
                    <Phone aria-hidden="true" />
                    {site.phone}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/kontakt">Nezávazná poptávka</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Image
                src={images[service.image.src]}
                alt={service.image.alt}
                sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
                placeholder="blur"
                className="h-full max-h-[32rem] w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ Body copy */}
      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              {/* Revealed as one block: text being read doesn't move */}
              <Reveal className="space-y-6">
                {service.body.map((paragraph, i) => (
                  <p key={i} className="max-w-prose text-lg leading-relaxed text-ink/85">
                    {paragraph}
                  </p>
                ))}
              </Reveal>

              <Reveal className="mt-14">
                <h2 className="text-display-sm">Co od nás dostanete</h2>
                <ul className="mt-8 space-y-6">
                  {service.highlights.map((h) => (
                    <li key={h.title} className="flex gap-4">
                      <Check
                        aria-hidden="true"
                        className="mt-1 size-5 shrink-0 text-brick"
                      />
                      <div>
                        <h3 className="font-display text-lg leading-snug">
                          {h.title}
                        </h3>
                        <p className="mt-1.5 max-w-prose leading-relaxed text-slate">
                          {h.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="border border-hairline bg-surface p-8">
                  <PanelLabel as="h2">Jak to probíhá</PanelLabel>
                  <ol className="mt-6 space-y-6">
                    {service.process.map((step, i) => (
                      <li key={step.title} className="flex gap-4">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-mono text-label text-brick"
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <h3 className="font-medium leading-snug">{step.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-slate">
                            {step.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <Link
                    href="/cenik"
                    className="group mt-8 flex items-center gap-2 border-t border-hairline pt-6 text-sm text-brick"
                  >
                    Orientační ceny najdete v ceníku
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------- Other services */}
      <section className="border-t border-hairline py-16 lg:py-24">
        <Container>
          <h2 className="text-display-sm">Další služby</h2>
          <ul className="mt-8 border-b border-hairline">
            {others.map((other) => (
              <li key={other.slug}>
                <ServiceRow service={other} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection
        title={`Potřebujete ${service.navLabel.toLowerCase()} ve Znojmě?`}
        text="Napište nebo zavolejte. Domluvíme termín prohlídky a řekneme, co k nacenění potřebujeme."
      />
    </>
  );
}
