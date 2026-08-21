/**
 * Verificacion de comportamiento del sitio construido.
 *
 *   pnpm build
 *   pnpm preview &
 *   pnpm verify
 *
 * No es una suite de tests unitarios: es la lista de cosas que en estos sitios
 * se rompen de verdad y que no se ven en el build. Corre sobre el `dist/` ya
 * servido, con un navegador real.
 *
 * Que comprueba:
 *   1. Las rutas del modo activo responden 200.
 *   2. El cambio de idioma lleva a la ruta EQUIVALENTE desde cada ruta, no al
 *      inicio. Es lo que mas facil se rompe y lo que mas se nota.
 *   3. `hreflang` y `canonical` correctos y coherentes con el manifiesto.
 *   4. El filtro de galeria filtra, no mueve el scroll y no ensucia el historial.
 *   5. El lightbox abre, navega y cierra con teclado.
 *   6. El menu movil abre, cierra con Escape y devuelve el foco.
 *   7. El formulario valida en cliente y marca los campos.
 *   8. Ninguna pagina tira errores de consola.
 */
import { chromium, type Browser, type Page } from 'playwright-core';

import { allRoutes, alternatesFor, DEFAULT_LANG, LANGS, pathFor, SITE_MODE, urlFor } from '../src/lib/routes';
import { site } from '../src/content/site';
import type { PageKey } from '../src/content/types';

const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4321';

const failures: string[] = [];
const checks: string[] = [];

