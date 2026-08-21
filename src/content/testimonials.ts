/**
 * TESTIMONIOS — nombre, ciudad, quién habla y la cita en ambos idiomas.
 * Los dos primeros son los que se muestran en el inicio.
 */
import type { Testimonial } from './types';

export const testimonials: readonly Testimonial[] = [
  {
    name: 'Daniela Ortega',
    city: 'Winter Park, FL',
    rating: 5,
    role: { es: 'Novia', en: 'Bride' },
    project: { es: 'Boda de 180 invitados', en: '180-guest wedding' },
    quote: {
      es: 'Probamos cinco caterings y el de Marisol fue el único donde la comida de la degustación fue exactamente la misma que llegó el día de la boda. Mi suegra, que es de Michigan y no había comido mole, pidió la receta. Sirvieron 180 platos calientes en veinte minutos.',
      en: 'We tasted five caterers and Marisol’s was the only one where the tasting food was exactly what showed up on the wedding day. My mother-in-law, who is from Michigan and had never had mole, asked for the recipe. They served 180 hot plates in twenty minutes.',
    },
  },
  {
    name: 'Kevin Marsh',
    city: 'Orlando, FL',
    rating: 5,
    role: { es: 'Coordinador de eventos', en: 'Event coordinator' },
    project: { es: 'Nueve eventos en dos años', en: 'Nine events over two years' },
    quote: {
      es: 'Coordino unos cuarenta eventos al año y con muy pocos proveedores no reviso el reloj. Rafael llega cuando dice, con el certificado de seguro a nombre del salón ya mandado, y su equipo deja la cocina mejor de como la encontró. Los recomiendo con los ojos cerrados.',
      en: 'I coordinate about forty events a year and with very few vendors do I stop watching the clock. Rafael arrives when he says, with the insurance certificate naming the venue already sent, and his crew leaves the kitchen better than they found it. I recommend them without hesitation.',
    },
  },
  {
    name: 'Yaritza Colón',
    city: 'Kissimmee, FL',
    rating: 5,
    role: { es: 'Mamá de la quinceañera', en: 'Quinceañera’s mother' },
    project: { es: 'Quinceañera de 220 invitados', en: '220-guest quinceañera' },
    quote: {
      es: 'Lo que me convenció fue la estación de tacos de medianoche. A las once los muchachos ya no querían más buffet y esa fila no se acabó hasta la una. También hicieron menú sin gluten para mi hermana sin cobrarme extra ni hacerme sentir mal por pedirlo.',
      en: 'What sold me was the midnight taco station. By eleven the kids were done with the buffet, and that line did not let up until one in the morning. They also made a gluten-free menu for my sister with no extra charge and without making me feel bad for asking.',
    },
  },
  {
    name: 'Alejandra Sandoval',
    city: 'Celebration, FL',
    rating: 5,
    role: { es: 'Novia', en: 'Bride' },
    project: { es: 'Boda en jardín con carpa, 90 invitados', en: 'Tented garden wedding, 90 guests' },
    quote: {
      es: 'Nos casamos en el jardín de la casa de mis papás, sin cocina, con carpa y generador. Marisol vino a ver el espacio dos veces antes de aceptar y armó una cocina de campo detrás de la carpa. Nadie se enteró de que no había cocina de verdad.',
      en: 'We got married in my parents’ backyard, no kitchen, with a tent and a generator. Marisol came to see the space twice before accepting and built a field kitchen behind the tent. Nobody could tell there was no real kitchen.',
    },
  },
  {
    name: 'Priya Raman',
    city: 'Lake Mary, FL',
    rating: 5,
    role: { es: 'Gerente de oficina', en: 'Office manager' },
    project: { es: 'Almuerzos mensuales de capacitación', en: 'Monthly training lunches' },
    quote: {
      es: 'Pedimos para 60 personas una vez al mes y llevamos dos años sin un solo retraso. Etiquetan cada bandeja con los alérgenos, que para nosotros no es un detalle: tenemos tres personas con restricciones serias. La factura siempre cuadra con la orden de compra.',
      en: 'We order for 60 people once a month and in two years there has not been a single late delivery. Every tray is labeled with allergens, which for us is not a detail: we have three people with serious restrictions. The invoice always matches the purchase order.',
    },
  },
  {
    name: 'Ernesto Villalobos',
    city: 'Clermont, FL',
    rating: 5,
    role: { es: 'Cliente de catering para llevar', en: 'Drop-off catering client' },
    project: { es: 'Bautizo de 40 personas', en: '40-person baptism' },
    quote: {
      es: 'Pedí charolas para el bautizo de mi nieta y llegaron calientes, con los calentadores y hasta las pinzas. Me mandaron por escrito a qué hora sacar cada cosa del calentador. Costó como un tercio de lo que me cotizaron con meseros y no nos hizo falta nada.',
      en: 'I ordered trays for my granddaughter’s baptism and they arrived hot, with the chafing racks and even the tongs. They sent written instructions on when to pull each thing off the heat. It cost about a third of what I was quoted with servers and we did not miss a thing.',
    },
  },
];
