// Reduce las fotos originales (muy pesadas) a un tamaño apto para la web.
// Uso:  node scripts/optimizar-fotos.mjs [carpetaOrigen] [carpetaDestino]
// Por defecto lee ./images y escribe en ./src/assets/fotos
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const srcDir = process.argv[2] ?? 'images';
const outDir = process.argv[3] ?? 'src/assets/fotos';
const previewDir = process.argv[4]; // opcional: miniaturas para revisar

fs.mkdirSync(outDir, { recursive: true });
if (previewDir) fs.mkdirSync(previewDir, { recursive: true });

const files = fs.readdirSync(srcDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const f of files) {
  const base = f.replace(/\.(jpe?g|png|webp)$/gi, '').replace(/\.(jpe?g|png|webp)$/gi, '').toLowerCase();
  const img = sharp(path.join(srcDir, f)).rotate();
  const meta = await img.metadata();
  await img
    .clone()
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(outDir, `${base}.jpg`));
  if (previewDir) {
    await img.clone().resize({ width: 800, height: 800, fit: 'inside' }).jpeg({ quality: 70 }).toFile(path.join(previewDir, `${base}.jpg`));
  }
  console.log(`✓ ${f} (${meta.width}x${meta.height}) → ${base}.jpg`);
}
