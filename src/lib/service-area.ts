/**
 * Layout maths for the service-area diagram.
 *
 * Kept out of the component so the geometry can be rendered and eyeballed by
 * scripts/preview-map.mjs without touching React.
 *
 * Town bearings and distances are approximate but real — the diagram is a
 * schematic of the 50 km radius, not a navigational map.
 */

export type Town = { name: string; km: number; bearing: number };

export const towns: Town[] = [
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

export const MAX_KM = 50;
export const RINGS = [15, 30, 50] as const;

/* Wide rather than square: labels radiate sideways and need the room. */
export const WIDTH = 640;
export const HEIGHT = 470;
export const CX = WIDTH / 2;
export const CY = 228;
export const RADIUS = 190;

const LABEL_GAP = 8;
/*
 * Towns close to Znojmo would otherwise drop their labels right beside the
 * centre marker, so every label is pushed out to at least this horizontal
 * distance and joined back to its dot with a leader.
 */
const MIN_LABEL_RADIUS = 100;
/* Minimum vertical distance between two label baselines on the same side */
const MIN_LABEL_SPACING = 17;

export function polar(km: number, bearing: number) {
  /* Bearing is compass degrees (0 = north); SVG y grows downward */
  const rad = ((bearing - 90) * Math.PI) / 180;
  const r = (km / MAX_KM) * RADIUS;
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
}

export type PlacedTown = {
  name: string;
  km: number;
  /* Dot position */
  x: number;
  y: number;
  /* Label position after decluttering */
  labelX: number;
  labelY: number;
  anchor: 'start' | 'end';
  /* True when the label had to move far enough to need a leader line */
  leader: boolean;
};

/**
 * Places each town's label outward from its dot, then pushes labels apart
 * vertically so they never overlap.
 *
 * The original version anchored labels *inward*, which piled every town in
 * the north-east quadrant on top of the next one.
 */
export function layoutTowns(): PlacedTown[] {
  const placed = towns.map((town) => {
    const { x, y } = polar(town.km, town.bearing);
    /* Labels always radiate away from the centre */
    const rightSide = x >= CX;
    const offset = Math.max(Math.abs(x - CX) + LABEL_GAP, MIN_LABEL_RADIUS);
    return {
      name: town.name,
      km: town.km,
      x,
      y,
      labelX: rightSide ? CX + offset : CX - offset,
      labelY: y,
      anchor: (rightSide ? 'start' : 'end') as 'start' | 'end',
      leader: false,
    };
  });

  for (const side of ['start', 'end'] as const) {
    const group = placed
      .filter((p) => p.anchor === side)
      .sort((a, b) => a.labelY - b.labelY);

    /* Push down through the stack, then correct back up if it overflows */
    for (let i = 1; i < group.length; i++) {
      const gap = group[i].labelY - group[i - 1].labelY;
      if (gap < MIN_LABEL_SPACING) {
        group[i].labelY = group[i - 1].labelY + MIN_LABEL_SPACING;
      }
    }

    const overflow = group.at(-1)!.labelY - (HEIGHT - 14);
    if (overflow > 0) {
      for (const p of group) p.labelY -= overflow;
      for (let i = group.length - 2; i >= 0; i--) {
        const gap = group[i + 1].labelY - group[i].labelY;
        if (gap < MIN_LABEL_SPACING) {
          group[i].labelY = group[i + 1].labelY - MIN_LABEL_SPACING;
        }
      }
    }

    /*
     * A leader is needed whenever the label ends up away from its dot in
     * either axis — pushing labels out horizontally detaches them just as
     * much as decluttering them vertically does.
     */
    for (const p of group) {
      p.leader = Math.abs(p.labelX - p.x) > 12 || Math.abs(p.labelY - p.y) > 4;
    }
  }

  return placed;
}

/**
 * Ring labels sit on the south-south-east diagonal, the one sector with no
 * towns in it, instead of on the vertical axis where they collided with
 * Jevišovice and Moravský Krumlov.
 */
export function ringLabelPosition(km: number) {
  return polar(km, 163);
}

/**
 * Znojmo sits about 8 km from the Austrian border, which is why every town we
 * serve lies north and east of it. Saying so turns the empty southern half of
 * the circle from a layout problem into the explanation for itself.
 */
export const borderNote = {
  lines: ['jižně odsud', 'státní hranice'],
  position: polar(34, 199),
};
