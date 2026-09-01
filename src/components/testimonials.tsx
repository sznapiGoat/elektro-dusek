import { Container, PanelLabel, PlaceholderNote } from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import {
  TESTIMONIALS_ARE_PLACEHOLDER,
  testimonials,
} from '@/content/testimonials';
import { cn } from '@/lib/utils';

/**
 * References. Deliberately quiet typographically — for a trade business the
 * credibility comes from the words and the town name, not from stars or
 * avatars.
 *
 * No Review JSON-LD is emitted while the entries are placeholders; marking up
 * invented reviews would be a structured-data violation.
 */
export function Testimonials() {
  return (
    <section className="border-t border-hairline py-20 lg:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <PanelLabel>Reference</PanelLabel>
          <h2 className="mt-5 text-display-sm">Co říkají lidé, pro které jsme dělali</h2>
          <p className="mt-6 leading-relaxed text-slate">
            U řemesla rozhoduje doporučení. Většina našich zakázek přijde od
            lidí, kterým nás někdo doporučil — a to je zpětná vazba, která se
            nedá koupit.
          </p>
        </Reveal>

        {TESTIMONIALS_ARE_PLACEHOLDER && (
          <Reveal className="mt-8 max-w-2xl">
            <PlaceholderNote>
              [PLACEHOLDER — reference nejsou skutečné] Texty níže jsou pokyny
              pro klienta, ne recenze. Je potřeba získat 3 reálné reference
              včetně souhlasu se zveřejněním a teprve pak sekci pustit ven.
              Strukturovaná data typu Review jsou záměrně vypnutá.
            </PlaceholderNote>
          </Reveal>
        )}

        <ul className="mt-14 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} index={i} className="flex flex-col bg-cream p-8 lg:p-10">
              <blockquote className="flex-1">
                <p
                  className={cn(
                    'text-[1.0625rem] leading-relaxed',
                    TESTIMONIALS_ARE_PLACEHOLDER
                      ? 'text-brick-dark/90'
                      : 'text-ink/85',
                  )}
                >
                  {TESTIMONIALS_ARE_PLACEHOLDER ? t.quote : `„${t.quote}“`}
                </p>
              </blockquote>

              <footer className="mt-8">
                <hr aria-hidden="true" className="light-line mb-5" />
                <p className="font-display text-lg leading-snug">{t.author}</p>
                <p className="mt-1 font-mono text-label uppercase text-slate">
                  {t.place} · {t.job}
                </p>
              </footer>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
