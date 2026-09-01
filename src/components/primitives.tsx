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
 * The light line drawing itself in — used once per page, under the hero.
 * Mirrors how the client's LED profiles switch on. Pure CSS, no JavaScript.
 */
export function DrawnLightLine({ className }: { className?: string }) {
  return (
    <hr
      aria-hidden="true"
      className={cn('light-line origin-left animate-line-draw', className)}
    />
  );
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
 * Stands in for a photo the client hasn't supplied yet. Deliberately looks
 * like a hole in the page rather than a design element — the brief was
 * explicit that no more stock photography goes in.
 */
export function PlaceholderImage({
  ratio = 'aspect-[3/2]',
  brief,
  className,
}: {
  ratio?: string;
  /** What should be shot to fill this slot. */
  brief: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Místo pro fotografii: ${brief}`}
      className={cn(
        'flex flex-col items-center justify-center gap-3 border-2 border-dashed border-brick/40 bg-brick-tint/40 px-6 py-10 text-center',
        ratio,
        className,
      )}
    >
      <span aria-hidden="true" className="font-mono text-2xl text-brick/50">
        ▢
      </span>
      <span className="font-mono text-label uppercase text-brick-dark">
        Chybí fotografie
      </span>
      <span className="max-w-[32ch] text-sm leading-relaxed text-brick-dark/90">
        {brief}
      </span>
    </div>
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
