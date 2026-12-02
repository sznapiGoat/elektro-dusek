import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { Service } from '@/content/services';

/**
 * One row of the homepage service list. The whole row is one link (no nested
 * interactive elements); hover turns the title red and nudges the arrow.
 *
 * The price column shows only what the client's ceník states; services
 * without a published rate leave it empty instead of guessing.
 */
export function ServiceRow({ service }: { service: Service }) {
  return (
    <Link
      href={`/${service.slug}`}
      className="group grid gap-2 border-t border-hairline py-7 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_8rem_auto] sm:items-baseline sm:gap-8 lg:py-8"
    >
      <h3 className="text-2xl leading-tight transition-colors duration-150 group-hover:text-brick group-active:text-brick">
        {service.cardTitle}
      </h3>
      <p className="max-w-[46ch] leading-relaxed text-slate">{service.cardSummary}</p>
      <p className="font-mono text-sm tabular-nums text-ink empty:hidden sm:text-right sm:empty:block">
        {service.price}
      </p>
      <ArrowRight
        aria-hidden="true"
        className="hidden size-5 text-brick transition-transform duration-150 group-hover:translate-x-1 sm:block"
      />
    </Link>
  );
}
