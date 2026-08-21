/**
 * Helpers de i18n. Español vive en la raíz (`/`), inglés en `/en/`.
 *
 * `routes` es la ÚNICA fuente de verdad de las rutas del sitio. De aquí salen
 * la navegación del header, el selector de idioma, el canonical, los hreflang,
 * las migas de pan y el sitemap. Agregar o quitar una página es editar esta
 * tabla (y el archivo en `src/pages/`), nada más.
 */
import type { Exact, Locale, LocalizedText } from './content/types';

export const locales: readonly Locale[] = ['es', 'en'];
export const defaultLocale: Locale = 'es';

/**
 * Las 5 páginas del paquete, con slug traducido por idioma.
 * Los slugs van traducidos (no compartidos): se lee mejor y ayuda en
 * búsquedas locales. Siempre con barra final, igual que los emite Astro.
 */
export const routes = {
  home: { es: '/', en: '/en/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  services: { es: '/servicios/', en: '/en/services/' },
  gallery: { es: '/galeria/', en: '/en/gallery/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof routes;

/** Orden de la navegación principal y de las migas de pan. */
export const navOrder: readonly PageKey[] = ['home', 'about', 'services', 'gallery', 'contact'];

/** Ruta de una página en un idioma. */
export function path(page: PageKey, locale: Locale): string {
  return routes[page][locale];
}

/**
 * Ruta EQUIVALENTE en el otro idioma — lo que usa el selector de idioma.
 * Desde `/servicios/` lleva a `/en/services/`, no al inicio.
 */
export function altPath(page: PageKey, locale: Locale): string {
  return routes[page][otherLocale(locale)];
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

/** Ruta raíz del idioma: `/` para es, `/en/` para en. */
export function localeHome(locale: Locale): string {
  return routes.home[locale];
}

/** Código BCP 47 para <html lang>, hreflang y og:locale. */
export const localeTag: Record<Locale, { lang: string; og: string }> = {
  es: { lang: 'es', og: 'es_US' },
  en: { lang: 'en', og: 'en_US' },
};

/** Resuelve un `LocalizedText` al idioma dado. */
export function lt(locale: Locale, text: LocalizedText): string {
  return text[locale];
}

/**
 * Candado: cada ruta de `routes` DEBE tener slug en los dos idiomas.
 * (El `satisfies` de arriba ya lo exige; esto deja el error explícito si
 * alguien afloja el `satisfies`.)
 */
type _RoutesAreBilingual = Exact<keyof (typeof routes)[PageKey], Locale>;
const _routesAreBilingual: _RoutesAreBilingual = true;
void _routesAreBilingual;
