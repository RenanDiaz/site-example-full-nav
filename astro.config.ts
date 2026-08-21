import { defineConfig, envField, fontProviders } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

import { site } from './src/content/site';

/**
 * Configuracion de Astro.
 *
 * La URL canonica y los idiomas se leen de `src/content/site.ts`, para que no
 * haya que sincronizar dos archivos al arrancar un cliente nuevo.
 *
 * `output: 'static'` con adapter: todas las paginas se prerenderizan y solo
 * `src/pages/api/contact.ts` opta por on-demand con `prerender = false`. El
 * resultado es un Worker que sirve assets estaticos mas un unico endpoint.
 */
export default defineConfig({
  site: site.url,
  output: 'static',
  adapter: cloudflare({
    // Las imagenes se optimizan en build con sharp, asi que no hace falta un
    // servicio de imagenes en runtime.
    imageService: 'compile',
  }),

  // Una sola URL por pagina, sin slash final: los canonical, hreflang y sitemap
  // apuntan todos a la misma forma.
  trailingSlash: 'never',
  build: { format: 'file' },

  // Solo `locales` y `defaultLocale`: el i18n nativo de Astro no soporta slugs
  // traducidos, asi que las rutas las resuelve `src/lib/routes.ts` a partir del
  // manifiesto. Ver el comentario de cabecera de ese archivo.
  i18n: {
    locales: [...site.langs],
    defaultLocale: site.defaultLang,
    routing: { prefixDefaultLocale: false },
  },

  env: {
    schema: {
      /**
       * Credenciales del formulario. Son opcionales a proposito: si faltan, el
       * endpoint responde 503 con un mensaje claro de configuracion faltante en
       * lugar de fallar en silencio. Se configuran como secretos en Cloudflare,
       * nunca en el repo.
       */
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },

  /**
   * Tipografias self-hosted: los woff2 viven en `src/assets/fonts/` y se sirven
   * desde el propio dominio. Cero peticiones a Google Fonts.
   * Los archivos se traen con `pnpm fonts:vendor`.
   */
  fonts: [
    {
      name: 'Fraunces',
      cssVariable: '--font-display-src',
      provider: fontProviders.local(),
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/fraunces-variable-latin.woff2'],
            weight: '300 900',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
    {
      name: 'Figtree',
      cssVariable: '--font-body-src',
      provider: fontProviders.local(),
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/figtree-variable-latin.woff2'],
            weight: '300 900',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],

  // El sitio no usa sesiones. Sin esto el adapter pediria un binding de KV en
  // produccion que no hace falta.
  session: false,

  image: {
    // Todas las imagenes son locales (`src/assets/images/`), asi que el build es
    // hermetico: no depende de una red externa.
    //
    // `layout: 'none'` a proposito: los layouts responsivos de Astro inyectan sus
    // propios estilos de tamano, que pelean con las clases de aspecto de los
    // componentes. Aqui cada imagen declara su relacion de aspecto en el markup
    // (`aspect-3/2`, `object-cover`), que ya evita el layout shift, y asi hay una
    // sola fuente de verdad para el tamano.
    layout: 'none',
    responsiveStyles: false,
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
