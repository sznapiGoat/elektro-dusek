import Link from 'next/link';

import { Container, PanelLabel } from '@/components/primitives';
import { Button } from '@/components/ui/button';
import { services } from '@/content/services';

export default function NotFound() {
  return (
    <section className="py-24 lg:py-36">
      <Container>
        <div className="max-w-2xl">
          <PanelLabel className="text-brick">Chyba 404</PanelLabel>
          <h1 className="mt-5 text-display">Tahle stránka tu není</h1>
          <hr aria-hidden="true" className="light-line mt-8 max-w-sm" />
          <p className="mt-8 text-lg leading-relaxed text-slate">
            Odkaz je nejspíš starý nebo v něm chybí písmeno. Zkuste některou ze
            služeb níž, nebo rovnou zavolejte.
          </p>

          <ul className="mt-10 flex flex-wrap gap-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/${service.slug}`}>{service.cardTitle}</Link>
                </Button>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button asChild size="lg">
              <Link href="/">Zpět na úvod</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
