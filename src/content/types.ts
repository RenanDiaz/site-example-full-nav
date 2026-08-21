/**
 * Tipos compartidos de la capa de contenido.
 *
 * Todo el contenido del sitio vive en `src/content/` y está tipado con estas
 * interfaces. Si a un archivo de contenido le falta un campo requerido, el
 * build falla en `astro check` — nunca llega texto vacío a producción.
 */

export type Locale = 'es' | 'en';

/** Texto que existe en ambos idiomas. Falta un idioma → error de compilación. */
export interface LocalizedText {
  es: string;
  en: string;
}

/**
 * Deriva el tipo de los mensajes a partir del español (`es.ts`, fuente de
 * verdad). `en.ts` se declara con este tipo: si en inglés falta una clave que
 * existe en español — o sobra una — el build revienta. Los arrays conservan su
 * longitud (tuplas), así que la paridad cubre también el número de elementos.
 */
export type DeepMessages<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepMessages<T[K]>;
};

/**
 * Igualdad exacta de tipos. Se usa para exigir que dos conjuntos de claves
 * derivados de fuentes distintas coincidan (ej. las páginas de `routes` y las
 * meta de `es.ts`). Si difieren, el valor `true` deja de ser asignable y el
 * build falla señalando la clave que sobra o falta.
 */
export type Exact<A, B> = [A] extends [B] ? ([B] extends [A] ? true : never) : never;
