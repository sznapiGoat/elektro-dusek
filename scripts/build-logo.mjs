/**
 * Generates the Elektro Dušek wordmark as outlines.
 *
 *   node scripts/build-logo.mjs <path-to-Montserrat-ExtraBold.ttf>
 *
 * The mark is a cleanup of the company's real van livery: red DUŠEK over
 * black ELEKTRO, with a lightning bolt standing in for the caron on the Š.
 * Converting to paths means the logo needs no webfont at runtime and stays
 * identical everywhere.
 *
 * Writes src/components/logo-paths.ts, consumed by <Logo />. Rerun only if
 * the wordmark itself changes.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import opentype from 'opentype.js';

const fontPath = process.argv[2];
if (!fontPath) throw new Error('Pass the path to Montserrat ExtraBold .ttf');

const font = opentype.parse(readFileSync(fontPath).buffer);
const SIZE = 100;
const unitsPerEm = font.unitsPerEm;
const capRatio = font.tables.os2.sCapHeight / unitsPerEm;

/*
 * opentype.js caches per-glyph path state, so calling glyph.getPath() a second
 * time for the same character at a different size corrupts the result into NaN
 * coordinates. Each glyph is therefore read exactly once, at em size and at the
 * origin, deep-copied, and positioned by our own transform below.
 */
const glyphCache = new Map();

function glyphCommands(ch) {
  if (!glyphCache.has(ch)) {
    const glyph = font.charToGlyph(ch);
    const commands = glyph.getPath(0, 0, unitsPerEm).commands.map((c) => ({ ...c }));
    glyphCache.set(ch, { commands, advance: glyph.advanceWidth / unitsPerEm });
  }
  return glyphCache.get(ch);
}

const n = (v) => Number(v.toFixed(2));

/** Lays out a string glyph by glyph so tracking is explicit. */
function trackedPath(text, tracking, size, x = 0, y = 0) {
  const scale = size / unitsPerEm;
  const parts = [];
  let cursor = x;

  for (const ch of text) {
    const { commands, advance } = glyphCommands(ch);
    const tx = (v) => n(v * scale + cursor);
    const ty = (v) => n(v * scale + y);

    for (const c of commands) {
      if (c.type === 'M') parts.push(`M${tx(c.x)} ${ty(c.y)}`);
      else if (c.type === 'L') parts.push(`L${tx(c.x)} ${ty(c.y)}`);
      else if (c.type === 'Q') parts.push(`Q${tx(c.x1)} ${ty(c.y1)} ${tx(c.x)} ${ty(c.y)}`);
      else if (c.type === 'C')
        parts.push(`C${tx(c.x1)} ${ty(c.y1)} ${tx(c.x2)} ${ty(c.y2)} ${tx(c.x)} ${ty(c.y)}`);
      else if (c.type === 'Z') parts.push('Z');
    }
    cursor += advance * size + tracking;
  }

  return { d: parts.join(''), width: cursor - x - tracking };
}

/* Top line: DUSEK — the caron is replaced by the bolt, so the plain S is used */
const TOP_TRACKING = 1.5;
const top = trackedPath('DUSEK', TOP_TRACKING, SIZE);

/*
 * Bottom line: ELEKTRO set to the same optical width as DUŠEK.
 *
 * Matching by tracking alone would need roughly -20 units and collapse the
 * letters into each other, so the size is solved for instead and a small
 * positive tracking is kept for legibility at the smaller size. Result is a
 * proper stacked lockup — family name dominant, descriptor beneath — rather
 * than the van's two mismatched widths.
 */
const BOTTOM_TRACKING = 3;
const unitWidth = trackedPath('ELEKTRO', 0, SIZE).width;
const bottomSize =
  ((top.width - BOTTOM_TRACKING * ('ELEKTRO'.length - 1)) / unitWidth) * SIZE;

/* Cap height drives the vertical rhythm, so the gap is set optically once */
const LINE_GAP = 21;
const bottomBaseline = LINE_GAP + capRatio * bottomSize;
const bottom = trackedPath('ELEKTRO', BOTTOM_TRACKING, bottomSize, 0, bottomBaseline);

const capHeight = capRatio * SIZE;

/* Where the S sits, so the bolt can be centred over it */
let cursor = 0;
let sCentre = 0;
for (const ch of 'DUSEK') {
  const w = glyphCommands(ch).advance * SIZE;
  if (ch === 'S') sCentre = cursor + w / 2;
  cursor += w + TOP_TRACKING;
}

/*
 * The bolt replaces the caron on the Š. Drawn in a unit box and mapped over
 * the S so it reads as a diacritic, not as a letter crashing into the word.
 */
const BOLT = [
  [0.62, 0], [0.0, 0.58], [0.38, 0.58],
  [0.3, 1.0], [1.0, 0.4], [0.6, 0.4],
];
const boltW = 32;
const boltH = 34;
const boltGap = 10;
const boltX = sCentre - boltW / 2;
const boltY = -capHeight - boltGap - boltH;
const boltPath =
  BOLT.map(([bx, by], i) =>
    `${i === 0 ? 'M' : 'L'} ${(boltX + bx * boltW).toFixed(2)} ${(boltY + by * boltH).toFixed(2)}`,
  ).join(' ') + ' Z';

const PAD = 8;
const minY = boltY - PAD;
const maxY = bottomBaseline + PAD;
const viewBox = `${-PAD} ${minY.toFixed(2)} ${(top.width + PAD * 2).toFixed(2)} ${(maxY - minY).toFixed(2)}`;

for (const [name, d] of [['DUSEK', top.d], ['ELEKTRO', bottom.d], ['bolt', boltPath]]) {
  if (d.includes('NaN')) throw new Error(`${name} path contains NaN`);
}

console.log('metrics');
console.log('  DUSEK   width', top.width.toFixed(2), 'size', SIZE, 'tracking', TOP_TRACKING);
console.log('  ELEKTRO width', bottom.width.toFixed(2), 'size', bottomSize.toFixed(2), 'tracking', BOTTOM_TRACKING);
console.log('  cap height', capHeight.toFixed(2), '| S centre', sCentre.toFixed(2));
console.log('  viewBox', viewBox);

const out = `/**
 * GENERATED by scripts/build-logo.mjs — do not edit by hand.
 *
 * Montserrat ExtraBold (SIL Open Font License) converted to outlines, so the
 * wordmark renders identically without loading a webfont.
 */

export const logoViewBox = '${viewBox}';

/** DUŠEK — set in the brand red */
export const logoWordmark =
  '${top.d}';

/** The bolt standing in for the caron on the Š */
export const logoBolt =
  '${boltPath}';

/** ELEKTRO — width-matched to the wordmark above */
export const logoDescriptor =
  '${bottom.d}';
`;

writeFileSync('src/components/logo-paths.ts', out);
console.log('\nwrote src/components/logo-paths.ts —', out.length, 'bytes');
