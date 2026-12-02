import type { StaticImageName } from '@/lib/images';

export type Service = {
  slug: string;
  navLabel: string;
  cardTitle: string;
  cardSummary: string;
  /* Shown in the homepage service list; only where the client states a price */
  price?: string;
  /* On-page H1 — keyword + region, matched to the metadata title */
  h1: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  body: string[];
  highlights: { title: string; text: string }[];
  process: { title: string; text: string }[];
  image: { src: StaticImageName; alt: string };
};

export const services: Service[] = [
  {
    slug: 'elektroinstalace',
    navLabel: 'Elektroinstalace',
    cardTitle: 'Elektroinstalace',
    cardSummary:
      'Kompletní rozvody pro novostavby i rekonstrukce — od tras ve zdi po popsaný rozvaděč.',
    price: 'podle rozsahu',
    h1: 'Elektroinstalace Znojmo a okolí',
    eyebrow: 'Služba 01',
    metaTitle: 'Elektroinstalace Znojmo | Elektro Dušek',
    metaDescription:
      'Kompletní elektroinstalace pro rodinné domy, byty a rekonstrukce ve Znojmě a okolí do 50 km. Rozvaděče, LED osvětlení, chytré řízení. Rodinná firma.',
    intro:
      'Kompletní elektroinstalace pro rodinné domy, byty, novostavby i rekonstrukce ve Znojmě a v okruhu zhruba padesáti kilometrů. Od první drážky ve zdi až po zapojený a popsaný rozvaděč.',
    body: [
      'Elektroinstalaci děláme celou, ne po částech. Nachystáme trasy a krabice, natáhneme kabeláž, osadíme rozvaděč, zapojíme vypínače, zásuvky a světla a na konci všechno vyzkoušíme a proměříme. U novostaveb nastupujeme ideálně ještě před omítkami, kdy se dá rozmístění zásuvek a okruhů řešit na papíře, a ne bouracím kladivem.',
      'U rekonstrukcí se přizpůsobíme tomu, co dům dovolí. Někdy stačí vyměnit starý rozvaděč a dotáhnout pár nových okruhů do kuchyně a koupelny. Jindy je poctivější jít do kompletní výměny — hliníkové rozvody, sdružené vodiče bez samostatného ochranného vodiče nebo rozvaděč bez proudového chrániče už dnešním nárokům neodpovídají a přidávat na ně další zátěž nemá smysl.',
      'Velkou část naší práce tvoří světlo. Lineární LED profily ve stropních podhledech, nasvícené niky, podsvícené podhledy, osvětlení nábytku a kuchyňských linek. Na tohle je potřeba myslet dřív, než se postaví podhled a natáhne sádrokarton, takže se o rozmístění a o teplotě světla bavíme už ve fázi hrubé stavby.',
      'Připravíme také instalaci na chytré řízení. Sběrnicové systémy propojí světla, žaluzie, vytápění a zdroje tepla do jednoho celku, který se ovládá z jednoho místa. I když se pro chytrou instalaci nerozhodnete hned, dá se dům předem nachystat tak, aby k ní šlo přejít později bez bourání.',
      'Pracujeme ve Znojmě a v okolních obcích — Moravský Krumlov, Miroslav, Hrušovany nad Jevišovkou, Prosiměřice, Božice, Šatov, Vranov nad Dyjí i dál po okrese. Jsme rodinná firma, takže na stavbu jezdí pořád stejní lidé a nepředáváme práci dál subdodavatelům.',
    ],
    highlights: [
      {
        title: 'Rozvaděč, ve kterém se vyznáte',
        text: 'Každý jistič popsaný, dokumentace předaná na konci. Za pět let budete vědět, co který vypíná.',
      },
      {
        title: 'Světlo řešíme včas',
        text: 'LED profily a podhledy se plánují před sádrokartonem, ne po něm. Projdeme to s vámi na hrubé stavbě.',
      },
      {
        title: 'Připraveno na chytré řízení',
        text: 'I klasickou instalaci nachystáme tak, aby šla později rozšířit bez sekání do hotových zdí.',
      },
    ],
    process: [
      {
        title: 'Prohlídka a domluva',
        text: 'Přijedeme se podívat, projdeme dispozici a řekneme si, co je potřeba a co se dá udělat jinak a levněji.',
      },
      {
        title: 'Cenová nabídka',
        text: 'Dostanete rozpad na materiál a práci, ať víte, za co platíte. Nabídka platí, dokud se nezmění zadání.',
      },
      {
        title: 'Realizace',
        text: 'Trasy, kabeláž, rozvaděč, koncové prvky. Termíny hlásíme dopředu a držíme se jich.',
      },
      {
        title: 'Zkoušky a předání',
        text: 'Instalaci proměříme, vystavíme výchozí revizní zprávu a předáme dokumentaci.',
      },
    ],
    image: {
      src: 'panel',
      alt: 'Detail domovního rozvaděče s popsanými jističi, chrániči a moduly sběrnicového systému Loxone',
    },
  },
  {
    slug: 'revize-elektro',
    navLabel: 'Revize elektro',
    cardTitle: 'Revize elektro',
    cardSummary:
      'Výchozí i pravidelné revize elektroinstalace, hromosvodů a rozvaděčů — se srozumitelnou zprávou.',
    price: 'od 1 150 Kč',
    h1: 'Revize elektroinstalace Znojmo',
    eyebrow: 'Služba 02',
    metaTitle: 'Revize elektroinstalace Znojmo | Elektro Dušek',
    metaDescription:
      'Výchozí a pravidelné revize elektroinstalace, rozvaděčů a hromosvodů ve Znojmě a okolí do 50 km. Revizní zpráva srozumitelně a v termínu.',
    intro:
      'Výchozí revize po nové instalaci, pravidelné revize podle lhůt a revize po rekonstrukci — ve Znojmě a okolí. Revizní zprávu píšeme tak, aby se v ní dalo číst i bez elektrotechnického vzdělání.',
    body: [
      'Revize elektroinstalace není razítko na papíře. Je to měření a prohlídka, které mají odpovědět na jednu otázku: může tahle instalace bez rizika dělat to, co po ní chcete. Proto při revizi neprocházíme jen rozvaděč, ale i stav vodičů, jištění jednotlivých okruhů, funkci proudových chráničů, spojitost ochranného vodiče a izolační stavy.',
      'Výchozí revizi potřebujete u každé nové instalace a u každé větší změny té stávající — před připojením odběrného místa, ke kolaudaci nebo když si ji vyžádá pojišťovna. Pravidelná revize se opakuje ve lhůtách daných prostředím a typem objektu; u běžného rodinného domu se lhůta počítá jinak než u dílny, garáže nebo pronajímaného bytu. Když si nejste jistí, kdy vám lhůta běží, ozvěte se a projdeme to spolu.',
      'Ke každé revizi dostanete zprávu s jasným závěrem a se seznamem zjištěných závad rozdělených podle vážnosti. U každé závady napíšeme, co znamená a jestli se má řešit hned, nebo počká na nejbližší rekonstrukci. Pokud si opravu chcete nechat udělat od nás, závady rovnou naceníme; pokud ne, zpráva je psaná tak, aby s ní zvládl pracovat kterýkoli jiný elektrikář.',
      'Revidujeme rodinné domy, byty, bytové domy, provozovny, dílny a hromosvody ve Znojmě, v Moravském Krumlově, Miroslavi, Hrušovanech nad Jevišovkou, Moravských Budějovicích a v obcích mezi nimi. Termín se snažíme dát do několika dnů — pokud vám hoří kolaudace nebo termín od pojišťovny, řekněte to rovnou při domluvě.',
    ],
    highlights: [
      {
        title: 'Zpráva, které rozumíte',
        text: 'Závady tříděné podle vážnosti, u každé vysvětlení, jestli hoří termín, nebo počká.',
      },
      {
        title: 'Závady umíme rovnou opravit',
        text: 'Nemusíte shánět druhou firmu. Co revize najde, dokážeme odstranit a doložit.',
      },
      {
        title: 'Termín do několika dnů',
        text: 'Ke kolaudaci nebo pro pojišťovnu obvykle stíháme v řádu dnů. Řekněte, do kdy to potřebujete.',
      },
    ],
    process: [
      {
        title: 'Domluva a rozsah',
        text: 'Zjistíme, o jaký objekt jde, jestli jde o výchozí, nebo pravidelnou revizi, a co k ní máte za podklady.',
      },
      {
        title: 'Prohlídka a měření',
        text: 'Projdeme instalaci, proměříme izolační stavy, chrániče, impedance a spojitost ochranného vodiče.',
      },
      {
        title: 'Revizní zpráva',
        text: 'Sepíšeme zjištění, závady a závěr. Zprávu dostanete v tištěné i elektronické podobě.',
      },
      {
        title: 'Odstranění závad',
        text: 'Volitelně. Závady naceníme, opravíme a doložíme, že instalace odpovídá.',
      },
    ],
    image: {
      src: 'technicalRoom',
      alt: 'Technická místnost rodinného domu s otevřeným rozvaděčem, tepelným čerpadlem a rozvody vzduchotechniky',
    },
  },
  {
    slug: 'revize-spotrebicu',
    navLabel: 'Revize spotřebičů',
    cardTitle: 'Revize spotřebičů',
    cardSummary:
      'Kontroly a revize elektrických spotřebičů a nářadí pro firmy, dílny, školy a provozovny.',
    h1: 'Revize elektrických spotřebičů a nářadí',
    eyebrow: 'Služba 03',
    metaTitle: 'Revize elektrospotřebičů Znojmo | Elektro Dušek',
    metaDescription:
      'Revize a kontroly elektrických spotřebičů a ručního nářadí pro firmy, dílny a provozovny ve Znojmě a okolí. Evidence, štítky, protokol.',
    intro:
      'Pravidelné revize elektrických spotřebičů a ručního nářadí pro firmy, dílny, provozovny, školy a pronajímané prostory ve Znojmě a okolí. Přijedeme za vámi, spotřebiče označíme a předáme evidenci.',
    body: [
      'Za spotřebiče, které zaměstnanci používají, odpovídá zaměstnavatel. Týká se to prodlužovacích přívodů, ručního nářadí, varných konvic, počítačů, nabíječek i strojů v dílně — tedy věcí, které si nikdo nespojuje s revizí, dokud je nezačne kontrolovat inspekce nebo dokud se něco nestane.',
      'Revize spotřebiče znamená prohlídku, zkoušku chodu a měření — odpor ochranného vodiče, izolační odpor a únikový proud podle třídy ochrany daného přístroje. Každý zkontrolovaný kus označíme štítkem s datem a termínem další kontroly, takže je na první pohled vidět, co je v pořádku a co je po lhůtě.',
      'Výstupem je protokol a evidenční seznam se soupisem všech spotřebičů, jejich umístěním, výsledkem a datem příští revize. Seznam si necháváme, takže se před dalším termínem ozveme sami a nemusíte to hlídat. Spotřebiče, které měřením neprojdou, vyřadíme z provozu a napíšeme proč — u části z nich jde jen o poškozený přívod, který se vyplatí vyměnit.',
      'Revize děláme přímo u vás na provozovně, obvykle mimo hlavní provoz, aby vás kontrola nezdržela. Jezdíme po Znojmě a okolí do zhruba padesáti kilometrů — Moravský Krumlov, Miroslav, Hrušovany nad Jevišovkou, Pohořelice, Moravské Budějovice. U větších objemů se domluvíme na rozdělení do etap.',
      'Lhůty kontrol se liší podle toho, jak se spotřebič používá — nářadí v dílně má lhůtu výrazně kratší než kancelářský počítač. Když nám řeknete, co a kde máte, spočítáme lhůty za vás.',
    ],
    highlights: [
      {
        title: 'Evidence hlídáme my',
        text: 'Vedeme seznam vašich spotřebičů a před další lhůtou se ozveme sami.',
      },
      {
        title: 'Štítek na každém kusu',
        text: 'Datum kontroly a termín další rovnou na spotřebiči. Pro kontrolu i pro vaše lidi.',
      },
      {
        title: 'Bez zdržení provozu',
        text: 'Přijedeme mimo špičku nebo po etapách, ať vám kontrola nezastaví dílnu.',
      },
    ],
    process: [
      {
        title: 'Soupis a odhad',
        text: 'Řeknete, co a kde máte. Spočítáme rozsah, lhůty a cenu za kus.',
      },
      {
        title: 'Kontrola na místě',
        text: 'Prohlídka, zkouška chodu a měření podle třídy ochrany každého přístroje.',
      },
      {
        title: 'Označení a protokol',
        text: 'Štítky na spotřebiče, protokol a evidenční seznam do ruky i do mailu.',
      },
      {
        title: 'Připomenutí lhůty',
        text: 'Před dalším termínem se ozveme, ať vám kontrola nepropadne.',
      },
    ],
    image: {
      src: 'utility',
      alt: 'Technické zázemí objektu s lineárním LED osvětlením, jednotkou řízeného větrání a rozvody',
    },
  },
  {
    slug: 'poradenstvi',
    navLabel: 'Poradenství',
    cardTitle: 'Poradenství',
    cardSummary:
      'Konzultace nad projektem dřív, než se začne sekat do zdí — rozmístění, jištění, chytré řízení.',
    h1: 'Poradenství v oboru elektro',
    eyebrow: 'Služba 04',
    metaTitle: 'Elektro poradenství Znojmo | Elektro Dušek',
    metaDescription:
      'Konzultace k elektroinstalaci ve Znojmě a okolí — rozmístění zásuvek a světel, jištění, příprava na chytrou instalaci. Než se začne stavět.',
    intro:
      'Konzultace nad projektem dřív, než se začne sekat do zdí. Projdeme s vámi rozmístění, jištění a přípravu na chytré řízení — ve Znojmě a okolí, u vás na stavbě nebo nad výkresem.',
    body: [
      'Nejdražší chyby v elektroinstalaci nevzniknou při montáži, ale při rozhodování, které jí předchází. Zásuvka, která chybí za postelí, okruh, na kterém visí indukční deska i trouba, nebo podhled postavený dřív, než se rozmyslelo osvětlení — všechno se to dá opravit, ale až po odstranění omítky.',
      'Proto nabízíme konzultaci samostatně, i když u nás realizaci neobjednáte. Sejdeme se nad výkresem nebo přímo na hrubé stavbě a projdeme rozmístění zásuvek a vypínačů podle toho, jak v domě budete opravdu žít, počet a dělení okruhů, dimenze a jištění, přípravu pro venkovní odběr, wallbox nebo fotovoltaiku a rozvahu, jestli má ve vašem případě smysl jít do sběrnicového řízení, nebo zůstat u klasiky.',
      'Konzultace se hodí i majitelům starších domů, kteří řeší, jestli stávající instalaci ještě zvládnou dožít, nebo je čas na výměnu. Na to se dá odpovědět jen po prohlídce — a odpověď bývá častěji „vyměňte rozvaděč a počkejte“ než „bourejte všechno“.',
      'Poradenství poskytujeme ve Znojmě a okolních obcích do zhruba padesáti kilometrů. Pokud u nás následně objednáte realizaci, cenu konzultace odečteme z ceny zakázky.',
    ],
    highlights: [
      {
        title: 'Než přijede sádrokartonář',
        text: 'Světla a podhledy se plánují dopředu. Po montáži už je každá změna bourání.',
      },
      {
        title: 'I bez objednané realizace',
        text: 'Konzultaci uděláme samostatně. Pokud si nás pak vyberete, odečteme ji ze zakázky.',
      },
      {
        title: 'Rovná odpověď',
        text: 'Když stačí vyměnit rozvaděč, řekneme to. Nepřipravujeme zakázku, kterou nepotřebujete.',
      },
    ],
    process: [
      {
        title: 'Podklady',
        text: 'Pošlete půdorys nebo projekt, případně jen fotky stávajícího stavu.',
      },
      {
        title: 'Schůzka',
        text: 'Nad výkresem nebo přímo na stavbě. Projdeme místnost po místnosti.',
      },
      {
        title: 'Doporučení',
        text: 'Dostanete poznámky k rozmístění, jištění a přípravám, se kterými může pracovat i jiná firma.',
      },
    ],
    image: {
      src: 'livingRoom',
      alt: 'Obývací prostor s podsvíceným podhledem a lineárním LED osvětlením po dokončené elektroinstalaci',
    },
  },
];

export const servicesBySlug = Object.fromEntries(
  services.map((s) => [s.slug, s]),
) as Record<string, Service>;
