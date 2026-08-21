import type { Service } from './types';

/**
 * Los servicios.
 *
 * Cada campo traducible es `Localized`, asi que olvidar un idioma al agregar un
 * servicio nuevo es un error de tipo, no un texto vacio en produccion.
 *
 * `anchor` esta traducido porque es lo que aparece en la URL
 * (`/servicios#bodas` y `/en/services#weddings`).
 *
 * Los cuatro viven dentro de `/servicios`, cada uno como una seccion
 * desarrollada con su ancla propia. No hay pagina por servicio: el Paquete 2 son
 * cinco paginas y ese limite se respeta.
 */
export const services: readonly Service[] = [
  {
    key: 'weddings',
    anchor: { es: 'bodas', en: 'weddings' },
    image: 'placeholder-service-weddings.jpg',
    name: { es: 'Bodas', en: 'Weddings' },
    tagline: {
      es: 'La comida que sus invitados van a recordar más que el vestido',
      en: 'The food your guests will remember longer than the dress',
    },
    description: {
      es: 'Servicio completo de banquete para bodas, desde el cóctel de bienvenida hasta el brindis final. Marisol diseña un menú que mezcla los platos de su familia con lo que ustedes crecieron comiendo, y lo ejecuta con personal uniformado, servicio en mesa o estaciones, y un coordinador de cocina que responde al planner y no a la novia.',
      en: 'Full banquet service for weddings, from the welcome cocktail to the last toast. Marisol builds a menu that blends her family recipes with the dishes you grew up on, then executes it with uniformed staff, plated or station service, and a kitchen lead who answers to your planner instead of the bride.',
    },
    includes: [
      { es: 'Degustación privada para dos personas antes de firmar', en: 'Private tasting for two before you sign' },
      { es: 'Cóctel de bienvenida con tres pasabocas calientes y dos fríos', en: 'Welcome cocktail with three hot and two cold canapés' },
      { es: 'Menú principal servido en mesa o en estaciones', en: 'Main service plated at the table or by stations' },
      { es: 'Personal uniformado: un mesero por cada 20 invitados', en: 'Uniformed staff: one server per 20 guests' },
      { es: 'Vajilla, cristalería, mantelería y montaje del buffet', en: 'China, glassware, linens and buffet setup' },
      { es: 'Mesa de postres y corte del pastel', en: 'Dessert table and cake cutting service' },
      { es: 'Menú infantil y opciones vegetarianas sin costo extra', en: 'Kids menu and vegetarian options at no extra cost' },
      { es: 'Limpieza completa de la cocina y el área de servicio', en: 'Full cleanup of the kitchen and service area' },
    ],
    menuHighlights: [
      { es: 'Cochinita pibil con cebolla morada encurtida y tortilla hecha a mano', en: 'Cochinita pibil with pickled red onion and hand-pressed tortillas' },
      { es: 'Mole poblano de la abuela Herrera, receta de 1962', en: "Grandmother Herrera's mole poblano, a 1962 recipe" },
      { es: 'Pernil asado ocho horas con arroz con gandules', en: 'Eight-hour roast pernil with rice and pigeon peas' },
      { es: 'Ceviche de camarón con leche de tigre y camote glaseado', en: 'Shrimp ceviche with leche de tigre and glazed sweet potato' },
      { es: 'Pescado a la veracruzana con aceitunas y alcaparras', en: 'Veracruz-style snapper with olives and capers' },
      { es: 'Tres leches de guayaba y flan de coco quemado', en: 'Guava tres leches and burnt coconut flan' },
    ],
    guests: { min: 60, max: 300 },
    priceRange: {
      es: '$48 a $85 por invitado, según el menú y el tipo de servicio',
      en: '$48 to $85 per guest, depending on menu and service style',
    },
    process: [
      {
        title: { es: 'Llamada de 20 minutos', en: '20-minute call' },
        body: {
          es: 'Nos cuentan la fecha, el venue y cuántos invitados esperan. De ahí sale una cotización con rango de precio, no un número inventado.',
          en: 'You tell us the date, the venue and your guest count. That call produces a quote with a real price range, not a made-up number.',
        },
      },
      {
        title: { es: 'Degustación', en: 'Tasting' },
        body: {
          es: 'Vienen a la cocina y prueban seis platos. Ajustamos sazón, nivel de picante y presentación ahí mismo, con ustedes en la mesa.',
          en: 'You come to the kitchen and taste six dishes. We adjust seasoning, heat level and plating right there, with you at the table.',
        },
      },
      {
        title: { es: 'Menú y logística', en: 'Menu and logistics' },
        body: {
          es: 'Cerramos el menú final, el horario minuto a minuto y la coordinación con el venue y el planner. Todo por escrito.',
          en: 'We lock the final menu, the minute-by-minute timeline and the coordination with your venue and planner. All in writing.',
        },
      },
      {
        title: { es: 'El día', en: 'Event day' },
        body: {
          es: 'Llegamos cuatro horas antes. Marisol está en la cocina, no en la oficina. Al final entregamos el espacio limpio.',
          en: 'We arrive four hours early. Marisol is in the kitchen, not the office. We hand the space back clean.',
        },
      },
    ],
  },

  {
    key: 'quinceaneras',
    anchor: { es: 'quinceaneras', en: 'quinceaneras' },
    image: 'placeholder-service-quinceaneras.jpg',
    name: { es: 'Quinceañeras', en: 'Quinceañeras' },
    tagline: {
      es: 'Comida de fiesta grande sin precio de boda',
      en: 'Big-party food without wedding pricing',
    },
    description: {
      es: 'Sabemos cómo se come en una quinceañera: la familia llega temprano, los tíos repiten y los muchachos arrasan con la mesa de antojitos a medianoche. Calculamos porciones para eso, no para una cena formal. Servicio de buffet abundante, estación de antojitos tarde en la noche y personal que habla español con sus abuelos.',
      en: 'We know how people actually eat at a quinceañera: family shows up early, the uncles go back for seconds, and the teenagers wipe out the late-night snack table. We portion for that, not for a formal dinner. Generous buffet service, a late-night antojitos station, and staff who speak Spanish with your grandparents.',
    },
    includes: [
      { es: 'Buffet con dos proteínas, tres acompañamientos y ensalada', en: 'Buffet with two proteins, three sides and salad' },
      { es: 'Estación de antojitos a las 10 de la noche', en: 'Late-night antojitos station at 10pm' },
      { es: 'Aguas frescas de tres sabores, sin límite', en: 'Three flavors of aguas frescas, unlimited' },
      { es: 'Personal de servicio y reposición constante del buffet', en: 'Service staff with constant buffet replenishment' },
      { es: 'Mesa del pastel y servicio de corte', en: 'Cake table and cutting service' },
      { es: 'Vajilla desechable de alta gama, o vajilla real por un extra', en: 'Premium disposable service ware, or real china for an upcharge' },
      { es: 'Empaque de sobras para la familia', en: 'Leftovers packed up for the family' },
    ],
    menuHighlights: [
      { es: 'Tacos de birria con consomé para dipear', en: 'Birria tacos with consommé for dipping' },
      { es: 'Tamales de rajas con queso Oaxaca', en: 'Tamales with poblano strips and Oaxaca cheese' },
      { es: 'Arroz rojo, frijoles charros y nopales asados', en: 'Red rice, charro beans and grilled nopales' },
      { es: 'Esquites en vasito con queso cotija y chile piquín', en: 'Cups of esquites with cotija and chile piquín' },
      { es: 'Tostones rellenos de ropa vieja', en: 'Tostones stuffed with ropa vieja' },
      { es: 'Churros rellenos de dulce de leche hechos al momento', en: 'Dulce de leche churros fried to order' },
    ],
    guests: { min: 80, max: 250 },
    priceRange: {
      es: '$38 a $62 por invitado, con la estación de antojitos incluida',
      en: '$38 to $62 per guest, late-night station included',
    },
    process: [
      {
        title: { es: 'Llamada de 20 minutos', en: '20-minute call' },
        body: {
          es: 'La fecha, el salón y el número de invitados. Le decimos de una si la fecha está libre.',
          en: 'The date, the hall and the guest count. We tell you right away if the date is open.',
        },
      },
      {
        title: { es: 'Degustación familiar', en: 'Family tasting' },
        body: {
          es: 'Vengan hasta cuatro personas. Aquí es donde la mamá y la abuela deciden de verdad.',
          en: 'Bring up to four people. This is where mom and grandma actually decide.',
        },
      },
      {
        title: { es: 'Menú y horario', en: 'Menu and timeline' },
        body: {
          es: 'Definimos a qué hora sale cada cosa: la cena, el vals, el pastel y los antojitos.',
          en: 'We set what comes out when: dinner, the waltz, the cake and the late-night table.',
        },
      },
      {
        title: { es: 'El día', en: 'Event day' },
        body: {
          es: 'Montamos tres horas antes y nos quedamos hasta que se apagan las luces.',
          en: 'We set up three hours early and stay until the lights go out.',
        },
      },
    ],
  },

  {
    key: 'corporate',
    anchor: { es: 'corporativo', en: 'corporate' },
    image: 'placeholder-service-corporate.jpg',
    name: { es: 'Eventos corporativos', en: 'Corporate Events' },
    tagline: {
      es: 'Factura clara, llegada puntual, sin sorpresas para su jefe',
      en: 'Clean invoice, on-time arrival, no surprises for your boss',
    },
    description: {
      es: 'Almuerzos de oficina, lanzamientos, capacitaciones y cenas de fin de año. Servimos a empresas en Orlando y Lake Buena Vista que necesitan una factura W-9 en orden, un contacto que contesta el teléfono y comida que no sea la misma bandeja de sándwiches de siempre. Facturamos por orden de compra si su departamento lo requiere.',
      en: 'Office lunches, product launches, training days and year-end dinners. We serve companies across Orlando and Lake Buena Vista that need a clean W-9 invoice, a contact who answers the phone, and food that is not the same sandwich platter as always. We bill against a purchase order if your department needs it.',
    },
    includes: [
      { es: 'Entrega puntual con ventana de 15 minutos', en: 'On-time delivery within a 15-minute window' },
      { es: 'Etiquetado completo de alérgenos e ingredientes', en: 'Full allergen and ingredient labeling' },
      { es: 'Opciones vegetarianas, veganas y sin gluten en cada menú', en: 'Vegetarian, vegan and gluten-free options in every menu' },
      { es: 'Montaje en chafing dishes o cajas individuales por persona', en: 'Chafing dish setup or individually boxed meals' },
      { es: 'Factura con W-9, orden de compra y términos a 30 días', en: 'Invoice with W-9, purchase order and net-30 terms' },
      { es: 'Personal de servicio opcional para eventos con bebidas', en: 'Optional service staff for events with beverage service' },
      { es: 'Retiro del equipo al día siguiente sin costo', en: 'Next-day equipment pickup at no cost' },
    ],
    menuHighlights: [
      { es: 'Bowls de pollo achiotado con arroz de coco y plátano maduro', en: 'Achiote chicken bowls with coconut rice and sweet plantain' },
      { es: 'Empanadas de picadillo y de espinaca con queso', en: 'Beef picadillo and spinach-cheese empanadas' },
      { es: 'Croquetas de jamón serrano con alioli de cilantro', en: 'Serrano ham croquettes with cilantro aioli' },
      { es: 'Mini arepas de queso telita y de pernil', en: 'Mini arepas with telita cheese or pulled pernil' },
      { es: 'Ensalada de quinua con mango, aguacate y vinagreta de maracuyá', en: 'Quinoa salad with mango, avocado and passion fruit vinaigrette' },
      { es: 'Cafecito cubano y pastelitos de guayaba para la tarde', en: 'Cuban cafecito and guava pastelitos for the afternoon' },
    ],
    guests: { min: 25, max: 400 },
    priceRange: {
      es: '$26 a $48 por persona, con mínimo de 25 y descuento sobre 150',
      en: '$26 to $48 per person, 25 minimum with volume pricing over 150',
    },
    process: [
      {
        title: { es: 'Solicitud por correo', en: 'Email request' },
        body: {
          es: 'Fecha, dirección, número de personas y restricciones alimentarias. Contestamos con cotización en 24 horas hábiles.',
          en: 'Date, address, head count and dietary restrictions. You get a quote within one business day.',
        },
      },
      {
        title: { es: 'Menú de muestra', en: 'Sample menu' },
        body: {
          es: 'Le mandamos tres menús armados a su presupuesto. Para contratos recurrentes hacemos degustación en su oficina.',
          en: 'We send three menus built to your budget. For recurring contracts we bring a tasting to your office.',
        },
      },
      {
        title: { es: 'Orden de compra', en: 'Purchase order' },
        body: {
          es: 'Confirmamos por escrito con W-9, seguro de responsabilidad y los términos de pago que su departamento necesite.',
          en: 'We confirm in writing with W-9, liability insurance and whatever payment terms your department needs.',
        },
      },
      {
        title: { es: 'Entrega', en: 'Delivery' },
        body: {
          es: 'Llegamos 45 minutos antes, montamos, etiquetamos todo y dejamos un contacto directo en el sitio.',
          en: 'We arrive 45 minutes early, set up, label everything and leave an on-site contact.',
        },
      },
    ],
  },

  {
    key: 'setup',
    anchor: { es: 'montaje', en: 'setup' },
    image: 'placeholder-service-setup.jpg',
    name: { es: 'Montaje y personal de servicio', en: 'Setup & Service Staff' },
    tagline: {
      es: 'Para cuando la comida la pone la familia y la logística la ponemos nosotros',
      en: 'For when the family cooks and we handle the logistics',
    },
    description: {
      es: 'Muchas familias quieren cocinar ellas mismas, pero no quieren pasar su propia fiesta lavando platos. Este servicio es solo la logística: montaje de mesas y buffet, meseros, bartender, reposición, y limpieza completa al final. También lo contratan venues y otros caterings que necesitan personal certificado por una noche.',
      en: 'Plenty of families want to cook the food themselves but do not want to spend their own party washing dishes. This service is logistics only: table and buffet setup, servers, bartender, replenishment, and a full cleanup at the end. Venues and other caterers also book it when they need certified staff for one night.',
    },
    includes: [
      { es: 'Montaje de mesas, mantelería y línea de buffet', en: 'Table, linen and buffet line setup' },
      { es: 'Meseros certificados en manejo de alimentos', en: 'Servers certified in food handling' },
      { es: 'Bartender con licencia y estación de bebidas', en: 'Licensed bartender and beverage station' },
      { es: 'Chafing dishes, samovares y equipo de mantenimiento de temperatura', en: 'Chafing dishes, urns and temperature-holding equipment' },
      { es: 'Reposición del buffet y retiro de platos durante todo el evento', en: 'Buffet replenishment and plate clearing throughout' },
      { es: 'Lavado, limpieza del área y sacada de basura', en: 'Dishwashing, area cleanup and trash removal' },
      { es: 'Coordinador en sitio que reporta a quien ustedes digan', en: 'On-site lead who reports to whoever you designate' },
    ],
    menuHighlights: [
      { es: 'Este servicio no incluye comida: la ponen ustedes', en: 'This service does not include food: you provide it' },
      { es: 'Podemos complementar con pasabocas o postres si hace falta', en: 'We can add canapés or desserts if you need them' },
      { es: 'Manejamos y mantenemos a temperatura lo que ustedes cocinen', en: 'We handle and temperature-hold whatever you cook' },
      { es: 'Incluye hielo, servilletas, utensilios de servir y café', en: 'Includes ice, napkins, serving utensils and coffee service' },
    ],
    guests: { min: 20, max: 400 },
    priceRange: {
      es: '$32 por hora por persona de servicio, mínimo cinco horas',
      en: '$32 per hour per staff member, five-hour minimum',
    },
    process: [
      {
        title: { es: 'Cuéntenos el plan', en: 'Tell us the plan' },
        body: {
          es: 'Qué van a cocinar, cuántos invitados y cómo es el espacio. De ahí calculamos cuánta gente hace falta.',
          en: 'What you are cooking, how many guests and what the space is like. That tells us how many people you need.',
        },
      },
      {
        title: { es: 'Visita al venue', en: 'Venue walkthrough' },
        body: {
          es: 'Si es un salón que no conocemos, vamos a verlo. Cocina, tomas de corriente, accesos y dónde va el buffet.',
          en: 'If it is a hall we do not know, we go see it. Kitchen, power, access and where the buffet goes.',
        },
      },
      {
        title: { es: 'Plan de montaje', en: 'Setup plan' },
        body: {
          es: 'Le entregamos un diagrama del salón y un horario. Ustedes saben exactamente a qué hora llega cada cosa.',
          en: 'You get a floor diagram and a timeline. You know exactly when everything arrives.',
        },
      },
      {
        title: { es: 'El día', en: 'Event day' },
        body: {
          es: 'Montamos, servimos, reponemos y limpiamos. Ustedes están en la fiesta, no en la cocina.',
          en: 'We set up, serve, replenish and clean. You are at the party, not in the kitchen.',
        },
      },
    ],
  },
];
