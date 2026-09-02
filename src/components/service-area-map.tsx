import { Container, PanelLabel } from '@/components/primitives';
import { Reveal } from '@/components/reveal';
import {
  borderNote,
  CX,
  CY,
  HEIGHT,
  RADIUS,
  RINGS,
  WIDTH,
  layoutTowns,
  ringLabelPosition,
  towns,
} from '@/lib/service-area';
import { site } from '@/lib/site';

/**
 * Service-area diagram.
 *
 * Deliberately not a tile map: an embedded Google/OSM map costs a third-party
 * request, hurts CWV and says nothing a local visitor doesn't already know.
 * This is a schematic of the real 50 km radius drawn like a wiring diagram,
 * with towns at their approximate bearing and road distance from Znojmo.
 *
 * Label placement (outward, decluttered, with leaders) lives in
 * @/lib/service-area so it can be previewed with scripts/preview-map.mjs.
 */
export function ServiceAreaMap() {
  const placed = layoutTowns();

  return (
    <section className="border-t border-hairline bg-surface py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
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
              Znojmo leží kousek od rakouských hranic, takže obce, kam jezdíme,
              jsou hlavně severně a východně od města.
            </p>
            <p className="mt-4 max-w-prose leading-relaxed text-slate">
              Nevíte, jestli k vám dojedeme? Zavolejte a řekněte obec. Odpovíme
              hned, ne za dva dny.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-8" index={1}>
            <figure>
              <svg
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                role="img"
                aria-labelledby="area-map-title area-map-desc"
                className="h-auto w-full"
              >
                <title id="area-map-title">
                  Schéma oblasti působnosti Elektro Dušek
                </title>
                <desc id="area-map-desc">
                  Znojmo ve středu a obce v okruhu do padesáti kilometrů:{' '}
                  {towns.map((t) => `${t.name} (${t.km} km)`).join(', ')}. Jižně
                  od Znojma vede státní hranice s Rakouskem.
                </desc>

                {/* Distance rings at 15 / 30 / 50 km */}
                {RINGS.map((km) => (
                  <circle
                    key={km}
                    cx={CX}
                    cy={CY}
                    r={(km / 50) * RADIUS}
                    fill="none"
                    stroke="#E4DDD0"
                    strokeWidth={1}
                    strokeDasharray={km === 50 ? undefined : '3 5'}
                  />
                ))}

                {/* Spokes from Znojmo to each town */}
                {placed.map((town) => (
                  <line
                    key={`spoke-${town.name}`}
                    x1={CX}
                    y1={CY}
                    x2={town.x}
                    y2={town.y}
                    stroke="#E4DDD0"
                    strokeWidth={1}
                  />
                ))}

                {/* Explains why the southern half of the circle is empty */}
                {borderNote.lines.map((line, i) => (
                  <text
                    key={line}
                    x={borderNote.position.x}
                    y={borderNote.position.y + i * 15}
                    textAnchor="middle"
                    fontSize={11}
                    letterSpacing="0.04em"
                    className="fill-slate"
                  >
                    {line}
                  </text>
                ))}

                {RINGS.map((km) => {
                  const { x, y } = ringLabelPosition(km);
                  return (
                    <text
                      key={`ring-${km}`}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      fontSize={10}
                      letterSpacing="0.08em"
                      stroke="#FFFDF8"
                      strokeWidth={3.5}
                      paintOrder="stroke"
                      className="fill-slate font-mono"
                    >
                      {km} KM
                    </text>
                  );
                })}

                {placed.map((town) => (
                  <g key={town.name}>
                    {town.leader && (
                      <line
                        x1={town.x}
                        y1={town.y}
                        x2={town.anchor === 'start' ? town.labelX - 5 : town.labelX + 5}
                        y2={town.labelY - 3.5}
                        stroke="#D8CEBC"
                        strokeWidth={1}
                      />
                    )}
                    <circle cx={town.x} cy={town.y} r={3} fill="#BE3A22" />
                    <text
                      x={town.labelX}
                      y={town.labelY}
                      textAnchor={town.anchor}
                      fontSize={11.5}
                      stroke="#FFFDF8"
                      strokeWidth={3}
                      paintOrder="stroke"
                      className="fill-slate"
                    >
                      {town.name}
                    </text>
                  </g>
                ))}

                {/* Znojmo — the origin */}
                <circle
                  cx={CX}
                  cy={CY}
                  r={15}
                  fill="none"
                  stroke="#BE3A22"
                  strokeWidth={1}
                  opacity={0.35}
                />
                <circle cx={CX} cy={CY} r={8} fill="#BE3A22" />
                <text
                  x={CX}
                  y={CY - 24}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={700}
                  stroke="#FFFDF8"
                  strokeWidth={4}
                  paintOrder="stroke"
                  className="fill-ink"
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
