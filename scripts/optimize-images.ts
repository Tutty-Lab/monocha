import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
const folder = 'public/images';
await mkdir(`${folder}/responsive`, { recursive: true });
let original = 0, optimized = 0;
for (const file of await readdir(folder)) {
  if (!file.endsWith('.jpg')) continue;
  original += (await stat(`${folder}/${file}`)).size;
  for (const width of (file === "monocha-winter-studio.jpg" ? [480, 800, 1067, 1280] : [480, 800, 1067])) {
    const output = `${folder}/responsive/${file.slice(0, -4)}-${width}.webp`;
    const source = await stat(`${folder}/${file}`);
    const cached = await stat(output).catch(() => null);
    if (!cached || cached.mtimeMs < source.mtimeMs) await sharp(`${folder}/${file}`).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: file === "monocha-winter-studio.jpg" ? 92 : 80 }).toFile(output);
    if (width === 800) optimized += (await stat(output)).size;
  }
}
console.log(`Images: JPEG originals ${original} bytes; 800px WebP ${optimized} bytes (${Math.round((1 - optimized / original) * 100)}% smaller)`);

