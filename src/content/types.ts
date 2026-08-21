/**
 * Esquema de tipos del contenido.
 *
 * Este archivo es el contrato del template. Todo lo que un cliente nuevo necesita
 * cambiar vive en los demas archivos de `src/content/`, y este archivo garantiza que
 * no se pueda dejar un campo a medias: si falta algo, `pnpm build` falla.
 *
 * Regla: aqui no se importa nada de Astro. Este modulo tiene que poder consumirse
 * desde `astro.config.ts` y desde los scripts de `scripts/`.
 */

/* -------------------------------------------------------------------------- */
/* Idiomas                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Idiomas del sitio. Agregar un idioma aqui obliga a llenarlo en cada campo
 * `Localized` y en cada `Record<Lang, ...>` del proyecto, asi que el build avisa
 * exactamente que falta traducir.
 */
export type Lang = 'es' | 'en';

/** Texto que existe en los dos idiomas. Olvidar uno es un error de tipo. */
export type Localized = Record<Lang, string>;

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

/* -------------------------------------------------------------------------- */
/* Paginas y secciones                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Las paginas del sitio. Esta union cerrada es la que impone el limite del
 * Paquete 2: son cinco, y agregar una sexta obliga a tocar el tipo a proposito.
 */
export type PageKey = 'home' | 'about' | 'services' | 'gallery' | 'contact';

/** Componentes de seccion disponibles. Cada uno vive en `src/components/sections/`. */
export type SectionId =
  | 'hero'
  | 'trustBar'
  | 'servicesSummary'
  | 'servicesDetail'
  | 'galleryPreview'
  | 'galleryGrid'
  | 'testimonials'
  | 'story'
  | 'differentiators'
  | 'credentials'
  | 'contactForm'
  | 'contactInfo'
  | 'finalCta';

/**
 * Una seccion colocada en una pagina.
 *
 * Las secciones no saben en que `siteMode` corren. Si una necesita comportarse
 * distinto, es por `variant`, que es una prop explicita.
 */
export interface SectionInstance {
  readonly id: SectionId;
  /** `preview` = version resumida (inicio), `full` = version desarrollada. */
  readonly variant?: 'preview' | 'full';
  /** Corta la coleccion: 6 fotos en el inicio, 2 testimonios, etc. */
  readonly limit?: number;
  /**
   * Solo para la composicion `singlePage`: marca que esta seccion es el destino
   * del enlace de navegacion de esa pagina, y toma su slug como ancla.
   */
  readonly anchorPage?: PageKey;
}

export interface PageDef {
  /** Slug por idioma. `''` es la raiz. En modo one-page tambien sirve de ancla. */
  readonly slug: Localized;
  readonly sections: readonly SectionInstance[];
  /** Si aparece en el header. El inicio aparece como logo, no como item. */
  readonly inNav: boolean;
}

export type SiteMode = 'single-page' | 'multi-page';

export interface SiteConfig {
  /**
   * La unica linea que se cambia para pasar de multi-pagina a one-page.
   * Ver README, seccion "Elegir entre single-page y multi-page".
   */
  readonly siteMode: SiteMode;
  /** URL canonica de produccion, sin slash final. */
  readonly url: string;
  readonly langs: readonly [Lang, ...Lang[]];
  readonly defaultLang: Lang;
  /** `Record` obliga a definir las cinco paginas, ni una mas ni una menos. */
  readonly pages: Record<PageKey, PageDef>;
  /** Orden de los items del header. */
  readonly navOrder: readonly PageKey[];
  /** Composicion usada cuando `siteMode` es `single-page`. */
  readonly singlePage: { readonly sections: readonly SectionInstance[] };
}

/* -------------------------------------------------------------------------- */
/* Negocio                                                                     */
/* -------------------------------------------------------------------------- */

export interface OpeningHours {
  readonly days: readonly DayKey[];
  /** Formato 24h `HH:MM`. */
  readonly open: string;
  readonly close: string;
}

