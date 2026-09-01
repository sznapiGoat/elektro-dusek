import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { PanelLabel } from '@/components/primitives';
import type { Service } from '@/content/services';

/**
 * Homepage grid card. The whole card is one link (no nested interactive
 * elements), and the hover state is the light line sliding across the
 * bottom edge — the same device used for the nav's active state.
 */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/${service.slug}`}
      className="group relative flex min-h-[15rem] flex-col justify-between overflow-hidden border border-hairline bg-surface p-7 transition-colors duration-300 hover:border-ink/20 sm:p-8"
    >
      <div>
        <PanelLabel className="text-slate">
          {String(index + 1).padStart(2, '0')}
        </PanelLabel>
        <h3 className="mt-5 font-display text-2xl leading-tight">
          {service.cardTitle}
        </h3>
        <p className="mt-3 max-w-[34ch] text-[0.95rem] leading-relaxed text-slate">
          {service.cardSummary}
        </p>
      </div>

      <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brick">
        Více o službě
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>

      <span
        aria-hidden="true"
        className="light-line absolute inset-x-0 bottom-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
    </Link>
  );
}
