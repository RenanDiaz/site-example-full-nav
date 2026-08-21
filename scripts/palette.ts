/**
 * Lectura de la paleta desde `src/styles/theme.css`.
 *
 * `theme.css` es la unica fuente de verdad del color. Los scripts que necesitan
 * color (iconos, imagenes de relleno, chequeo de contraste, guardia de
 * contenido) leen de aqui en lugar de tener su propia copia en hex, que es
 * exactamente el tipo de duplicado que se desincroniza en el cliente numero
 * tres.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'src/styles/theme.css'), 'utf8');

export type Rgb = [number, number, number];

/** oklch a sRGB lineal (sin gamma). Es lo que necesita el calculo de contraste. */
export function oklchToLinearSrgb(L: number, C: number, hDeg: number): Rgb {
  const h = (hDeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);

  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

export function linearSrgbToHex(rgb: Rgb): string {
  const channels = rgb.map((value) => {
    const clamped = Math.min(1, Math.max(0, value));
    const encoded = clamped <= 0.0031308 ? clamped * 12.92 : 1.055 * clamped ** (1 / 2.4) - 0.055;
    return Math.round(encoded * 255);
  });
  return `#${channels.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

const parsed = new Map<string, Rgb>();
const pattern = /--(color-[a-z0-9-]+):\s*oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/g;
for (const match of css.matchAll(pattern)) {
  const [, name, l, c, h] = match as unknown as [string, string, string, string, string];
  parsed.set(name, oklchToLinearSrgb(Number(l), Number(c), Number(h)));
}

/** Todos los tokens `--color-*` que theme.css declara en oklch. */
export const colorTokens: ReadonlyMap<string, Rgb> = parsed;

export function linear(name: string): Rgb {
  const value = parsed.get(name);
  if (!value) {
    throw new Error(
      `El token --${name} no esta en theme.css, o no esta declarado en oklch.\n` +
        `Disponibles: ${[...parsed.keys()].join(', ')}`,
    );
  }
  return value;
}

/** Un token de la paleta en hex, para SVG, PNG y `<meta name="theme-color">`. */
export function hex(name: string): string {
  return linearSrgbToHex(linear(name));
}
