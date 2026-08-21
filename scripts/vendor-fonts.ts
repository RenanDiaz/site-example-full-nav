/**
 * Copia los woff2 variables desde los paquetes de Fontsource a
 * `src/assets/fonts/`, para que el sitio los sirva desde su propio dominio.
 *
 * Se corre una sola vez (los archivos quedan versionados). Existe para que el
 * proximo cliente pueda cambiar de tipografia de forma reproducible:
 *   1. pnpm add -D @fontsource-variable/<familia>
 *   2. agregar la entrada aqui abajo
 *   3. pnpm fonts:vendor
 *   4. actualizar `fonts` en astro.config.ts y los tokens de theme.css
 *
 * Se vendoriza solo el subset `latin`, que cubre el espanol y el ingles
 * completos (acentos y la enie incluidos). Si algun cliente necesita
 * latin-ext, agregar el archivo correspondiente y una variante mas.
 */
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src/assets/fonts');

const FONTS = [
  {
    from: 'node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2',
    to: 'fraunces-variable-latin.woff2',
  },
  {
    from: 'node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2',
    to: 'figtree-variable-latin.woff2',
  },
] as const;

mkdirSync(outDir, { recursive: true });

for (const font of FONTS) {
  const src = join(root, font.from);
  if (!existsSync(src)) {
    throw new Error(`No se encontro ${font.from}. Corre pnpm install primero.`);
  }
  copyFileSync(src, join(outDir, font.to));
  console.log(`  ok  ${font.to}`);
}

console.log(`\n${FONTS.length} tipografias vendorizadas en src/assets/fonts/`);
