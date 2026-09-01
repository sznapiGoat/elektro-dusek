/**
 * PLACEHOLDER PRICING.
 *
 * Every `price` value below is invented structure, not a real client rate.
 * Nothing here may go to production until the client supplies real numbers.
 * The shape (group → row → unit → price) is what matters; swap the values.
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

export const PRICING_IS_PLACEHOLDER = true;

export const priceGroups: PriceGroup[] = [
  {
    id: 'elektroinstalace',
    title: 'Elektroinstalace',
    intro:
      'Montážní práce bez materiálu. U větších zakázek počítáme cenu za celek, ne za kus.',
    rows: [
      { label: 'Hodinová sazba elektrikáře', unit: 'hod', price: '000 Kč' },
      { label: 'Zásuvka nebo vypínač', note: 'včetně krabice a zapojení', unit: 'ks', price: '000 Kč' },
      { label: 'Nový světelný okruh', unit: 'ks', price: '000 Kč' },
      { label: 'Drážkování do zdiva', unit: 'bm', price: '000 Kč' },
      { label: 'Osazení a zapojení rozvaděče', note: 'podle počtu okruhů', unit: 'od', price: '0 000 Kč' },
      { label: 'Montáž LED profilu do podhledu', unit: 'bm', price: '000 Kč' },
    ],
  },
  {
    id: 'revize',
    title: 'Revize elektroinstalace',
    intro:
      'Cena zahrnuje prohlídku, měření a vystavení revizní zprávy v tištěné i elektronické podobě.',
    rows: [
      { label: 'Výchozí revize — byt', unit: 'od', price: '0 000 Kč' },
      { label: 'Výchozí revize — rodinný dům', unit: 'od', price: '0 000 Kč' },
      { label: 'Pravidelná revize — rodinný dům', unit: 'od', price: '0 000 Kč' },
      { label: 'Revize rozvaděče', unit: 'ks', price: '000 Kč' },
      { label: 'Revize hromosvodu', note: 'podle počtu svodů', unit: 'od', price: '0 000 Kč' },
    ],
  },
  {
    id: 'spotrebice',
    title: 'Revize spotřebičů a nářadí',
    intro:
      'Cena za kus klesá s objemem. U provozoven nad padesát spotřebičů nacenujeme individuálně.',
    rows: [
      { label: 'Spotřebič třídy I nebo II', unit: 'ks', price: '00 Kč' },
      { label: 'Prodlužovací přívod', unit: 'ks', price: '00 Kč' },
      { label: 'Ruční nářadí', unit: 'ks', price: '00 Kč' },
      { label: 'Vystavení protokolu a evidence', unit: 'zakázka', price: '000 Kč' },
    ],
  },
  {
    id: 'poradenstvi',
    title: 'Poradenství',
    intro:
      'Konzultaci odečítáme z ceny zakázky, pokud u nás následně objednáte realizaci.',
    rows: [
      { label: 'Konzultace na stavbě', note: 'do 2 hodin', unit: 'schůzka', price: '000 Kč' },
      { label: 'Konzultace nad projektem', unit: 'hod', price: '000 Kč' },
      { label: 'Doprava do 50 km od Znojma', unit: '—', price: 'zdarma' },
    ],
  },
];
