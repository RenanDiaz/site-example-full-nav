/**
 * Genera favicon, apple-touch-icon y manifest desde la paleta de `theme.css`.
 *
 *   pnpm icons
 *
 * Se lee el color directamente de los tokens, asi que al cambiar la identidad
 * para un cliente nuevo los iconos salen del mismo color que el sitio en lugar
 * de quedar con la marca del anterior.
 *
 * El monograma son las iniciales de `business.displayName`, tambien tomadas del
 * contenido y no escritas a mano aqui.
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

import { business } from '../src/content/business';
import { hex } from './palette';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');

const primary = hex('color-primary');
const surface = hex('color-surface');
const accent = hex('color-accent');
const onPrimary = hex('color-on-primary');

/* ------------------------------ el monograma ----------------------------- */

const initials = business.displayName
  .split(/\s+/)
  .slice(0, 2)
  .map((word) => [...word][0]?.toUpperCase() ?? '')
  .join('');

function iconSvg(size: number, radiusRatio: number): string {
  const radius = size * radiusRatio;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="${primary}"/>
  <rect x="${size * 0.085}" y="${size * 0.085}" width="${size * 0.83}" height="${size * 0.83}"
        rx="${radius * 0.72}" fill="none" stroke="${accent}" stroke-width="${size * 0.028}"/>
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="central"
        font-family="Georgia, 'Times New Roman', serif" font-weight="600"
        font-size="${size * 0.44}" fill="${onPrimary}" letter-spacing="${size * 0.01}"
        >${initials}</text>
</svg>`;
}

writeFileSync(join(publicDir, 'favicon.svg'), `${iconSvg(64, 0.18)}\n`);

// El .ico lo piden todavia navegadores viejos y algunos agregadores.
const ico = await sharp(Buffer.from(iconSvg(64, 0.18))).png().toBuffer();
writeFileSync(join(publicDir, 'favicon.ico'), ico);

// Apple no respeta transparencia ni esquinas: cuadrado completo, sin radio.
const apple = await sharp(Buffer.from(iconSvg(180, 0))).png().toBuffer();
writeFileSync(join(publicDir, 'apple-touch-icon.png'), apple);

for (const size of [192, 512]) {
  const png = await sharp(Buffer.from(iconSvg(size, 0.18))).png().toBuffer();
  writeFileSync(join(publicDir, `icon-${size}.png`), png);
}

const manifest = {
  name: business.legalName,
  short_name: business.displayName,
  start_url: '/',
  display: 'browser',
  background_color: surface,
  theme_color: surface,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
};
writeFileSync(join(publicDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`);

console.log(`Iconos generados con la paleta actual (primary ${primary}, surface ${surface}).`);
console.log(`Monograma: ${initials}`);
console.log(`\nEl <meta name="theme-color"> de BaseLayout.astro debe decir: ${surface}`);
