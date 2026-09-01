import * as React from 'react';

import { cn } from '@/lib/utils';

/** Page shell. One max-width and one gutter rule for the whole site. */
export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12', className)}
      {...props}
    />
  );
}

/**
 * The signature light line. Renders as a decorative <hr>, so it stays out of
 * the accessibility tree while still being a real separator in the markup.
 */
export function LightLine({ className }: { className?: string }) {
  return <hr aria-hidden="true" className={cn('light-line', className)} />;
}

/**
 * Small mono label, set like the printed strips on a distribution board.
 * Renders as a <p> by default so it never competes with the heading outline.
 */
export function PanelLabel({
  className,
  as: Tag = 'p',
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  as?: 'p' | 'span' | 'div' | 'h2' | 'h3';
}) {
  return (
    <Tag
      className={cn(
        'panel-label',
        /* Reset the display face when the label doubles as a real heading */
        (Tag === 'h2' || Tag === 'h3') && 'font-mono font-normal',
        className,
      )}
      {...props}
    />
  );
}

/**
 * Flags content that is not yet confirmed by the client. Deliberately loud —
 * it must be impossible to ship one of these to production by accident.
 */
export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex gap-3 rounded-sm border border-dashed border-brick/45 bg-brick-tint/60 px-4 py-3 font-mono text-xs leading-relaxed text-brick-dark">
      <span aria-hidden="true" className="select-none">
        ⚑
      </span>
      <span>{children}</span>
    </p>
  );
}
