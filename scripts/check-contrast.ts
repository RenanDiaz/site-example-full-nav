/**
 * Verifica el contraste WCAG de la paleta de `src/styles/theme.css`.
 *
 *   pnpm exec tsx scripts/check-contrast.ts
 *
 * Lee los tokens `--color-*` directamente del archivo, convierte de oklch a sRGB
 * y calcula el ratio de cada par que de verdad se usa en el sitio. Asi el
 * contraste se verifica sobre la fuente, y al cambiar la paleta para un cliente
 * nuevo alcanza con volver a correr esto.
 *
 * Umbrales WCAG 2.1: 4.5 para texto normal (AA), 3.0 para texto grande y para
 * elementos de interfaz (AA large).
 */
import { linear, type Rgb } from './palette';

/* ------------------------- calculo de contraste --------------------------- */

/** Luminancia relativa WCAG a partir de sRGB lineal. */
function relativeLuminance([r, g, b]: Rgb): number {
  const clamp = (value: number): number => Math.min(1, Math.max(0, value));
  return 0.2126 * clamp(r) + 0.7152 * clamp(g) + 0.0722 * clamp(b);
}

function contrast(a: string, b: string): number {
  const la = relativeLuminance(linear(a));
  const lb = relativeLuminance(linear(b));
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/* ------------------------------ los pares -------------------------------- */

interface Pair {
  readonly fg: string;
  readonly bg: string;
  /** 4.5 texto normal, 3 texto grande o elemento de interfaz. */
  readonly min: number;
  readonly use: string;
}

const PAIRS: readonly Pair[] = [
  { fg: 'color-text', bg: 'color-surface', min: 4.5, use: 'texto de lectura sobre el fondo' },
  { fg: 'color-text', bg: 'color-surface-raised', min: 4.5, use: 'texto dentro de tarjetas' },
  { fg: 'color-muted', bg: 'color-surface', min: 4.5, use: 'bajadas y pies de foto' },
  { fg: 'color-muted', bg: 'color-surface-raised', min: 4.5, use: 'texto secundario en tarjetas' },
  { fg: 'color-primary', bg: 'color-surface', min: 4.5, use: 'enlaces y titulos' },
  { fg: 'color-primary', bg: 'color-surface-raised', min: 4.5, use: 'enlaces en tarjetas' },
  { fg: 'color-on-primary', bg: 'color-primary', min: 4.5, use: 'texto de los botones principales' },
  { fg: 'color-on-deep', bg: 'color-surface-deep', min: 4.5, use: 'texto sobre franjas oscuras' },
  { fg: 'color-on-deep-muted', bg: 'color-surface-deep', min: 4.5, use: 'texto secundario en franjas oscuras' },
  { fg: 'color-accent', bg: 'color-surface-deep', min: 3, use: 'acento sobre franjas oscuras' },
  { fg: 'color-error', bg: 'color-surface', min: 4.5, use: 'mensajes de error del formulario' },
  { fg: 'color-error', bg: 'color-surface-raised', min: 4.5, use: 'errores dentro del formulario' },
  { fg: 'color-primary', bg: 'color-line', min: 3, use: 'foco de teclado sobre separadores' },
];

let failed = 0;
console.log('\nContraste de la paleta (WCAG 2.1)\n');
for (const pair of PAIRS) {
  const ratio = contrast(pair.fg, pair.bg);
  const ok = ratio >= pair.min;
  if (!ok) failed += 1;
  const mark = ok ? 'AA  ' : 'FALLA';
  console.log(
    `  ${mark} ${ratio.toFixed(2).padStart(5)} : ${pair.min}  ` +
      `${pair.fg} sobre ${pair.bg}  (${pair.use})`,
  );
}

/* Los tokens declarados como "solo ornamento" tienen que fallar como texto:
   si alguien los aclara u oscurece hasta volverlos usables, este chequeo lo
   avisa para que se actualice el comentario de theme.css. */
console.log('\nTokens marcados como solo-ornamento (deben quedar por debajo de 4.5):\n');
for (const name of ['color-accent', 'color-primary-soft']) {
  const ratio = contrast(name, 'color-surface');
  const consistent = ratio < 4.5;
  console.log(
    `  ${consistent ? 'ok   ' : 'REVISAR'} ${ratio.toFixed(2).padStart(5)}  ${name} sobre color-surface`,
  );
  if (!consistent) {
    console.log(
      `         ${name} ya pasa AA como texto: actualiza el comentario en theme.css.`,
    );
  }
}

if (failed > 0) {
  console.error(`\n${failed} par(es) no llegan al minimo. Ajusta theme.css.\n`);
  process.exit(1);
}
console.log('\nTodos los pares en uso pasan su umbral.\n');
