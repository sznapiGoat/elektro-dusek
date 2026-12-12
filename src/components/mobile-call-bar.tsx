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
 * While a big on-page call button (#hero-call, #cta-call) is on screen the
 * bar steps aside, so there is never a second, identical button right under
 * it. Everywhere else the bar is there.
 */
const CALL_BUTTON_IDS = ['hero-call', 'cta-call'];

export function MobileCallBar() {
  const pathname = usePathname();
  /* Only the homepage has a hero call button, and on load it is always in
     view — start hidden there so the bar doesn't slide away on hydration */
  const [callButtonVisible, setCallButtonVisible] = React.useState(pathname === '/');

  React.useEffect(() => {
    const targets = CALL_BUTTON_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') {
      setCallButtonVisible(false);
      return;
    }

    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setCallButtonVisible(onScreen.size > 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <aside
      aria-label="Rychlý kontakt"
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper pb-[env(safe-area-inset-bottom)] transition-transform duration-150 ease-out md:hidden',
        callButtonVisible && 'translate-y-full',
      )}
    >
      <a
        href={`tel:${site.phoneHref}`}
        tabIndex={callButtonVisible ? -1 : undefined}
        aria-hidden={callButtonVisible || undefined}
        className="flex h-16 items-center justify-center gap-3 bg-brick text-lg font-semibold text-paper active:bg-brick-dark [-webkit-tap-highlight-color:transparent]"
      >
        <Phone aria-hidden="true" className="size-5" />
        Zavolat
        <span className="font-normal tabular-nums text-paper">{site.phone}</span>
      </a>
    </aside>
  );
}
