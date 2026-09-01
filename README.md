# Elektro Dušek — demo web

Vícestránkový demo web pro Elektro Dušek (Znojmo). Next.js 14 App Router,
TypeScript, Tailwind, shadcn/ui patterns, Framer Motion. Bez CMS — obsah je
zatím napevno v `src/content/`, strukturovaný tak, aby šel později přenést do
Sanity bez přepisování komponent.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Struktura

| Cesta | Soubor |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/elektroinstalace` | `src/app/elektroinstalace/page.tsx` |
| `/revize-elektro` | `src/app/revize-elektro/page.tsx` |
| `/revize-spotrebicu` | `src/app/revize-spotrebicu/page.tsx` |
| `/poradenstvi` | `src/app/poradenstvi/page.tsx` |
| `/cenik` | `src/app/cenik/page.tsx` |
| `/o-nas` | `src/app/o-nas/page.tsx` |
| `/kontakt` | `src/app/kontakt/page.tsx` |

Všechny čtyři stránky služeb sdílejí `ServicePageTemplate`. Obsah žije
v `src/content/services.ts` — přidání páté služby do toho pole ji automaticky
propíše do navigace, patičky, sitemapy a do křížových odkazů.

`/poradenstvi` zůstalo jako samostatná stránka (ne sloučené do `/o-nas`):
konzultace před stavbou je vlastní vyhledávací záměr a klient ji uvádí jako
jednu ze čtyř hlavních služeb. Text je ale kratší než u ostatních (~250 slov
místo 300–350), aby se nenafukoval do prázdna.

## SEO

- Metadata přes `pageMetadata()` v `src/lib/seo.ts` — unikátní title,
  description, `alternates.canonical` a Open Graph pro každou routu.
- JSON-LD: `Electrician` (LocalBusiness) na homepage včetně `areaServed` jako
  `GeoCircle` s reálným poloměrem 50 km i jako seznam obcí; `Service` na každé
  stránce služby; `BreadcrumbList` všude.
- `app/sitemap.ts` a `app/robots.ts` se generují z `src/content/services.ts`.
- Sociální karta se generuje v `app/opengraph-image.tsx` (žádný statický PNG).

**Před nasazením přepiš `site.url` v `src/lib/site.ts`** na finální doménu.
Z něj se odvozují kanonické URL, sitemapa i JSON-LD.

## Co musí potvrdit klient

Nic z níže uvedeného jsem si nevymýšlel — všechno je v kódu označené jako
`[PLACEHOLDER]` a vykreslené jako viditelný červený rámeček, takže to nejde
omylem nasadit.

| Kde | Co doplnit |
| --- | --- |
| `src/content/pricing.ts` | **Všechny ceny.** Celý ceník je zástupný (`000 Kč`). Buď doplnit reálné sazby, nebo stránku nahradit textem „ceny na vyžádání“. |
| `/revize-elektro` | Jméno revizního technika, číslo a rozsah osvědčení (E1/A, E2/A…). |
| `/revize-spotrebicu` | Konkrétní lhůty kontrol podle skupin spotřebičů. |
| `/o-nas` | Rok založení, počet lidí, jména členů rodiny, certifikace partnerů, IČO/DIČ. |
| `/kontakt` | Fakturační adresa, IČO, DIČ, provozní doba. |
| `src/lib/seo.ts` | `openingHours` v LocalBusiness — zatím vynechané, protože doba není známá. Doplnit až s reálnými hodinami. |
| `src/lib/site.ts` | `geo` je střed Znojma, ne přesná adresa firmy. |

Záměrně **nejsou** nikde uvedeny roky praxe, počty zakázek ani certifikace —
na stávajícím webu klienta pro ně není podklad.

## Obrázky k výměně

Všechny fotky jsou vlastní realizace klienta, žádný stock. Dvě věci ale chtějí
řešit před ostrým spuštěním:

1. **Vodoznak.** Devět z deseti fotek má vypálené „HUAWEI Mate 9 / LEICA DUAL
   CAMERA“ v levém dolním rohu. Je vidět zejména na homepage v sekci
   „Z realizací“. Ideálně sehnat originály bez vodoznaku, jinak oříznout.
2. **Fotka dodávky** (`428502329_…jpg`, použitá na `/o-nas`) má přes pravý horní
   roh černý diagonální artefakt.

Chybí a stálo by za to dofotit: portrét majitele nebo rodiny (stránka `/o-nas`
je teď bez lidí, což je u „rodinné firmy“ škoda) a jedna fotka z průběhu revize.

Soupis a popisky jsou v `src/lib/images.ts`.

## Kontaktní formulář

`ContactForm` zatím nemá backend — sestaví předvyplněný `mailto:` a otevře ho
v poštovním klientovi. Funguje to hned a na všech zařízeních. Až bude potřeba
skutečné odesílání, stačí v `handleSubmit` vyměnit `window.location.href` za
`fetch` na route handler (Vercel + Resend) — markup ani validace se nemění.

## Design

Paleta navazuje na stávající web (krémový podklad, tmavý text), akcentní
červená `#BE3A22` je ale vzatá z reálného polepu firemní dodávky, ne z generické
terakoty. Signaturním prvkem je **světelná linka** (`.light-line`
v `globals.css`) — tenká teplá čára s jemným glow, která odděluje sekce,
podtrhává aktivní položku v navigaci a označuje hover na kartách. Vychází
z toho, co klient reálně montuje: lineární LED profily v podhledech.

Mapa působnosti (`ServiceAreaMap`) je vlastní SVG schéma, ne vložená
Google/OSM mapa — žádný požadavek na třetí stranu, žádný dopad na CWV.

Animace: pouze Framer Motion (`Reveal`, `DrawnLightLine`), všude respektuje
`prefers-reduced-motion`. anime.js nasazený není — nebyl pro nic potřeba.

## Lighthouse

Měřeno lokálně proti produkčnímu buildu (`next build && next start`),
Lighthouse 12.

| | perf | a11y | best practices | SEO |
| --- | --- | --- | --- | --- |
| desktop, všech 8 rout | 99–100 | 100 | 100 | **100** |
| mobil, `/` | 88 | 100 | 100 | **100** |
| mobil, `/elektroinstalace` | 91 | 100 | 100 | **100** |

SEO 100 na všech routách. Mobilní perf skóre drží LCP ~3,5 s — je to text
nadpisu H1 a limituje ho swap display fontu přes simulované pomalé 4G proti
localhostu bez CDN. Na Vercelu s edge cache to bude výrazně lepší; reálná
čísla je potřeba ověřit až na nasazené preview URL. CLS je 0.

## Nasazení

```bash
npx vercel        # preview
npx vercel --prod
```

Před prvním nasazením nastavit `site.url` (viz výše). Žádné env proměnné
projekt nepotřebuje.
