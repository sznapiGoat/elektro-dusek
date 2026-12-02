import { Container } from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import { home } from '@/lib/site';

/**
 * Who you are dealing with. Plain statements the client can stand behind —
 * no invented awards, counts or years. Plain text under a heavy rule,
 * not cards, so it reads like a person talking.
 *
 * The service area is covered by the map further down, so it isn't
 * repeated here.
 */
export function TrustStrip() {
  const { title, points } = home.about;

  return (
    <section className="border-t border-hairline py-16 lg:py-28">
      <Container>
        <Reveal>
          <h2 className="max-w-[18ch] text-display-sm">{title}</h2>

          {/* Stacked under the heading, two columns: the services section
              above already uses the heading-beside-list layout */}
          <dl className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16 lg:mt-14">
            {points.map((point) => (
              <div key={point.title} className="border-t-2 border-ink pt-6">
                <dt className="font-display text-xl font-semibold leading-snug">
                  {point.title}
                </dt>
                <dd className="mt-3 max-w-[46ch] leading-relaxed text-slate">
                  {point.text}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
