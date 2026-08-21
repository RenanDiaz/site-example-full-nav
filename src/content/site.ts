import type { SiteConfig } from './types';

/**
 * Configuracion del sitio: modo, idiomas y el manifiesto de rutas.
 *
 * Este archivo es el mapa del sitio. `src/pages/[...path].astro` genera sus rutas
 * desde aqui, y `src/lib/routes.ts` resuelve los enlaces, el selector de idioma,
 * los `hreflang` y el sitemap desde la misma fuente, asi que no se pueden
 * desincronizar.
 *
 * Para agregar o quitar una pagina, ver README > "Agregar o quitar una pagina".
 */
export const site: SiteConfig = {
  /**
   * `multi-page` reparte las secciones entre rutas reales (Paquete 2).
   * `single-page` las apila en una sola ruta con navegacion por anclas (Paquete 1).
   *
   * Es la unica linea que hay que cambiar para pasar de un paquete al otro.
   */
  siteMode: 'multi-page',

  /** Sin slash final. Se usa para canonical, hreflang, sitemap y JSON-LD. */
  url: 'https://saborautenticoorlando.com',

  langs: ['es', 'en'],
  defaultLang: 'es',

  pages: {
    home: {
      slug: { es: '', en: '' },
      inNav: false,
      sections: [
        { id: 'hero' },
        { id: 'servicesSummary', variant: 'preview' },
        { id: 'trustBar' },
        { id: 'galleryPreview', variant: 'preview', limit: 6 },
        { id: 'testimonials', variant: 'preview', limit: 2 },
        { id: 'finalCta' },
      ],
    },
    about: {
      slug: { es: 'nosotros', en: 'about' },
      inNav: true,
      sections: [
        { id: 'story' },
        { id: 'differentiators' },
        { id: 'credentials' },
        { id: 'finalCta' },
      ],
    },
    services: {
      slug: { es: 'servicios', en: 'services' },
      inNav: true,
      sections: [
        { id: 'servicesDetail', variant: 'full' },
        { id: 'finalCta' },
      ],
    },
    gallery: {
      slug: { es: 'galeria', en: 'gallery' },
      inNav: true,
      sections: [
        { id: 'galleryGrid', variant: 'full' },
        { id: 'finalCta' },
      ],
    },
    contact: {
      slug: { es: 'contacto', en: 'contact' },
      inNav: true,
      sections: [
        { id: 'contactForm' },
        { id: 'contactInfo' },
      ],
    },
  },

  navOrder: ['services', 'gallery', 'about', 'contact'],

  /**
   * Composicion usada cuando `siteMode` es `single-page`.
   *
   * Mismas secciones y mismos componentes, distribuidos distinto: se apilan en
   * una ruta. `anchorPage` marca cual seccion es el destino del enlace de
   * navegacion de cada pagina, y toma su slug como ancla (`/#servicios`).
   */
  singlePage: {
    sections: [
      { id: 'hero' },
      { id: 'trustBar' },
      { id: 'servicesDetail', variant: 'full', anchorPage: 'services' },
      { id: 'story', anchorPage: 'about' },
      { id: 'differentiators' },
      { id: 'credentials' },
      { id: 'galleryGrid', variant: 'full', anchorPage: 'gallery' },
      { id: 'testimonials', variant: 'full' },
      { id: 'contactForm', anchorPage: 'contact' },
      { id: 'contactInfo' },
    ],
  },
};
