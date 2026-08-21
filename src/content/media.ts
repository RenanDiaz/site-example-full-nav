import type { Media } from './types';

/**
 * Imagenes sueltas del sitio. Los nombres apuntan a `src/assets/images/`.
 *
 * El prefijo `placeholder-` marca que son fotos de relleno: `pnpm fetch:photos`
 * las reemplaza sobre estos mismos nombres, asi que este archivo no cambia. Para
 * un cliente real se sustituyen los archivos y se quita el prefijo aqui y en
 * disco.
 */
export const media: Media = {
  hero: 'placeholder-hero.jpg',
  team: 'placeholder-team.jpg',
  chef: 'placeholder-chef.jpg',
};
