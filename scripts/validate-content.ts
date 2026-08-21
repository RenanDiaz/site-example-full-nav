/**
 * Guardia de contenido.
 *
 *   pnpm validate   (corre solo dentro de `pnpm build`)
 *
 * Los tipos garantizan que las claves existan en los dos idiomas, pero no pueden
 * atrapar un `''`. Esto cierra ese hueco: recorre el contenido y falla el build
 * antes de compilar si encuentra algo que llegaria vacio a produccion.
 *
 * Que revisa:
 *   1. Textos vacios o solo espacios, en cualquier nivel del arbol.
 *   2. Listas de prosa con largo distinto entre espanol e ingles.
 *   3. Imagenes referenciadas que no existen en `src/assets/images/`.
 *   4. Formato de telefono, WhatsApp, correo, coordenadas y URL del sitio.
 *   5. Slugs duplicados dentro de un idioma, que darian dos rutas iguales.
 *   6. Coherencia del manifiesto: `navOrder` y `anchorPage` apuntando a paginas
 *      que existen.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { business } from '../src/content/business';
import { en } from '../src/content/en';
import { es } from '../src/content/es';
import { gallery } from '../src/content/gallery';
import { media } from '../src/content/media';
import { services } from '../src/content/services';
import { site } from '../src/content/site';
import { testimonials } from '../src/content/testimonials';
import type { Lang, PageKey } from '../src/content/types';
import { hex } from './palette';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imagesDir = join(root, 'src/assets/images');

const problems: string[] = [];

function fail(message: string): void {
  problems.push(message);
}

/* -------------------------------------------------------------------------- */
/* 1. Textos vacios                                                           */
/* -------------------------------------------------------------------------- */

function walkForEmptyStrings(value: unknown, path: string): void {
  if (typeof value === 'string') {
    if (value.trim().length === 0) {
      fail(`Texto vacio en ${path}`);
    }
    return;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) {
      fail(`Lista vacia en ${path}`);
    }
    value.forEach((item, index) => walkForEmptyStrings(item, `${path}[${index}]`));
    return;
  }
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      walkForEmptyStrings(child, `${path}.${key}`);
    }
  }
}

walkForEmptyStrings(es, 'es');
walkForEmptyStrings(en, 'en');
walkForEmptyStrings(services, 'services');
walkForEmptyStrings(testimonials, 'testimonials');
walkForEmptyStrings(gallery, 'gallery');
walkForEmptyStrings(media, 'media');
// `business.social` puede tener campos ausentes, pero no vacios.
walkForEmptyStrings(business, 'business');

/* -------------------------------------------------------------------------- */
/* 2. Largo de listas entre idiomas                                           */
/* -------------------------------------------------------------------------- */

/**
 * Los `Record<UnionCerrada, ...>` del diccionario ya garantizan paridad por
 * tipos. Las listas de prosa (los parrafos de la historia) no, porque el largo
 * puede diferir legitimamente al traducir. Aqui se avisa si difieren, que casi
 * siempre significa un parrafo olvidado.
 */
function compareShapes(a: unknown, b: unknown, path: string): void {
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      fail(
        `La lista ${path} tiene ${a.length} elementos en espanol y ${b.length} en ingles. ` +
          'Si es a proposito, ajusta este chequeo en scripts/validate-content.ts.',
      );
    }
    return;
  }
  if (a !== null && b !== null && typeof a === 'object' && typeof b === 'object') {
    for (const key of Object.keys(a as Record<string, unknown>)) {
      compareShapes(
        (a as Record<string, unknown>)[key],
        (b as Record<string, unknown>)[key],
        `${path}.${key}`,
      );
    }
  }
}

compareShapes(es, en, 'diccionario');

/* -------------------------------------------------------------------------- */
/* 3. Imagenes referenciadas                                                  */
/* -------------------------------------------------------------------------- */

const referenced = new Map<string, string>();
for (const [key, entry] of Object.entries(media)) {
  referenced.set(entry.file, `media.${key}.file`);
}
for (const service of services) {
  referenced.set(service.image, `services[${service.key}].image`);
}
for (const [index, item] of gallery.entries()) {
  referenced.set(item.image, `gallery[${index}].image`);
}

if (!existsSync(imagesDir)) {
  fail('No existe src/assets/images/. Corre `pnpm placeholders`.');
} else {
  const onDisk = new Set(readdirSync(imagesDir));
  for (const [file, where] of referenced) {
    if (!onDisk.has(file)) {
      fail(`${where} apunta a "${file}", que no existe en src/assets/images/. Corre \`pnpm placeholders\`.`);
    }
  }
  for (const file of onDisk) {
    if (/\.(jpe?g|png|webp|avif)$/i.test(file) && !referenced.has(file)) {
      fail(`src/assets/images/${file} no lo referencia nadie. Borralo o agregalo al contenido.`);
    }
  }
}

/* -------------------------------------------------------------------------- */
/* 4. Formato de los datos del negocio                                        */
/* -------------------------------------------------------------------------- */

