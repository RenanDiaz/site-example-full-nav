/**
 * GALERÍA — imágenes con categoría y alt text en ambos idiomas.
 *
 * La `category` está tipada contra las traducciones (`gallery.categories`):
 * una categoría sin nombre en ambos idiomas rompe el build, y el filtro de la
 * página de galería se construye desde esas mismas claves.
 *
 * ⚠️ TODAS las imágenes actuales son PLACEHOLDERS generados localmente en la
 * paleta de la marca. Cada entrada trae en `replaceWith` la foto sugerida de
 * Unsplash con las dimensiones correctas (1200×900). Para usar fotos reales:
 *   1. Guarda la foto en `src/assets/gallery/` (mínimo 1200px de ancho, 4:3).
 *   2. Cambia el import y actualiza `alt` y `label`.
 * Astro optimiza formato (WebP/AVIF) y dimensiones automáticamente.
 */
import type { Messages } from './es';
import type { GalleryImage } from './types';
import img01 from '../assets/gallery/g01-boda-winter-park.jpg';
import img02 from '../assets/gallery/g02-boda-lake-mary.jpg';
import img03 from '../assets/gallery/g03-boda-celebration.jpg';
import img04 from '../assets/gallery/g04-boda-windermere.jpg';
import img05 from '../assets/gallery/g05-boda-orlando-loft.jpg';
import img06 from '../assets/gallery/g06-boda-jardin-kissimmee.jpg';
import img07 from '../assets/gallery/g07-quince-orlando.jpg';
import img08 from '../assets/gallery/g08-quince-salon-dorado.jpg';
import img09 from '../assets/gallery/g09-quince-mesa-postres.jpg';
import img10 from '../assets/gallery/g10-quince-hacienda.jpg';
import img11 from '../assets/gallery/g11-corp-conferencia.jpg';
import img12 from '../assets/gallery/g12-corp-almuerzo-oficina.jpg';
import img13 from '../assets/gallery/g13-corp-coctel-lake-eola.jpg';
import img14 from '../assets/gallery/g14-corp-desayuno-ejecutivo.jpg';
import img15 from '../assets/gallery/g15-montaje-mesa-larga.jpg';
import img16 from '../assets/gallery/g16-montaje-buffet-caliente.jpg';
import img17 from '../assets/gallery/g17-montaje-estacion-taqueria.jpg';
import img18 from '../assets/gallery/g18-montaje-carpa-jardin.jpg';

export type GalleryCategory = keyof Messages['gallery']['categories'];

