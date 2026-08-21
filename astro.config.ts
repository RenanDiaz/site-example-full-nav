import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField } from 'astro/config';

// The public URL of the deployed site. Used for canonical URLs, hreflang,
// Open Graph, sitemap.xml, robots.txt and JSON-LD. Update this when the
// client's real domain is connected in Cloudflare.
const SITE = 'https://site-example-full-nav.renandiazreyes.workers.dev';

export default defineConfig({
  site: SITE,
  output: 'static',

  build: {
    // El sitio tiene una sola hoja de estilos de ~8 KB y era la única petición
    // que bloqueaba el render. En línea se ahorra ese viaje de ida y vuelta;
    // el HTML crece 8 KB que se comprimen con gzip.
    inlineStylesheets: 'always',
  },
  // imageService 'compile': las imágenes se optimizan con sharp durante el
  // build (sitio estático) — no requiere el binding de Cloudflare Images.
  adapter: cloudflare({ imageService: 'compile' }),

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  // Sin @astrojs/sitemap: los slugs están traducidos (`/nosotros/` ↔
  // `/en/about/`) y la integración construye los `alternate` reemplazando el
  // prefijo de idioma, lo que aquí generaría rutas inexistentes. El sitemap se
  // arma en `src/pages/sitemap.xml.ts` desde la tabla `routes` de `src/i18n.ts`,
  // que es la única fuente de verdad de las 10 rutas.

  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