/**
 * Datos del negocio. Aqui no va texto traducible: los rotulos ("Telefono",
 * "Lunes a viernes") viven en `es.ts` / `en.ts`. Lo que si va aqui son nombres
 * propios, que no se traducen.
 */
export interface Business {
  /** Nombre legal de la LLC, para el footer y los datos estructurados. */
  readonly legalName: string;
  readonly displayName: string;
  /** Formato E.164, para `tel:` y JSON-LD. */
  readonly phone: string;
  /** Como se muestra al usuario. */
  readonly phoneDisplay: string;
  /** Solo digitos, para el enlace de wa.me. */
  readonly whatsapp: string;
  readonly email: string;
  readonly address: {
    readonly street: string;
    readonly city: string;
    readonly region: string;
    readonly postalCode: string;
    /** Codigo ISO de dos letras. */
    readonly country: string;
  };
  readonly coords: { readonly lat: number; readonly lng: number };
  readonly hours: readonly OpeningHours[];
  /** Ciudades atendidas. Nombres propios, sin traducir. */
  readonly serviceAreas: readonly string[];
  readonly social: {
    readonly instagram?: string;
    readonly facebook?: string;
  };
  readonly founded: number;
  readonly stats: {
    readonly years: number;
    readonly events: number;
  };
  /** Rango de precio en notacion de schema.org (`$`, `$$`, `$$$`). */
  readonly priceRange: string;
  /** Consulta para el iframe de Google Maps. Sin API key. */
  readonly mapQuery: string;
}

/* -------------------------------------------------------------------------- */
/* Colecciones                                                                 */
/* -------------------------------------------------------------------------- */

export type ServiceKey = 'weddings' | 'quinceaneras' | 'corporate' | 'setup';

export interface ProcessStep {
  readonly title: Localized;
  readonly body: Localized;
}

export interface Service {
  readonly key: ServiceKey;
  /** Ancla dentro de `/servicios`, traducida. */
  readonly anchor: Localized;
  /** Nombre de archivo en `src/assets/images/`. */
  readonly image: string;
  readonly name: Localized;
  readonly tagline: Localized;
  readonly description: Localized;
  readonly includes: readonly Localized[];
  /** Platos concretos, no categorias vagas. */
  readonly menuHighlights: readonly Localized[];
  readonly guests: { readonly min: number; readonly max: number };
  /** Rango, nunca precio exacto. */
  readonly priceRange: Localized;
  readonly process: readonly ProcessStep[];
}

export type GalleryCategory = 'weddings' | 'quinceaneras' | 'corporate' | 'setup';

export interface GalleryItem {
  /** Nombre de archivo en `src/assets/images/`. */
  readonly image: string;
  readonly category: GalleryCategory;
  /** Alt obligatorio en los dos idiomas. */
  readonly alt: Localized;
}

/**
 * Imagenes que no pertenecen a una coleccion pero si al contenido: el hero, la
 * foto del equipo y el retrato de la chef. Estan aqui y no en los componentes
 * para que todas las referencias a archivos de imagen vivan en `src/content/`.
 */
export interface MediaImage {
  /** Nombre de archivo en `src/assets/images/`. */
  readonly file: string;
  /** Alt obligatorio en los dos idiomas, igual que en la galeria. */
  readonly alt: Localized;
}

export interface Media {
  readonly hero: MediaImage;
  readonly team: MediaImage;
  readonly chef: MediaImage;
}

export interface Testimonial {
  /** Nombre propio, no se traduce. */
  readonly name: string;
  readonly role: Localized;
  readonly eventType: Localized;
  readonly quote: Localized;
  readonly rating: 1 | 2 | 3 | 4 | 5;
  /** Ciudad o venue. Nombre propio. */
  readonly location: string;
}

/* -------------------------------------------------------------------------- */
/* Diccionario de textos                                                       */
/* -------------------------------------------------------------------------- */

export type DifferentiatorKey = 'chef' | 'menus' | 'bilingual' | 'oneStop';
export type CredentialKey = 'servsafe' | 'license' | 'insurance' | 'commissary';
export type EventTypeKey =
  | 'wedding'
  | 'quinceanera'
  | 'corporate'
  | 'birthday'
  | 'other';
