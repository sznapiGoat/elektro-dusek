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
