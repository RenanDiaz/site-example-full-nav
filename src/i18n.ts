/**
 * Helpers de i18n. Español vive en la raíz (`/`), inglés en `/en/`.
 *
 * `routes` es la ÚNICA fuente de verdad de las rutas del sitio. De aquí salen
 * la navegación del header, el selector de idioma, el canonical, los hreflang,
 * las migas de pan y el sitemap. Agregar o quitar una página es editar esta
 * tabla (y el archivo en `src/pages/`), nada más.
 */
import { en } from './content/en';
import type { Messages } from './content/es';
import { es } from './content/es';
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

const messages: Record<Locale, Messages> = { es, en };

/** Todos los textos del idioma dado. */
export function useTranslations(locale: Locale): Messages {
  return messages[locale];
}

/** Resuelve un `LocalizedText` al idioma dado. */
export function lt(locale: Locale, text: LocalizedText): string {
  return text[locale];
}

/* ─── Candados de build ──────────────────────────────────────────────────────
 * Ninguno de estos dos genera código: si dejan de cumplirse, `astro check`
 * falla señalando la clave exacta que sobra o falta.
 */

/** Cada ruta de `routes` DEBE tener slug en los dos idiomas. */
const _routesAreBilingual: Exact<keyof (typeof routes)[PageKey], Locale> = true;
void _routesAreBilingual;

/**
 * Cada página DEBE tener sus meta escritas en ambos idiomas, y no puede haber
 * meta de una página que no exista en `routes`. Agregar una página sin su
 * título y descripción propios rompe el build — que es justo lo que queremos:
 * las meta son "escritas por página", no generadas con plantilla.
 */
const _everyPageHasMeta: Exact<keyof Messages['pages'], PageKey> = true;
void _everyPageHasMeta;

/**
 * Reemplaza `{claves}` en un texto de traducción.
 * Los textos con placeholders (ej. `services.labels.guestsRange`) existen para
 * que el orden de las palabras lo decida cada idioma, no el componente.
 */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