export type TrustStatKey = 'years' | 'events' | 'licensed';

export interface TitledBody {
  readonly title: string;
  readonly body: string;
}

/**
 * Contrato de los textos de interfaz.
 *
 * `es.ts` y `en.ts` se declaran con `satisfies Dictionary`, que chequea las dos
 * direcciones: si falta una clave falla, y si sobra una clave tambien. Agregar un
 * campo aqui revienta los dos archivos hasta que se llenen. Esa es la paridad
 * ES/EN garantizada por el build.
 *
 * Donde una lista tendria que tener el mismo largo en los dos idiomas se usa
 * `Record<UnaUnionCerrada, ...>` en lugar de un array, para que el desajuste sea
 * un error de tipo. Los arrays sueltos (prosa) los revisa
 * `scripts/validate-content.ts`, que compara largos entre idiomas.
 */
export interface Dictionary {
  readonly nav: Record<PageKey, string>;

  /** Meta escritos a mano, uno por pagina y por idioma. No plantillas. */
  readonly meta: Record<PageKey, { readonly title: string; readonly description: string }>;

  readonly sections: {
    readonly hero: {
      readonly eyebrow: string;
      readonly title: string;
      /** Se compone con `title` en el lockup tipografico del hero. */
      readonly titleAccent: string;
      readonly subtitle: string;
      readonly ctaPrimary: string;
      readonly ctaSecondary: string;
      readonly cardTitle: string;
      readonly cardBody: string;
    };
    readonly trustBar: {
      readonly stats: Record<TrustStatKey, { readonly value: string; readonly label: string }>;
    };
    readonly servicesSummary: {
      readonly eyebrow: string;
      readonly title: string;
      readonly intro: string;
      readonly ctaAll: string;
      readonly detailCta: string;
    };
    readonly servicesDetail: {
      readonly eyebrow: string;
      readonly title: string;
      readonly intro: string;
      readonly includesLabel: string;
      readonly menuLabel: string;
      readonly guestsLabel: string;
      readonly priceLabel: string;
      readonly processLabel: string;
      /** Usa `{min}` y `{max}`. */
      readonly guestsRange: string;
      readonly ctaQuote: string;
    };
    readonly galleryPreview: {
      readonly eyebrow: string;
      readonly title: string;
      readonly intro: string;
      readonly ctaAll: string;
    };
    readonly galleryGrid: {
      readonly eyebrow: string;
      readonly title: string;
      readonly intro: string;
      readonly filterLegend: string;
      readonly filters: Record<GalleryCategory | 'all', string>;
      readonly empty: string;
      readonly lightboxClose: string;
      readonly lightboxPrev: string;
      readonly lightboxNext: string;
      /** Usa `{current}` y `{total}`. */
      readonly lightboxCounter: string;
      readonly openLabel: string;
    };
    readonly testimonials: {
      readonly eyebrow: string;
      readonly title: string;
      readonly intro: string;
      /** Usa `{rating}`. */
      readonly ratingLabel: string;
    };
    readonly story: {
      readonly eyebrow: string;
      readonly title: string;
      /** Prosa. El largo puede diferir entre idiomas. */
      readonly paragraphs: readonly string[];
      readonly chefName: string;
      readonly chefRole: string;
      readonly teamCaption: string;
    };
    readonly differentiators: {
      readonly eyebrow: string;
      readonly title: string;
      readonly items: Record<DifferentiatorKey, TitledBody>;
    };
    readonly credentials: {
      readonly eyebrow: string;
      readonly title: string;
      readonly intro: string;
      readonly items: Record<CredentialKey, TitledBody>;
      readonly note: string;
    };
    readonly contactForm: {
      readonly eyebrow: string;
      readonly title: string;
      readonly intro: string;
    };
    readonly contactInfo: {
      readonly eyebrow: string;
      readonly title: string;
      readonly phoneLabel: string;
      readonly whatsappLabel: string;
      readonly emailLabel: string;
      readonly addressLabel: string;
      readonly hoursLabel: string;
      readonly areasLabel: string;
      readonly mapTitle: string;
      readonly closedLabel: string;
      readonly byAppointment: string;
    };
    readonly finalCta: {
      readonly title: string;
      readonly body: string;
      readonly ctaPrimary: string;
      readonly ctaSecondary: string;
    };
  };

