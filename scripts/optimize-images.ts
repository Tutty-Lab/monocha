import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import { dirname } from 'node:path';
import { homeImages, imageWidths } from '../src/imageWidths';
const folder = 'public/images';
await mkdir(`${folder}/responsive`, { recursive: true });
let original = 0, optimized = 0;
// JPEGs at the top of public/images, plus the approved homepage photos in public/images/home/<section>/.
const files = [...(await readdir(folder)).filter(file => file.endsWith('.jpg')), ...Object.keys(homeImages)];
for (const file of files) {
  const source = await stat(`${folder}/${file}`);
  original += source.size;
  const base = file.replace(/\.(jpg|png)$/, '');
  await mkdir(dirname(`${folder}/responsive/${base}`), { recursive: true });
  for (const width of imageWidths(file)) {
    const output = `${folder}/responsive/${base}-${width}.webp`;
    const cached = await stat(output).catch(() => null);
    // Resize and re-encode only: no crop, colour or content changes.
    if (!cached || cached.mtimeMs < source.mtimeMs) await sharp(`${folder}/${file}`).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: width > 1067 ? 84 : 80 }).toFile(output);
    if (width === 800) optimized += (await stat(output)).size;
  }
}
console.log(`Images: originals ${original} bytes; 800px WebP ${optimized} bytes (${Math.round((1 - optimized / original) * 100)}% smaller)`);
