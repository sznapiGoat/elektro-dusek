import Image from 'next/image';
import Link from 'next/link';
import { Phone } from 'lucide-react';

import { Container } from '@/components/primitives';
import { Button } from '@/components/ui/button';
import { images } from '@/lib/images';
import { hero, site } from '@/lib/site';

/**
 * One of the client's own photos across the full width, a scrim for the
 * text, the trade + town in the H1 and the phone number, with the enquiry
 * form as the quieter second option. Nothing else — the visitor came to find
 * out whether we work near them and to call.
 *
 * The call button carries id="hero-call" so the mobile call bar can stay
 * out of the way while this one is on screen.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-8rem)] items-end overflow-hidden bg-ink md:min-h-[min(calc(100svh-5rem),52rem)]">
      <Image
        src={images[hero.image]}
        alt={hero.alt}
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        className="-z-20 object-cover object-[62%_50%] md:object-[60%_65%]"
      />
      {/* Scrim: from the bottom on phones, from the text side on wide screens */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/60 to-ink/20 md:bg-gradient-to-r md:from-ink/85 md:via-ink/50 md:to-ink/0"
      />

      <Container className="pb-12 pt-28 md:pb-20 lg:pb-24">
        <h1 className="hero-in max-w-[18ch] text-display-lg text-paper">
          {hero.title}
        </h1>
        <p
          className="hero-in mt-5 max-w-[46ch] text-lg leading-relaxed text-paper/90"
          style={{ '--hero-delay': '80ms' } as React.CSSProperties}
        >
          {hero.lead}
        </p>
        <div
          className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10"
          style={{ '--hero-delay': '160ms' } as React.CSSProperties}
        >
          <Button asChild size="xl" className="w-full sm:w-auto">
            <a id="hero-call" href={`tel:${site.phoneHref}`}>
              <Phone aria-hidden="true" />
              {site.phone}
            </a>
          </Button>
          {/* For desktop visitors, where tel: often goes nowhere */}
          <Button asChild size="lg" variant="quiet" className="w-full sm:h-14 sm:w-auto">
            <Link href="/kontakt">Poslat poptávku</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
