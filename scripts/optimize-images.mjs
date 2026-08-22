import sharp from 'sharp';
import { readdirSync } from 'fs';
import path from 'path';

const dir = path.resolve('src/assets/san-carlos');
const files = readdirSync(dir).filter((f) => /\.(jpg|jpeg|png)$/i.test(f));

for (const file of files) {
  const inPath = path.join(dir, file);
  const outPath = path.join(dir, file.replace(/\.(jpg|jpeg|png)$/i, '.webp'));
  await sharp(inPath).resize({ width: 2200, withoutEnlargement: true }).webp({ quality: 78 }).toFile(outPath);
  console.log('optimized', file, '->', path.basename(outPath));
}
