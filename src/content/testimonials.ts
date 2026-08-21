import type { Testimonial } from './types';

/**
 * Testimonios.
 *
 * `name` y `location` son nombres propios y no se traducen. Todo lo demas es
 * `Localized`, asi que un testimonio nuevo no puede quedar a medio traducir.
 *
 * El inicio muestra los dos primeros (`limit: 2` en el manifiesto), asi que el
 * orden importa: los mas fuertes arriba.
 */
export const testimonials: readonly Testimonial[] = [
  {
    name: 'Jessica Ramírez',
    location: 'Bella Collina, Montverde',
    rating: 5,
    role: { es: 'Novia', en: 'Bride' },
    eventType: { es: 'Boda, 180 invitados', en: 'Wedding, 180 guests' },
    quote: {
      es: 'Mi mamá lloró con el mole. Eso es todo lo que necesito decir. Marisol se sentó con nosotras dos horas para entender que mi familia es de Puebla y la de mi esposo es de Ponce, y armó un menú que hizo felices a los dos lados sin que pareciera un buffet de aeropuerto. El día de la boda ni me enteré de que existía la cocina, y eso es exactamente lo que uno paga.',
      en: 'My mother cried over the mole. That is really all I need to say. Marisol sat with us for two hours to understand that my family is from Puebla and my husband\'s is from Ponce, and she built a menu that made both sides happy without turning into an airport buffet. On the wedding day I never once thought about the kitchen, and that is exactly what you are paying for.',
    },
  },
  {
    name: 'Daniela Ortega',
    location: 'The Acre, Orlando',
    rating: 5,
    role: { es: 'Coordinadora de eventos', en: 'Event coordinator' },
    eventType: { es: '14 eventos en tres años', en: '14 events over three years' },
    quote: {
      es: 'Trabajo con seis caterings en Orlando y a Sabor Auténtico lo llamo primero. Llegan cuando dicen, traen su propio equipo, y el coordinador de cocina me habla a mí y no a la clienta, que es la diferencia entre un evento tranquilo y una tarde de bomberos. En tres años no he tenido que rescatar un solo servicio suyo.',
      en: 'I work with six caterers in Orlando and Sabor Auténtico is the first call I make. They arrive when they say they will, they bring their own equipment, and the kitchen lead talks to me instead of the client, which is the difference between a calm event and an afternoon of firefighting. In three years I have never had to rescue one of their services.',
    },
  },
  {
    name: 'Marta Guzmán',
    location: 'Kissimmee',
    rating: 5,
    role: { es: 'Mamá de la quinceañera', en: 'Quinceañera\'s mother' },
    eventType: { es: 'Quinceañera, 210 invitados', en: 'Quinceañera, 210 guests' },
    quote: {
      es: 'Pedí comida para 210 y alcanzó para 210, con sobras para llevar a la casa. Suena obvio pero el catering anterior nos dejó sin comida a las nueve de la noche y me tocó mandar a mi hermano por pizza en la fiesta de mi hija. Los tacos de birria de la estación de medianoche fue de lo que habló la gente por semanas.',
      en: 'I ordered food for 210 and it fed 210, with leftovers to take home. That sounds obvious, but our previous caterer ran out at nine at night and I had to send my brother out for pizza at my own daughter\'s party. The birria tacos at the midnight station were what people talked about for weeks.',
    },
  },
  {
    name: 'Kevin Delgado',
    location: 'Lake Buena Vista',
    rating: 5,
    role: { es: 'Gerente de operaciones', en: 'Operations manager' },
    eventType: { es: 'Cena de fin de año, 320 empleados', en: 'Year-end dinner, 320 employees' },
    quote: {
      es: 'Necesitaba W-9, seguro de responsabilidad, etiquetado de alérgenos y una factura que pasara auditoría. Lo tuve todo en dos días, sin tener que explicar tres veces por qué lo pedía. La comida fue mejor que la del hotel que usamos el año anterior y costó un tercio menos.',
      en: 'I needed a W-9, liability insurance, allergen labeling and an invoice that would survive an audit. I had all of it in two days without explaining three times why I was asking. The food was better than the hotel we used the year before and it cost a third less.',
    },
  },
  {
    name: 'Andrea y Luis Contreras',
    location: 'Winter Park',
    rating: 5,
    role: { es: 'Novios', en: 'Newlyweds' },
    eventType: { es: 'Boda pequeña, 65 invitados', en: 'Small wedding, 65 guests' },
    quote: {
      es: 'Éramos 65 personas y varios caterings ni nos contestaron por ser un evento chico. Marisol nos trató como si fuéramos de 300. La degustación fue en su cocina, con ella cocinando delante de nosotros y preguntando si le subía el picante. El ceviche se acabó en veinte minutos.',
      en: 'We were 65 people and several caterers did not even reply because the event was small. Marisol treated us like we were 300. The tasting was in her kitchen, with her cooking in front of us and asking whether to turn up the heat. The ceviche was gone in twenty minutes.',
    },
  },
  {
    name: 'Rosa Villalobos',
    location: 'Celebration',
    rating: 5,
    role: { es: 'Cliente de montaje', en: 'Setup service client' },
    eventType: { es: 'Bautizo, 90 invitados', en: 'Baptism, 90 guests' },
    quote: {
      es: 'Mi familia quería cocinar, eso no estaba en discusión. Contraté solo el montaje y el personal y fue la mejor decisión de la fiesta. Cuatro meseros, un bartender, y a la medianoche la cocina de mi hermana estaba más limpia de como la encontraron.',
      en: 'My family wanted to cook, that was not up for discussion. I hired only the setup and the staff and it was the best decision of the party. Four servers, one bartender, and by midnight my sister\'s kitchen was cleaner than they found it.',
    },
  },
];
