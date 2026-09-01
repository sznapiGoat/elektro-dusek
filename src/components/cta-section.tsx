import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';

import { Container, PanelLabel } from '@/components/primitives';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';

type CTASectionProps = {
  eyebrow?: string;
  title?: string;
  text?: string;
};

export function CTASection({
  eyebrow = 'Poptávka',
  title = 'Řekněte nám, co potřebujete',
  text = 'Zavolejte nebo napište. Ozveme se zpátky s termínem a s tím, co k nacenění potřebujeme vědět.',
}: CTASectionProps) {
  return (
    <section className="bg-ink text-cream">
      <Container>
        <div className="grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
          <div className="lg:col-span-7">
            <PanelLabel className="text-ember">{eyebrow}</PanelLabel>
            <h2 className="mt-5 text-display-sm text-cream">{title}</h2>
            <p className="mt-6 max-w-prose leading-relaxed text-cream/85">{text}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button asChild size="lg">
              <a href={`tel:${site.phoneHref}`}>
                <Phone aria-hidden="true" />
                {site.phone}
              </a>
            </Button>
            <Button asChild size="lg" variant="quiet">
              <Link href="/kontakt">
                <Mail aria-hidden="true" />
                Napsat e-mail
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
