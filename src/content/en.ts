/**
 * ENGLISH COPY — typed against the Spanish structure (`Messages`).
 * A key that exists in `es.ts` but not here (or vice versa) breaks the build.
 */
import type { Messages } from './es';

export const en: Messages = {
  a11y: {
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    breadcrumb: 'Breadcrumb',
    langSwitch: 'Cambiar a español',
    galleryFilter: 'Filter gallery by event type',
    galleryResults: 'Gallery photos',
    lightboxLabel: 'Enlarged gallery view',
    lightboxClose: 'Close enlarged view',
    lightboxPrev: 'Previous photo',
    lightboxNext: 'Next photo',
    ratingLabel: 'Rating: {rating} out of 5 stars',
    requiredField: 'required',
    servicesJump: 'Jump to service line',
  },

  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    gallery: 'Gallery',
    contact: 'Contact',
    quote: 'Request a quote',
  },

  stats: {
    years: 'Years serving Orlando',
    events: 'Events catered',
    weddings: 'Weddings',
    team: 'People on the team',
  },

  /* Meta written by hand, one per page and per language. */
  pages: {
    home: {
      metaTitle: 'Sabor Auténtico — Wedding & Event Catering in Orlando, FL',
      metaDescription:
        'Latin catering for weddings, quinceañeras and corporate events in Orlando. Cooked by chef Marisol Herrera, Florida licensed, tasting included. Quote in 48 hours: (407) 555-0198.',
      ogImageAlt: 'Banquet setup by Sabor Auténtico Catering in Orlando, Florida',
    },
    about: {
      metaTitle: 'About — Chef Marisol Herrera | Sabor Auténtico Catering, Orlando',
      metaDescription:
        'Nine years of family cooking in Orlando. Meet chef Marisol Herrera, the team, the licensed commercial kitchen, and the insurance Sabor Auténtico Catering & Events LLC works with.',
      ogImageAlt: 'Chef Marisol Herrera in the Sabor Auténtico kitchen in Orlando',
    },
    services: {
      metaTitle: 'Catering Services: Weddings, Quinceañeras, Corporate | Orlando, FL',
      metaDescription:
        'Four catering lines in Orlando: weddings from 50 to 350 guests, quinceañeras, corporate events and drop-off trays. What each one includes, sample menus and per-guest price ranges.',
      ogImageAlt: 'Catering service station set up for a wedding in Orlando',
    },
    gallery: {
      metaTitle: 'Event Gallery: Weddings & Quinceañeras in Orlando | Sabor Auténtico',
      metaDescription:
        'Photos of weddings, quinceañeras, corporate events and setups catered by Sabor Auténtico in Orlando, Winter Park, Kissimmee and Lake Mary. Filter by event type.',
      ogImageAlt: 'Collage of events catered by Sabor Auténtico Catering in Orlando',
    },
    contact: {
      metaTitle: 'Contact & Catering Quote in Orlando | Sabor Auténtico',
      metaDescription:
        'Tell us your date, event type and guest count and we send a proposal with menu and pricing within 48 hours. Call (407) 555-0198, WhatsApp, or visit the kitchen on Curry Ford Rd, Orlando.',
      ogImageAlt: 'Sabor Auténtico Catering kitchen on Curry Ford Rd, Orlando',
    },
  },

  /* ── HOME ── */
  home: {
    hero: {
      kicker: 'Event catering · Orlando, FL',
      title: 'The food your guests will still be talking about a year later',
      subtitle:
        'Weddings, quinceañeras and corporate events in Orlando and Central Florida. We cook family recipes with fresh product, set up, serve, and leave the venue clean. Nine years and more than 520 events.',
      ctaQuote: 'Request a quote',
      ctaServices: 'See the services',
      imageAlt: 'Long table set for a wedding with candles and plated dishes',
      scrollHint: 'Our services',
    },
    services: {
      kicker: 'Services',
      number: '01',
      title: 'Four ways to hire us',
      intro:
        'We do not do everything for everyone. Each line has its own menu, its own setup and its own service crew.',
      cta: 'See all four services in detail',
    },
    trust: {
      kicker: 'Why trust us',
      number: '02',
      title: 'What backs every event',
      intro:
        'A banquet is booked months ahead and paid up front. These are the papers and the numbers behind that trust.',
      licenseTitle: 'Florida catering license',
      licenseText: 'Current DBPR license, inspected commercial kitchen in Orlando.',
      safetyTitle: 'ServSafe and food handling',
      safetyText: 'Chef and service staff certified and up to date.',
      insuranceTitle: '$2M liability and liquor',
      insuranceText: 'General liability plus alcohol service coverage.',
    },
    gallery: {
      kicker: 'Gallery',
      number: '03',
      title: 'Events from the last two years',
      intro:
        'Real photos of weddings, quinceañeras and corporate events in Orlando and nearby. No stock images.',
      cta: 'See the full gallery',
    },
    testimonials: {
      kicker: 'Reviews',
      number: '04',
      title: 'Brides and coordinators',
      intro: 'We do not edit reviews. There are more on our Google profile.',
    },
    finalCta: {
      title: 'Do you have a date?',
      text:
        'Tell us the day, the event type and how many guests you expect. We send a proposal with menu and pricing within 48 hours, free and with no commitment.',
      ctaQuote: 'Request a quote',
      ctaCall: 'Call now',
    },
  },

  /* ── ABOUT ── */
  about: {
    intro: {
      kicker: 'About us',
      number: '01',
      title: 'Marisol cooks. Her family serves. You host your guests.',
      lead:
        'Sabor Auténtico is a family business in Orlando. We are fourteen people, one kitchen on Curry Ford Rd, and one rule: the chef who runs your tasting is the same one cooking on the day of your event.',
    },
    story: {
      kicker: 'The story',
      number: '02',
      title: 'From Sunday tamales to 180 weddings',
      paragraphs: [
        'Marisol Herrera learned to cook in her grandmother’s kitchen in Puebla and spent twelve years in hotel kitchens in Cancún and Miami before moving to Orlando. In 2017 she started selling tamales and mole on Sundays at the church market, with her husband Rafael delivering out of their van.',
        'The first big event came by accident: a market customer asked her to cook for her granddaughter’s baptism, eighty people. Three months later she was cooking her first wedding in Kissimmee, in a borrowed restaurant kitchen. In 2019 they leased their own kitchen on Curry Ford Rd and got the Florida catering license.',
        'Today they are fourteen people — including her two children and two nephews — with more than 520 events catered, 180 of them weddings. Marisol still runs every tasting herself and is still in the kitchen on the day of the event.',
        'We did not grow faster on purpose. We take a maximum of three events per weekend, because that is what we can cook without pulling food out of a freezer or hiring staff we do not know.',
      ],
      ownerRole: 'Chef and founder',
      imageAlt: 'Chef Marisol Herrera making mole in the Sabor Auténtico kitchen',
      quote:
        'If the food has no flavor, no amount of decoration fixes it. I start there and work up.',
    },
    team: {
      kicker: 'The team',
      number: '03',
      title: 'The people who will be at your event',
      paragraphs: [
        'Rafael runs setup and logistics: he arrives three hours early and walks tables, back-of-house and service routes with the venue coordinator. Camila, the eldest daughter, runs tastings and menu building. All eight servers are permanent staff, not agency: we train them ourselves and they serve in Spanish and in English.',
        'That means the person who answers the phone in March is the same one who will be at your wedding in November. For a one-shot event, that matters more than company size.',
      ],
      imageAlt: 'Sabor Auténtico service crew setting tables before an event',
    },
    difference: {
      kicker: 'What sets us apart',
      number: '04',
      title: 'Four things to ask any caterer',
      items: {
        tasting: {
          title: 'The tasting is with the chef',
          description:
            'Marisol cooks the dishes you taste, not a generic sample menu. Seasoning, heat and portion get adjusted right there.',
        },
        scratch: {
          title: 'Everything is cooked the same day',
          description:
            'No reheated frozen food. Sauces and moles are made from scratch, tortillas arrive same-day, and protein is bought the morning before.',
        },
        bilingual: {
          title: 'Service in both languages',
          description:
            'Contract, menu and service staff in Spanish and English. At mixed weddings that solves half the problems of the day.',
        },
        oneContact: {
          title: 'One person responsible',
          description:
            'From the quote to the last plate cleared, you deal with Marisol or Rafael. No call center, no three people passing you around.',
        },
      },
    },
    credentials: {
      kicker: 'Licenses and certifications',
      number: '05',
      title: 'The paperwork, so you can ask for it',
      intro:
        'Any serious caterer shows you this without being pushed. Here is ours, and we attach it to the contract.',
      items: {
        license: {
          title: 'Florida catering license (DBPR)',
          description:
            'Public Food Service Establishment with a current inspection from the Florida Department of Business and Professional Regulation.',
        },
        kitchen: {
          title: 'Our own commercial kitchen',
          description:
            'Inspected kitchen at 2418 Curry Ford Rd, Orlando. We do not cook at home or in kitchens rented by the hour.',
        },
        foodSafety: {
          title: 'ServSafe Manager and Food Handler',
          description:
            'Marisol holds the ServSafe Manager certification. All fourteen team members hold a current Florida Food Handler card.',
        },
        insurance: {
          title: '$2M general liability and liquor',
          description:
            'Two million in general liability plus alcohol service coverage. Most Orlando venues require it: we send the certificate naming them.',
        },
      },
    },
    reviews: {
      kicker: 'Reviews',
      number: '06',
      title: 'What the people who hired us say',
      intro:
        'Six full reviews, unedited: brides, event coordinators, quinceañera mothers and drop-off catering clients.',
    },
    cta: {
      title: 'The tasting is free and it is with the chef',
      text:
        'Book a tasting at the Curry Ford Rd kitchen. You try three starters, two mains and a dessert, and your event menu comes out of that.',
      ctaQuote: 'Book a tasting',
    },
  },

  /* ── SERVICES ── */
  services: {
    intro: {
      kicker: 'Services',
      number: '01',
      title: 'Four lines, four ways of working',
      lead:
        'Each line has its own menu, setup and staff. Prices are per-guest ranges because the final number depends on the menu, the venue and whether there is a bar. The quote arrives firm and in writing within 48 hours.',
    },
    labels: {
      guests: 'Guests',
      guestsRange: 'From {min} to {max} guests',
      guestsOpen: 'From {min} guests, no ceiling',
      price: 'Price range',
      perGuest: 'per guest',
      flat: 'per event',
      includes: 'What is included',
      menuSample: 'Sample menu',
      process: 'How it works',
      cta: 'Quote this service',
      jumpTo: 'Jump to:',
    },
    items: {
      weddings: {
        title: 'Weddings',
        tagline: 'From the reception to the last dance',
        paragraphs: [
          'This is what we do most: 180 weddings in nine years. We cook the menu that comes out of your tasting, set up the stations, serve plated or buffet, and clear everything before we leave. We work with venues in Orlando, Winter Park, Kissimmee and Celebration, and with garden tents.',
          'We take a maximum of two weddings per weekend. If your date is taken, we tell you straight away instead of accepting and stretching the crew.',
        ],
        includes: [
          'Tasting with the chef beforehand, free, for up to four people',
          'Custom menu: reception starters, two mains to choose from, and dessert',
          'Plated service or attended buffet — you decide at the tasting',
          'Uniformed service staff: one server per 18 guests',
          'China, glassware, linens and station setup',
          'Coordination with the venue and the DJ on service timing',
          'Kitchen cleanup and removal of all equipment the same night',
        ],
        menu: [
          {
            name: 'Cochinita pibil in banana leaf',
            description:
              'Pork marinated 12 hours in achiote and sour orange, slow cooked. With same-day corn tortillas and pickled red onion.',
          },
          {
            name: 'Grandmother’s mole poblano',
            description:
              'A Puebla recipe with 24 ingredients, ground in house. Served with free-range chicken and red rice.',
          },
          {
            name: 'Red snapper a la veracruzana',
            description:
              'Fresh coastal snapper fillet with tomato, olive and caper. The fish option people actually finish.',
          },
          {
            name: 'Guava tres leches',
            description:
              'The classic cake with guava pulp and hand-whipped cream. Served in individual portions.',
          },
        ],
        process: [
          {
            title: 'Tasting (4 to 8 months out)',
            text: 'You try three starters, two mains and a dessert at the kitchen. The menu and the firm price come out of that.',
          },
          {
            title: 'Contract and deposit (when the date is booked)',
            text: 'You sign the contract with menu, estimated guest count and an insurance certificate naming the venue. 30% deposit.',
          },
          {
            title: 'Final numbers (15 days out)',
            text: 'We confirm the final guest count, allergies, kids’ menus and timing with the venue coordinator.',
          },
          {
            title: 'Event day',
            text: 'We arrive three hours early. Marisol is in the kitchen, Rafael runs service. We leave with the kitchen clean.',
          },
        ],
      },
      quinceaneras: {
        title: 'Quinceañeras',
        tagline: 'Packed room, picky teenagers',
        paragraphs: [
          'A quinceañera is cooked differently from a wedding: more guests per square foot, more children, more people on their feet, and dancing starts early. The menu has to hold two hours on a buffet without drying out, and it has to please both the grandmother and thirty fifteen-year-olds.',
          'We set up the dessert table and the midnight snack station, which is the one that saves the party at eleven at night.',
        ],
        includes: [
          'Attended buffet with two proteins, rice, beans and hot sides',
          'Midnight snack station: tacos, elotes or tortas',
          'Dessert table set up, with the client’s own cake worked in if they bring it',
          'Service staff and constant buffet restocking throughout the party',
          'China, linens and station setup',
          'Kids’ menu at no extra cost for children under ten',
          'Cleanup and equipment removal the same night',
        ],
        menu: [
          {
            name: 'Tacos al pastor station',
            description: 'A real trompo carved in front of guests, with pineapple, cilantro and three house salsas.',
          },
          {
            name: 'Chicken in chipotle cream',
            description:
              'Breast in a creamy chipotle sauce, mild on heat. The first thing to run out on the buffet.',
          },
          {
            name: 'Poblano rice and frijoles charros',
            description: 'Rice with roasted poblano and cream, and beans with bacon, chorizo and cilantro.',
          },
          {
            name: 'Dessert table',
            description: 'Mosaic gelatin, flan napolitano, churros with cajeta and seasonal fruit.',
          },
        ],
        process: [
          {
            title: 'Call and proposal (2 to 6 months out)',
            text: 'With the date, the venue and the guest count we send two menu options with pricing within 48 hours.',
          },
          {
            title: 'Tasting and contract',
            text: 'You taste the chosen menu, we adjust the heat level, and you sign with a 30% deposit.',
          },
          {
            title: 'Final count and setup',
            text: 'Ten days out we confirm the count. On event day we set up two and a half hours before the room opens.',
          },
        ],
      },
      corporate: {
        title: 'Corporate events',
        tagline: 'On time, invoiced, no surprises',
        paragraphs: [
          'Board breakfasts, training lunches, year-end cocktails and conferences at I-Drive hotels and the Convention Center. What a corporate client buys is not just food: it is that it arrives at the exact hour, that there is a vegetarian option without having to ask, and that the invoice matches the purchase order.',
          'We invoice with a W-9, accept purchase orders and net 30 for recurring clients. Allergies and restrictions are handled with a label on every plate.',
        ],
        includes: [
          'Menu with labeled vegetarian, vegan and gluten-free options',
          'Delivery and setup at the committed hour, within a 15-minute window',
          'Coffee and non-alcoholic beverage service throughout the event',
          'Uniformed service staff or staff-free delivery, depending on the package',
          'Real china or premium compostable disposables — your choice',
          'Invoicing with W-9, purchase order and net 30 for recurring clients',
          'Equipment removal and cleanup of the service area',
        ],
        menu: [
          {
            name: 'Latin executive breakfast',
            description:
              'Huevos rancheros, green chilaquiles, seasonal fruit, sweet bread and café de olla.',
          },
          {
            name: 'Build-your-own lunch bowls',
            description:
              'Rice or salad base with achiote chicken, carnitas or roasted squash, and six dressings.',
          },
          {
            name: 'Latin canapé cocktail',
            description:
              'Ceviche spoons, shredded beef empanadas, tinga tostadas and queso fundido in small cazuelas.',
          },
          {
            name: 'Small dessert bar',
            description: 'Tres leches cups, alfajores and chocolate brownie with ancho chile.',
          },
        ],
        process: [
          {
            title: 'Order and confirmation',
            text: 'You send the date, exact hour, headcount and restrictions. We confirm the same business day.',
          },
          {
            title: 'Menu test (optional)',
            text: 'For recurring contracts or events over 100 people we run a free menu test.',
          },
          {
            title: 'Delivery and service',
            text: 'We arrive within a 15-minute window of the committed hour. You get an invoice referencing your purchase order.',
          },
        ],
      },
      dropoff: {
        title: 'Drop-off catering',
        tagline: 'Your food, without service staff',
        paragraphs: [
          'For gatherings at home, birthdays, baptisms and small meetings: we cook, deliver in buffet trays ready to serve, and you handle the rest. No servers, no setup, no cleanup — which is why it costs half.',
          'We deliver in Orlando and up to 40 minutes out. Orders 72 hours ahead, fifteen people minimum.',
        ],
        includes: [
          'Food in disposable buffet trays, ready to serve',
          'Chafing racks with fuel included, no deposit',
          'Plates, cutlery, napkins and serving tongs for the headcount',
          'Delivery in Orlando and up to 40 minutes out',
          'Written reheating instructions and safe holding times',
          'No service staff, no setup and no equipment pickup',
        ],
        menu: [
          {
            name: 'Michoacán carnitas tray',
            description: 'Confit pork with tortillas, onion, cilantro and green and red salsa.',
          },
          {
            name: 'Enchilada tray',
            description: 'Green or mole, with chicken or cheese, topped with cheese and oven-ready.',
          },
          {
            name: 'Rice, beans and nopal salad',
            description: 'The sides that stretch to everyone, in a full-size tray.',
          },
          {
            name: 'Tamal tray',
            description: 'Green, red and rajas with cheese, steamed and ready to serve.',
          },
        ],
        process: [
          {
            title: 'Order (72 hours ahead)',
            text: 'You pick from the tray menu and tell us the headcount and delivery time.',
          },
          {
            title: 'Confirmation and payment',
            text: 'We confirm over WhatsApp with the total. Paid in full at confirmation.',
          },
          {
            title: 'Delivery',
            text: 'We arrive within the one-hour window we agreed, trays hot and ready.',
          },
        ],
      },
    },
    closing: {
      title: 'Do not see your kind of event',
      text:
        'We have cooked for baptisms, fiftieth anniversaries, graduations and a film shoot. Tell us what you need and we will tell you if we can.',
      ctaQuote: 'Write to us',
    },
  },

  /* ── GALLERY ── */
  gallery: {
    intro: {
      kicker: 'Gallery',
      number: '01',
      title: 'Events we have cooked',
      lead:
        'Weddings, quinceañeras, corporate events and setups in Orlando and Central Florida. Tap a photo to see it larger.',
    },
    filterAll: 'All',
    categories: {
      weddings: 'Weddings',
      quinceaneras: 'Quinceañeras',
      corporate: 'Corporate',
      setups: 'Setups',
    },
    openImage: 'View larger',
    countOne: 'photo',
    countMany: 'photos',
  },

  /* ── CONTACT ── */
  contact: {
    intro: {
      kicker: 'Contact',
      number: '01',
      title: 'Tell us about your event',
      lead:
        'With the date, the event type and the guest count we send a proposal with menu and pricing within 48 hours. If you would rather talk, call or WhatsApp: Marisol or Rafael answers, not a bot.',
    },
    form: {
      name: 'Name',
      phone: 'Phone',
      email: 'Email',
      eventType: 'Event type',
      eventTypePlaceholder: 'Choose one',
      eventTypeOther: 'Another kind of event',
      date: 'Tentative date',
      dateHint: 'If you do not have one yet, leave it blank.',
      guests: 'Number of guests',
      guestsPlaceholder: 'e.g. 150',
      message: 'Tell us about the event',
      messagePlaceholder:
        'e.g. Wedding at a Winter Park venue, we want a buffet with two proteins and a dessert bar…',
      submit: 'Send request',
      sending: 'Sending…',
      success:
        'Got it! We will reply with a proposal and pricing within 48 business hours. If it is urgent, call (407) 555-0198.',
      errorGeneric: 'The request could not be sent. Try again or call us directly.',
      errorValidation: 'Please check the marked fields and try again.',
      errorConfig:
        'The form is not configured yet on this demo site. Please call us or message us on WhatsApp.',
      privacy: 'We only use your details to reply. No marketing, nothing shared.',
    },
    info: {
      callTitle: 'Call us',
      callHint: 'Marisol or Rafael answers during office hours.',
      whatsappTitle: 'WhatsApp',
      whatsappAction: 'Message us on WhatsApp',
      whatsappHint: 'The fastest way for short questions.',
      emailTitle: 'Email',
      addressTitle: 'Kitchen and tastings',
      addressHint: 'Tastings are by appointment.',
      hoursTitle: 'Hours',
      areaTitle: 'Where we serve',
      areaHint: 'Outside this list, just ask: we charge mileage for travel.',
      mapTitle: 'Location of the Sabor Auténtico kitchen on the map',
      mapLoad: 'Load interactive map',
      mapHint: 'The map loads on click so your visit is not tracked.',
      mapOpenExternal: 'Open in Google Maps',
      responseTitle: 'Response time',
      responseText:
        'Form and email: under 48 business hours. WhatsApp and phone: same day during office hours.',
    },
  },

  footer: {
    tagline:
      'Latin catering for weddings, quinceañeras and corporate events in Orlando and Central Florida. Family owned since 2017.',
    navTitle: 'Pages',
    contactTitle: 'Contact',
    hoursTitle: 'Hours',
    rights: 'All rights reserved.',
    licenseNote: 'Current Florida catering license (DBPR) · $2M general liability',
  },

  cta: {
    callNow: 'Call',
    whatsapp: 'WhatsApp',
    whatsappMessage: 'Hi, I saw your website and I would like a catering quote for an event.',
    mobileBarLabel: 'Quick contact',
  },

  notFound: {
    title: 'This page does not exist',
    text: 'The link may be old or mistyped. Everything is reachable from the home page.',
    cta: 'Go to the home page',
  },
};
