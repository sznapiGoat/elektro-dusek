import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export type Crumb = { name: string; path: string };

/**
 * Visible breadcrumb trail. The matching BreadcrumbList JSON-LD is emitted
 * separately by each page so the markup and the schema can never drift apart
 * — both read the same `trail` array.
 */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Drobečková navigace">
      <ol className="flex flex-wrap items-center gap-1.5 font-mono text-label uppercase text-slate">
        {trail.map((crumb, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-slate">
                  {crumb.name}
                </span>
              ) : (
                <>
                  <Link href={crumb.path} className="transition-colors hover:text-brick">
                    {crumb.name}
                  </Link>
                  <ChevronRight aria-hidden="true" className="size-3 text-slate/40" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
