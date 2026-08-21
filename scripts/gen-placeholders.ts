/**
 * Genera las imagenes de relleno.
 *
 *   pnpm placeholders
 *
 * Escribe un JPEG por cada entrada del manifiesto, con el nombre y las
 * dimensiones definitivos. Eso hace que:
 *
 *   - el build sea hermetico (no depende de una red externa),
 *   - las dimensiones sean las reales, asi que no hay layout shift ni sorpresas
 *     de Lighthouse cuando entren las fotos de verdad,
 *   - `pnpm fetch:photos` solo tenga que sobrescribir archivos, sin tocar una
 *     linea de contenido.
 *
 * Los rellenos estan pintados en la paleta de `theme.css` y rotulados, para que
 * nadie los confunda con la foto final ni los publique por descuido.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

import { IMAGES } from './image-manifest';
import { hex } from './palette';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src/assets/images');

/**
 * Gradientes derivados de los tokens de `theme.css`, no escritos en hex aqui:
 * asi los rellenos salen en la paleta del cliente y no en la del anterior.
 */
const PALETTE: ReadonlyArray<readonly [string, string]> = [
  [hex('color-primary'), hex('color-accent')],
  [hex('color-surface-deep'), hex('color-primary-soft')],
  [hex('color-primary'), hex('color-primary-soft')],
  [hex('color-surface-deep'), hex('color-accent')],
  [hex('color-primary-soft'), hex('color-accent')],
];

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (char) => {
    switch (char) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case "'": return '&apos;';
      default: return '&quot;';
    }
  });
}

function svgFor(label: string, width: number, height: number, index: number): string {
  const [from, to] = PALETTE[index % PALETTE.length] as readonly [string, string];
  const angle = (index * 37) % 180;
  const badge = Math.max(11, Math.round(width / 62));
  const title = Math.max(20, Math.round(width / 22));
  const pad = Math.round(width / 22);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs>
    <linearGradient id="g" gradientTransform="rotate(${angle} 0.5 0.5)">
      <stop offset="0%" stop-color="${from}"/>
      <stop offset="100%" stop-color="${to}"/>
    </linearGradient>
    <pattern id="p" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <line x1="0" y1="0" x2="0" y2="46" stroke="#ffffff" stroke-opacity="0.055" stroke-width="16"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#p)"/>
  <circle cx="${width * 0.72}" cy="${height * 0.3}" r="${Math.min(width, height) * 0.26}"
          fill="#ffffff" fill-opacity="0.06"/>
  <text x="${pad}" y="${height - pad - title * 1.5}" font-family="Georgia, serif"
        font-size="${title}" fill="#ffffff" fill-opacity="0.94">${escapeXml(label)}</text>
  <text x="${pad}" y="${height - pad}" font-family="Helvetica, Arial, sans-serif"
        font-size="${badge}" letter-spacing="${badge * 0.16}" fill="#ffffff" fill-opacity="0.72"
        >FOTO DE MUESTRA — REEMPLAZAR CON pnpm fetch:photos</text>
</svg>`;
}

mkdirSync(outDir, { recursive: true });

let written = 0;
for (const [index, spec] of IMAGES.entries()) {
  const svg = svgFor(spec.label, spec.width, spec.height, index);
  const buffer = await sharp(Buffer.from(svg))
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  writeFileSync(join(outDir, spec.file), buffer);
  written += 1;
}

console.log(`${written} imagenes de relleno generadas en src/assets/images/`);
console.log('Corre `pnpm fetch:photos` para reemplazarlas por fotos reales.');
