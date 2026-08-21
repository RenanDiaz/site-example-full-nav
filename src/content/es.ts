/**
 * TEXTOS EN ESPAÑOL — fuente de verdad de la estructura de claves.
 *
 * `en.ts` se tipa contra este archivo: agregar una clave aquí sin agregarla
 * en inglés rompe el build (y viceversa). Ver `Messages` al final.
 */
import type { DeepMessages } from './types';

export const es = {
  a11y: {
    skipToContent: 'Saltar al contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Navegación principal',
    footerNav: 'Navegación del pie de página',
    breadcrumb: 'Ruta de navegación',
    langSwitch: 'Switch to English',
    galleryFilter: 'Filtrar galería por tipo de evento',
    galleryResults: 'Fotos de la galería',
    lightboxLabel: 'Vista ampliada de la galería',
    lightboxClose: 'Cerrar vista ampliada',
    lightboxPrev: 'Foto anterior',
    lightboxNext: 'Foto siguiente',
    ratingLabel: 'Calificación: {rating} de 5 estrellas',
    requiredField: 'obligatorio',
    servicesJump: 'Ir a la línea de servicio',
  },

  nav: {
    home: 'Inicio',
    about: 'Nosotros',
    services: 'Servicios',
    gallery: 'Galería',
    contact: 'Contacto',
    quote: 'Pedir cotización',
  },

  stats: {
    years: 'Años sirviendo Orlando',
    events: 'Eventos atendidos',
    weddings: 'Bodas',
    team: 'Personas en el equipo',
  },

  /* Meta escritas a mano, una por página y por idioma. */
  pages: {
    home: {
      metaTitle: 'Sabor Auténtico — Catering para bodas y eventos en Orlando, FL',
      metaDescription:
        'Catering latino para bodas, quinceañeras y eventos corporativos en Orlando. Cocina de la chef Marisol Herrera, licencia de Florida y menú a degustación. Cotización en 48 horas: (407) 555-0198.',
      ogImageAlt: 'Montaje de banquete de Sabor Auténtico Catering en Orlando, Florida',
    },
    about: {
      metaTitle: 'Nosotros — La chef Marisol Herrera | Sabor Auténtico Catering, Orlando',
      metaDescription:
        'Nueve años de cocina familiar en Orlando. Conozca a la chef Marisol Herrera, al equipo, la cocina certificada y las licencias y seguros con los que trabaja Sabor Auténtico Catering & Events LLC.',
      ogImageAlt: 'La chef Marisol Herrera en la cocina de Sabor Auténtico en Orlando',
    },
    services: {
      metaTitle: 'Servicios de catering: bodas, quinceañeras, corporativo | Orlando, FL',
      metaDescription:
        'Cuatro líneas de catering en Orlando: bodas de 50 a 350 invitados, quinceañeras, eventos corporativos y entregas para llevar. Qué incluye cada una, menús de muestra y rangos de precio por invitado.',
      ogImageAlt: 'Estación de servicio de catering montada para una boda en Orlando',
    },
    gallery: {
      metaTitle: 'Galería de eventos: bodas y quinceañeras en Orlando | Sabor Auténtico',
      metaDescription:
        'Fotos de bodas, quinceañeras, eventos corporativos y montajes atendidos por Sabor Auténtico Catering en Orlando, Winter Park, Kissimmee y Lake Mary. Filtre por tipo de evento.',
      ogImageAlt: 'Collage de eventos atendidos por Sabor Auténtico Catering en Orlando',
    },
    contact: {
      metaTitle: 'Contacto y cotización de catering en Orlando | Sabor Auténtico',
      metaDescription:
        'Cuéntenos su fecha, tipo de evento y número de invitados y le enviamos propuesta con menú y precio en 48 horas. Teléfono (407) 555-0198, WhatsApp y cocina en Curry Ford Rd, Orlando.',
      ogImageAlt: 'Cocina de Sabor Auténtico Catering en Curry Ford Rd, Orlando',
    },
  },

  /* ── INICIO ── */
  home: {
    hero: {
      kicker: 'Catering de eventos · Orlando, FL',
      title: 'La comida de la que sus invitados van a hablar un año después',
      subtitle:
        'Bodas, quinceañeras y eventos corporativos en Orlando y Florida Central. Cocinamos recetas de familia con producto fresco, montamos, servimos y dejamos el salón limpio. Nueve años y más de 520 eventos.',
      ctaQuote: 'Pedir cotización',
      ctaServices: 'Ver los servicios',
      imageAlt: 'Mesa larga montada para una boda con velas y platos servidos',
      scrollHint: 'Nuestros servicios',
    },
    services: {
      kicker: 'Servicios',
      number: '01',
      title: 'Cuatro maneras de contratarnos',
      intro:
        'No hacemos todo para todos. Cada línea tiene su propio menú, su propio montaje y su propio equipo de servicio.',
      cta: 'Ver los cuatro servicios a detalle',
    },
    trust: {
      kicker: 'Por qué confiar',
      number: '02',
      title: 'Lo que respalda cada evento',
      intro:
        'Un banquete se contrata con meses de anticipación y se cobra por adelantado. Estos son los papeles y los números detrás de esa confianza.',
      licenseTitle: 'Licencia de catering de Florida',
      licenseText: 'DBPR vigente, cocina comercial inspeccionada en Orlando.',
      safetyTitle: 'ServSafe y manejo de alimentos',
      safetyText: 'Chef y personal de servicio certificados y al día.',
      insuranceTitle: 'Seguro de $2M y licor',
      insuranceText: 'Responsabilidad general y cobertura de bebidas alcohólicas.',
    },
    gallery: {
      kicker: 'Galería',
      number: '03',
      title: 'Eventos de los últimos dos años',
      intro:
        'Fotos reales de bodas, quinceañeras y eventos corporativos en Orlando y alrededores. Sin banco de imágenes.',
      cta: 'Ver la galería completa',
    },
    testimonials: {
      kicker: 'Opiniones',
      number: '04',
      title: 'Novias y coordinadores',
      intro: 'No editamos las opiniones. Hay más en nuestro perfil de Google.',
    },
    finalCta: {
      title: '¿Ya tiene fecha?',
      text:
        'Díganos el día, el tipo de evento y cuántos invitados espera. Le mandamos propuesta con menú y precio en 48 horas, sin compromiso y sin cargo.',
      ctaQuote: 'Pedir cotización',
      ctaCall: 'Llamar ahora',
    },
  },

  /* ── NOSOTROS ── */
  about: {
    intro: {
      kicker: 'Nosotros',
      number: '01',
      title: 'Marisol cocina. Su familia sirve. Usted recibe a sus invitados.',
      lead:
        'Sabor Auténtico es un negocio familiar de Orlando. Somos catorce personas, una cocina en Curry Ford Rd y una regla: la chef que le da la degustación es la misma que cocina el día de su evento.',
    },
    story: {
      kicker: 'La historia',
      number: '02',
      title: 'De vender tamales los domingos a 180 bodas',
      paragraphs: [
        'Marisol Herrera aprendió a cocinar en la cocina de su abuela en Puebla y trabajó doce años en cocinas de hotel en Cancún y Miami antes de llegar a Orlando. En 2017 empezó vendiendo tamales y mole los domingos en el mercado de la iglesia, con su esposo Rafael repartiendo en la camioneta.',
        'El primer evento grande llegó por accidente: una clienta del mercado le pidió cocinar para el bautizo de su nieta, ochenta personas. A los tres meses estaba cocinando su primera boda en Kissimmee, prestada la cocina de un restaurante amigo. En 2019 rentaron la cocina propia en Curry Ford Rd y sacaron la licencia de catering de Florida.',
        'Hoy son catorce personas —incluidos sus dos hijos y dos sobrinos— y llevan más de 520 eventos atendidos, de los cuales 180 son bodas. Marisol sigue haciendo cada degustación personalmente y sigue estando en la cocina el día del evento.',
        'No crecimos más rápido a propósito. Tomamos un máximo de tres eventos por fin de semana porque es lo que podemos cocinar sin sacar comida de congelador ni contratar personal que no conocemos.',
      ],
      ownerRole: 'Chef y fundadora',
      imageAlt: 'La chef Marisol Herrera preparando mole en la cocina de Sabor Auténtico',
      quote:
        'Si a la comida le falta sabor, ninguna decoración lo arregla. Empiezo por ahí y de ahí para arriba.',
    },
    team: {
      kicker: 'El equipo',
      number: '03',
      title: 'Los que van a estar en su evento',
      paragraphs: [
        'Rafael coordina el montaje y la logística: llega tres horas antes, revisa mesas, cocina de apoyo y rutas de servicio con el coordinador del salón. Camila, la hija mayor, lleva las degustaciones y el armado de menús. Los ocho meseros son personal fijo, no de agencia: se capacitan con nosotros y saben servir en español y en inglés.',
        'Eso significa que la persona que le contesta el teléfono en marzo es la misma que va a estar en su boda en noviembre. Para un evento de una sola oportunidad, eso importa más que el tamaño de la empresa.',
      ],
      imageAlt: 'Equipo de servicio de Sabor Auténtico montando mesas antes de un evento',
    },
    difference: {
      kicker: 'Qué nos distingue',
      number: '04',
      title: 'Cuatro cosas que preguntar a cualquier catering',
      items: {
        tasting: {
          title: 'La degustación es con la chef',
          description:
            'Marisol cocina los platos que usted va a probar, no un menú de muestra genérico. Se ajusta sazón, picante y porción ahí mismo.',
        },
        scratch: {
          title: 'Todo se cocina el mismo día',
          description:
            'Nada de comida congelada recalentada. Las salsas y los moles se hacen desde cero, las tortillas llegan del día y la proteína se compra la mañana anterior.',
        },
        bilingual: {
          title: 'Servicio en los dos idiomas',
          description:
            'Contrato, menú y personal de servicio en español y en inglés. En bodas mixtas eso resuelve la mitad de los problemas del día.',
        },
        oneContact: {
          title: 'Un solo responsable',
          description:
            'De la cotización al último plato levantado, usted trata con Marisol o con Rafael. No hay call center ni tres personas que se pasan la bolita.',
        },
      },
    },
    credentials: {
      kicker: 'Licencias y certificaciones',
      number: '05',
      title: 'Los papeles, para que los pueda pedir',
      intro:
        'Cualquier catering serio se los enseña sin que insista. Estos son los nuestros y los adjuntamos al contrato.',
      items: {
        license: {
          title: 'Licencia de catering de Florida (DBPR)',
          description:
            'Public Food Service Establishment con inspección vigente del Departamento de Negocios y Regulación Profesional de Florida.',
        },
        kitchen: {
          title: 'Cocina comercial propia',
          description:
            'Cocina inspeccionada en 2418 Curry Ford Rd, Orlando. No cocinamos en casa ni en cocinas rentadas por hora.',
        },
        foodSafety: {
          title: 'ServSafe Manager y Food Handler',
          description:
            'Marisol tiene la certificación ServSafe Manager. Los catorce miembros del equipo tienen Food Handler de Florida al día.',
        },
        insurance: {
          title: 'Seguro general de $2M y licor',
          description:
            'Responsabilidad general por dos millones y cobertura de servicio de bebidas alcohólicas. La mayoría de los salones de Orlando lo exigen: le mandamos el certificado con su nombre.',
        },
      },
    },
    reviews: {
      kicker: 'Opiniones',
      number: '06',
      title: 'Lo que dicen quienes ya nos contrataron',
      intro:
        'Seis opiniones completas, sin editar: novias, coordinadores de eventos, mamás de quinceañera y clientes de catering para llevar.',
    },
    cta: {
      title: 'La degustación es gratis y es con la chef',
      text:
        'Agende una degustación en la cocina de Curry Ford Rd. Se prueban tres entradas, dos platos fuertes y un postre, y de ahí sale el menú de su evento.',
      ctaQuote: 'Agendar degustación',
    },
  },

  /* ── SERVICIOS ── */
  services: {
    intro: {
      kicker: 'Servicios',
      number: '01',
      title: 'Cuatro líneas, cuatro maneras de trabajar',
      lead:
        'Cada línea tiene su menú, su montaje y su personal. Los precios son rangos por invitado porque el número final depende del menú, del salón y de si hay barra. La cotización llega cerrada y por escrito en 48 horas.',
    },
    labels: {
      guests: 'Invitados',
      guestsRange: 'De {min} a {max} invitados',
      guestsOpen: 'Desde {min} invitados, sin techo',
      price: 'Rango de precio',
      perGuest: 'por invitado',
      flat: 'por evento',
      includes: 'Qué incluye',
      menuSample: 'Menú de muestra',
      process: 'Cómo funciona',
      cta: 'Cotizar este servicio',
      jumpTo: 'Ir directo a:',
    },
    items: {
      weddings: {
        title: 'Bodas',
        tagline: 'De la recepción al último baile',
        paragraphs: [
          'Es lo que más hacemos: 180 bodas en nueve años. Cocinamos el menú que salga de su degustación, montamos las estaciones, servimos a la mesa o en buffet y levantamos todo antes de irnos. Trabajamos con los salones de Orlando, Winter Park, Kissimmee y Celebration, y con carpas en jardín.',
          'Tomamos un máximo de dos bodas por fin de semana. Si su fecha está tomada, se lo decimos de una vez en lugar de aceptar y estirar al equipo.',
        ],
        includes: [
          'Degustación previa con la chef, sin costo, para hasta cuatro personas',
          'Menú a la medida: entradas de recepción, dos platos fuertes a elegir y postre',
          'Servicio a la mesa (plated) o buffet atendido, usted decide en la degustación',
          'Personal de servicio uniformado: un mesero por cada 18 invitados',
          'Vajilla, cristalería, mantelería y montaje de estaciones',
          'Coordinación con el salón y el DJ para los tiempos de servicio',
          'Limpieza de cocina y retiro de todo el equipo la misma noche',
        ],
        menu: [
          {
            name: 'Cochinita pibil en hoja de plátano',
            description:
              'Cerdo marinado 12 horas en achiote y naranja agria, cocido lento. Con tortillas de maíz del día y cebolla morada encurtida.',
          },
          {
            name: 'Mole poblano de la abuela',
            description:
              'Receta de Puebla con 24 ingredientes, molido en casa. Con pollo de corral y arroz rojo.',
          },
          {
            name: 'Pargo a la veracruzana',
            description:
              'Filete de pargo fresco de la costa con jitomate, aceituna y alcaparra. La opción de pescado que sí se acaban.',
          },
          {
            name: 'Tres leches de guayaba',
            description:
              'El pastel clásico con pulpa de guayaba y crema batida a mano. Se sirve en porción individual.',
          },
        ],
        process: [
          {
            title: 'Degustación (4 a 8 meses antes)',
            text: 'Prueban tres entradas, dos fuertes y un postre en la cocina. De ahí sale el menú y el precio cerrado.',
          },
          {
            title: 'Contrato y anticipo (al reservar la fecha)',
            text: 'Se firma el contrato con menú, número de invitados estimado y certificado de seguro a nombre del salón. Anticipo del 30%.',
          },
          {
            title: 'Cierre de números (15 días antes)',
            text: 'Se confirma el conteo final de invitados, alergias, menús infantiles y los tiempos con el coordinador del salón.',
          },
          {
            title: 'El día del evento',
            text: 'Llegamos tres horas antes. Marisol está en la cocina, Rafael coordina el servicio. Nos vamos con la cocina limpia.',
          },
        ],
      },
      quinceaneras: {
        title: 'Quinceañeras',
        tagline: 'Salón lleno, adolescentes exigentes',
        paragraphs: [
          'Una quinceañera se cocina distinto a una boda: hay más invitados por metro cuadrado, más niños, más gente de pie y el baile empieza temprano. El menú tiene que aguantar dos horas de buffet sin secarse y tiene que gustarle tanto a la abuela como a treinta muchachos de quince años.',
          'Montamos la mesa de postres y la estación de antojitos de medianoche, que es la que salva la fiesta a las once de la noche.',
        ],
        includes: [
          'Buffet atendido con dos proteínas, arroz, frijoles y guarniciones calientes',
          'Estación de antojitos para la medianoche: tacos, elotes o tortas',
          'Mesa de postres montada, con el pastel del cliente integrado si lo trae',
          'Personal de servicio y reposición constante del buffet durante toda la fiesta',
          'Vajilla, mantelería y montaje de estaciones',
          'Menú infantil sin costo extra para menores de diez años',
          'Limpieza y retiro de equipo la misma noche',
        ],
        menu: [
          {
            name: 'Estación de tacos al pastor',
            description: 'Trompo real cortado a la vista, con piña, cilantro y tres salsas de casa.',
          },
          {
            name: 'Pollo en crema de chipotle',
            description:
              'Pechuga en salsa cremosa de chipotle, suave de picante. La que se acaba primero en el buffet.',
          },
          {
            name: 'Arroz poblano y frijoles charros',
            description: 'Arroz con rajas y crema, y frijoles con tocino, chorizo y cilantro.',
          },
          {
            name: 'Mesa de postres',
            description:
              'Gelatina de mosaico, flan napolitano, churros con cajeta y fruta de temporada.',
          },
        ],
        process: [
          {
            title: 'Llamada y propuesta (2 a 6 meses antes)',
            text: 'Con la fecha, el salón y el número de invitados le mandamos dos opciones de menú con precio en 48 horas.',
          },
          {
            title: 'Degustación y contrato',
            text: 'Se prueba el menú elegido, se ajusta el picante y se firma con anticipo del 30%.',
          },
          {
            title: 'Cierre y montaje',
            text: 'Diez días antes se confirma el conteo. El día del evento montamos dos horas y media antes de que abra el salón.',
          },
        ],
      },
      corporate: {
        title: 'Eventos corporativos',
        tagline: 'Puntualidad, factura y nada de sorpresas',
        paragraphs: [
          'Desayunos de junta, almuerzos de capacitación, cócteles de fin de año y conferencias en hoteles de I-Drive y el Centro de Convenciones. Lo que un cliente corporativo compra no es solo comida: es que llegue a la hora exacta, que haya opción vegetariana sin haberla pedido y que la factura cuadre con la orden de compra.',
          'Facturamos con W-9, aceptamos orden de compra y net 30 para clientes recurrentes. Manejamos alergias y restricciones con etiqueta en cada plato.',
        ],
        includes: [
          'Menú con opciones vegetariana, vegana y sin gluten etiquetadas',
          'Entrega y montaje a la hora comprometida, con ventana de 15 minutos',
          'Servicio de café y bebidas no alcohólicas durante todo el evento',
          'Personal de servicio uniformado o entrega sin personal, según el paquete',
          'Vajilla real o desechable premium compostable, usted elige',
          'Facturación con W-9, orden de compra y net 30 para clientes recurrentes',
          'Retiro de equipo y limpieza del área de servicio',
        ],
        menu: [
          {
            name: 'Desayuno ejecutivo latino',
            description:
              'Huevos rancheros, chilaquiles verdes, fruta de temporada, pan dulce y café de olla.',
          },
          {
            name: 'Bowls de almuerzo armables',
            description:
              'Base de arroz o ensalada con pollo al achiote, carnitas o calabaza rostizada, y seis aderezos.',
          },
          {
            name: 'Cóctel de canapés latinos',
            description:
              'Ceviche en cuchara, empanadas de carne mechada, tostadas de tinga y queso fundido en cazuelita.',
          },
          {
            name: 'Barra de postres pequeños',
            description: 'Tres leches en vasito, alfajores y brownie de chocolate con chile ancho.',
          },
        ],
        process: [
          {
            title: 'Orden y confirmación',
            text: 'Nos manda la fecha, la hora exacta, el número de personas y las restricciones. Confirmamos en el mismo día hábil.',
          },
          {
            title: 'Prueba de menú (opcional)',
            text: 'Para contratos recurrentes o eventos de más de 100 personas hacemos prueba de menú sin costo.',
          },
          {
            title: 'Entrega y servicio',
            text: 'Llegamos con ventana de 15 minutos sobre la hora comprometida. Recibe factura con orden de compra referenciada.',
          },
        ],
      },
      dropoff: {
        title: 'Catering para llevar',
        tagline: 'Su comida, sin personal de servicio',
        paragraphs: [
          'Para reuniones en casa, cumpleaños, bautizos y juntas chicas: cocinamos, entregamos en charolas de buffet listas para servir y usted se encarga del resto. Sin meseros, sin montaje, sin limpieza — y por eso cuesta la mitad.',
          'Entregamos en Orlando y hasta 40 minutos alrededor. Pedidos con 72 horas de anticipación, mínimo quince personas.',
        ],
        includes: [
          'Comida en charolas de buffet desechables, listas para servir',
          'Calentadores de charola con combustible incluidos, sin depósito',
          'Platos, cubiertos, servilletas y pinzas de servicio para el número de personas',
          'Entrega en Orlando y hasta 40 minutos alrededor',
          'Instrucciones de recalentado y tiempos seguros por escrito',
          'Sin personal de servicio, sin montaje y sin recolección de equipo',
        ],
        menu: [
          {
            name: 'Charola de carnitas michoacanas',
            description: 'Cerdo confitado con tortillas, cebolla, cilantro y salsa verde y roja.',
          },
          {
            name: 'Charola de enchiladas',
            description: 'Verdes o de mole, con pollo o queso, gratinadas y listas para el horno.',
          },
          {
            name: 'Arroz, frijoles y ensalada de nopal',
            description: 'Las guarniciones que alcanzan para todos, en charola de tamaño completo.',
          },
          {
            name: 'Charola de tamales',
            description: 'Verdes, rojos y de rajas con queso, al vapor y listos para servir.',
          },
        ],
        process: [
          {
            title: 'Pedido (72 horas antes)',
            text: 'Elige del menú de charolas, nos dice el número de personas y la hora de entrega.',
          },
          {
            title: 'Confirmación y pago',
            text: 'Le confirmamos por WhatsApp con el total. Se paga completo al confirmar.',
          },
          {
            title: 'Entrega',
            text: 'Llegamos en la ventana de una hora que acordamos, con las charolas calientes y listas.',
          },
        ],
      },
    },
    closing: {
      title: 'No encuentra su tipo de evento',
      text:
        'Hemos cocinado para bautizos, aniversarios de cincuenta años, graduaciones y un rodaje de cine. Cuéntenos qué necesita y le decimos si podemos.',
      ctaQuote: 'Escribirnos',
    },
  },

  /* ── GALERÍA ── */
  gallery: {
    intro: {
      kicker: 'Galería',
      number: '01',
      title: 'Eventos que hemos cocinado',
      lead:
        'Bodas, quinceañeras, eventos corporativos y montajes en Orlando y Florida Central. Toque una foto para verla en grande.',
    },
    filterAll: 'Todos',
    categories: {
      weddings: 'Bodas',
      quinceaneras: 'Quinceañeras',
      corporate: 'Corporativo',
      setups: 'Montajes',
    },
    openImage: 'Ver en grande',
    countOne: 'foto',
    countMany: 'fotos',
  },

  /* ── CONTACTO ── */
  contact: {
    intro: {
      kicker: 'Contacto',
      number: '01',
      title: 'Cuéntenos de su evento',
      lead:
        'Con la fecha, el tipo de evento y el número de invitados le mandamos propuesta con menú y precio en 48 horas. Si prefiere hablar, llame o escriba por WhatsApp: contesta Marisol o Rafael, no un robot.',
    },
    form: {
      name: 'Nombre',
      phone: 'Teléfono',
      email: 'Correo electrónico',
      eventType: 'Tipo de evento',
      eventTypePlaceholder: 'Elija una opción',
      eventTypeOther: 'Otro tipo de evento',
      date: 'Fecha tentativa',
      dateHint: 'Si aún no la tiene, déjela en blanco.',
      guests: 'Número de invitados',
      guestsPlaceholder: 'Ej: 150',
      message: 'Cuéntenos del evento',
      messagePlaceholder:
        'Ej: Boda en un salón de Winter Park, queremos buffet con dos proteínas y barra de postres…',
      submit: 'Enviar solicitud',
      sending: 'Enviando…',
      success:
        '¡Recibido! Le contestamos con propuesta y precio en menos de 48 horas hábiles. Si es urgente, llame al (407) 555-0198.',
      errorGeneric: 'No se pudo enviar la solicitud. Intente de nuevo o llámenos directamente.',
      errorValidation: 'Revise los campos marcados e intente de nuevo.',
      errorConfig:
        'El formulario aún no está configurado en este sitio de demostración. Llámenos o escríbanos por WhatsApp.',
      privacy: 'Solo usamos sus datos para responderle. No enviamos publicidad ni compartimos nada.',
    },
    info: {
      callTitle: 'Llámenos',
      callHint: 'Contesta Marisol o Rafael en horario de oficina.',
      whatsappTitle: 'WhatsApp',
      whatsappAction: 'Escribir por WhatsApp',
      whatsappHint: 'La vía más rápida para preguntas cortas.',
      emailTitle: 'Correo',
      addressTitle: 'Cocina y degustaciones',
      addressHint: 'Las degustaciones son con cita previa.',
      hoursTitle: 'Horario',
      areaTitle: 'Zonas donde servimos',
      areaHint: 'Fuera de esta lista, pregunte: cobramos traslado por milla.',
      mapTitle: 'Ubicación de la cocina de Sabor Auténtico en el mapa',
      mapLoad: 'Cargar mapa interactivo',
      mapHint: 'El mapa se carga al hacer clic para no rastrear su visita.',
      mapOpenExternal: 'Abrir en Google Maps',
      responseTitle: 'Tiempo de respuesta',
      responseText:
        'Formulario y correo: menos de 48 horas hábiles. WhatsApp y teléfono: el mismo día en horario de oficina.',
    },
  },

  footer: {
    tagline:
      'Catering latino para bodas, quinceañeras y eventos corporativos en Orlando y Florida Central. Negocio familiar desde 2017.',
    navTitle: 'Páginas',
    contactTitle: 'Contacto',
    hoursTitle: 'Horario',
    rights: 'Todos los derechos reservados.',
    licenseNote: 'Licencia de catering de Florida (DBPR) vigente · Seguro general de $2M',
  },

  cta: {
    callNow: 'Llamar',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      'Hola, vi su sitio web y quiero una cotización de catering para un evento.',
    mobileBarLabel: 'Contacto rápido',
  },

  notFound: {
    title: 'Esta página no existe',
    text: 'Puede que el enlace esté viejo o mal escrito. Desde el inicio se llega a todo.',
    cta: 'Ir al inicio',
  },
} as const;

/**
 * Estructura de claves derivada del español. `en.ts` DEBE cumplirla:
 * clave faltante o sobrante en inglés = error de TypeScript = build roto.
 */
export type Messages = DeepMessages<typeof es>;
