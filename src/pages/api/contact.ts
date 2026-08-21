/**
 * Endpoint del formulario de contacto — corre en Cloudflare (workerd) y
 * envía el mensaje por Resend. Todo lo demás del sitio es estático.
 *
 * Misma ruta y misma forma de payload que el template de una página, más
 * `eventDate` y `guests`, que son propios de un negocio de eventos. El tipo de
 * evento viaja en `service`, el mismo campo que allá: así un arreglo de este
 * archivo se porta entre los dos repos copiándolo.
 *
 * Credenciales por variables de entorno (nunca en el código):
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL — ver .env.example.
 * Sin credenciales configuradas responde `missing_config` en lugar de
 * fallar en silencio.
 */
import type { APIRoute } from 'astro';
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';
import { business } from '../../content/business';

export const prerender = false;

interface ContactPayload {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  locale: 'es' | 'en';
  /** Campos propios de eventos. Opcionales: puede no haber fecha todavía. */
  eventDate: string;
  guests: string;
}

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

/** Validación de servidor — espejo de las reglas del cliente. */
function validate(data: Record<string, unknown>): ContactPayload | null {
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

  const name = str(data.name);
  const phone = str(data.phone);
  const email = str(data.email);
  const service = str(data.service);
  const message = str(data.message);
  const locale = str(data.locale) === 'en' ? 'en' : 'es';
  const eventDate = str(data.eventDate);
  const guests = str(data.guests);

  if (name.length < 2 || name.length > 100) return null;
  if (!/^[\d\s()+.-]{7,20}$/.test(phone)) return null;
  if (email !== '' && (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return null;
  }
  if (service === '' || service.length > 50) return null;
  if (message.length < 10 || message.length > 3000) return null;
  // Fecha tentativa: opcional, pero si viene tiene que ser una fecha real.
  if (eventDate !== '' && (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || Number.isNaN(Date.parse(eventDate)))) {
    return null;
  }
  if (guests !== '') {
    const n = Number(guests);
    if (!Number.isInteger(n) || n < 1 || n > 5000) return null;
  }

  return { name, phone, email, service, message, locale, eventDate, guests };
}

export const POST: APIRoute = async ({ request }) => {
  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: 'validation' });
  }

  // Honeypot: los bots rellenan el campo oculto. Respondemos "ok" para no
  // darles señal de que fueron detectados.
  if (typeof raw.company === 'string' && raw.company.trim() !== '') {
    return json(200, { ok: true });
  }

  const data = validate(raw);
  if (!data) {
    return json(400, { ok: false, error: 'validation' });
  }

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error(
      'Formulario de contacto sin configurar: faltan RESEND_API_KEY y/o CONTACT_TO_EMAIL.',
    );
    return json(503, { ok: false, error: 'missing_config' });
  }

  const lines = [
    `Nombre / Name: ${data.name}`,
    `Teléfono / Phone: ${data.phone}`,
    `Correo / Email: ${data.email || '—'}`,
    `Tipo de evento / Event type: ${data.service}`,
    `Fecha tentativa / Tentative date: ${data.eventDate || '—'}`,
    `Invitados / Guests: ${data.guests || '—'}`,
    `Idioma del sitio / Site language: ${data.locale}`,
    '',
    'Mensaje / Message:',
    data.message,
  ];

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: `${business.name} <${CONTACT_FROM_EMAIL ?? 'onboarding@resend.dev'}>`,
    to: [CONTACT_TO_EMAIL],
    replyTo: data.email || undefined,
    subject: `Nueva cotización web: ${data.name}`,
    text: lines.join('\n'),
  });

  if (error) {
    console.error('Resend rechazó el envío:', error);
    return json(502, { ok: false, error: 'send_failed' });
  }

  return json(200, { ok: true });
};
