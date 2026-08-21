/**
 * Formato de los datos estructurados de servicio (invitados y precio) al texto
 * visible de cada idioma. Las palabras viven en `es.ts`/`en.ts` bajo
 * `services.labels`; aquí solo se arma la cadena.
 */
import type { Locale, Service } from './content/types';
import { fill, useTranslations } from './i18n';

/** "De 50 a 350 invitados" / "From 50 to 350 guests". */
export function guestsText(locale: Locale, guests: Service['guests']): string {
  const labels = useTranslations(locale).services.labels;
  return guests.max === null
    ? fill(labels.guestsOpen, { min: guests.min })
    : fill(labels.guestsRange, { min: guests.min, max: guests.max });
}

/** Versión corta para la fila tipo carta: "50 – 350". */
export function guestsShort(guests: Service['guests']): string {
  return guests.max === null ? `${guests.min}+` : `${guests.min} – ${guests.max}`;
}

/** "$42 – $78 por invitado" / "$42 – $78 per guest". */
export function priceText(locale: Locale, priceRange: Service['priceRange']): string {
  const labels = useTranslations(locale).services.labels;
  const unit = priceRange.unit === 'perGuest' ? labels.perGuest : labels.flat;
  return `$${priceRange.from} – $${priceRange.to} ${unit}`;
}

/** Versión corta para la fila tipo carta: "$42 – $78". */
export function priceShort(priceRange: Service['priceRange']): string {
  return `$${priceRange.from} – $${priceRange.to}`;
}
