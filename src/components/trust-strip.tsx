import { Container, PanelLabel } from '@/components/primitives';
import { Reveal } from '@/components/reveal';

/**
 * Why-us strip. Three claims, each one grounded in something the client can
 * actually demonstrate — no invented awards, counts or years.
 */
const pillars = [
  {
    label: 'Rodinná firma',
    title: 'Přijede ten, s kým jste mluvili',
    text: 'Nejsme dispečink. Zakázku vede stejný člověk od prohlídky po předání a po telefonu vám ho vezme někdo, kdo o vaší stavbě ví.',
  },
  {
    label: 'Řemeslo',
    title: 'Dlouholetá tradice v oboru',
    text: 'Elektrikařinu v rodině děláme dlouho a naučili jsme se, že poctivě odvedený rozvaděč se vrátí za deset let, až se v něm bude někdo hrabat.',
  },
  {
    label: 'Dosah',
    title: 'Znojmo a padesát kilometrů kolem',
    text: 'Jsme místní. Neúčtujeme si cestu přes půl republiky a když je potřeba přijet ještě jednou, přijedeme.',
  },
];

export function TrustStrip() {
  return (
    <section className="border-t border-hairline py-20 lg:py-28">
      <Container>
        <Reveal>
          <PanelLabel>Proč my</PanelLabel>
          <h2 className="mt-5 max-w-2xl text-display-sm">
            Malá firma, ve které víte, kdo vám sahá na elektriku
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.label} index={i} className="bg-cream p-8 lg:p-10">
              <PanelLabel className="text-brick">{pillar.label}</PanelLabel>
              <h3 className="mt-5 font-display text-xl leading-snug">
                {pillar.title}
              </h3>
              <p className="mt-4 leading-relaxed text-slate">{pillar.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