if (!/^\+[1-9]\d{7,14}$/.test(business.phone)) {
  fail(`business.phone debe ir en formato E.164, por ejemplo +14075550182. Valor actual: "${business.phone}"`);
}
if (!/^\d{8,15}$/.test(business.whatsapp)) {
  fail(`business.whatsapp debe ser solo digitos, sin + ni espacios. Valor actual: "${business.whatsapp}"`);
}
if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(business.email)) {
  fail(`business.email no parece un correo valido: "${business.email}"`);
}
if (!/^[A-Z]{2}$/.test(business.address.country)) {
  fail(`business.address.country debe ser el codigo ISO de dos letras, por ejemplo US. Valor: "${business.address.country}"`);
}
if (Math.abs(business.coords.lat) > 90 || Math.abs(business.coords.lng) > 180) {
  fail('business.coords esta fuera de rango.');
}
if (business.hours.length === 0) {
  fail('business.hours esta vacio: el JSON-LD necesita al menos un horario.');
}
for (const [index, entry] of business.hours.entries()) {
  for (const time of [entry.open, entry.close]) {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
      fail(`business.hours[${index}] tiene una hora invalida: "${time}". Formato esperado HH:MM en 24 horas.`);
    }
  }
  if (entry.open >= entry.close) {
    fail(`business.hours[${index}] cierra antes de abrir (${entry.open} a ${entry.close}).`);
  }
}
if (!/^https:\/\/[^/]+$/.test(site.url)) {
  fail(`site.url debe ser https y sin slash final. Valor actual: "${site.url}"`);
}

/* -------------------------------------------------------------------------- */
/* 5 y 6. Coherencia del manifiesto de rutas                                  */
/* -------------------------------------------------------------------------- */

const pageKeys = Object.keys(site.pages) as PageKey[];

for (const lang of site.langs) {
  const seen = new Map<string, PageKey>();
  for (const page of pageKeys) {
    const slug = site.pages[page].slug[lang as Lang];
    if (slug !== slug.trim().toLowerCase() || /[^a-z0-9-]/.test(slug)) {
      fail(
        `El slug "${slug}" de ${page} en ${lang} tiene mayusculas, espacios o acentos. ` +
          'Usa minusculas, numeros y guiones (galeria, no galería).',
      );
    }
    const previous = seen.get(slug);
    if (previous !== undefined) {
      fail(`Los slugs de ${previous} y ${page} en ${lang} son iguales ("${slug}"): darian dos rutas identicas.`);
    }
    seen.set(slug, page);
  }
}

for (const page of site.navOrder) {
  if (!pageKeys.includes(page)) {
    fail(`navOrder incluye "${page}", que no existe en site.pages.`);
  }
}
for (const page of pageKeys) {
  if (site.pages[page].inNav && !site.navOrder.includes(page)) {
    fail(`La pagina "${page}" tiene inNav: true pero no aparece en navOrder, asi que no se veria en el header.`);
  }
  if (site.pages[page].sections.length === 0) {
    fail(`La pagina "${page}" no tiene secciones.`);
  }
}
if (site.singlePage.sections.length === 0) {
  fail('site.singlePage.sections esta vacio: el modo single-page produciria una pagina en blanco.');
}
for (const [index, section] of site.singlePage.sections.entries()) {
  if (section.anchorPage !== undefined && !pageKeys.includes(section.anchorPage)) {
    fail(`singlePage.sections[${index}].anchorPage apunta a "${section.anchorPage}", que no existe.`);
  }
}
// En one-page cada pagina del nav necesita una seccion que le sirva de destino.
const anchored = new Set(
  site.singlePage.sections.map((section) => section.anchorPage).filter((page): page is PageKey => page !== undefined),
);
for (const page of site.navOrder) {
  if (site.pages[page].inNav && !anchored.has(page)) {
    fail(
      `En modo single-page el enlace de "${page}" no tendria destino: ninguna seccion de ` +
        'site.singlePage.sections lo declara como anchorPage.',
    );
  }
}

/* -------------------------------------------------------------------------- */
/* 7. theme-color sincronizado con la paleta                                  */
/* -------------------------------------------------------------------------- */

/**
 * `<meta name="theme-color">` no acepta oklch en todos los navegadores, asi que
 * BaseLayout lleva el hex escrito. Este chequeo evita que quede con el color del
 * cliente anterior cuando alguien cambie la paleta.
 */
const layout = readFileSync(join(root, 'src/layouts/BaseLayout.astro'), 'utf8');
const themeColor = layout.match(/name="theme-color"\s+content="(#[0-9a-fA-F]{6})"/);
const expectedThemeColor = hex('color-surface');
if (!themeColor) {
  fail('No se encontro <meta name="theme-color"> en BaseLayout.astro.');
} else if (themeColor[1]?.toLowerCase() !== expectedThemeColor) {
  fail(
    `El theme-color de BaseLayout.astro dice ${themeColor[1]} pero --color-surface de ` +
      `theme.css es ${expectedThemeColor}. Corre \`pnpm icons\` y actualiza esa linea.`,
  );
}

/* -------------------------------------------------------------------------- */

if (problems.length > 0) {
  console.error(`\nEl contenido tiene ${problems.length} problema(s):\n`);
  for (const problem of problems) {
    console.error(`  -- ${problem}`);
  }
  console.error('');
  process.exit(1);
}

console.log(
  `Contenido validado: ${pageKeys.length} paginas, ${services.length} servicios, ` +
    `${gallery.length} fotos, ${testimonials.length} testimonios, ${referenced.size} imagenes.`,
);
