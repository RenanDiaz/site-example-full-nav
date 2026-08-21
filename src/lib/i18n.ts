import { business } from '../content/business';
import type { Dictionary, Lang, Localized, OpeningHours } from '../content/types';

/**
 * Utilidades de idioma: interpolacion de plantillas, formato de horarios y
 * enlaces de contacto. Todo lo que necesita saber el idioma pero no es copy.
 */

/**
 * Rellena `{claves}` en un texto del diccionario.
 * `interpolate('De {min} a {max}', { min: 60, max: 300 })`
 */
export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}

/** Toma el lado del idioma activo de un campo bilingue. */
export function pick(value: Localized, lang: Lang): string {
  return value[lang];
}

/**
 * Convierte `09:00` en la forma local: `9:00 a.m.` en espanol, `9:00 AM` en
 * ingles. Se hace a mano en lugar de con `Intl` para que el build sea
 * determinista y no dependa de las locales instaladas en el runtime.
 */
export function formatTime(time: string, lang: Lang): string {
  const [rawHours = '0', minutes = '00'] = time.split(':');
  const hours = Number(rawHours);
  const suffix = hours < 12 ? (lang === 'es' ? 'a.m.' : 'AM') : lang === 'es' ? 'p.m.' : 'PM';
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${minutes} ${suffix}`;
}

/**
 * Rango de dias legible: "Lunes a viernes" cuando son consecutivos,
 * "Lunes, miercoles y viernes" cuando no.
 */
export function formatDays(hours: OpeningHours, t: Dictionary, lang: Lang): string {
  const names = hours.days.map((day) => t.days[day]);
  if (names.length === 0) return '';
  const first = names[0] as string;
  if (names.length === 1) return first;

  const order: readonly string[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  const indices = hours.days.map((day) => order.indexOf(day));
  const isConsecutive = indices.every(
    (value, index) => index === 0 || value === (indices[index - 1] as number) + 1,
  );

  const last = names[names.length - 1] as string;
  if (isConsecutive) {
    return lang === 'es'
      ? `${first} a ${last.toLowerCase()}`
      : `${first} to ${last}`;
  }

  const joiner = lang === 'es' ? ' y ' : ' and ';
  return `${names.slice(0, -1).join(', ')}${joiner}${last.toLowerCase()}`;
}

/** Los dias que no aparecen en `business.hours`, para mostrarlos como cerrados. */
export function closedDays(): OpeningHours['days'] {
  const open = new Set(business.hours.flatMap((entry) => entry.days));
  const order = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
  return order.filter((day) => !open.has(day));
}

/** `tel:` en formato E.164. */
export function telHref(): string {
  return `tel:${business.phone}`;
}

export function mailtoHref(): string {
  return `mailto:${business.email}`;
}

/** Enlace de WhatsApp con el mensaje precargado en el idioma activo. */
export function whatsappHref(t: Dictionary): string {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(t.common.whatsappMessage)}`;
}

/** Direccion en una linea, para el footer y los datos de contacto. */
export function formatAddress(): string {
  const { street, city, region, postalCode } = business.address;
  return `${street}, ${city}, ${region} ${postalCode}`;
}
