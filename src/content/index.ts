/**
 * Punto de entrada del contenido.
 *
 * Los componentes importan de aqui y no de los archivos sueltos, asi que si un
 * archivo de contenido se divide o se renombra, el resto del sitio no se entera.
 */
import { business } from './business';
import { en } from './en';
import { es } from './es';
import { gallery } from './gallery';
import { media } from './media';
import { services } from './services';
import { testimonials } from './testimonials';
import type { ContentBundle, Dictionary, Lang } from './types';

export * from './types';
export { site } from './site';
export { business, en, es, gallery, media, services, testimonials };

/** Diccionarios por idioma. Agregar un idioma obliga a agregarlo aqui. */
export const dictionaries: Record<Lang, Dictionary> = { es, en };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

/** Todo el contenido no textual, tal como lo reciben las secciones. */
export const content: ContentBundle = { business, media, services, testimonials, gallery };
