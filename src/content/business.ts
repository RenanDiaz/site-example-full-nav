/**
 * DATOS DEL NEGOCIO — el único lugar donde viven nombre, teléfono, correo,
 * dirección, WhatsApp, redes, horarios y coordenadas. Cambia este archivo y
 * cambian el header, footer, contacto, JSON-LD y los botones de llamada.
 */
import type { Messages } from './es';
import type { BusinessInfo } from './types';

/** Las etiquetas de las cifras viven en `es.ts`/`en.ts` bajo `stats`. */
export type StatKey = keyof Messages['stats'];

const FOUNDED_YEAR = 2017;

/**
 * Años en el negocio. Un solo lugar donde se calcula, para que no queden tres
 * "9 años" en el sitio envejeciendo por separado.
 *
 * ⚠️ NO llamar en el nivel superior de un módulo. Al prerenderizar con el
 * adaptador de Cloudflare (workerd), el reloj está en epoch mientras se evalúan
 * los módulos: ahí `getFullYear()` devuelve 1970 y esto daría un número
 * negativo. Llamado durante el render (como en el getter de `stats` de abajo o
 * en un componente) devuelve el año real del build.
 */
export function yearsInBusiness(): number {
  return new Date().getFullYear() - FOUNDED_YEAR;
}

export const business: BusinessInfo<StatKey> = {
  name: 'Sabor Auténtico',
  legalName: 'Sabor Auténtico Catering & Events LLC',
  owner: 'Marisol Herrera',
  foundedYear: FOUNDED_YEAR,

  phone: '+14075550198',
  phoneDisplay: '(407) 555-0198',
  email: 'eventos@saborautentico.com',
  whatsapp: '14075550198',

  address: {
    street: '2418 Curry Ford Rd, Suite 5',
    city: 'Orlando',
    state: 'Florida',
    stateCode: 'FL',
    zip: '32806',
    country: 'US',
  },

  coords: { lat: 28.5327, lng: -81.3401 },

  serviceArea: [
    'Orlando',
    'Winter Park',
    'Kissimmee',
    'Celebration',
    'Lake Mary',
    'Windermere',
    'Altamonte Springs',
    'Sanford',
    'Clermont',
  ],

  hours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
      label: { es: 'Lun – Vie', en: 'Mon – Fri' },
      display: '9:00 AM – 6:00 PM',
    },
    {
      dayOfWeek: ['Saturday'],
      opens: '10:00',
      closes: '14:00',
      label: { es: 'Sábado', en: 'Saturday' },
      display: '10:00 AM – 2:00 PM',
    },
  ],
  closedNote: {
    es: 'Domingo: solo eventos ya contratados. Las degustaciones son con cita.',
    en: 'Sunday: booked events only. Tastings are by appointment.',
  },

  social: [
    { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/saborautenticoorl' },
    { label: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/saborautenticoorl' },
    { label: 'Google', icon: 'google', url: 'https://g.page/sabor-autentico-orlando' },
  ],

  priceRange: '$$',

  cuisine: ['Latin American', 'Mexican', 'Caribbean', 'Catering'],

  /*
   * Getter, no array literal: la cifra de años se calcula al renderizar. Ver la
   * advertencia de `yearsInBusiness()` — un array literal se evaluaría al
   * cargar el módulo, cuando el reloj de workerd todavía está en epoch.
   */
  get stats() {
    return [
      { key: 'years', value: String(yearsInBusiness()) },
      { key: 'events', value: '520+' },
      { key: 'weddings', value: '180+' },
      { key: 'team', value: '14' },
    ] as const;
  },
};
