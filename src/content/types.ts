/**
 * Tipos compartidos de la capa de contenido.
 *
 * Todo el contenido del sitio vive en `src/content/` y está tipado con estas
 * interfaces. Si a un archivo de contenido le falta un campo requerido, el
 * build falla en `astro check` — nunca llega texto vacío a producción.
 */

import type { ImageMetadata } from 'astro';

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

/* ─── Contenido del negocio ─────────────────────────────────────────────── */

/** Íconos disponibles en `src/components/Icon.astro` (dibujados inline, sin librería). */
export type IconName =
  | 'wedding'
  | 'quinceanera'
  | 'corporate'
  | 'dropoff'
  | 'chef'
  | 'utensils'
  | 'phone'
  | 'whatsapp'
  | 'mail'
  | 'map-pin'
  | 'clock'
  | 'star'
  | 'menu'
  | 'close'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'check'
  | 'alert'
  | 'shield'
  | 'award'
  | 'users'
  | 'calendar'
  | 'facebook'
  | 'instagram'
  | 'google';

export interface Address {
  street: string;
  city: string;
  state: string;
  /** Abreviatura de dos letras para Schema.org (ej. "FL"). */
  stateCode: string;
  zip: string;
  country: string;
}

export interface OpeningHours {
  /** Días en formato Schema.org (ej. "Monday"). */
  dayOfWeek: readonly (
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | 'Sunday'
  )[];
  /** Hora de apertura en formato 24h "HH:MM". */
  opens: string;
  /** Hora de cierre en formato 24h "HH:MM". */
  closes: string;
  /** Etiqueta visible en el sitio (ej. "Lun – Vie"). */
  label: LocalizedText;
  /** Rango visible en el sitio (ej. "9:00 AM – 6:00 PM"). */
  display: string;
}

export interface SocialLink {
  /** Nombre visible y accesible (ej. "Facebook"). */
  label: string;
  icon: IconName;
  url: string;
}

/**
 * Cifra presumible del negocio. La etiqueta NO vive aquí: se busca por `key`
 * en `es.ts`/`en.ts` bajo `stats`, así que una cifra sin etiqueta en ambos
 * idiomas rompe el build.
 */
export interface Stat<K extends string = string> {
  key: K;
  value: string;
}

export interface BusinessInfo<S extends string = string> {
  /** Nombre comercial visible. */
  name: string;
  /** Nombre legal completo (footer, JSON-LD). */
  legalName: string;
  /** Persona al frente del negocio (aquí, la chef). */
  owner: string;
  foundedYear: number;
  /** Teléfono en formato E.164 para enlaces tel: (ej. "+14075550198"). */
  phone: string;
  /** Teléfono formateado para mostrar (ej. "(407) 555-0198"). */
  phoneDisplay: string;
  email: string;
  /** Solo dígitos con código de país, para wa.me (ej. "14075550198"). */
  whatsapp: string;
  address: Address;
  /** Coordenadas del negocio para el mapa y Schema.org. */
  coords: { lat: number; lng: number };
  /** Ciudades/zonas atendidas — visibles en Contacto y en JSON-LD areaServed. */
  serviceArea: readonly string[];
  hours: readonly OpeningHours[];
  /** Nota de días cerrados (ej. domingo). */
  closedNote: LocalizedText;
  social: readonly SocialLink[];
  /** Rango de precios para Schema.org (ej. "$$"). */
  priceRange: string;
  /** Tipos de cocina para Schema.org (FoodEstablishment.servesCuisine). */
  cuisine: readonly string[];
  /** Cifras presumibles — franja de confianza del inicio y página Nosotros. */
  stats: readonly Stat<S>[];
}

/**
 * Una línea de servicio. El texto (título, descripción, qué incluye, menú de
 * muestra, proceso) vive en `es.ts`/`en.ts` bajo `services.items[key]`; aquí
 * viven solo los datos estructurados que no se traducen.
 */
export interface Service<K extends string = string> {
  key: K;
  icon: IconName;
  /** Rango de invitados que atiende esta línea. `max: null` = sin techo. */
  guests: { min: number; max: number | null };
  /**
   * RANGO de precio, nunca precio exacto: son eventos cotizados a medida.
   * El texto de la unidad ("por invitado") vive en `es.ts`/`en.ts`.
   */
  priceRange: { from: number; to: number; unit: 'perGuest' | 'flat' };
  /** Imagen de la sección. PLACEHOLDER — ver `replaceWith`. */
  image: ImageMetadata;
  /** ⚠️ Foto real sugerida (Unsplash) para reemplazar el placeholder. */
  replaceWith: string;
}

export interface Testimonial {
  name: string;
  city: string;
  /** 1–5 estrellas. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Quién habla: "Novia", "Coordinadora de eventos"… */
  role: LocalizedText;
  /** El evento que contrataron, ej. "Boda de 180 invitados". */
  project: LocalizedText;
  quote: LocalizedText;
}

export interface GalleryImage<C extends string = string> {
  id: string;
  /** Imagen local optimizada por Astro. PLACEHOLDER — ver `replaceWith`. */
  image: ImageMetadata;
  /** Categoría del filtro. Tipada contra las traducciones de la galería. */
  category: C;
  alt: LocalizedText;
  /** Etiqueta corta visible sobre la imagen. */
  label: LocalizedText;
  /**
   * ⚠️ PLACEHOLDER: URL de la foto real sugerida (Unsplash) para reemplazar
   * la imagen generada. Descárgala a `src/assets/gallery/` y actualiza `image`.
   */
  replaceWith: string;
}
