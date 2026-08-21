import type { Dictionary } from './types';

/**
 * All English copy.
 *
 * Mirror of `es.ts`. Both files are declared with `satisfies Dictionary`, which
 * checks both directions: a missing key fails the build and so does an extra one.
 * That is the ES/EN parity guarantee — adding a field to `Dictionary` breaks both
 * files until they are filled in.
 *
 * The `meta` entries are written one by one, not generated from a template.
 */
export const en = {
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    gallery: 'Gallery',
    contact: 'Contact',
  },

  meta: {
    home: {
      title: 'Sabor Auténtico | Wedding & Quinceañera Catering in Orlando',
      description:
        'Family-run catering in Orlando since 2017. Weddings, quinceañeras and corporate events with a tasting before you sign, uniformed staff and a certified kitchen.',
    },
    about: {
      title: 'About Us | The Kitchen of Marisol Herrera — Sabor Auténtico',
      description:
        'Nine years and more than 480 events in Orlando. Meet chef Marisol Herrera, and see our food handling certifications, licenses and liability insurance.',
    },
    services: {
      title: 'Catering Services: Weddings, Quinceañeras & Corporate | Sabor Auténtico',
      description:
        'Four services with honest price ranges: weddings from 60 to 300 guests, quinceañeras with a late-night station, corporate with W-9 invoicing, and staff-only setup.',
    },
    gallery: {
      title: 'Gallery of Events Catered in Orlando | Sabor Auténtico',
      description:
        'Photos of weddings, quinceañeras, corporate events and setups we have catered across Orlando, Kissimmee and Winter Park. Filter by event type.',
    },
    contact: {
      title: 'Contact & Quote Request | Sabor Auténtico Catering Orlando',
      description:
        'Request a quote: the event type, your target date and how many guests you expect. We reply within one business day. Call (407) 555-0182, Orlando, Florida.',
    },
  },

  sections: {
    hero: {
      eyebrow: 'Family-run catering in Orlando since 2017',
      title: 'The food your guests will actually',
      titleAccent: 'remember',
      subtitle:
        'Weddings, quinceañeras and corporate events cooked by chef Marisol Herrera. A real tasting before you sign, uniformed staff on the day, and a clean kitchen when we leave.',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'See the services',
      cardTitle: 'Free quote, no commitment',
      cardBody: 'Tell us the date and your guest count. We reply within one business day with a real price range.',
    },

    trustBar: {
      stats: {
        years: { value: '9', label: 'years cooking for Orlando families' },
        events: { value: '480+', label: 'events catered, from a 40-guest baptism to a 300-guest wedding' },
        licensed: { value: 'ServSafe', label: 'certified kitchen, current license and insurance' },
      },
    },

    servicesSummary: {
      eyebrow: 'What we do',
      title: 'Four services, not one generic list',
      intro:
        'Each one is quoted differently, staffed differently and served differently. Pick the one that looks like your event.',
      ctaAll: 'See all four in detail',
      detailCta: 'See details',
    },

    servicesDetail: {
      eyebrow: 'Services',
      title: 'What each service includes, for how many people, and what it costs',
      intro:
        'Prices are ranges because they depend on the menu, the venue and whether service is plated or buffet. Nobody can give you an exact number without knowing that, and anyone who does will revise it later.',
      includesLabel: 'What it includes',
      menuLabel: 'From the menu',
      guestsLabel: 'Guest count',
      priceLabel: 'Price range',
      processLabel: 'How it works',
      guestsRange: '{min} to {max} guests',
      ctaQuote: 'Get a quote for this',
    },

    galleryPreview: {
      eyebrow: 'Events catered',
      title: 'This is what the food looks like when it reaches the table',
      intro: 'Photos from real events in Orlando, Kissimmee and Winter Park. No studio setups.',
      ctaAll: 'See the full gallery',
    },

    galleryGrid: {
      eyebrow: 'Gallery',
      title: 'Events we have catered',
      intro:
        'Weddings, quinceañeras, corporate events and setups. Filter by event type to see the ones that look like yours.',
      filterLegend: 'Filter by event type',
      filters: {
        all: 'All',
        weddings: 'Weddings',
        quinceaneras: 'Quinceañeras',
        corporate: 'Corporate',
        setup: 'Setups',
      },
      empty: 'No photos in this category yet.',
      lightboxClose: 'Close',
      lightboxPrev: 'Previous photo',
      lightboxNext: 'Next photo',
      lightboxCounter: 'Photo {current} of {total}',
      openLabel: 'Enlarge photo',
    },

    testimonials: {
      eyebrow: 'What people say',
      title: 'Brides, mothers and event coordinators',
      intro:
        'For an events business, trust is the buying decision. These are clients who gave us permission to publish their names.',
      ratingLabel: '{rating} out of 5 stars',
    },

    story: {
      eyebrow: 'About us',
      title: 'Marisol started by cooking her cousin\'s wedding',
      paragraphs: [
        'In 2017, Marisol Herrera cooked for the 90 guests at her cousin\'s wedding because the hired caterer canceled twelve days out. She did it from her kitchen in southeast Orlando, with her husband Rafael carrying trays and their two teenagers washing dishes until two in the morning. Three of those guests called her that same week.',
        'Marisol grew up in Puebla, in the kitchen of her grandmother Herrera, who sold mole by the order to the women in her neighborhood. Rafael is from Ponce, Puerto Rico. That mix is where the menu comes from: a 1962 mole poblano recipe sitting next to eight-hour roast pernil and rice with pigeon peas, without either one feeling like filler.',
        'Nine years later we are a genuinely family-run company: Marisol in the kitchen, Rafael on logistics and setup, and a crew of certified servers that scales with the event. We cook in a licensed commercial kitchen now, not at home, but we still run the tasting with the client sitting at the table asking us to turn up the heat.',
        'We are not the cheapest caterer in Orlando and we do not try to be. We are the one that shows up when it said it would, that talks to the coordinator instead of the bride, and that leaves the venue kitchen cleaner than it found it.',
      ],
      chefName: 'Marisol Herrera',
      chefRole: 'Chef and owner',
      teamCaption: 'The Sabor Auténtico crew before a 240-guest service in Winter Park.',
    },

    differentiators: {
      eyebrow: 'Why us',
      title: 'Four things that separate us from the caterer next door',
      items: {
        chef: {
          title: 'The chef is in the kitchen on the day',
          body: 'There is no chef on the logo and a different cook at your wedding. Marisol works the service. If something goes wrong, the person who can fix it is already there.',
        },
        menus: {
          title: 'The menu is built with you, not off a catalog',
          body: 'The tasting happens before you sign and it is real: six dishes, and we adjust seasoning and heat at the table. If your family comes from two countries, so does the menu.',
        },
        bilingual: {
          title: 'Genuinely bilingual staff',
          body: 'Our servers speak Spanish to your grandmother and English to the venue coordinator. That is not a small thing when half your guests do not speak English.',
        },
        oneStop: {
          title: 'We will also do logistics only',
          body: 'If your family wants to cook, book just the setup and the staff. We are the only caterer around here that quotes that separately without making a face.',
        },
      },
    },

    credentials: {
      eyebrow: 'Licenses and insurance',
      title: 'The paperwork, because in events that is half the decision',
      intro:
        'Any serious venue in Orlando will ask a caterer for these documents before letting them in the door. Ours are current, and we email them the same day you ask.',
      items: {
        servsafe: {
          title: 'ServSafe Food Protection Manager',
          body: 'Marisol certified since 2018, renewed in 2023. Every member of the kitchen crew holds a Florida food handler certificate.',
        },
        license: {
          title: 'Florida catering license',
          body: 'Current DBPR license as a food service establishment, with annual inspection by the Florida Department of Agriculture.',
        },
        insurance: {
          title: 'General liability insurance',
          body: 'One million dollars in general liability coverage plus workers compensation for our staff. We add your venue as an additional insured on request.',
        },
        commissary: {
          title: 'Licensed commercial kitchen',
          body: 'We cook in a commercial kitchen on Hoffner Avenue, not in a house. That is what makes catering 300-person events legal.',
        },
      },
      note: 'Ask for the certificates by email or WhatsApp and they will be in your inbox the same day.',
    },

    contactForm: {
      eyebrow: 'Quote request',
      title: 'Tell us about the event',
      intro:
        'With the event type, your target date and how many guests you expect, we can give you a real price range. We reply within one business day.',
    },

    contactInfo: {
      eyebrow: 'Direct contact',
      title: 'If you would rather call, we answer the phone',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email',
      addressLabel: 'Kitchen',
      hoursLabel: 'Office hours',
      areasLabel: 'Areas we serve',
      mapTitle: 'Location of the Sabor Auténtico kitchen in Orlando',
      closedLabel: 'Closed',
      byAppointment: 'Tastings are by appointment, Saturdays included.',
    },

    finalCta: {
      title: 'Do you have a date yet?',
      body: 'Peak-season dates go six months out. If your event falls between October and May, it is worth asking early.',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Message us on WhatsApp',
    },
  },

  form: {
    labels: {
      name: 'Full name',
      email: 'Email address',
      phone: 'Phone number',
      eventType: 'Event type',
      eventDate: 'Target date',
      guests: 'Number of guests',
      message: 'Tell us about the event',
    },
    placeholders: {
      name: 'Maria Rodriguez',
      email: 'maria@example.com',
      phone: '(407) 555-0100',
      guests: '120',
      message: 'Where is the event? Any dietary restrictions? Plated service or buffet?',
    },
    hints: {
      eventDate: 'If you are not sure yet, put the most likely one.',
      guests: 'A rough number is fine.',
      required: 'required',
      optional: 'optional',
    },
    eventTypes: {
      wedding: 'Wedding',
      quinceanera: 'Quinceañera',
      corporate: 'Corporate event',
      birthday: 'Birthday or anniversary',
      other: 'Another kind of event',
    },
    eventTypePlaceholder: 'Choose the event type',
    submit: 'Send request',
    submitting: 'Sending…',
    errors: {
      name: 'Please enter your name.',
      email: 'Enter a valid email, for example maria@example.com.',
      phone: 'Enter a phone number with at least 10 digits.',
      eventType: 'Choose the event type.',
      eventDate: 'Choose a date from today onward.',
      guests: 'Enter a guest count between 1 and 2000.',
      message: 'Tell us something about the event, even briefly.',
      summary: 'Check the highlighted fields and try again.',
      network: 'We could not send your request. Check your connection or call the number above.',
      config:
        'The form is not connected to email yet. Message us on WhatsApp or call the number above while we sort it out.',
      rateLimit: 'We already received your request. Give us a moment to get back to you.',
    },
    success: {
      title: 'We got your request',
      body: 'We will reply within one business day with a price range. If your event is less than two weeks away, calling us directly is faster.',
      again: 'Send another request',
    },
  },

  common: {
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menuTitle: 'Menu',
    callNow: 'Call',
    callAria: 'Call (407) 555-0182',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Message us on WhatsApp',
    whatsappMessage: 'Hi, I would like a quote for an event.',
    quoteCta: 'Request a quote',
    langSwitchAria: 'Change language',
    langNames: { es: 'Español', en: 'English' },
    langShort: { es: 'ES', en: 'EN' },
    breadcrumbAria: 'Breadcrumb',
    footerTagline: 'Family-run catering for weddings, quinceañeras and corporate events in Orlando and Central Florida.',
    footerNavTitle: 'Navigation',
    footerContactTitle: 'Contact',
    footerFollowTitle: 'Follow us',
    copyright: '© {year} {name}',
    rightsReserved: 'All rights reserved.',
    builtBy: 'Site by Avanza Hispano',
    toTop: 'Back to top',
  },

  days: {
    mon: 'Monday',
    tue: 'Tuesday',
    wed: 'Wednesday',
    thu: 'Thursday',
    fri: 'Friday',
    sat: 'Saturday',
    sun: 'Sunday',
  },
  daysShort: {
    mon: 'Mon',
    tue: 'Tue',
    wed: 'Wed',
    thu: 'Thu',
    fri: 'Fri',
    sat: 'Sat',
    sun: 'Sun',
  },

  notFound: {
    code: '404',
    title: 'This page does not exist',
    body: 'The link may be mistyped, or we may have moved the page. Everything is reachable from the home page.',
    cta: 'Go to the home page',
  },
} satisfies Dictionary;
