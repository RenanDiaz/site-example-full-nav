import type { Media } from './types';

/**
 * Imagenes sueltas del sitio: el hero, la foto del equipo y el retrato de la
 * chef. Estan aqui y no en los componentes para que todas las referencias a
 * archivos de imagen vivan en `src/content/`.
 *
 * El prefijo `placeholder-` marca que son fotos de relleno: `pnpm fetch:photos`
 * las reemplaza sobre estos mismos nombres, asi que este archivo no cambia. Para
 * un cliente real se sustituyen los archivos y se quita el prefijo aqui y en
 * disco.
 */
export const media: Media = {
  hero: {
    file: 'placeholder-hero.jpg',
    alt: {
      es: 'Mesa de banquete montada al atardecer con platos servidos y copas listas',
      en: 'Banquet table set at dusk with plated dishes and glasses ready',
    },
  },
  team: {
    file: 'placeholder-team.jpg',
    alt: {
      es: 'El equipo de Sabor Autentico en la cocina, en uniforme, antes de salir a un servicio',
      en: 'The Sabor Autentico crew in the kitchen, in uniform, before heading out to a service',
    },
  },
  chef: {
    file: 'placeholder-chef.jpg',
    alt: {
      es: 'La chef Marisol Herrera emplatando en la cocina comercial',
      en: 'Chef Marisol Herrera plating in the commercial kitchen',
    },
  },
};
