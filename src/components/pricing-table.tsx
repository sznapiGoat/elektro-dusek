import { PanelLabel } from '@/components/primitives';
import type { PriceGroup } from '@/content/pricing';
import { cn } from '@/lib/utils';

/**
 * Price list for one service group.
 *
 * `isPlaceholder` swaps the price column into a visibly unfinished state:
 * masked figures, dashed borders and a screen-reader announcement. The point
 * is that nobody can mistake a demo rate for a real one.
 */
export function PricingTable({
  group,
  isPlaceholder = false,
}: {
  group: PriceGroup;
  isPlaceholder?: boolean;
}) {
  return (
    <section aria-labelledby={`price-${group.id}`} className="scroll-mt-28" id={group.id}>
      <h2 id={`price-${group.id}`} className="text-display-sm">
        {group.title}
      </h2>
      <p className="mt-4 max-w-prose leading-relaxed text-slate">{group.intro}</p>

      {/* Wide tables scroll inside their own container, never the page body */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <caption className="sr-only">
            {group.title} — orientační ceník
            {isPlaceholder
              ? '. Pozor: uvedené částky jsou zástupné, nejde o platné ceny.'
              : ''}
          </caption>
          <thead>
            <tr className="border-b border-ink/20">
              <th scope="col" className="py-3 pr-4 font-mono text-label uppercase text-slate">
                Práce
              </th>
              <th scope="col" className="w-24 py-3 pr-4 font-mono text-label uppercase text-slate">
                Jednotka
              </th>
              <th scope="col" className="w-40 py-3 text-right font-mono text-label uppercase text-slate">
                Cena
              </th>
            </tr>
          </thead>
          <tbody>
            {group.rows.map((row) => (
              <tr key={row.label} className="border-b border-hairline">
                <th scope="row" className="py-4 pr-4 font-normal">
                  <span className="block">{row.label}</span>
                  {row.note && (
                    <span className="mt-0.5 block text-sm text-slate">{row.note}</span>
                  )}
                </th>
                <td className="py-4 pr-4 align-top text-sm text-slate">{row.unit}</td>
                <td
                  className={cn(
                    'py-4 text-right align-top tabular-nums',
                    /* Dashed underline marks the figure as provisional —
                       a lighter tint would fail contrast at this size */
                    isPlaceholder
                      ? 'font-mono text-brick underline decoration-brick/40 decoration-dashed underline-offset-4'
                      : 'font-medium text-ink',
                  )}
                >
                  {row.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
