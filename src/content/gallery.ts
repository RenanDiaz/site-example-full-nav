import type { GalleryItem } from './types';

/**
 * Galeria.
 *
 * `image` es el nombre de archivo dentro de `src/assets/images/`. El prefijo
 * `placeholder-` marca que es una foto de relleno reemplazable: al correr
 * `pnpm fetch:photos` entran las fotos reales sobre esos mismos nombres, asi que
 * este archivo no cambia. Para un cliente real, se reemplazan los archivos y se
 * quita el prefijo del nombre aqui y en disco.
 *
 * `alt` es obligatorio en los dos idiomas: es un requisito de accesibilidad y el
 * tipo `Localized` lo vuelve un error de build en lugar de una buena intencion.
 * Los alt describen la foto, no repiten el nombre del negocio.
 *
 * El inicio muestra las primeras seis (`limit: 6` en el manifiesto), asi que el
 * orden importa: las mas vendedoras arriba.
 */
export const gallery: readonly GalleryItem[] = [
  // ---------------------------------------------------------------- bodas
  {
    image: 'placeholder-gallery-wedding-01.jpg',
    category: 'weddings',
    alt: {
      es: 'Mesa larga de banquete de boda con mantel de lino y centros de mesa bajos de flores blancas',
      en: 'Long wedding banquet table with linen cloth and low white floral centerpieces',
    },
  },
  {
    image: 'placeholder-gallery-wedding-02.jpg',
    category: 'weddings',
    alt: {
      es: 'Plato servido de cochinita pibil con tortillas hechas a mano y cebolla morada encurtida',
      en: 'Plated cochinita pibil with hand-pressed tortillas and pickled red onion',
    },
  },
  {
    image: 'placeholder-gallery-wedding-03.jpg',
    category: 'weddings',
    alt: {
      es: 'Mesero uniformado sirviendo pasabocas calientes en bandeja durante el cóctel de bienvenida',
      en: 'Uniformed server passing hot canapés on a tray during the welcome cocktail',
    },
  },
  {
    image: 'placeholder-gallery-wedding-04.jpg',
    category: 'weddings',
    alt: {
      es: 'Mesa de postres de boda con tres leches de guayaba, flan de coco y fruta fresca',
      en: 'Wedding dessert table with guava tres leches, coconut flan and fresh fruit',
    },
  },
  {
    image: 'placeholder-gallery-wedding-05.jpg',
    category: 'weddings',
    alt: {
      es: 'Novios cortando el pastel mientras el personal de servicio espera con los platos listos',
      en: 'Newlyweds cutting the cake while service staff wait with plates ready',
    },
  },
  {
    image: 'placeholder-gallery-wedding-06.jpg',
    category: 'weddings',
    alt: {
      es: 'Estación de ceviche de camarón montada al aire libre con hielo y limones partidos',
      en: 'Outdoor shrimp ceviche station set with crushed ice and halved limes',
    },
  },

  // --------------------------------------------------------- quinceañeras
  {
    image: 'placeholder-gallery-quinceanera-01.jpg',
    category: 'quinceaneras',
    alt: {
      es: 'Línea de buffet de quinceañera con chafing dishes y rótulos de cada plato',
      en: 'Quinceañera buffet line with chafing dishes and labeled dish cards',
    },
  },
  {
    image: 'placeholder-gallery-quinceanera-02.jpg',
    category: 'quinceaneras',
    alt: {
      es: 'Estación de tacos de birria a medianoche con consomé en tacitas de barro',
      en: 'Midnight birria taco station with consommé served in clay cups',
    },
  },
  {
    image: 'placeholder-gallery-quinceanera-03.jpg',
    category: 'quinceaneras',
    alt: {
      es: 'Vasitos de esquites con queso cotija y chile piquín en bandeja de servicio',
      en: 'Cups of esquites topped with cotija cheese and chile piquín on a serving tray',
    },
  },
  {
    image: 'placeholder-gallery-quinceanera-04.jpg',
    category: 'quinceaneras',
    alt: {
      es: 'Dispensadores de aguas frescas de horchata, jamaica y tamarindo con vasos de vidrio',
      en: 'Aguas frescas dispensers with horchata, hibiscus and tamarind beside glass tumblers',
    },
  },
  {
    image: 'placeholder-gallery-quinceanera-05.jpg',
    category: 'quinceaneras',
    alt: {
      es: 'Mesa del pastel de quinceañera con churros rellenos de dulce de leche recién fritos',
      en: 'Quinceañera cake table with freshly fried dulce de leche churros',
    },
  },

  // ----------------------------------------------------------- corporativo
  {
    image: 'placeholder-gallery-corporate-01.jpg',
    category: 'corporate',
    alt: {
      es: 'Almuerzo corporativo en cajas individuales con etiquetas de alérgenos visibles',
      en: 'Corporate boxed lunches with allergen labels clearly visible',
    },
  },
  {
    image: 'placeholder-gallery-corporate-02.jpg',
    category: 'corporate',
    alt: {
      es: 'Bandeja de empanadas de picadillo y de espinaca con alioli de cilantro',
      en: 'Tray of beef picadillo and spinach empanadas with cilantro aioli',
    },
  },
  {
    image: 'placeholder-gallery-corporate-03.jpg',
    category: 'corporate',
    alt: {
      es: 'Estación de café cubano y pastelitos de guayaba en una sala de capacitación',
      en: 'Cuban coffee and guava pastelito station set up in a training room',
    },
  },
  {
    image: 'placeholder-gallery-corporate-04.jpg',
    category: 'corporate',
    alt: {
      es: 'Bowls de pollo achiotado con arroz de coco y plátano maduro listos para servir',
      en: 'Achiote chicken bowls with coconut rice and sweet plantain ready to serve',
    },
  },
  {
    image: 'placeholder-gallery-corporate-05.jpg',
    category: 'corporate',
    alt: {
      es: 'Cena corporativa de fin de año con mesas redondas montadas y servicio en mesa',
      en: 'Corporate year-end dinner with round tables set for plated service',
    },
  },

  // -------------------------------------------------------------- montajes
  {
    image: 'placeholder-gallery-setup-01.jpg',
    category: 'setup',
    alt: {
      es: 'Buffet montado con mantelería planchada, samovares y utensilios de servir alineados',
      en: 'Buffet set with pressed linens, chafing urns and serving utensils lined up',
    },
  },
  {
    image: 'placeholder-gallery-setup-02.jpg',
    category: 'setup',
    alt: {
      es: 'Estación de bar con cristalería, hielo y bartender preparando bebidas',
      en: 'Bar station with glassware, ice and a bartender making drinks',
    },
  },
  {
    image: 'placeholder-gallery-setup-03.jpg',
    category: 'setup',
    alt: {
      es: 'Mesa redonda montada con vajilla, cubertería y servilleta doblada',
      en: 'Round table set with china, flatware and a folded napkin',
    },
  },
  {
    image: 'placeholder-gallery-setup-04.jpg',
    category: 'setup',
    alt: {
      es: 'Cocina de producción con el equipo emplatando en línea antes del servicio',
      en: 'Production kitchen with the team plating in a line before service',
    },
  },
  {
    image: 'placeholder-gallery-setup-05.jpg',
    category: 'setup',
    alt: {
      es: 'Chafing dishes manteniendo temperatura con termómetro de sonda a la vista',
      en: 'Chafing dishes holding temperature with a probe thermometer in view',
    },
  },
  {
    image: 'placeholder-gallery-setup-06.jpg',
    category: 'setup',
    alt: {
      es: 'Salón de eventos con las mesas montadas y el buffet listo antes de abrir puertas',
      en: 'Event hall with tables set and the buffet ready before doors open',
    },
  },
];
