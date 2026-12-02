/**
 * Single source of truth for NAP (name / address / phone) and navigation.
 * Every value here is real client data — see README for the items still
 * marked as placeholders and awaiting confirmation.
 */

export const site = {
  name: 'Elektro Dušek',
  legalName: 'Elektro Dušek',
  /* Strapline taken verbatim from the company van livery */
  tagline: 'Komplexní řešení elektroinstalace a moderních technologií',
  description:
    'Rodinná elektroinstalatérská firma ze Znojma. Elektroinstalace, revize elektro a revize spotřebičů pro Znojmo a okolí do 50 km.',
  url: 'https://elektro-dusek.vercel.app',
  email: 'dusekelektrikar@gmail.com',
  phone: '+420 721 172 057',
  phoneHref: '+420721172057',
  city: 'Znojmo',
  region: 'Jihomoravský kraj',
  country: 'CZ',
  /* Approximate town centre — used for the geo coordinates in LocalBusiness */
  geo: { lat: 48.8555, lng: 16.0488 },
  serviceRadiusKm: 50,
} as const;

/**
 * Homepage copy. The hero photo is a static import (see @/lib/images), so
 * next/image reads its real pixel size from the file itself.
 */
export const hero = {
  title: 'Elektrikář ve Znojmě a okolí',
  lead: `Elektroinstalace, revize elektro a revize spotřebičů. Jezdíme do ${site.serviceRadiusKm} km od Znojma.`,
  image: 'coveLight',
  alt: 'Lineární LED profil zapuštěný do stropního podhledu u prosklené stěny obytného prostoru',
} as const;

export const home = {
  services: {
    title: 'Čtyři věci, které umíme pořádně',
    lead: 'Neděláme všechno. Držíme se elektroinstalací, revizí a poradenství a v tom se snažíme být lepší než firma, která bere každou práci.',
  },
  about: {
    title: 'Malá firma, ve které víte, kdo vám sahá na elektriku',
    points: [
      {
        title: 'Přijede ten, s kým jste mluvili',
        text: 'Nejsme dispečink. Zakázku vede stejný člověk od prohlídky po předání a po telefonu vám ho vezme někdo, kdo o vaší stavbě ví.',
      },
      {
        title: 'Elektrikařinu děláme v rodině',
        text: 'Děláme ji dlouho a naučili jsme se, že poctivě odvedený rozvaděč se vrátí za deset let, až se v něm bude někdo hrabat.',
      },
    ],
  },
  work: {
    title: 'Velká část naší práce je světlo',
    lead: 'Lineární profily v podhledech, nasvícené niky, podsvícené stropy. Vypadá to jednoduše až potom. Plánuje se to dřív, než se postaví sádrokarton.',
    /* First shot is the portrait one, shown first in the gallery row */
    shots: [
      {
        image: 'panel',
        alt: 'Domovní rozvaděč zapojený firmou Elektro Dušek: popsané jističe, proudové chrániče a moduly sběrnicového systému Loxone',
        caption: 'Rozvaděč rodinného domu, každý okruh popsaný',
      },
      {
        image: 'bathroom',
        alt: 'Podsvícený strop nad koupelnou s travertinovým obkladem po dokončené elektroinstalaci',
        caption: 'Podsvícený strop nad koupelnou',
      },
      {
        image: 'hallway',
        alt: 'Vestavěná skříň s LED osvětlením a zapojenými vypínači v chodbě rodinného domu',
        caption: 'Osvětlení vestavěného nábytku',
      },
    ],
  },
} as const;

/** Towns inside the ~50 km service radius, used for areaServed and body copy. */
export const serviceAreas = [
  'Znojmo',
  'Moravský Krumlov',
  'Miroslav',
  'Hrušovany nad Jevišovkou',
  'Moravské Budějovice',
  'Vranov nad Dyjí',
  'Jevišovice',
  'Prosiměřice',
  'Božice',
  'Šatov',
  'Hostěradice',
  'Pohořelice',
] as const;

export type NavItem = { href: string; label: string };

export const primaryNav: NavItem[] = [
  { href: '/elektroinstalace', label: 'Elektroinstalace' },
  { href: '/revize-elektro', label: 'Revize elektro' },
  { href: '/revize-spotrebicu', label: 'Revize spotřebičů' },
  { href: '/poradenstvi', label: 'Poradenství' },
  { href: '/cenik', label: 'Ceník' },
  { href: '/o-nas', label: 'O nás' },
  { href: '/kontakt', label: 'Kontakt' },
];
