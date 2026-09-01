'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';

import { Container } from '@/components/primitives';
import { Button } from '@/components/ui/button';
import { primaryNav, site } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  /* Close the mobile sheet whenever the route changes */
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Lock background scroll while the mobile sheet is open */
  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-cream/85 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="group flex shrink-0 items-baseline gap-2">
            <span className="font-display text-xl font-semibold tracking-tight lg:text-2xl">
              Elektro
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-brick lg:text-2xl">
              Dušek
            </span>
            <span className="sr-only">— domů</span>
          </Link>

          <nav aria-label="Hlavní navigace" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative block px-3 py-2 text-sm transition-colors',
                        active ? 'text-ink' : 'text-slate hover:text-ink',
                      )}
                    >
                      {item.label}
                      {/* Active state is the light line, same device as the dividers */}
                      {active && (
                        <span
                          aria-hidden="true"
                          /* w-auto so the inset pair sets the width, not the
                             w-full baked into .light-line */
                          className="light-line absolute inset-x-3 bottom-0.5 w-auto"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Phone CTA stays visible at every breakpoint — it is the primary conversion */}
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <a href={`tel:${site.phoneHref}`}>
                <Phone aria-hidden="true" />
                {site.phone}
              </a>
            </Button>
            <Button
              asChild
              size="sm"
              aria-label={`Zavolat na ${site.phone}`}
              className="sm:hidden"
            >
              <a href={`tel:${site.phoneHref}`}>
                <Phone aria-hidden="true" />
                Zavolat
              </a>
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="-mr-2 inline-flex size-10 items-center justify-center rounded-sm text-ink xl:hidden"
            >
              <span className="sr-only">
                {open ? 'Zavřít menu' : 'Otevřít menu'}
              </span>
              {open ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-hairline bg-cream xl:hidden"
        >
          <Container>
            <nav aria-label="Mobilní navigace" className="py-2">
              <ul>
                {primaryNav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href} className="border-b border-hairline last:border-0">
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between py-3.5 text-lg',
                          active ? 'text-brick' : 'text-ink',
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
