import type { ImageMetadata } from 'astro';

/**
 * Acceso tipado a las imagenes locales.
 *
 * El contenido referencia las imagenes por nombre de archivo (`gallery.ts`,
 * `media.ts`, `services.ts`), no por import, para que los archivos de contenido
 * sigan siendo datos planos. Este modulo hace el puente: resuelve el nombre a la
 * `ImageMetadata` que necesita el componente `<Image>` de Astro, con ancho y alto
 * reales para que no haya layout shift.
 *
 * Si un nombre no existe, revienta con un mensaje claro en lugar de renderizar
 * una imagen rota. `scripts/validate-content.ts` ya lo atrapa antes, durante
 * `pnpm build`; esto es la red de seguridad para `astro dev`.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export function image(file: string): ImageMetadata {
  const entry = files[`/src/assets/images/${file}`];
  if (!entry) {
    const available = Object.keys(files)
      .map((path) => path.replace('/src/assets/images/', ''))
      .sort()
      .join(', ');
    throw new Error(
      `No existe la imagen "${file}" en src/assets/images/.\n` +
        `Corre \`pnpm placeholders\` para generarla, o corrige la referencia en src/content/.\n` +
        `Disponibles: ${available}`,
    );
  }
  return entry.default;
}
