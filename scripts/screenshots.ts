/**
 * Capturas de pantalla de las cinco paginas, en movil y escritorio.
 *
 *   pnpm build && pnpm preview &
 *   pnpm shots
 *
 * Sirve para revisar el sitio sin abrir un navegador, y para comparar antes y
 * despues al cambiar la identidad visual de un cliente.
 *
 * Usa el Chromium que ya viene en el entorno. Las capturas van a
 * `.screenshots/`, que esta en .gitignore.
 */
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from 'playwright-core';

import { allRoutes } from '../src/lib/routes';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, '.screenshots');
const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4321';

/** Solo el idioma por defecto salvo que se pida todo: 5 paginas x 2 tamanos. */
const onlyDefaultLang = process.argv.includes('--all') ? false : true;

const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844, scale: 2 },
  { name: 'desktop', width: 1440, height: 900, scale: 1 },
] as const;

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
  args: ['--no-sandbox'],
});

const routes = allRoutes().filter((route) => (onlyDefaultLang ? route.lang === 'es' : true));

for (const viewport of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.scale,
    isMobile: viewport.name === 'mobile',
    hasTouch: viewport.name === 'mobile',
  });
  const page = await context.newPage();

  for (const route of routes) {
    const url = `${base}${route.path}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    // Las imagenes del sitio son `loading="lazy"`, asi que una captura de pagina
    // completa sale con huecos: las que nunca entraron al viewport ni empiezan a
    // cargar, y por lo tanto tampoco terminan nunca. Se pasan todas a `eager` y
    // recien ahi se espera la decodificacion.
    //
    // El codigo va como texto y no como funcion porque tsx compila con esbuild,
    // que inyecta un helper `__name` que dentro del navegador no existe.
    await page.evaluate(`(() => { for (const img of document.images) img.loading = 'eager'; })()`);

    // Se espera la carga y ademas la decodificacion: en paginas muy largas una
    // imagen cargada pero sin decodificar sale en blanco en la captura completa.
    //
    // El tope de la carrera es a proposito: sin el, una sola imagen que no
    // resuelva deja el script colgado para siempre.
    await page.evaluate(`Promise.race([
      Promise.all(Array.from(document.images).map((img) => img
        .decode()
        .catch(() => undefined))),
      new Promise((resolve) => setTimeout(resolve, 20000)),
    ])`);
    await page.waitForTimeout(400);

    const name = `${route.lang}-${route.page}-${viewport.name}.png`;
    await page.screenshot({ path: join(outDir, name), fullPage: true });
    console.log(`  ${name}`);
  }

  await context.close();
}

await browser.close();
console.log(`\nCapturas en .screenshots/ (${routes.length * VIEWPORTS.length} archivos).`);
