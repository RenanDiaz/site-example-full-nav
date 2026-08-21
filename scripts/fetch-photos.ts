/**
 * Reemplaza las imagenes de relleno por fotos reales.
 *
 *   pnpm fetch:photos
 *
 * Descarga el set curado de Unsplash y lo escribe sobre los mismos nombres de
 * archivo que ya usa el contenido, recortado a las dimensiones del manifiesto.
 * No hay que tocar `src/content/`: los nombres no cambian.
 *
 * Requiere salida a internet hacia images.unsplash.com. Si un entorno la
 * bloquea, el script dice exactamente que archivos no pudo traer y deja los
 * rellenos anteriores en su lugar, en lugar de escribir archivos a medias.
 *
 * Para un cliente real esto no se usa: se copian las fotos del cliente sobre
 * `src/assets/images/` con esos mismos nombres, o se cambian los nombres en
 * `src/content/gallery.ts` y `src/content/media.ts`.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

import { IMAGES } from './image-manifest';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src/assets/images');

mkdirSync(outDir, { recursive: true });

const failures: Array<{ file: string; reason: string }> = [];
let written = 0;

for (const spec of IMAGES) {
  // `crop=entropy` centra el recorte en la parte con mas informacion, que para
  // fotos de comida y de eventos acierta mucho mas que el centro geometrico.
  const url =
    `https://images.unsplash.com/${spec.unsplashId}` +
    `?w=${spec.width}&h=${spec.height}&fit=crop&crop=entropy&q=82&fm=jpg`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      failures.push({ file: spec.file, reason: `HTTP ${response.status}` });
      continue;
    }

    const source = Buffer.from(await response.arrayBuffer());
    // Se reprocesa con sharp para garantizar las dimensiones exactas del
    // manifiesto, sin depender de que el CDN respete los parametros.
    const buffer = await sharp(source)
      .resize(spec.width, spec.height, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();

    writeFileSync(join(outDir, spec.file), buffer);
    written += 1;
    console.log(`  ok  ${spec.file}`);
  } catch (error) {
    failures.push({ file: spec.file, reason: error instanceof Error ? error.message : String(error) });
  }
}

console.log(`\n${written} de ${IMAGES.length} fotos descargadas.`);

if (failures.length > 0) {
  console.error(`\n${failures.length} no se pudieron traer (quedaron los rellenos anteriores):`);
  for (const failure of failures) {
    console.error(`  -- ${failure.file}: ${failure.reason}`);
  }
  console.error(
    '\nSi el entorno bloquea images.unsplash.com, corre este script desde una' +
      '\nmaquina con salida a internet, o copia las fotos del cliente a' +
      '\nsrc/assets/images/ con esos mismos nombres.',
  );
  process.exit(1);
}

console.log('Las fotos de muestra fueron reemplazadas. Corre `pnpm build` para verlas.');
