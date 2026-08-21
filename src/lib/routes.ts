import { site } from '../content/site';
import type { Lang, PageKey, SectionInstance } from '../content/types';

/**
 * Resolucion de rutas.
 *
 * Una sola fuente de verdad para: las rutas que emite el build, los enlaces del
 * header, el selector de idioma, los `hreflang`, los breadcrumbs y el sitemap.
 *
 * El i18n nativo de Astro no soporta slugs traducidos (asume mapeo 1:1 entre la
 * estructura de archivos y la URL en todos los idiomas), asi que `/servicios` y
 * `/en/services` se resuelven aqui a partir del manifiesto de `site.ts`.
 *
 * Consecuencia importante: el selector de idioma es correcto por construccion.
 * Cada ruta conoce su `PageKey`, asi que su equivalente en el otro idioma es un
 * lookup en el manifiesto, no una heuristica sobre la URL.
 */

export const LANGS = site.langs;
export const DEFAULT_LANG = site.defaultLang;
export const SITE_MODE = site.siteMode;
export const SITE_URL = site.url.replace(/\/+$/, '');

/** El otro idioma. Con dos idiomas alcanza; con mas, devuelve la lista completa. */
export const OTHER_LANGS: Record<Lang, Lang[]> = Object.fromEntries(
  LANGS.map((lang) => [lang, LANGS.filter((other) => other !== lang)]),
) as Record<Lang, Lang[]>;

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/** `''` para el idioma por defecto, `'en'` para los demas. */
export function langSegment(lang: Lang): string {
  return lang === DEFAULT_LANG ? '' : lang;
}

function joinPath(...parts: string[]): string {
  const joined = parts.filter((part) => part.length > 0).join('/');
  return joined.length === 0 ? '/' : `/${joined}`;
}

/** Ruta de la raiz de un idioma: `/` o `/en`. */
export function homePath(lang: Lang): string {
  return joinPath(langSegment(lang));
}

/**
 * Ruta publica de una pagina, sin slash final.
 *
 * - `multi-page`: `/servicios`, `/en/services`
 * - `single-page`: `/#servicios`, `/en#services`
 *
 * En one-page el slug hace doble trabajo como ancla, asi que no hay una tabla de
 * anclas aparte que se pueda desincronizar de los slugs.
 */
export function pathFor(page: PageKey, lang: Lang): string {
  const slug = site.pages[page].slug[lang];

  if (SITE_MODE === 'single-page') {
    const root = homePath(lang);
    return slug.length === 0 ? root : `${root}#${slug}`;
  }

  return joinPath(langSegment(lang), slug);
}

/** URL absoluta, para canonical, hreflang, sitemap y JSON-LD. */
export function urlFor(page: PageKey, lang: Lang): string {
  const path = pathFor(page, lang);
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/** Absolutiza cualquier ruta interna contra la URL canonica del sitio. */
export function absolute(path: string): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export interface RouteEntry {
  readonly page: PageKey;
  readonly lang: Lang;
  /** Ruta publica. `/` para la raiz. */
  readonly path: string;
  /** Valor del rest param de `[...path].astro`. `undefined` es la raiz. */
  readonly param: string | undefined;
  readonly sections: readonly SectionInstance[];
}

/**
 * Todas las rutas que emite el build.
 *
 * `multi-page`: 5 paginas x 2 idiomas = 10 rutas.
 * `single-page`: 1 pagina x 2 idiomas = 2 rutas, con las secciones apiladas.
 *
 * La usan `getStaticPaths()` y `sitemap.xml.ts`, asi que el sitemap no puede
 * quedar desalineado de lo que realmente se genero.
 */
export function allRoutes(): RouteEntry[] {
  const routes: RouteEntry[] = [];

  for (const lang of LANGS) {
    if (SITE_MODE === 'single-page') {
      routes.push({
        page: 'home',
        lang,
        path: homePath(lang),
        param: langSegment(lang) || undefined,
        sections: site.singlePage.sections,
      });
      continue;
    }

    for (const page of Object.keys(site.pages) as PageKey[]) {
      const def = site.pages[page];
      const param = [langSegment(lang), def.slug[lang]].filter((part) => part.length > 0).join('/');
      routes.push({
        page,
        lang,
        path: pathFor(page, lang),
        param: param.length === 0 ? undefined : param,
        sections: def.sections,
      });
    }
  }

  return routes;
}

/** Las paginas que realmente existen como ruta en el modo activo. */
export function routablePages(): PageKey[] {
  return SITE_MODE === 'single-page' ? ['home'] : (Object.keys(site.pages) as PageKey[]);
}

/**
 * Equivalentes de una pagina en cada idioma, para `hreflang` y el sitemap.
 * Siempre apunta a la ruta equivalente exacta, nunca al inicio.
 */
export function alternatesFor(page: PageKey): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((lang) => [lang, urlFor(page, lang)])) as Record<Lang, string>;
}

export interface NavItem {
  readonly page: PageKey;
  readonly href: string;
  readonly isActive: boolean;
}

/**
 * Items del header, en el orden de `navOrder`.
 * El estado activo sale de la ruta; en one-page hay una sola ruta, asi que no se
 * marca ninguno como activo (lo resuelve el ancla en la URL).
 */
export function navItems(lang: Lang, current: PageKey): NavItem[] {
  return site.navOrder
    .filter((page) => site.pages[page].inNav)
    .map((page) => ({
      page,
      href: pathFor(page, lang),
      isActive: SITE_MODE === 'multi-page' && page === current,
    }));
}

/**
 * Destino del selector de idioma: la ruta equivalente de la pagina actual en el
 * otro idioma. Desde `/servicios` va a `/en/services`, no a `/en`.
 */
export function switchLangHref(page: PageKey, target: Lang): string {
  return pathFor(page, target);
}

/**
 * Ancla que le corresponde a una seccion.
 * Solo las secciones marcadas con `anchorPage` en la composicion one-page reciben
 * ancla; en multi-pagina cada pagina ya es su propia URL.
 */
export function anchorForSection(section: SectionInstance, lang: Lang): string | undefined {
  if (!section.anchorPage) return undefined;
  const slug = site.pages[section.anchorPage].slug[lang];
  return slug.length === 0 ? undefined : slug;
}

/**
 * Ruta de una pagina mas un ancla interna, por ejemplo un servicio puntual.
 * En one-page el ancla del elemento gana, porque todo vive en la misma ruta:
 * `/servicios#bodas` en multi-pagina, `/#bodas` en one-page.
 */
export function pathWithAnchor(page: PageKey, lang: Lang, anchor: string): string {
  if (SITE_MODE === 'single-page') {
    return `${homePath(lang)}#${anchor}`;
  }
  return `${pathFor(page, lang)}#${anchor}`;
}
