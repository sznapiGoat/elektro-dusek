/**
 * Regenerates public/images/web/ from the untouched originals in
 * public/images/.
 *
 *   node scripts/prepare-images.mjs
 *
 * Run this after dropping new source photos in, then check the output before
 * committing. Originals are never modified.
 */
import { readdirSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const SRC = 'public/images/';
const OUT = 'public/images/web/';

/* The van shot is excluded on purpose — see the note in src/lib/images.ts. */
const EXCLUDE = ['428502329'];

/* Every 1440x1080 phone shot carries the camera watermark in the bottom ~10%. */
const WATERMARK_CROP = { left: 0, top: 0, width: 1440, height: 970 };

mkdirSync(OUT, { recursive: true });

const files = readdirSync(SRC).filter(
  (f) => f.endsWith('.jpg') && !EXCLUDE.some((p) => f.startsWith(p)),
);

for (const file of files) {
  const image = sharp(SRC + file);
  const { width, height } = await image.metadata();

  const pipeline =
    width === 1440 && height === 1080
      ? sharp(SRC + file).extract(WATERMARK_CROP)
      : sharp(SRC + file);

  await pipeline.jpeg({ quality: 87, mozjpeg: true }).toFile(OUT + file);
  console.log(
    `${file.slice(0, 18)}… ${width}x${height}` +
      (width === 1440 && height === 1080 ? ' → 1440x970 (watermark cropped)' : ' → recompressed'),
  );
}
