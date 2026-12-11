'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger index — nudges the delay for items in a grid or list. */
  index?: number;
  as?: 'div' | 'section' | 'li' | 'article';
};

/**
 * Scroll-triggered entrance used across the site: 8px up, fade in, once.
 *
 * Deliberately not Framer Motion. A page carries 20+ of these, and mounting
 * that many motion components cost ~480ms of total blocking time on a
 * throttled mobile CPU — a bad trade for a fade. This is one shared
 * IntersectionObserver per element plus a CSS transition, which measures at
 * effectively zero.
 *
 * Reduced motion and no-JS are handled in globals.css, so the content is
 * always readable even if this never runs.
 */
export function Reveal({ children, className, index = 0, as: Tag = 'div' }: RevealProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    /* Already in view on load (or no observer support) — show immediately */
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: '-64px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-visible={visible ? 'true' : undefined}
      style={{ '--reveal-delay': `${Math.min(index * 80, 320)}ms` } as React.CSSProperties}
      className={cn('reveal', className)}
    >
      {children}
    </Tag>
  );
}