export const gallery: readonly GalleryImage<GalleryCategory>[] = [
  {
    id: 'g01-boda-winter-park',
    image: img01,
    category: 'weddings',
    label: { es: 'Boda · Winter Park', en: 'Wedding · Winter Park' },
    alt: {
      es: 'Mesa larga de boda con velas, servilletas de lino y platos servidos en un salón de Winter Park',
      en: 'Long wedding table with candles, linen napkins and plated dishes at a Winter Park venue',
    },
    replaceWith: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&h=900&fit=crop',
  },
  {
    id: 'g02-boda-lake-mary',
    image: img02,
    category: 'weddings',
    label: { es: 'Boda · Lake Mary', en: 'Wedding · Lake Mary' },
    alt: {
      es: 'Estación de servicio a la mesa durante una boda en Lake Mary, meseros emplatando',
      en: 'Plated service station during a wedding in Lake Mary, servers plating dishes',
    },
    replaceWith: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=900&fit=crop',
  },
  {
    id: 'g03-boda-celebration',
    image: img03,
    category: 'weddings',
    label: { es: 'Boda · Celebration', en: 'Wedding · Celebration' },
    alt: {
      es: 'Buffet de boda con cochinita pibil, arroz y tortillas recién hechas',
      en: 'Wedding buffet with cochinita pibil, rice and fresh tortillas',
    },
    replaceWith: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=900&fit=crop',
  },
  {
    id: 'g04-boda-windermere',
    image: img04,
    category: 'weddings',
    label: { es: 'Boda · Windermere', en: 'Wedding · Windermere' },
    alt: {
      es: 'Plato de mole poblano con pollo y arroz rojo servido en una boda en Windermere',
      en: 'Plate of mole poblano with chicken and red rice served at a Windermere wedding',
    },
    replaceWith: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&h=900&fit=crop',
  },
  {
    id: 'g05-boda-orlando-loft',
    image: img05,
    category: 'weddings',
    label: { es: 'Boda · Loft en el centro', en: 'Wedding · Downtown loft' },
    alt: {
      es: 'Canapés latinos en bandeja durante el cóctel de una boda en un loft del centro de Orlando',
      en: 'Latin canapés on a tray during the cocktail hour of a downtown Orlando loft wedding',
    },
    replaceWith: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=900&fit=crop',
  },
  {
    id: 'g06-boda-jardin-kissimmee',
    image: img06,
    category: 'weddings',
    label: { es: 'Boda en jardín · Kissimmee', en: 'Garden wedding · Kissimmee' },
    alt: {
      es: 'Cocina de campo montada detrás de una carpa en una boda de jardín en Kissimmee',
      en: 'Field kitchen set up behind a tent at a garden wedding in Kissimmee',
    },
    replaceWith: 'https://images.unsplash.com/photo-1470162656305-6f429ba817bf?w=1200&h=900&fit=crop',
  },
  {
    id: 'g07-quince-orlando',
    image: img07,
    category: 'quinceaneras',
    label: { es: 'Quinceañera · Orlando', en: 'Quinceañera · Orlando' },
    alt: {
      es: 'Buffet de quinceañera con dos proteínas, arroz poblano y frijoles charros',
      en: 'Quinceañera buffet with two proteins, poblano rice and frijoles charros',
    },
    replaceWith: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&h=900&fit=crop',
  },
  {
    id: 'g08-quince-salon-dorado',
    image: img08,
    category: 'quinceaneras',
    label: { es: 'Quinceañera · Salón dorado', en: 'Quinceañera · Gold ballroom' },
    alt: {
      es: 'Estación de tacos al pastor con trompo a la vista en una quinceañera',
      en: 'Tacos al pastor station with the trompo carved in front of guests at a quinceañera',
    },
    replaceWith: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=1200&h=900&fit=crop',
  },
  {
    id: 'g09-quince-mesa-postres',
    image: img09,
    category: 'quinceaneras',
    label: { es: 'Quinceañera · Mesa de postres', en: 'Quinceañera · Dessert table' },
    alt: {
      es: 'Mesa de postres con gelatina de mosaico, flan y churros con cajeta',
      en: 'Dessert table with mosaic gelatin, flan and churros with cajeta',
    },
    replaceWith: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&h=900&fit=crop',
  },
  {
    id: 'g10-quince-hacienda',
    image: img10,
    category: 'quinceaneras',
    label: { es: 'Quinceañera · Estilo hacienda', en: 'Quinceañera · Hacienda style' },
    alt: {
      es: 'Montaje de quinceañera estilo hacienda con mantelería y centros de mesa cálidos',
      en: 'Hacienda-style quinceañera setup with linens and warm centerpieces',
    },
    replaceWith: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&h=900&fit=crop',
  },
  {
    id: 'g11-corp-conferencia',
    image: img11,
    category: 'corporate',
    label: { es: 'Corporativo · Conferencia', en: 'Corporate · Conference' },
    alt: {
      es: 'Servicio de almuerzo para una conferencia en un hotel de Orlando, bandejas etiquetadas',
      en: 'Lunch service for a conference at an Orlando hotel, trays labeled with allergens',
    },
    replaceWith: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&h=900&fit=crop',
  },
  {
    id: 'g12-corp-almuerzo-oficina',
    image: img12,
    category: 'corporate',
    label: { es: 'Corporativo · Almuerzo de oficina', en: 'Corporate · Office lunch' },
    alt: {
      es: 'Bowls de almuerzo armables montados en una sala de juntas',
      en: 'Build-your-own lunch bowls set up in a meeting room',
    },
    replaceWith: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=900&fit=crop',
  },
  {
    id: 'g13-corp-coctel-lake-eola',
    image: img13,
    category: 'corporate',
    label: { es: 'Corporativo · Cóctel', en: 'Corporate · Cocktail' },
    alt: {
      es: 'Cóctel corporativo con canapés latinos y barra de bebidas sin alcohol',
      en: 'Corporate cocktail with Latin canapés and a non-alcoholic beverage bar',
    },
    replaceWith: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=900&fit=crop',
  },
  {
    id: 'g14-corp-desayuno-ejecutivo',
    image: img14,
    category: 'corporate',
    label: { es: 'Corporativo · Desayuno', en: 'Corporate · Breakfast' },
    alt: {
      es: 'Desayuno ejecutivo latino con chilaquiles, fruta y café de olla',
      en: 'Latin executive breakfast with chilaquiles, fruit and café de olla',
    },
    replaceWith: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=1200&h=900&fit=crop',
  },
  {
    id: 'g15-montaje-mesa-larga',
    image: img15,
    category: 'setups',
    label: { es: 'Montaje · Mesa larga', en: 'Setup · Long table' },
    alt: {
      es: 'Mesa larga montada con vajilla, cristalería y mantelería antes de que lleguen los invitados',
      en: 'Long table set with china, glassware and linens before guests arrive',
    },
    replaceWith: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=1200&h=900&fit=crop',
  },
  {
    id: 'g16-montaje-buffet-caliente',
    image: img16,
    category: 'setups',
    label: { es: 'Montaje · Buffet caliente', en: 'Setup · Hot buffet' },
    alt: {
      es: 'Buffet caliente con charolas y calentadores listos para el servicio',
      en: 'Hot buffet with chafing trays and racks ready for service',
    },
    replaceWith: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&h=900&fit=crop',
  },
  {
    id: 'g17-montaje-estacion-taqueria',
    image: img17,
    category: 'setups',
    label: { es: 'Montaje · Estación de taquería', en: 'Setup · Taqueria station' },
    alt: {
      es: 'Estación de taquería montada con salsas, cebolla, cilantro y tortillas',
      en: 'Taqueria station set up with salsas, onion, cilantro and tortillas',
    },
    replaceWith: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1200&h=900&fit=crop',
  },
  {
    id: 'g18-montaje-carpa-jardin',
    image: img18,
    category: 'setups',
    label: { es: 'Montaje · Carpa en jardín', en: 'Setup · Garden tent' },
    alt: {
      es: 'Montaje bajo carpa en un jardín, con estaciones de servicio y luces cálidas',
      en: 'Setup under a garden tent, with service stations and warm string lights',
    },
    replaceWith: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=900&fit=crop',
  },
];
