/**
 * robots.txt generado desde `site` de astro.config.ts.
 *
 * A mano en `public/` el enlace del sitemap queda apuntando al dominio de otro
 * cliente en cuanto alguien olvida actualizarlo — y Google sigue ese enlace.
 * Generándolo, cambiar `SITE` es suficiente y deja de ser un paso del checklist.
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Falta `site` en astro.config.ts: robots.txt necesita el dominio.');

  const body = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${new URL('/sitemap.xml', site).href}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
