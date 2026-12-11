'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';

import { Logo } from '@/components/logo';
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
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="flex shrink-0 items-center">
            <Logo className="h-9 lg:h-11" />
            <span className="sr-only">Elektro Dušek, domů</span>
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
                        'group relative block px-3 py-2 text-sm transition-colors duration-150',
                        active ? 'text-ink' : 'text-slate hover:text-ink',
                      )}
                    >
                      {item.label}
                      {/* The active marker doubles as the hover line */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-3 bottom-0.5 h-0.5 origin-left bg-brick transition-transform duration-150 ease-out',
                          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* From xl the nav itself carries Kontakt, and there is no room left */}
            <Button asChild variant="outline" className="hidden lg:inline-flex xl:hidden">
              <Link href="/kontakt">Poptávka</Link>
            </Button>
            {/* Below md the number lives in the bottom call bar instead */}
            <Button asChild className="hidden tabular-nums md:inline-flex">
              <a href={`tel:${site.phoneHref}`}>
                <Phone aria-hidden="true" />
                {site.phone}
              </a>
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="-mr-2 inline-flex size-11 items-center justify-center text-ink xl:hidden"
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
          className="border-t border-hairline bg-paper duration-150 ease-out animate-in fade-in slide-in-from-top-1 xl:hidden"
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
              <Button asChild size="lg" variant="outline" className="mb-4 mt-2 w-full">
                <Link href="/kontakt">Poslat poptávku</Link>
              </Button>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
