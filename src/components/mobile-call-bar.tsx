'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';

import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * Phone-only call bar pinned to the bottom edge. Hidden from md up, where the
 * number sits in the header.
 *
 * While the hero's own call button (#hero-call) is on screen the bar steps
 * aside, so there is never a second, identical button right under it. On
 * pages without a hero the bar is simply always there.
 */
export function MobileCallBar() {
  const pathname = usePathname();
  /* Only the homepage has a hero call button, and on load it is always in
     view — start hidden there so the bar doesn't slide away on hydration */
  const [heroCallVisible, setHeroCallVisible] = React.useState(pathname === '/');

  React.useEffect(() => {
    const target = document.getElementById('hero-call');
    if (!target || typeof IntersectionObserver === 'undefined') {
      setHeroCallVisible(false);
      return;
    }

    const observer = new IntersectionObserver(([entry]) =>
      setHeroCallVisible(entry.isIntersecting),
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream pb-[env(safe-area-inset-bottom)] transition-transform duration-150 ease-out md:hidden',
        heroCallVisible && 'translate-y-full',
      )}
    >
      <a
        href={`tel:${site.phoneHref}`}
        tabIndex={heroCallVisible ? -1 : undefined}
        aria-hidden={heroCallVisible || undefined}
        className="flex h-16 items-center justify-center gap-3 bg-brick text-lg font-semibold text-cream active:bg-brick-dark [-webkit-tap-highlight-color:transparent]"
      >
        <Phone aria-hidden="true" className="size-5" />
        Zavolat
        <span className="font-normal tabular-nums text-cream/85">{site.phone}</span>
      </a>
    </div>
  );
}
