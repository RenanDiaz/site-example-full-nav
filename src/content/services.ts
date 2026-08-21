/**
 * SERVICIOS — las cuatro líneas del negocio.
 *
 * Aquí viven SOLO los datos que no se traducen: ícono, rango de invitados,
 * rango de precio e imagen. El título, la descripción, qué incluye, el menú de
 * muestra y el proceso viven en `es.ts`/`en.ts` bajo `services.items[key]`.
 *
 * `ServiceKey` se deriva de las claves de traducción: agregar aquí un servicio
 * cuya clave no exista en ambos idiomas rompe el build.
 *
 * ⚠️ Las imágenes son PLACEHOLDERS generados. Cada entrada trae en
 * `replaceWith` la foto sugerida de Unsplash con las dimensiones correctas.
 */
import corporateImg from '../assets/placeholders/service-corporate.jpg';
import dropoffImg from '../assets/placeholders/service-dropoff.jpg';
import quinceanerasImg from '../assets/placeholders/service-quinceaneras.jpg';
import weddingsImg from '../assets/placeholders/service-weddings.jpg';
import type { Messages } from './es';
import type { Service } from './types';

export type ServiceKey = keyof Messages['services']['items'];

export const services: readonly Service<ServiceKey>[] = [
  {
    key: 'weddings',
    icon: 'wedding',
    guests: { min: 50, max: 350 },
    priceRange: { from: 42, to: 78, unit: 'perGuest' },
    image: weddingsImg,
    replaceWith: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&h=800&fit=crop',
  },
  {
    key: 'quinceaneras',
    icon: 'quinceanera',
    guests: { min: 80, max: 250 },
    priceRange: { from: 38, to: 65, unit: 'perGuest' },
    image: quinceanerasImg,
    replaceWith: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&h=800&fit=crop',
  },
  {
    key: 'corporate',
    icon: 'corporate',
    guests: { min: 20, max: 500 },
    priceRange: { from: 22, to: 48, unit: 'perGuest' },
    image: corporateImg,
    replaceWith: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&h=800&fit=crop',
  },
  {
    key: 'dropoff',
    icon: 'dropoff',
    guests: { min: 15, max: 80 },
    priceRange: { from: 16, to: 26, unit: 'perGuest' },
    image: dropoffImg,
    replaceWith: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&h=800&fit=crop',
  },
];
