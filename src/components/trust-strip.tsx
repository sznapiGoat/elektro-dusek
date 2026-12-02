import { Container } from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import { home } from '@/lib/site';

/**
 * Who you are dealing with. Plain statements the client can stand behind —
 * no invented awards, counts or years. Set as a list beside the heading
 * rather than as cards, so it reads like a person talking.
 *
 * The service area is covered by the map further down, so it isn't
 * repeated here.
 */
export function TrustStrip() {
  const { title, points } = home.about;

  return (
    <section className="border-t border-hairline py-16 lg:py-28">
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 className="max-w-[18ch] text-display-sm lg:col-span-5">{title}</h2>

          <dl className="lg:col-span-7">
            {points.map((point) => (
              <div
                key={point.title}
                className="border-t border-hairline py-7 first:border-t-0 first:pt-0 lg:first:pt-1"
              >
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
