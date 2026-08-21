import type { Business } from './types';

/**
 * Datos del negocio.
 *
 * Primer archivo que se toca al arrancar un cliente nuevo. Aqui no va texto
 * traducible: los rotulos ("Telefono", "Lunes a viernes") viven en `es.ts` y
 * `en.ts`. Lo que si va aqui son nombres propios, que no se traducen.
 *
 * Estos datos alimentan tambien el JSON-LD de LocalBusiness, el footer, el
 * enlace de WhatsApp, el mapa y los `tel:`/`mailto:`, asi que cambiarlos aqui
 * los cambia en todo el sitio.
 */
export const business: Business = {
  legalName: 'Sabor Auténtico Catering & Events LLC',
  displayName: 'Sabor Auténtico',

  // Formato E.164 para `tel:` y datos estructurados.
  phone: '+14075550182',
  phoneDisplay: '(407) 555-0182',
  // Solo digitos, para el enlace de wa.me.
  whatsapp: '14075550182',
  email: 'eventos@saborautenticoorlando.com',

  address: {
    street: '5710 Hoffner Ave, Suite 12',
    city: 'Orlando',
    region: 'FL',
    postalCode: '32822',
    country: 'US',
  },

  coords: { lat: 28.4735, lng: -81.3242 },

  // Domingo no aparece: el diccionario lo muestra como cerrado.
  hours: [
    { days: ['mon', 'tue', 'wed', 'thu', 'fri'], open: '09:00', close: '18:00' },
    { days: ['sat'], open: '10:00', close: '15:00' },
  ],

  serviceAreas: [
    'Orlando',
    'Kissimmee',
    'Winter Park',
    'Lake Buena Vista',
    'Celebration',
    'Altamonte Springs',
    'Windermere',
    'Sanford',
    'St. Cloud',
    'Clermont',
  ],

  social: {
    instagram: 'https://www.instagram.com/saborautenticoorlando',
    facebook: 'https://www.facebook.com/saborautenticoorlando',
  },

  founded: 2017,
  stats: {
    years: 9,
    events: 480,
  },

  // Notacion de schema.org, no un precio.
  priceRange: '$$',

  mapQuery: 'Sabor Auténtico Catering & Events, 5710 Hoffner Ave, Orlando, FL 32822',
};
