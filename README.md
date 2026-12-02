# Elektro Dušek — demo web

Vícestránkový demo web pro Elektro Dušek (Znojmo). Next.js 14 App Router,
TypeScript, Tailwind, shadcn/ui patterns. Bez CMS — obsah je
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

Na webu se tyhle údaje zatím vůbec neukazují (dřívější červené rámečky
`[PLACEHOLDER]` jsou z veřejných stránek pryč, aby šel web poslat jako demo).
Seznam toho, co doplnit, je jen tady.

| Kde | Co doplnit |
| --- | --- |
| `src/content/pricing.ts` | Ceník je doplněný podle klienta (revize od 1 150 Kč, měření 1 150 Kč, výměna prvků 500 Kč/hod, doprava 10,5 Kč/km). Chybí ceny revizí spotřebičů a poradenství. |
| `/revize-elektro` | Jméno revizního technika, číslo a rozsah osvědčení (E1/A, E2/A…). |
| `/revize-spotrebicu` | Konkrétní lhůty kontrol podle skupin spotřebičů. |
| `/o-nas` | Rok založení, počet lidí, jména členů rodiny, certifikace partnerů, IČO/DIČ. |
| `/kontakt` | Fakturační adresa, IČO, DIČ, provozní doba. |
| texty služeb | Sliby, které z webu zmizely, protože je klient nepotvrdil: havarijní výjezdy mimo pracovní dobu, revize „do několika dnů“, hlídání lhůt spotřebičů a připomínání, odečet konzultace z ceny zakázky. Vrátit, jen pokud je klient potvrdí. |
| `src/lib/seo.ts` | `openingHours` v LocalBusiness — zatím vynechané, protože doba není známá. Doplnit až s reálnými hodinami. |
| `src/lib/site.ts` | `geo` je střed Znojma, ne přesná adresa firmy. |

Záměrně **nejsou** nikde uvedeny roky praxe, počty zakázek ani certifikace —
na stávajícím webu klienta pro ně není podklad.

## Logo

Wordmark v `src/components/logo.tsx` navazuje na reálný polep firemní dodávky —
červené DUŠEK, pod ním černé ELEKTRO, blesk místo háčku nad Š. Oproti polepu
jsou obě slova opticky stejně široká (řeší se velikostí, ne záporným
prostrkáním) a blesk už nekoliduje s písmenem.

Je převedený na křivky, takže kvůli logu se nestahuje žádný font. Regenerace
(jen pokud se mění samotný wordmark):

```bash
npm i -D opentype.js
node scripts/build-logo.mjs cesta/k/Montserrat-ExtraBold.ttf
```

Zapíše `src/components/logo-paths.ts`. Písmo je Montserrat ExtraBold (SIL OFL).
Favicon (`src/app/icon.svg`) používá stejnou geometrii blesku.

## Obrázky

Všechny fotky jsou vlastní realizace klienta, žádný stock. Originály zůstávají
v `public/images/`, web používá zpracovanou sadu v `public/images/web/`:

```bash
node scripts/prepare-images.mjs
```

Co je vyřešené a co ne:

- **Vodoznak „HUAWEI Mate 9 / LEICA DUAL CAMERA“** byl u všech osmi dotčených
  fotek odříznutý (spodních ~10 %, z 1440×1080 na 1440×970).
- **Fotka dodávky se nepoužívá.** Černý diagonální artefakt přes pravý horní
  roh se vertikálně překrývá s logem na boku auta, takže žádný ořez neodstraní
  artefakt, aniž by usekl logo. Potřebuje přefotit, ne opravit.

Chybí a je potřeba dofotit:

- **Fotka rodiny / majitele.** Na `/o-nas` je zatím místo ní fotka hotové
  zakázky. U webu, který prodává „rodinnou firmu“, je to nejdůležitější
  chybějící podklad.
- Portréty pro sekci „Kdo k vám přijede“. Sekce je z `/o-nas` odstraněná
  a vrátí se, až budou fotky a jména (je v historii gitu).
- Jedna fotka z průběhu revize.

Soupis a popisky jsou v `src/lib/images.ts`.

## Reference