function check(ok: boolean, label: string, detail = ''): void {
  if (ok) {
    checks.push(label);
    console.log(`  ok    ${label}`);
  } else {
    failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
    console.log(`  FALLA ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

const browser: Browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
  args: ['--no-sandbox'],
});

/** Envuelve una pagina y acumula errores de consola por ruta. */
function watchErrors(page: Page, errors: string[]): void {
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
}

const routes = allRoutes();
const consoleErrors: string[] = [];

/* -------------------------------------------------------------------------- */
console.log(`\n1. Rutas (${SITE_MODE}, ${routes.length} esperadas)\n`);
/* -------------------------------------------------------------------------- */

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktop.newPage();
watchErrors(page, consoleErrors);

for (const route of routes) {
  const response = await page.goto(`${base}${route.path}`, { waitUntil: 'domcontentloaded' });
  check(response?.status() === 200, `${route.path} responde 200`, `status ${response?.status()}`);
}

/* -------------------------------------------------------------------------- */
console.log('\n2. Cambio de idioma a la ruta equivalente\n');
/* -------------------------------------------------------------------------- */

for (const route of routes) {
  await page.goto(`${base}${route.path}`, { waitUntil: 'domcontentloaded' });

  const otherLang = LANGS.find((lang) => lang !== route.lang);
  if (!otherLang) continue;

  const expected = pathFor(route.page, otherLang);
  const href = await page.getAttribute(`header a[hreflang="${otherLang}"]`, 'href');

  check(
    href === expected,
    `desde ${route.path} el selector apunta a ${expected}`,
    `apunta a ${href}`,
  );

  // Y que ademas navegue de verdad, no solo que el href se vea bien.
  await page.click(`header a[hreflang="${otherLang}"]`);
  await page.waitForLoadState('domcontentloaded');
  const landed = new URL(page.url()).pathname;
  const expectedPath = expected.split('#')[0] ?? '/';
  check(landed === expectedPath, `desde ${route.path} aterriza en ${expectedPath}`, `aterrizo en ${landed}`);
}

/* -------------------------------------------------------------------------- */
console.log('\n3. Canonical y hreflang\n');
/* -------------------------------------------------------------------------- */

for (const route of routes) {
  await page.goto(`${base}${route.path}`, { waitUntil: 'domcontentloaded' });

  const canonical = await page.getAttribute('link[rel="canonical"]', 'href');
  check(canonical === urlFor(route.page, route.lang), `${route.path} canonical correcto`, `${canonical}`);

  const alternates = alternatesFor(route.page);
  for (const lang of LANGS) {
    const href = await page.getAttribute(`link[rel="alternate"][hreflang="${lang}"]`, 'href');
    check(href === alternates[lang], `${route.path} hreflang ${lang} correcto`, `${href}`);
  }

  const xDefault = await page.getAttribute('link[rel="alternate"][hreflang="x-default"]', 'href');
  check(xDefault === alternates[DEFAULT_LANG], `${route.path} x-default correcto`, `${xDefault}`);
}

/* -------------------------------------------------------------------------- */
console.log('\n4. Filtro de galeria\n');
/* -------------------------------------------------------------------------- */

const galleryPath = pathFor('gallery', DEFAULT_LANG).split('#')[0] ?? '/';
await page.goto(`${base}${galleryPath}`, { waitUntil: 'networkidle' });

const totalPhotos = await page.locator('[data-category]').count();
check(totalPhotos > 0, `la galeria tiene fotos`, `${totalPhotos}`);

const chipsVisible = await page.locator('[data-filters]').isVisible();
check(chipsVisible, 'los filtros aparecen cuando hay JavaScript');

// Se baja un poco para comprobar que filtrar no mueve el scroll.
await page.evaluate('window.scrollTo(0, 600)');
const scrollBefore = await page.evaluate('window.scrollY');
const historyBefore = await page.evaluate('window.history.length');

await page.click('[data-filter="weddings"]');
await page.waitForTimeout(150);

const visibleAfter = await page.locator('[data-category]:not([hidden])').count();
const weddings = await page.locator('[data-category="weddings"]').count();
check(visibleAfter === weddings, 'filtrar por bodas deja solo las bodas', `${visibleAfter} de ${weddings}`);

const scrollAfter = await page.evaluate('window.scrollY');
check(scrollAfter === scrollBefore, 'filtrar no mueve el scroll', `${scrollBefore} -> ${scrollAfter}`);

const historyAfter = await page.evaluate('window.history.length');
check(historyAfter === historyBefore, 'filtrar no agrega entradas al historial', `${historyBefore} -> ${historyAfter}`);

check(page.url().includes('cat=weddings'), 'el filtro queda en la URL para poder compartirla');

// Un enlace con el filtro puesto tiene que abrir ya filtrado.
await page.goto(`${base}${galleryPath}?cat=corporate`, { waitUntil: 'networkidle' });
const corporateVisible = await page.locator('[data-category]:not([hidden])').count();
const corporateTotal = await page.locator('[data-category="corporate"]').count();
check(
  corporateVisible === corporateTotal && corporateTotal > 0,
  'un enlace con ?cat= abre ya filtrado',
  `${corporateVisible} de ${corporateTotal}`,
);

/* -------------------------------------------------------------------------- */
console.log('\n5. Lightbox\n');
/* -------------------------------------------------------------------------- */

await page.goto(`${base}${galleryPath}`, { waitUntil: 'networkidle' });
await page.locator('[data-category] button').first().click();
await page.waitForTimeout(200);

check(await page.locator('dialog[open]').count() === 1, 'el lightbox abre');

const firstSrc = await page.getAttribute('dialog img', 'src');
await page.click('dialog [data-next]');
await page.waitForTimeout(150);
const secondSrc = await page.getAttribute('dialog img', 'src');
check(firstSrc !== secondSrc, 'la flecha siguiente cambia de foto');

const counterText = (await page.textContent('dialog [data-counter]')) ?? '';
check(/\d+/.test(counterText), 'el contador del lightbox se llena', counterText);

await page.keyboard.press('ArrowLeft');
await page.waitForTimeout(150);
check(await page.getAttribute('dialog img', 'src') === firstSrc, 'la flecha izquierda del teclado vuelve');

await page.keyboard.press('Escape');
await page.waitForTimeout(200);
check(await page.locator('dialog[open]').count() === 0, 'Escape cierra el lightbox');

/* -------------------------------------------------------------------------- */
console.log('\n6. Menu movil\n');
/* -------------------------------------------------------------------------- */

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
const mobilePage = await mobile.newPage();
watchErrors(mobilePage, consoleErrors);
await mobilePage.goto(`${base}/`, { waitUntil: 'domcontentloaded' });

check(!(await mobilePage.locator('[data-menu-panel]').isVisible()), 'el panel arranca cerrado');

await mobilePage.click('[data-menu-button]');
await mobilePage.waitForTimeout(150);
check(await mobilePage.locator('[data-menu-panel]').isVisible(), 'el boton abre el panel');
check(
  (await mobilePage.getAttribute('[data-menu-button]', 'aria-expanded')) === 'true',
  'aria-expanded refleja que esta abierto',
);

const navLinks = await mobilePage.locator('[data-menu-panel] nav a').count();
check(navLinks >= site.navOrder.length, 'el panel trae los enlaces de navegacion', `${navLinks}`);

await mobilePage.keyboard.press('Escape');
await mobilePage.waitForTimeout(150);
check(!(await mobilePage.locator('[data-menu-panel]').isVisible()), 'Escape cierra el panel');
check(
  await mobilePage.evaluate(`document.activeElement?.hasAttribute('data-menu-button')`),
  'al cerrar, el foco vuelve al boton',
);

// La barra inferior de acciones es la conversion principal en movil, asi que se
// mira esa barra en concreto y no cualquier enlace `tel:` de la pagina: el del
// header existe pero esta oculto por debajo de lg, y daria un falso positivo.
check(
  await mobilePage.locator('[data-action-bar] a[href^="tel:"]').isVisible(),
  'la barra inferior muestra el atajo de llamar en movil',
);
check(
  await mobilePage.locator('[data-action-bar] a[href*="wa.me"]').isVisible(),
  'la barra inferior muestra el atajo de WhatsApp en movil',
);
// Y el boton flotante es lo que lo reemplaza en escritorio: nunca los dos.
check(
  !(await mobilePage.locator('a[aria-label][href*="wa.me"].fixed.rounded-pill').isVisible()),
  'el boton flotante de WhatsApp no aparece en movil (lo cubre la barra)',
);

/* -------------------------------------------------------------------------- */
console.log('\n7. Validacion del formulario\n');
/* -------------------------------------------------------------------------- */

const contactPath = pathFor('contact', DEFAULT_LANG).split('#')[0] ?? '/';
await page.goto(`${base}${contactPath}`, { waitUntil: 'networkidle' });
await page.click('[data-submit]');
await page.waitForTimeout(200);

const shownErrors = await page.locator('[data-error-for]:not([hidden])').count();
check(shownErrors === 7, 'enviar vacio marca los siete campos', `marco ${shownErrors}`);
check(await page.locator('[data-alert]').isVisible(), 'aparece el resumen de error');
check(
  await page.evaluate(`document.activeElement?.getAttribute('name') === 'name'`),
  'el foco va al primer campo invalido',
);

// Con datos validos el cliente no debe marcar nada.
await page.fill('#name', 'Maria Rodriguez');
await page.fill('#email', 'maria@ejemplo.com');
await page.fill('#phone', '4075550100');
await page.selectOption('#eventType', 'wedding');
await page.fill('#eventDate', '2027-06-12');
await page.fill('#guests', '150');
await page.fill('#message', 'Boda en Winter Park, 150 invitados, servicio en mesa.');
const stillInvalid = await page.locator('[data-error-for]:not([hidden])').count();
check(stillInvalid === 0, 'con datos validos no queda ningun error marcado', `${stillInvalid}`);

// El honeypot se posiciona fuera de pantalla en lugar de `display: none`, que es
// el patron que los bots ya reconocen. Playwright considera "visible" cualquier
// cosa con caja, asi que se afirma lo que de verdad importa: que quede fuera del
// viewport, que no se pueda enfocar con teclado y que el lector de pantalla lo
// ignore.
const honeypot = await page.evaluate(`(() => {
  const field = document.querySelector('input[name="company"]');
  if (!field) return null;
  const box = field.getBoundingClientRect();
  return {
    offScreen: box.right < 0 || box.left > window.innerWidth,
    notFocusable: field.tabIndex === -1,
    hiddenFromAria: Boolean(field.closest('[aria-hidden="true"]')),
    noAutocomplete: field.getAttribute('autocomplete') === 'off',
  };
})()`) as Record<string, boolean> | null;
check(honeypot !== null, 'el honeypot existe en el formulario');
check(honeypot?.offScreen === true, 'el honeypot queda fuera de la pantalla');
check(honeypot?.notFocusable === true, 'el honeypot no se puede enfocar con teclado');
check(honeypot?.hiddenFromAria === true, 'el honeypot esta oculto para lectores de pantalla');
check(honeypot?.noAutocomplete === true, 'el honeypot no se autocompleta');

/* -------------------------------------------------------------------------- */
console.log('\n8. Consola limpia\n');
/* -------------------------------------------------------------------------- */

check(consoleErrors.length === 0, 'ninguna pagina tira errores de consola', consoleErrors.join(' | '));

await browser.close();

/* -------------------------------------------------------------------------- */

console.log(`\n${checks.length} comprobaciones pasadas, ${failures.length} fallidas.\n`);
if (failures.length > 0) {
  for (const failure of failures) console.error(`  -- ${failure}`);
  console.error('');
  process.exit(1);
}

const pages: PageKey[] = Object.keys(site.pages) as PageKey[];
console.log(`Verificado en modo ${SITE_MODE}: ${routes.length} rutas de ${pages.length} paginas.\n`);
