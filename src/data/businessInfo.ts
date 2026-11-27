export const IMAGE_ASSETS = {
  heroSanctuary: '/src/assets/images/hero_royal_spa_thane_1795704829503.jpg',
  receptionLounge: '/src/assets/images/gallery_reception_clean_1795704849294.jpg',
  traditionalMassage: '/src/assets/images/service_traditional_massage_1795704829876.jpg',
  hotStoneRitual: '/src/assets/images/service_hot_stone_ritual_1795704830391.jpg',
  bodyScrubHammam: '/src/assets/images/service_body_scrub_hammam_1795704830844.jpg',
  couplesSuite: '/src/assets/images/service_couples_suite_1795704849541.jpg',
  reflexologyBotanicals: '/src/assets/images/service_reflexology_botanicals_1795704851012.jpg',
} as const;

export const BUSINESS_INFO = {
  brandName: 'The Royal Spa',
  fullBrandName: 'The Royal Spa Thane',
  tagline: 'Royal Botanical Elegance',
  primaryDomain: 'https://theroyalspathane.in',
  legacyDomains: ['https://theroyalspa.co.in', 'https://theroyalspa.in'],
  phoneDisplay: '+91 99305 59296',
  phoneHref: 'tel:+919930559296',
  whatsappNumber: '919930559296',
  whatsappHref:
    'https://wa.me/919930559296?text=Hello%20The%20Royal%20Spa%20Thane%2C%20I%20would%20like%20to%20enquire%20about%20a%20spa%20appointment.',
  emailNotice: 'Confirmed directly upon phone or WhatsApp enquiry',
  hoursNotice: 'Please call +91 99305 59296 to confirm daily slot availability before visiting',
  address: {
    line1: '3rd Floor, Lake City, TA 04',
    line2: 'Samata Nagar, Kapurbawdi Junction',
    city: 'Thane',
    state: 'Maharashtra',
    postalCode: '400601',
    country: 'India',
    full: '3rd Floor, Lake City, TA 04, Samata Nagar, Kapurbawdi Junction, Thane, Maharashtra 400601, India',
  },
  coordinates: {
    lat: 19.2124,
    lng: 72.9781,
  },
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Lake%20City%20Samata%20Nagar%20Kapurbawdi%20Junction%20Thane%20400601&t=&z=15&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Lake+City+Samata+Nagar+Kapurbawdi+Junction+Thane+400601',
  landmarks: [
    'Kapurbawdi Junction (Eastern Express Highway & Ghodbunder Road intersection)',
    'Lake City Mall & Lake City Complex, Samata Nagar',
    'Majiwada Flyover (approx. 5–8 minutes via Eastern Express Highway)',
    'Viviana Mall & Jupiter Hospital corridor (nearby Thane West landmarks)',
  ],
  hygieneStandards: [
    'Fresh, sanitized organic cotton linens and towels prepared individually for every guest session',
    'Treatment tables, bolsters, and head cradles disinfected thoroughly before and after each appointment',
    'Private enclosed treatment rooms with climate control and acoustic privacy',
    'Strict non-clinical, legitimate wellness boundaries upheld by trained spa therapists',
    'Zero reuse of single-use disposables and sealed botanical oil dispensing per session',
  ],
  facilitiesStatus: [
    {
      name: 'Private Single Massage Suites',
      verified: true,
      note: 'Dedicated enclosed rooms with adjustable lighting and comfortable treatment tables.',
    },
    {
      name: 'Couples Relaxation Room',
      verified: true,
      note: 'Side-by-side massage setup reserved by prior appointment.',
    },
    {
      name: 'Foot Reflexology & Botanical Soak Area',
      verified: true,
      note: 'Calm seating and warm herbal soak preparation for lower-limb treatments.',
    },
    {
      name: 'Jacuzzi & Hydrotherapy Suite',
      verified: false,
      note: 'Awaiting branch confirmation — all Jacuzzi-linked treatments remain disabled for online booking.',
    },
    {
      name: 'Moroccan Hammam Steam Chamber',
      verified: false,
      note: 'Awaiting branch confirmation — listed in our master catalogue as pending verification.',
    },
  ],
} as const;
