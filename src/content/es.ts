import type { Dictionary } from './types';

/**
 * Todos los textos en espanol.
 *
 * `satisfies Dictionary` chequea las dos direcciones: si falta una clave el build
 * falla, y si sobra una clave tambien. Junto con `en.ts` eso es la paridad ES/EN
 * garantizada por el build. Agregar un campo a `Dictionary` revienta los dos
 * archivos hasta que se llenen.
 *
 * Los `meta` estan escritos uno por uno, no generados con plantilla.
 */
export const es = {
  nav: {
    home: 'Inicio',
    about: 'Nosotros',
    services: 'Servicios',
    gallery: 'Galería',
    contact: 'Contacto',
  },

  meta: {
    home: {
      title: 'Sabor Auténtico | Catering para bodas y quinceañeras en Orlando',
      description:
        'Catering familiar en Orlando desde 2017. Bodas, quinceañeras y eventos corporativos con degustación previa, personal uniformado y cocina certificada.',
    },
    about: {
      title: 'Nosotros | La cocina de Marisol Herrera — Sabor Auténtico',
      description:
        'Nueve años y más de 480 eventos en Orlando. Conozca a la chef Marisol Herrera, sus certificaciones de manejo de alimentos, licencias y seguro de responsabilidad.',
    },
    services: {
      title: 'Servicios de catering: bodas, quinceañeras y corporativo | Sabor Auténtico',
      description:
        'Cuatro servicios con precio por rango: bodas de 60 a 300 invitados, quinceañeras con estación de antojitos, corporativo con factura W-9, y montaje con personal.',
    },
    gallery: {
      title: 'Galería de eventos servidos en Orlando | Sabor Auténtico',
      description:
        'Fotos de bodas, quinceañeras, eventos corporativos y montajes que hemos servido en Orlando, Kissimmee y Winter Park. Filtre por tipo de evento.',
    },
    contact: {
      title: 'Contacto y cotización | Sabor Auténtico Catering Orlando',
      description:
        'Pida su cotización: el tipo de evento, la fecha y cuántos invitados espera. Respondemos en 24 horas hábiles. Teléfono (407) 555-0182, Orlando, Florida.',
    },
  },

  sections: {
    hero: {
      eyebrow: 'Catering familiar en Orlando desde 2017',
      title: 'La comida que sus invitados van a',
      titleAccent: 'recordar',
      subtitle:
        'Bodas, quinceañeras y eventos corporativos cocinados por la chef Marisol Herrera. Degustación antes de firmar, personal uniformado el día del evento, y la cocina limpia cuando nos vamos.',
      ctaPrimary: 'Pedir cotización',
      ctaSecondary: 'Ver los servicios',
      cardTitle: 'Cotización sin compromiso',
      cardBody: 'Cuéntenos la fecha y cuántos invitados. Le respondemos en 24 horas hábiles con un rango de precio real.',
    },

    trustBar: {
      stats: {
        years: { value: '9', label: 'años cocinando para familias de Orlando' },
        events: { value: '480+', label: 'eventos servidos, del bautizo de 40 a la boda de 300' },
        licensed: { value: 'ServSafe', label: 'cocina certificada, con licencia y seguro vigentes' },
      },
    },

    servicesSummary: {
      eyebrow: 'Lo que hacemos',
      title: 'Cuatro servicios, no una lista genérica',
      intro:
        'Cada uno tiene su propia manera de cotizarse, su propio personal y su propia forma de servirse. Elija el que se parece a su evento.',
      ctaAll: 'Ver los cuatro en detalle',
      detailCta: 'Ver detalle',
    },

    servicesDetail: {
      eyebrow: 'Servicios',
      title: 'Qué incluye cada servicio, para cuánta gente y cuánto cuesta',
      intro:
        'Los precios van por rango porque dependen del menú, del venue y de si el servicio es en mesa o en buffet. Nadie puede darle un número exacto sin saber eso, y quien se lo dé se lo va a corregir después.',
      includesLabel: 'Qué incluye',
      menuLabel: 'Del menú',
      guestsLabel: 'Número de invitados',
      priceLabel: 'Rango de precio',
      processLabel: 'Cómo funciona',
      guestsRange: 'De {min} a {max} invitados',
      ctaQuote: 'Cotizar este servicio',
    },

    galleryPreview: {
      eyebrow: 'Eventos servidos',
      title: 'Así se ve la comida cuando llega a la mesa',
      intro: 'Fotos de eventos reales en Orlando, Kissimmee y Winter Park. Sin montajes de estudio.',
      ctaAll: 'Ver la galería completa',
    },

    galleryGrid: {
      eyebrow: 'Galería',
      title: 'Eventos que hemos servido',
      intro:
        'Bodas, quinceañeras, eventos corporativos y montajes. Filtre por tipo de evento para ver lo que se parece al suyo.',
      filterLegend: 'Filtrar por tipo de evento',
      filters: {
        all: 'Todo',
        weddings: 'Bodas',
        quinceaneras: 'Quinceañeras',
        corporate: 'Corporativo',
        setup: 'Montajes',
      },
      empty: 'No hay fotos en esta categoría todavía.',
      lightboxClose: 'Cerrar',
      lightboxPrev: 'Foto anterior',
      lightboxNext: 'Foto siguiente',
      lightboxCounter: 'Foto {current} de {total}',
      openLabel: 'Ampliar foto',
    },

    testimonials: {
      eyebrow: 'Lo que dicen',
      title: 'Novias, mamás y coordinadores de eventos',
      intro:
        'Para un servicio de eventos la confianza es la decisión de compra. Estos son clientes que dieron permiso de publicar su nombre.',
      ratingLabel: '{rating} de 5 estrellas',
    },

    story: {
      eyebrow: 'Nosotros',
      title: 'Marisol empezó cocinando para la boda de su prima',
      paragraphs: [
        'En 2017 Marisol Herrera cocinó para los 90 invitados de la boda de su prima porque el catering contratado canceló doce días antes. Lo hizo en la cocina de su casa en el sureste de Orlando, con su esposo Rafael cargando bandejas y sus dos hijos adolescentes lavando platos hasta las dos de la mañana. Tres de esos invitados la llamaron esa misma semana.',
        'Marisol se crió en Puebla, en la cocina de su abuela Herrera, que vendía mole por encargo a las señoras del barrio. Rafael es de Ponce, Puerto Rico. Esa mezcla es la que da el menú: el mole poblano de la receta de 1962 conviviendo con el pernil asado ocho horas y el arroz con gandules, sin que ninguno de los dos se sienta de relleno.',
        'Nueve años después somos una empresa familiar de verdad: Marisol en la cocina, Rafael en logística y montaje, y un equipo de meseros certificados que crece según el evento. Cocinamos en una cocina comercial licenciada, no en la casa, pero seguimos haciendo la degustación con la clienta sentada en la mesa preguntando si le subimos el picante.',
        'No somos el catering más barato de Orlando y no tratamos de serlo. Somos el que llega cuando dice que llega, el que le habla al coordinador en lugar de a la novia, y el que deja la cocina del venue más limpia de como la encontró.',
      ],
      chefName: 'Marisol Herrera',
      chefRole: 'Chef y propietaria',
      teamCaption: 'El equipo de Sabor Auténtico antes de un servicio de 240 invitados en Winter Park.',
    },

    differentiators: {
      eyebrow: 'Por qué nosotros',
      title: 'Cuatro cosas que nos separan del catering de al lado',
      items: {
        chef: {
          title: 'La chef está en la cocina el día del evento',
          body: 'No hay un chef en el logotipo y un cocinero distinto en su boda. Marisol trabaja el servicio. Si algo sale mal, la persona que puede arreglarlo está ahí.',
        },
        menus: {
          title: 'El menú se arma con ustedes, no de un catálogo',
          body: 'La degustación es antes de firmar y es real: seis platos, ajustamos sazón y picante en la mesa. Si su familia es de dos países, el menú también.',
        },
        bilingual: {
          title: 'Personal bilingüe de verdad',
          body: 'Los meseros le hablan en español a su abuela y en inglés al coordinador del venue. No es un detalle menor cuando la mitad de sus invitados no habla inglés.',
        },
        oneStop: {
          title: 'También hacemos solo la logística',
          body: 'Si su familia quiere cocinar, contrate únicamente el montaje y el personal. Somos el único catering de la zona que cotiza eso por separado sin poner mala cara.',
        },
      },
    },

    credentials: {
      eyebrow: 'Licencias y seguros',
      title: 'Los papeles, porque en eventos eso es la mitad de la decisión',
      intro:
        'Cualquier venue serio en Orlando le va a pedir estos documentos antes de dejar entrar a un catering. Los tenemos vigentes y los mandamos por correo el mismo día que los pida.',
      items: {
        servsafe: {
          title: 'ServSafe Food Protection Manager',
          body: 'Marisol certificada desde 2018, renovada en 2023. Todo el personal de cocina tiene el certificado de manejo de alimentos de Florida.',
        },
        license: {
          title: 'Licencia de catering de Florida',
          body: 'Licencia DBPR vigente como establecimiento de servicio de alimentos, con inspección anual del Departamento de Agricultura de Florida.',
        },
        insurance: {
          title: 'Seguro de responsabilidad civil',
          body: 'Póliza de responsabilidad general por un millón de dólares, más compensación laboral para el personal. Agregamos al venue como asegurado adicional si lo pide.',
        },
        commissary: {
          title: 'Cocina comercial licenciada',
          body: 'Cocinamos en una cocina comercial en Hoffner Avenue, no en una casa. Eso es lo que permite servir eventos de 300 personas legalmente.',
        },
      },
      note: 'Pida los certificados por correo o WhatsApp y los tiene en su bandeja el mismo día.',
    },

    contactForm: {
      eyebrow: 'Cotización',
      title: 'Cuéntenos del evento',
      intro:
        'Con el tipo de evento, la fecha tentativa y cuántos invitados espera podemos darle un rango de precio real. Respondemos en 24 horas hábiles.',
    },

    contactInfo: {
      eyebrow: 'Contacto directo',
      title: 'Si prefiere llamar, contestamos el teléfono',
      phoneLabel: 'Teléfono',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Correo',
      addressLabel: 'Cocina',
      hoursLabel: 'Horario de oficina',
      areasLabel: 'Áreas que atendemos',
      mapTitle: 'Ubicación de la cocina de Sabor Auténtico en Orlando',
      closedLabel: 'Cerrado',
      byAppointment: 'Las degustaciones son con cita, incluidos sábados.',
    },

    finalCta: {
      title: '¿Ya tiene fecha?',
      body: 'Las fechas de temporada alta se van con seis meses de anticipación. Si su evento es entre octubre y mayo, vale la pena preguntar temprano.',
      ctaPrimary: 'Pedir cotización',
      ctaSecondary: 'Escribir por WhatsApp',
    },
  },

  form: {
    labels: {
      name: 'Nombre completo',
      email: 'Correo electrónico',
      phone: 'Teléfono',
      eventType: 'Tipo de evento',
      eventDate: 'Fecha tentativa',
      guests: 'Número de invitados',
      message: 'Cuéntenos del evento',
    },
    placeholders: {
      name: 'María Rodríguez',
      email: 'maria@ejemplo.com',
      phone: '(407) 555-0100',
      guests: '120',
      message: '¿Dónde es el evento? ¿Hay restricciones alimentarias? ¿Servicio en mesa o buffet?',
    },
    hints: {
      eventDate: 'Si todavía no está segura, ponga la más probable.',
      guests: 'Un número aproximado sirve.',
      required: 'obligatorio',
      optional: 'opcional',
    },
    eventTypes: {
      wedding: 'Boda',
      quinceanera: 'Quinceañera',
      corporate: 'Evento corporativo',
      birthday: 'Cumpleaños o aniversario',
      other: 'Otro tipo de evento',
    },
    eventTypePlaceholder: 'Elija el tipo de evento',
    submit: 'Enviar solicitud',
    submitting: 'Enviando…',
    errors: {
      name: 'Escriba su nombre.',
      email: 'Escriba un correo válido, por ejemplo maria@ejemplo.com.',
      phone: 'Escriba un teléfono de al menos 10 dígitos.',
      eventType: 'Elija el tipo de evento.',
      eventDate: 'Elija una fecha de hoy en adelante.',
      guests: 'Escriba un número de invitados entre 1 y 2000.',
      message: 'Cuéntenos algo del evento, aunque sea corto.',
      summary: 'Revise los campos marcados y vuelva a intentar.',
      network: 'No pudimos enviar la solicitud. Revise su conexión o llámenos al teléfono de arriba.',
      config:
        'El formulario todavía no está conectado al correo. Escríbanos directamente por WhatsApp o al teléfono de arriba mientras lo arreglamos.',
      rateLimit: 'Ya recibimos su solicitud. Denos un momento para responderle.',
    },
    success: {
      title: 'Recibimos su solicitud',
      body: 'Le respondemos en 24 horas hábiles con un rango de precio. Si su evento es en menos de dos semanas, mejor llámenos directo.',
      again: 'Enviar otra solicitud',
    },
  },

  common: {
    skipToContent: 'Ir al contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menuTitle: 'Menú',
    callNow: 'Llamar',
    callAria: 'Llamar al (407) 555-0182',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Escribirnos por WhatsApp',
    whatsappMessage: 'Hola, me gustaría una cotización para un evento.',
    quoteCta: 'Pedir cotización',
    langSwitchAria: 'Cambiar idioma',
    langNames: { es: 'Español', en: 'English' },
    langShort: { es: 'ES', en: 'EN' },
    breadcrumbAria: 'Ruta de navegación',
    footerTagline: 'Catering familiar para bodas, quinceañeras y eventos corporativos en Orlando y el centro de Florida.',
    footerNavTitle: 'Navegación',
    footerContactTitle: 'Contacto',
    footerFollowTitle: 'Síganos',
    copyright: '© {year} {name}',
    rightsReserved: 'Todos los derechos reservados.',
    builtBy: 'Sitio hecho por Avanza Hispano',
    toTop: 'Volver arriba',
  },

  days: {
    mon: 'Lunes',
    tue: 'Martes',
    wed: 'Miércoles',
    thu: 'Jueves',
    fri: 'Viernes',
    sat: 'Sábado',
    sun: 'Domingo',
  },
  daysShort: {
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mié',
    thu: 'Jue',
    fri: 'Vie',
    sat: 'Sáb',
    sun: 'Dom',
  },

  notFound: {
    code: '404',
    title: 'Esta página no existe',
    body: 'Puede que el enlace esté mal escrito o que hayamos movido la página. Desde el inicio encuentra todo.',
    cta: 'Ir al inicio',
  },
} satisfies Dictionary;
