/**
 * Manifiesto de imagenes.
 *
 * Una sola lista de: que archivos necesita el sitio, en que dimensiones, y de
 * donde salen las fotos reales. La consumen los dos scripts de imagenes:
 *
 *   pnpm placeholders   genera rellenos con estos nombres y dimensiones
 *   pnpm fetch:photos   descarga las fotos reales sobre esos mismos nombres
 *
 * Los nombres salen de `src/content/`, asi que agregar una foto a la galeria y
 * correr `pnpm placeholders` alcanza para que exista el archivo.
 */
import { gallery } from '../src/content/gallery';
import { media } from '../src/content/media';
import { services } from '../src/content/services';

export interface ImageSpec {
  readonly file: string;
  readonly width: number;
  readonly height: number;
  /** Etiqueta que se dibuja sobre el relleno. */
  readonly label: string;
  /**
   * Foto real de Unsplash. Es el id de la foto, no una URL completa, para que
   * `fetch-photos.ts` pueda pedir el tamano que corresponda a cada uso.
   *
   * Las fotos de Unsplash son de uso libre. Al reemplazarlas por las del cliente
   * este campo deja de usarse.
   */
  readonly unsplashId: string;
}

/** Fotos de galeria de Unsplash, por categoria. Comida, eventos y montajes. */
const UNSPLASH_BY_CATEGORY: Record<string, readonly string[]> = {
  weddings: [
    'photo-1519225421980-715cb0215aed',
    'photo-1414235077428-338989a2e8c0',
    'photo-1555244162-803834f70033',
    'photo-1464349095431-e9a21285b5f3',
    'photo-1470337458703-46ad1756a187',
    'photo-1504674900247-0877df9cc836',
  ],
  quinceaneras: [
    'photo-1533777857889-4be7c70b33f7',
    'photo-1565299624946-b28f40a0ae38',
    'photo-1551024506-0bccd828d307',
    'photo-1497534446932-c925b458314e',
    'photo-1464305795204-6f5bbfc7fb81',
  ],
  corporate: [
    'photo-1517248135467-4c7edcad34c4',
    'photo-1414235077428-338989a2e8c0',
    'photo-1521017432531-fbd92d768814',
    'photo-1512621776951-a57141f2eefd',
    'photo-1552566626-52f8b828add9',
  ],
  setup: [
    'photo-1466978913421-dad2ebd01d17',
    'photo-1470337458703-46ad1756a187',
    'photo-1519690889869-e705e59f72e1',
    'photo-1556910103-1c02745aae4d',
    'photo-1414235077428-338989a2e8c0',
    'photo-1478145046317-39f10e56b5e9',
  ],
};

const CATEGORY_LABEL: Record<string, string> = {
  weddings: 'Boda',
  quinceaneras: 'Quinceanera',
  corporate: 'Corporativo',
  setup: 'Montaje',
};

function galleryImages(): ImageSpec[] {
  const used: Record<string, number> = {};
  return gallery.map((item) => {
    const pool = UNSPLASH_BY_CATEGORY[item.category] ?? [];
    const index = used[item.category] ?? 0;
    used[item.category] = index + 1;
    return {
      file: item.image,
      width: 1200,
      height: 800,
      label: CATEGORY_LABEL[item.category] ?? item.category,
      unsplashId: pool[index % Math.max(pool.length, 1)] ?? 'photo-1414235077428-338989a2e8c0',
    };
  });
}

const SERVICE_UNSPLASH: Record<string, string> = {
  weddings: 'photo-1519225421980-715cb0215aed',
  quinceaneras: 'photo-1533777857889-4be7c70b33f7',
  corporate: 'photo-1517248135467-4c7edcad34c4',
  setup: 'photo-1466978913421-dad2ebd01d17',
};

export const IMAGES: readonly ImageSpec[] = [
  {
    file: media.hero.file,
    width: 1920,
    height: 1280,
    label: 'Hero',
    unsplashId: 'photo-1555244162-803834f70033',
  },
  {
    file: media.team.file,
    width: 1400,
    height: 1050,
    label: 'Equipo',
    unsplashId: 'photo-1577219491135-ce391730fb2c',
  },
  {
    file: media.chef.file,
    width: 900,
    height: 1200,
    label: 'Chef Marisol',
    unsplashId: 'photo-1583394293214-28a5b42f7f7a',
  },
  ...services.map((service) => ({
    file: service.image,
    width: 1200,
    height: 900,
    label: service.name.es,
    unsplashId: SERVICE_UNSPLASH[service.key] ?? 'photo-1414235077428-338989a2e8c0',
  })),
  ...galleryImages(),
];
