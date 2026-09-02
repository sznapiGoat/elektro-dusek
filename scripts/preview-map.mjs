/**
 * Renders the service-area diagram to a PNG so the layout can be checked
 * without a browser.
 *
 *   node scripts/preview-map.mjs [out.png]
 */
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

import {
  borderNote,
  CX,
  CY,
  HEIGHT,
  RADIUS,
  RINGS,
  WIDTH,
  layoutTowns,
  polar,
  ringLabelPosition,
} from '../src/lib/service-area.ts';

const out = process.argv[2] ?? 'map-preview.png';
const placed = layoutTowns();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const p = [];

p.push(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="sans-serif">`,
);
p.push(`<rect width="${WIDTH}" height="${HEIGHT}" fill="#FFFDF8"/>`);

for (const km of RINGS) {
  const r = (km / 50) * RADIUS;
  p.push(
    `<circle cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="#E4DDD0" stroke-width="1"${
      km === 50 ? '' : ' stroke-dasharray="3 5"'
    }/>`,
  );
}

for (const t of placed) {
  p.push(`<line x1="${CX}" y1="${CY}" x2="${t.x}" y2="${t.y}" stroke="#E4DDD0"/>`);
}

borderNote.lines.forEach((line, i) => {
  p.push(
    `<text x="${borderNote.position.x.toFixed(1)}" y="${(borderNote.position.y + i * 15).toFixed(1)}" text-anchor="middle" fill="#565D66" font-size="11" letter-spacing="0.04em">${line}</text>`,
  );
});

for (const km of RINGS) {
  const { x, y } = ringLabelPosition(km);
  p.push(
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" fill="#565D66" font-size="10" letter-spacing="0.08em" stroke="#FFFDF8" stroke-width="3.5" paint-order="stroke">${km} KM</text>`,
  );
}

for (const t of placed) {
  if (t.leader) {
    const lx = t.anchor === 'start' ? t.labelX - 5 : t.labelX + 5;
    p.push(
      `<path d="M${t.x.toFixed(1)} ${t.y.toFixed(1)} L${lx.toFixed(1)} ${(t.labelY - 3.5).toFixed(1)}" stroke="#D8CEBC" stroke-width="1" fill="none"/>`,
    );
  }
  p.push(`<circle cx="${t.x.toFixed(1)}" cy="${t.y.toFixed(1)}" r="3" fill="#BE3A22"/>`);
  p.push(
    `<text x="${t.labelX.toFixed(1)}" y="${t.labelY.toFixed(1)}" text-anchor="${t.anchor}" fill="#565D66" font-size="11.5" stroke="#FFFDF8" stroke-width="3" paint-order="stroke">${esc(t.name)}</text>`,
  );
}

p.push(
  `<circle cx="${CX}" cy="${CY}" r="15" fill="none" stroke="#BE3A22" stroke-width="1" opacity="0.35"/>`,
);
p.push(`<circle cx="${CX}" cy="${CY}" r="8" fill="#BE3A22"/>`);
p.push(
  `<text x="${CX}" y="${CY - 24}" text-anchor="middle" fill="#16191D" font-size="14" font-weight="700" stroke="#FFFDF8" stroke-width="4" paint-order="stroke">Znojmo</text>`,
);
p.push('</svg>');

const svg = p.join('');
writeFileSync(out.replace(/\.png$/, '.svg'), svg);
await sharp(Buffer.from(svg), { density: 300 }).resize({ width: 1100 }).png().toFile(out);
console.log('wrote', out);