  readonly form: {
    readonly labels: {
      readonly name: string;
      readonly email: string;
      readonly phone: string;
      readonly eventType: string;
      readonly eventDate: string;
      readonly guests: string;
      readonly message: string;
    };
    readonly placeholders: {
      readonly name: string;
      readonly email: string;
      readonly phone: string;
      readonly guests: string;
      readonly message: string;
    };
    readonly hints: {
      readonly eventDate: string;
      readonly guests: string;
      /**
       * Aviso unico arriba del formulario. Todos los campos son obligatorios,
       * asi que repetir la marca en cada uno solo agrega ruido.
       */
      readonly allRequired: string;
    };
    readonly eventTypes: Record<EventTypeKey, string>;
    readonly eventTypePlaceholder: string;
    readonly submit: string;
    readonly submitting: string;
    readonly errors: {
      readonly name: string;
      readonly email: string;
      readonly phone: string;
      readonly eventType: string;
      readonly eventDate: string;
      readonly guests: string;
      readonly message: string;
      readonly summary: string;
      readonly network: string;
      /** Faltan credenciales de Resend. Mensaje claro, no fallo silencioso. */
      readonly config: string;
      readonly rateLimit: string;
    };
    readonly success: {
      readonly title: string;
      readonly body: string;
      readonly again: string;
    };
  };

  readonly common: {
    readonly skipToContent: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly menuTitle: string;
    readonly callNow: string;
    readonly callAria: string;
    readonly whatsapp: string;
    readonly whatsappAria: string;
    /** Mensaje precargado del enlace de WhatsApp. */
    readonly whatsappMessage: string;
    readonly quoteCta: string;
    readonly langSwitchAria: string;
    /** Nombre de cada idioma en su propio idioma. */
    readonly langNames: Record<Lang, string>;
    readonly langShort: Record<Lang, string>;
    readonly breadcrumbAria: string;
    readonly footerTagline: string;
    readonly footerNavTitle: string;
    readonly footerContactTitle: string;
    readonly footerFollowTitle: string;
    /** Usa `{year}` y `{name}`. */
    readonly copyright: string;
    readonly rightsReserved: string;
    readonly builtBy: string;
    readonly toTop: string;
  };

  readonly days: Record<DayKey, string>;
  /** Version corta para la tabla de horarios. */
  readonly daysShort: Record<DayKey, string>;

  readonly notFound: {
    readonly code: string;
    readonly title: string;
    readonly body: string;
    readonly cta: string;
  };
}

/* -------------------------------------------------------------------------- */
/* Contrato de props de las secciones                                          */
/* -------------------------------------------------------------------------- */

/** Todo el contenido tipado, tal como lo recibe una seccion. */
export interface ContentBundle {
  readonly business: Business;
  readonly media: Media;
  readonly services: readonly Service[];
  readonly testimonials: readonly Testimonial[];
  readonly gallery: readonly GalleryItem[];
}

/**
 * Props que recibe toda seccion. Uniforme a proposito: el renderer de
 * `[...path].astro` resuelve el componente en el registro y le pasa esto, sin
 * saber cual es.
 */
export interface SectionProps {
  readonly lang: Lang;
  readonly t: Dictionary;
  readonly data: ContentBundle;
  /** `id` del `<section>`. Vacio si la seccion no es destino de ancla. */
  readonly anchor?: string;
  readonly variant?: 'preview' | 'full';
  readonly limit?: number;
  /** Pagina en la que se esta renderizando, para los enlaces internos. */
  readonly page: PageKey;
}
