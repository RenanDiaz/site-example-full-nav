/**
 * sitemap.xml con las 10 rutas del sitio y sus alternativas de idioma.
 *
 * Escrito a mano y no con @astrojs/sitemap a propósito: los slugs están
 * traducidos (`/nosotros/` ↔ `/en/about/`) y la integración construye los
 * `alternate` reemplazando el prefijo de idioma, lo que aquí generaría rutas
 * inexistentes (`/en/nosotros/`). Aquí las alternativas salen de la tabla
 * `routes`, que es la única fuente de verdad, así que agregar una página la
 * mete en el sitemap sin tocar este archivo.
 */
import type { APIRoute } from 'astro';
import { locales, navOrder, path } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Falta `site` en astro.config.ts: el sitemap necesita el dominio.');

  const entries = navOrder.flatMap((page) =>
    locales.map((locale) => {
      const alternates = locales
        .map(
          (other) =>
            `    <xhtml:link rel="alternate" hreflang="${other}" href="${new URL(path(page, other), site).href}"/>`,
        )
        .join('\n');

      return `  <url>
    <loc>${new URL(path(page, locale), site).href}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${new URL(path(page, 'es'), site).href}"/>
    <changefreq>monthly</changefreq>
    <priority>${page === 'home' ? '1.0' : '0.8'}</priority>
  </url>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
