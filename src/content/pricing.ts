/**
 * Client price list, taken from the client's own ceník (December 2026).
 * Only items with a stated price are listed — revize spotřebičů and
 * poradenství have no published rate yet, so they are left out rather than
 * guessed. Montáž elektroinstalace is priced per job after a site visit.
 */

export type PriceRow = {
  label: string;
  note?: string;
  unit: string;
  price: string;
};

export type PriceGroup = {
  id: string;
  title: string;
  intro: string;
  rows: PriceRow[];
};

export const PRICING_IS_PLACEHOLDER = false;

/** Per-kilometre transport rate, also quoted next to the service-area map. */
export const transportRate = '10,5 Kč';

export const priceGroups: PriceGroup[] = [
  {
    id: 'prace',
    title: 'Práce',
    intro:
      'Montáž elektroinstalace naceňujeme podle náročnosti a rozsahu. Cena revize záleží na velikosti objektu.',
    rows: [
      { label: 'Revize elektroinstalace', note: 'podle rozsahu', unit: 'od', price: '1 150 Kč' },
      { label: 'Měření a zkoušení elektrických zařízení', unit: '—', price: '1 150 Kč' },
      { label: 'Výměna elektroinstalačních prvků', unit: 'hod', price: '500 Kč' },
      { label: 'Montáž elektroinstalace', unit: '—', price: 'podle rozsahu' },
    ],
  },
  {
    id: 'doprava',
    title: 'Doprava',
    intro: 'Musíme se k vám dostat a přivézt všechno, co je k zakázce potřeba.',
    rows: [{ label: 'Doprava', unit: 'km', price: transportRate }],
  },
];
