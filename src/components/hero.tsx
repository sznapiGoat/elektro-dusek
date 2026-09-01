import Image from 'next/image';
import Link from 'next/link';
import { Phone } from 'lucide-react';

import { Container, PanelLabel } from '@/components/primitives';
import { DrawnLightLine } from '@/components/reveal';
import { Button } from '@/components/ui/button';
import { images } from '@/lib/images';
import { site } from '@/lib/site';

/**
 * The hero's thesis is the distribution board.
 *
 * Most electrician sites open with a van or a smiling tradesman. The most
 * characteristic thing in this client's world is the inside of a panel they
 * built: every breaker labelled, every module in line. That photo is the
 * proof of craft, so it leads.
 */
export function Hero() {
  return (
    <section className="border-b border-hairline">
      <Container>
        <div className="grid gap-12 pb-16 pt-12 lg:grid-cols-12 lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-6 lg:pt-6">
            <PanelLabel className="text-brick">
              Znojmo · Rodinná firma
            </PanelLabel>

            {/* Carries the primary local keyword without reading like a keyword */}
            <h1 className="mt-6 text-display-lg">
              Elektrikář ze Znojma,
              <br />
              kterého nebudete
              <br />
              <span className="text-brick">řešit dvakrát.</span>
            </h1>

            <DrawnLightLine className="mt-10 max-w-sm" />

            <p className="mt-10 max-w-prose text-lg leading-relaxed text-slate">
              Elektroinstalace, revize elektro a revize spotřebičů ve Znojmě a
              okolí do {site.serviceRadiusKm} km. Děláme kompletní rozvody,
              rozvaděče a světlo — a necháváme po sobě dokumentaci, ve které se
              vyznáte.
            </p>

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

            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-px border border-hairline bg-hairline">
              {[
                { term: 'Působíme', desc: 'Znojmo + 50 km' },
                { term: 'Firma', desc: 'Rodinná, bez subdodávek' },
                { term: 'Revize', desc: 'Zpráva srozumitelně' },
              ].map((item) => (
                <div key={item.term} className="bg-cream px-4 py-5">
                  <dt className="panel-label">{item.term}</dt>
                  <dd className="mt-2 text-sm leading-snug text-ink">
                    {item.desc}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative">
              <Image
                src={images.panel}
                alt="Domovní rozvaděč zapojený firmou Elektro Dušek — popsané jističe, proudové chrániče a moduly sběrnicového systému Loxone"
                priority
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, 100vw"
                placeholder="blur"
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="mt-4 max-w-sm font-mono text-label uppercase leading-relaxed text-slate">
                Rozvaděč rodinného domu · každý okruh popsaný
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
