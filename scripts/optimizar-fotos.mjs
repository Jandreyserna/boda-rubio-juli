// Reduce las fotos originales (muy pesadas) a un tamaño apto para la web.
// Uso:  node scripts/optimizar-fotos.mjs [carpetaOrigen] [carpetaDestino] [carpetaMiniaturas]
// Por defecto lee ./images y escribe en ./src/assets/galeria (las fotos de la galería).
// Numérenlas (1.jpg, 2.jpg, …): la galería las muestra en ese orden.
// Solo procesa las fotos nuevas; añadan --forzar para regenerarlas todas.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const forzar = process.argv.includes('--forzar');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const srcDir = args[0] ?? 'images';
const outDir = args[1] ?? 'src/assets/galeria';
const previewDir = args[2]; // opcional: miniaturas para revisar

fs.mkdirSync(outDir, { recursive: true });
if (previewDir) fs.mkdirSync(previewDir, { recursive: true });

// "Screenshot_2026 Video Player(1).jpg.jpeg" → "screenshot_2026-video-player-1"
const nombreLimpio = (f) =>
  f
    .replace(/(\.(jpe?g|png|webp))+$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

// Huellas de las fotos ya optimizadas, para no repetir la misma foto con otro nombre
const huella = (buf) => crypto.createHash('md5').update(buf).digest('hex');
const existentes = new Map(
  fs
    .readdirSync(outDir)
    .filter((f) => f.endsWith('.jpg'))
    .map((f) => [huella(fs.readFileSync(path.join(outDir, f))), f]),
);

const files = fs.readdirSync(srcDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const f of files) {
  const base = nombreLimpio(f);
  const destino = path.join(outDir, `${base}.jpg`);
  if (!forzar && fs.existsSync(destino)) {
    console.log(`· ${f} ya existe, se omite`);
    continue;
  }
  const img = sharp(path.join(srcDir, f)).rotate();
  const meta = await img.metadata();
  const salida = await img
    .clone()
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  const igual = existentes.get(huella(salida));
  if (igual && igual !== `${base}.jpg`) {
    console.log(`· ${f} es la misma foto que ${igual}, se omite`);
    continue;
  }
  fs.writeFileSync(destino, salida);
  existentes.set(huella(salida), `${base}.jpg`);
  if (previewDir) {
    await img.clone().resize({ width: 800, height: 800, fit: 'inside' }).jpeg({ quality: 70 }).toFile(path.join(previewDir, `${base}.jpg`));
  }
  console.log(`✓ ${f} (${meta.width}x${meta.height}) → ${base}.jpg`);
}
