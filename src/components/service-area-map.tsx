import { Container, PanelLabel } from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import { site } from '@/lib/site';

/**
 * Service-area diagram.
 *
 * Deliberately not a tile map: an embedded Google/OSM map costs a third-party
 * request, hurts CWV and says nothing a local visitor doesn't already know.
 * This is a schematic of the real 50 km radius, drawn like a wiring diagram —
 * towns placed by approximate bearing and road distance from Znojmo.
 *
 * Distances are approximate and intended to communicate reach, not navigation.
 */
type Town = { name: string; km: number; bearing: number };

const towns: Town[] = [
  { name: 'Šatov', km: 8, bearing: 200 },
  { name: 'Prosiměřice', km: 14, bearing: 50 },
  { name: 'Jevišovice', km: 20, bearing: 350 },
  { name: 'Božice', km: 20, bearing: 95 },
  { name: 'Vranov nad Dyjí', km: 21, bearing: 285 },
  { name: 'Hrušovany n. Jev.', km: 23, bearing: 118 },
  { name: 'Hostěradice', km: 26, bearing: 55 },
  { name: 'Miroslav', km: 28, bearing: 65 },
  { name: 'Moravský Krumlov', km: 35, bearing: 42 },
  { name: 'Mor. Budějovice', km: 36, bearing: 318 },
  { name: 'Pohořelice', km: 45, bearing: 78 },
];

const SIZE = 460;
const CENTER = SIZE / 2;
const MAX_KM = 50;
const RADIUS = SIZE / 2 - 30;

function toXY({ km, bearing }: Town) {
  /* Bearing is compass degrees (0 = north), SVG y grows downward */
  const rad = ((bearing - 90) * Math.PI) / 180;
  const r = (km / MAX_KM) * RADIUS;
  return { x: CENTER + r * Math.cos(rad), y: CENTER + r * Math.sin(rad) };
}

export function ServiceAreaMap() {
  return (
    <section className="border-t border-hairline bg-surface py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <PanelLabel>Kam jezdíme</PanelLabel>
            <h2 className="mt-5 text-display-sm">
              Znojmo a okolí do {site.serviceRadiusKm} kilometrů
            </h2>
            <p className="mt-6 max-w-prose leading-relaxed text-slate">
              Sídlíme ve Znojmě a běžně obsluhujeme celý znojemský okres a kus
              toho sousedního. Do padesáti kilometrů jezdíme bez příplatku za
              dopravu — dál po domluvě, podle rozsahu zakázky.
            </p>
            <p className="mt-4 max-w-prose leading-relaxed text-slate">
              Nevíte, jestli k vám dojedeme? Zavolejte a řekněte obec. Odpovíme
              hned, ne za dva dny.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" index={1}>
            <figure>
              <svg
                viewBox={`0 0 ${SIZE} ${SIZE}`}
                role="img"
                aria-labelledby="area-map-title area-map-desc"
                className="h-auto w-full max-w-xl"
              >
                <title id="area-map-title">
                  Schéma oblasti působnosti Elektro Dušek
                </title>
                <desc id="area-map-desc">
                  Znojmo ve středu a obce v okruhu do padesáti kilometrů:{' '}
                  {towns.map((t) => t.name).join(', ')}.
                </desc>

                {/* Distance rings at 15 / 30 / 50 km */}
                {[15, 30, 50].map((km) => (
                  <g key={km}>
                    <circle
                      cx={CENTER}
                      cy={CENTER}
                      r={(km / MAX_KM) * RADIUS}
                      fill="none"
                      stroke="#E4DDD0"
                      strokeWidth={1}
                      strokeDasharray={km === 50 ? '0' : '3 5'}
                    />
                    <text
                      x={CENTER + 5}
                      y={CENTER - (km / MAX_KM) * RADIUS - 6}
                      className="fill-slate font-mono"
                      fontSize={10}
                      letterSpacing="0.08em"
                    >
                      {km} KM
                    </text>
                  </g>
                ))}

                {/* Spokes from Znojmo to each town */}
                {towns.map((town) => {
                  const { x, y } = toXY(town);
                  return (
                    <line
                      key={`line-${town.name}`}
                      x1={CENTER}
                      y1={CENTER}
                      x2={x}
                      y2={y}
                      stroke="#E4DDD0"
                      strokeWidth={1}
                    />
                  );
                })}

                {towns.map((town) => {
                  const { x, y } = toXY(town);
                  /* Flip the label to the inner side near the edges */
                  const anchor = x > CENTER + 40 ? 'end' : 'start';
                  const dx = anchor === 'end' ? -9 : 9;
                  return (
                    <g key={town.name}>
                      <circle cx={x} cy={y} r={3} fill="#BE3A22" />
                      <text
                        x={x + dx}
                        y={y + 4}
                        textAnchor={anchor}
                        className="fill-slate"
                        fontSize={11}
                      >
                        {town.name}
                      </text>
                    </g>
                  );
                })}

                {/* Znojmo — the origin */}
                <circle cx={CENTER} cy={CENTER} r={9} fill="#BE3A22" />
                <circle
                  cx={CENTER}
                  cy={CENTER}
                  r={15}
                  fill="none"
                  stroke="#BE3A22"
                  strokeWidth={1}
                  opacity={0.4}
                />
                <text
                  x={CENTER}
                  y={CENTER + 34}
                  textAnchor="middle"
                  className="fill-ink font-semibold"
                  fontSize={14}
                >
                  Znojmo
                </text>
              </svg>
              <figcaption className="mt-5 font-mono text-label uppercase text-slate">
                Vzdálenosti jsou orientační
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
