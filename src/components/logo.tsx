import { cn } from '@/lib/utils';

import {
  logoBolt,
  logoDescriptor,
  logoViewBox,
  logoWordmark,
} from '@/components/logo-paths';

/**
 * The Elektro Dušek wordmark.
 *
 * Refines the company's existing van livery rather than replacing it: the
 * lightning bolt already stood in for the caron on the Š, but the two words
 * were different widths and the bolt collided with the letter. Here both
 * lines are width-matched and the bolt sits clear of the cap height.
 *
 * Outlines, not live text — no webfont, identical rendering everywhere.
 * Decorative by default: the surrounding link or heading supplies the name.
 */
export function Logo({
  className,
  inverse = false,
  title,
}: {
  className?: string;
  /** For the dark footer: paper lettering, the bolt stays red. */
  inverse?: boolean;
  /** Set only when the logo is not accompanied by its own text. */
  title?: string;
}) {
  return (
    <svg
      viewBox={logoViewBox}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn('h-auto w-auto', className)}
    >
      {title && <title>{title}</title>}
      <path d={logoWordmark} fill={inverse ? '#F4F4F2' : '#BE3A22'} />
      <path d={logoBolt} fill="#BE3A22" />
      <path d={logoDescriptor} fill={inverse ? '#F4F4F2' : '#16191D'} />
    </svg>
  );
}