Sekce referencí (`src/components/testimonials.tsx`) je postavená, ale texty
v `src/content/testimonials.ts` **nejsou skutečné recenze** — je to zadání pro
klienta. Vymýšlet reference by bylo klamání návštěvníků a u strukturovaných dat
typu `Review` navíc porušení pravidel Googlu, takže `Review` / `AggregateRating`
JSON-LD je záměrně vypnuté.

Až přijdou reálné reference: přepsat pole v `testimonials.ts`, přepnout
`TESTIMONIALS_ARE_PLACEHOLDER` na `false` a teprve pak zvážit `Review` markup.
Ke každé referenci je potřeba souhlas zákazníka se zveřejněním.

## Kontaktní formulář

`ContactForm` zatím nemá backend — sestaví předvyplněný `mailto:` a otevře ho
v poštovním klientovi. Funguje to hned a na všech zařízeních. Až bude potřeba
skutečné odesílání, stačí v `handleSubmit` vyměnit `window.location.href` za
`fetch` na route handler (Vercel + Resend) — markup ani validace se nemění.

## Design

Styl Řemeslo. Neutrální světlý podklad `paper` (#F4F4F2, barva bílých stěn
a rozvaděče na fotkách klienta), tmavý `ink`, šedá `slate` a jediná výrazná
barva: červená `brick` (#BE3A22) z polepu firemní dodávky. Původní krémový
podklad a okrová „světelná linka“ jsou pryč: krémová + cihlová + okrová je
typická paleta AI webů a teplý podklad se tloukl se studeným textem.
Nadpisy Gabarito, text Source Sans 3, mono (IBM Plex Mono) jen na ceny
a technické údaje. Žádné zaoblení, stíny ani gradienty.

Signaturním prvkem je mapa působnosti kreslená jako schéma zapojení.

Mapa působnosti (`ServiceAreaMap`) je vlastní SVG schéma, ne vložená
Google/OSM mapa — žádný požadavek na třetí stranu, žádný dopad na CWV.

Animace: `Reveal` (IntersectionObserver + CSS tranzice) a krátký nástup
hero (CSS). Framer Motion byl původně nasazený, ale měření na produkci ukázalo
480 ms total blocking time — dvacet motion komponent na stránku za prostý fade
se nevyplatí, takže je vyhozený. anime.js nasazený není, nebyl pro nic potřeba.
Obojí respektuje `prefers-reduced-motion`; bez JS se obsah odkryje přes
`<noscript>`.

## Lighthouse

Měřeno proti nasazené produkci na `https://elektro-dusek.vercel.app`,
Lighthouse 12, **mobilní profil** (4× CPU throttling, simulované pomalé 4G).

| routa | perf | a11y | best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 94 | 100 | 100 | **100** | 3,0 s | 0 |
| `/elektroinstalace` | 97 | 100 | 100 | **100** | 2,5 s | 0 |
| `/cenik` | 98 | 100 | 100 | **100** | 2,4 s | 0 |
| `/o-nas` | 98 | 100 | 100 | **100** | 2,3 s | 0 |
| `/kontakt` | 96 | 100 | 100 | **100** | 2,7 s | 0 |

Na desktopu je perf 99–100 na všech routách.

Poznámky k měření:

- SEO 100 na všech routách, CLS 0 všude.
- LCP je na všech stránkách nadpis H1 a limituje ho swap display fontu.
  Na homepage je 3,0 s (nad zeleným prahem 2,5 s), na ostatních routách
  2,3–2,7 s. Homepage je nejdelší stránka, takže má nejvíc práce s layoutem.
- Čísla mezi běhy kolísají o několik bodů podle vytížení měřicího stroje;
  uvedené hodnoty jsou z klidného běhu. Reálná field data budou jiná.

## Nasazení

Aktuálně nasazeno na **https://elektro-dusek.vercel.app** (produkce).

```bash
npx vercel --prod
```

Pozn.: nasazeno na produkci záměrně — preview deploye jsou na tomhle účtu za
Vercel SSO, takže by je klient neotevřel. Produkce je veřejná a indexovatelná,
takže zástupné reference jsou skryté (homepage i `/o-nas`), dokud nepřijdou skutečné. Než se
web pustí na reálnou doménu, je potřeba vyřešit tabulku výše.

`site.url` v `src/lib/site.ts` řídí kanonické URL, sitemapu i JSON-LD — při
přechodu na vlastní doménu ho změnit. Žádné env proměnné projekt nepotřebuje.
