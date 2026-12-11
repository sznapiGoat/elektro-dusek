import Link from 'next/link';
import { Phone } from 'lucide-react';

import { Container, PanelLabel } from '@/components/primitives';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';

type CTASectionProps = {
  eyebrow?: string;
  title?: string;
  text?: string;
};

/**
 * Closing band. The phone leads; the enquiry form is the quieter second
 * button and the e-mail sits under them as plain contact info. The label above the
 * heading is opt-in; the homepage leaves it off.
 */
export function CTASection({
  eyebrow,
  title = 'Řekněte nám, co potřebujete',
  text = 'Zavolejte nebo napište. Ozveme se zpátky s termínem a s tím, co k nacenění potřebujeme vědět.',
}: CTASectionProps) {
  return (
    <section className="bg-ink text-paper">
      <Container>
        <div className="grid gap-10 py-16 lg:grid-cols-12 lg:items-end lg:py-28">
          <div className="lg:col-span-7">
            {eyebrow && (
              <PanelLabel className="mb-5 text-paper/75">{eyebrow}</PanelLabel>
            )}
            <h2 className="max-w-[18ch] text-display-sm text-paper">{title}</h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-paper/85">{text}</p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button asChild size="xl" className="w-full sm:w-auto">
                <a id="cta-call" href={`tel:${site.phoneHref}`}>
                  <Phone aria-hidden="true" />
                  {site.phone}
                </a>
              </Button>
              <Button asChild size="lg" variant="quiet" className="w-full sm:h-14 sm:w-auto">
                <Link href="/kontakt">Poslat poptávku</Link>
              </Button>
            </div>
            <p className="text-paper/75">
              nebo napište na{' '}
              <a
                href={`mailto:${site.email}`}
                className="break-all text-paper underline decoration-paper/40 underline-offset-4 transition-colors duration-150 hover:decoration-paper"
              >
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
