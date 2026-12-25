// Existing Tayanch artwork only: encode smaller responsive delivery variants.
// Do not replace the original WebP files; no network or new imagery.
// Generate: node scripts/home-rasmlarni-moslash.mjs
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const papka = new URL('../public/rasmlar/bino/', import.meta.url);
const bins = [
  ['bino', [384, 576, 640]],
  ...['top-admission', 'sat', 'ielts', 'eyuf', 'ai-academy', 'ravon-nutq'].map(slug => [slug, [320, 480]]),
];
for (const [slug, kengliklar] of bins) {
  const input = await readFile(new URL(slug + '.webp', papka));
  const meta = await sharp(input).metadata();
  if (meta.format !== 'webp' || !meta.width || !meta.height || !meta.hasAlpha) {
    throw new Error('Original WebP/alpha expected: ' + slug);
  }
  for (const width of kengliklar) {
    if (width >= meta.width) throw new Error('No upscale: ' + slug);
    const data = await sharp(input).resize({width, withoutEnlargement: true})
      .webp({ quality: 80, alphaQuality: 100, effort: 6 }).toBuffer();
    const actual = await sharp(data).metadata();
    if (actual.width !== width || actual.height !== Math.round(meta.height * width / meta.width) ||
        !actual.hasAlpha || data.length >= input.length) {
      throw new Error('Invalid or larger delivery variant: ' + slug + '-' + width);
    }
    await writeFile(new URL(slug + '-' + width + '.webp', papka), data);
    console.log(slug, width, data.length, 'B, original', input.length, 'B');
  }
}
