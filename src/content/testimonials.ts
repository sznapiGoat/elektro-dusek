/**
 * PLACEHOLDER REFERENCES.
 *
 * These are not real reviews and must never be presented as such. Inventing
 * testimonials would be deceptive to visitors and is exactly the kind of
 * thing that gets a local business penalised — so the copy below is written
 * as instructions to the client, not as fake praise.
 *
 * When real references arrive:
 *   1. Replace the entries below with the actual wording, first name,
 *      town and job type. Get the client's permission to publish each one.
 *   2. Flip TESTIMONIALS_ARE_PLACEHOLDER to false.
 *   3. Only then consider adding Review / AggregateRating JSON-LD — see the
 *      note in src/lib/seo.ts. Review markup on invented reviews is a
 *      structured-data violation.
 */

export type Testimonial = {
  quote: string;
  author: string;
  place: string;
  job: string;
};

export const TESTIMONIALS_ARE_PLACEHOLDER = true;

export const testimonials: Testimonial[] = [
  {
    quote:
      'Sem patří reálná reference od zákazníka — ideálně 2–3 věty vlastními slovy o tom, co se dělalo a jak spolupráce probíhala. Nejlépe funguje konkrétnost: termín, komunikace, úklid po sobě.',
    author: 'Jméno a příjmení',
    place: 'Obec',
    job: 'Typ zakázky',
  },
  {
    quote:
      'Druhá reference. Vyplatí se mít reference k různým službám — jednu k elektroinstalaci novostavby, druhou k revizi, třetí k rekonstrukci, ať si v tom každý návštěvník najde svůj případ.',
    author: 'Jméno a příjmení',
    place: 'Obec',
    job: 'Typ zakázky',
  },
  {
    quote:
      'Třetí reference. Stačí souhlas zákazníka s uvedením křestního jména a obce; celé jméno není nutné a spousta lidí ho nechce. Bez souhlasu referenci nezveřejňujeme.',
    author: 'Jméno a příjmení',
    place: 'Obec',
    job: 'Typ zakázky',
  },
];
