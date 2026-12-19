export interface SalonZone {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
  serviceToBook: string;
}

export interface TourZonePreset {
  id: string;
  label: string;
  mobileLabel?: string;
  title: string;
  description: string;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
  hotspotPos: [number, number, number];
  serviceToBook: string;
}

export type ServiceCategoryKey =
  | 'hair'
  | 'skin'
  | 'bridal'
  | 'spa'
  | 'kids';

export interface ServiceItem {
  id: string;
  category: ServiceCategoryKey;
  name: string;
  description: string;
  badge: 'Book Consultation' | 'Price on Request';
  duration?: string;
  isPopular?: boolean;
  highlight?: string;
}

export interface QuickFinderGoal {
  id: string;
  label: string;
  category: ServiceCategoryKey;
  recommendedIds: string[];
}

export interface ServiceCategory {
  key: ServiceCategoryKey;
  label: string;
  shortLabel: string;
  tagline: string;
}

/**
 * TEST MODE WhatsApp booking number.
 * Swap to "919688999188" upon client handover.
 */
export const WHATSAPP_NUMBER = '919043319271';

export const SALON_INFO = {
  name: 'Zha Aesthetic Salon — UNISEX',
  shortName: 'Zha Aesthetic Salon',
  unisexLabel: 'UNISEX',
  badge: 'Women-Owned · 4.9★ Rated (131 Google Reviews) · Mohanur',
  rating: '4.9',
  reviewCount: 131,
  owner: 'Kamali Vignesh',
  instagramHandle: '@zha_aesthetic_salon',
  instagramUrl: 'https://www.instagram.com/zha_aesthetic_salon/',
  address:
    '1st Floor, MPS Traders Building, Opp. Taluka Office, Nehru Nagar, Mohanur, Tamil Nadu 637015',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Zha+Aesthetic+Salon+Nehru+Nagar+Mohanur+Tamil+Nadu+637015',
  hours: '10:00 AM – 8:00 PM (Daily)',
  phoneDisplay: '+91 90433 19271',
  phoneHref: 'tel:+919043319271',
} as const;

export const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM',
] as const;

export const INTERIOR_ZONES: SalonZone[] = [
  {
    id: 'styling-floor',
    title: 'Styling Floor & Arched Mirrors',
    subtitle: 'Emerald & Brushed Gold Stations',
    description:
      'Marble-framed arched mirrors, emerald leather hydraulic chairs with brushed gold bases, and our signature Black SUV Car styling chair under honeycomb LED lighting.',
    image: '/images/ZHA1.webp',
    badge: 'Main Styling Suite',
    serviceToBook: 'Layer Cut',
  },
  {
    id: 'recliner-spa',
    title: 'Pedicure & Hair-Wash Recliner Spa',
    subtitle: 'Elevated Wellness Platform',
    description:
      'Plush emerald recliner stations with dedicated ceramic hair-wash basins, heated pedicure tubs, and hexagonal apothecary shelving in a serene corner.',
    image: '/images/ZHA2.webp',
    badge: 'Spa & Wash Zone',
    serviceToBook: 'Spa Pedicure',
  },
  {
    id: 'unisex-partition',
    title: 'Full Unisex Floor & Privacy Partition',
    subtitle: 'Thoughtful Dual-Zone Layout',
    description:
      'Expansive unisex styling floor featuring full-height emerald & cream drapery partitions for comfortable, private family and women-only appointments.',
    image: '/images/ZHA3.webp',
    badge: 'Private & Unisex',
    serviceToBook: 'Keratin & Smoothening',
  },
  {
    id: 'aesthetic-lounge',
    title: 'Aesthetic Skin Equipment & Lounge',
    subtitle: 'Clinical Care Meets Luxury Comfort',
    description:
      'Dedicated aesthetic treatment machines for hydra-facial and laser care alongside a warm, cushioned guest lounge for companions and bridal parties.',
    image: '/images/ZHA4.webp',
    badge: 'Aesthetic Clinic',
    serviceToBook: 'Hydra-Facial & Skin Machines',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    key: 'hair',
    label: 'Hair & Styling',
    shortLabel: 'Hair & Styling',
    tagline: 'Precision cuts, smoothing rituals, and custom colour craft.',
  },
  {
    key: 'skin',
    label: 'Skin & Aesthetic',
    shortLabel: 'Skin & Aesthetic',
    tagline: 'Machine-assisted clinical facials and targeted aesthetic care.',
  },
  {
    key: 'bridal',
    label: 'HD Bridal & Groom',
    shortLabel: 'Bridal & Groom',
    tagline: 'Camera-ready bridal artistry and pre-event skin preparation.',
  },
  {
    key: 'spa',
    label: 'Spa & Waxing',
    shortLabel: 'Spa & Waxing',
    tagline: 'Restorative hand-foot rituals and gentle waxing care.',
  },
  {
    key: 'kids',
    label: "Kids' Special",
    shortLabel: "Kids' Special",
    tagline: 'Stress-free, playful haircuts in our Black SUV Car chair.',
  },
];

export const QUICK_FINDER_GOALS: QuickFinderGoal[] = [
  {
    id: 'goal-hair',
    label: 'Hair Makeover',
    category: 'hair',
    recommendedIds: ['hair-butterfly', 'hair-keratin-smoothening'],
  },
  {
    id: 'goal-bridal',
    label: 'Bridal Glow',
    category: 'bridal',
    recommendedIds: ['bridal-hd-makeup', 'bridal-pre-rituals'],
  },
  {
    id: 'goal-skin',
    label: 'Skin & Laser',
    category: 'skin',
    recommendedIds: ['skin-hydra-facial', 'skin-laser-aesthetic'],
  },
  {
    id: 'goal-spa',
    label: 'Relaxing Spa',
    category: 'spa',
    recommendedIds: ['spa-pedicure', 'spa-manicure'],
  },
  {
    id: 'goal-kids',
    label: "Kids' Cut",
    category: 'kids',
    recommendedIds: ['kids-suv-haircut'],
  },
];

export const SERVICES: ServiceItem[] = [
  // 1) Hair & Styling
  {
    id: 'hair-layer',
    category: 'hair',
    name: 'Layer Cut',
    description:
      'Feathered, face-framing volume tailored to your natural hair texture and daily styling routine.',
    badge: 'Price on Request',
    duration: '45 mins',
  },
  {
    id: 'hair-butterfly',
    category: 'hair',
    name: 'Butterfly Cut',
    description:
      'Cascading short-to-long layers that create effortless movement, bounce, and salon-finished lift.',
    badge: 'Price on Request',
    duration: '45–60 mins',
    isPopular: true,
  },
  {
    id: 'hair-pixie-mullet-spike',
    category: 'hair',
    name: 'Pixie, Mullet & Spike Cuts',
    description:
      'Editorial short silhouettes, textured mullets, and crisp structured spikes crafted with razor precision.',
    badge: 'Price on Request',
    duration: '40 mins',
  },
  {
    id: 'hair-mens-kids',
    category: 'hair',
    name: "Men's & Kids' Cuts",
    description:
      'Clean fades, classic scissor cuts, beard sculpting, and gentle, patient styling for younger guests.',
    badge: 'Price on Request',
    duration: '30–40 mins',
  },
  {
    id: 'hair-blowdry-curling',
    category: 'hair',
    name: 'Blow Dry & Curling',
    description:
      'Glossy round-brush blowouts, soft waves, and long-hold occasion curls with heat protection.',
    badge: 'Price on Request',
    duration: '35–45 mins',
  },
  {
    id: 'hair-keratin-smoothening',
    category: 'hair',
    name: 'Keratin & Smoothening',
    description:
      'Frizz-taming protein infusion for silky, manageable, humidity-resistant shine.',
    badge: 'Book Consultation',
    duration: 'Consultation',
    isPopular: true,
  },
  {
    id: 'hair-rebonding',
    category: 'hair',
    name: 'Rebonding',
    description:
      'Sleek, pin-straight structural smoothing performed with bond-protecting conditioning steps.',
    badge: 'Book Consultation',
    duration: 'Consultation',
  },
  {
    id: 'hair-spa',
    category: 'hair',
    name: 'Hair Spa',
    description:
      'Deep scalp nourishment, steam therapy, and restorative massage on our recliner wash stations.',
    badge: 'Price on Request',
    duration: '45 mins',
  },
  {
    id: 'hair-colouring',
    category: 'hair',
    name: 'Hair Colouring',
    description:
      'Global colour, root touch-ups, dimensional highlights, and ammonia-gentle gloss formulations.',
    badge: 'Book Consultation',
    duration: 'Consultation',
  },

  // 2) Skin & Aesthetic
  {
    id: 'skin-hydra-facial',
    category: 'skin',
    name: 'Hydra-Facial & Skin Machines',
    description:
      'Multi-step vortex cleansing, exfoliation, and serum infusion using our clinical aesthetic machines.',
    badge: 'Book Consultation',
    duration: '45–60 mins',
    isPopular: true,
    highlight: 'In-Clinic Machine Suite',
  },
  {
    id: 'skin-laser-aesthetic',
    category: 'skin',
    name: 'Laser & Aesthetic Treatments',
    description:
      'Targeted, non-invasive aesthetic protocols tailored after a personal skin assessment.',
    badge: 'Book Consultation',
    duration: 'Consultation',
    highlight: 'Consultation Included',
  },
  {
    id: 'skin-glow-facials',
    category: 'skin',
    name: 'Glow Facials',
    description:
      'Brightening botanical and clinical facials designed to restore radiance and even skin tone.',
    badge: 'Price on Request',
    duration: '50 mins',
  },
  {
    id: 'skin-detan-cleanup',
    category: 'skin',
    name: 'De-Tan & Clean-Up',
    description:
      'Gentle pore purification and sun-tan removal for refreshed, balanced everyday skin.',
    badge: 'Price on Request',
    duration: '35–45 mins',
  },

  // 3) HD Bridal & Groom
  {
    id: 'bridal-hd-makeup',
    category: 'bridal',
    name: 'HD Bridal Makeup',
    description:
      'Sweat-resistant, high-definition bridal artistry crafted for South Indian daylight and stage lighting.',
    badge: 'Book Consultation',
    duration: 'Consultation',
    isPopular: true,
    highlight: 'Signature Bridal Suite',
  },
  {
    id: 'bridal-pre-rituals',
    category: 'bridal',
    name: 'Pre-Bridal Rituals',
    description:
      'Curated multi-week skin, hair spa, waxing, and manicure-pedicure countdown before the big day.',
    badge: 'Book Consultation',
    duration: 'Consultation',
  },
  {
    id: 'bridal-party-reception',
    category: 'bridal',
    name: 'Party & Reception Styling',
    description:
      'Coordinated groom grooming, reception hair, saree/dupatta draping, and family party makeovers.',
    badge: 'Book Consultation',
    duration: 'Consultation',
  },

  // 4) Spa & Waxing
  {
    id: 'spa-manicure',
    category: 'spa',
    name: 'Spa Manicure',
    description:
      'Cuticle care, exfoliating scrub, relaxing hand massage, and high-gloss nail finish.',
    badge: 'Price on Request',
    duration: '40 mins',
  },
  {
    id: 'spa-pedicure',
    category: 'spa',
    name: 'Spa Pedicure',
    description:
      'Warm soak, heel renewal, and lower-leg massage on our elevated emerald recliner platform.',
    badge: 'Price on Request',
    duration: '45–60 mins',
    isPopular: true,
  },
  {
    id: 'spa-rica-chocolate-wax',
    category: 'spa',
    name: 'Rica & Chocolate Waxing',
    description:
      'Low-irritation liposoluble Rica and soothing chocolate waxes for smooth, nourished skin.',
    badge: 'Price on Request',
    duration: '30–45 mins',
  },
  {
    id: 'spa-threading',
    category: 'spa',
    name: 'Threading',
    description:
      'Clean, symmetrical brow shaping and gentle facial threading with soothing post-care.',
    badge: 'Price on Request',
    duration: '15 mins',
  },

  // 5) Kids' Special
  {
    id: 'kids-suv-haircut',
    category: 'kids',
    name: "Fun Kids' Haircut Experience",
    description:
      'A joyful, tear-free haircut seated in our signature Black SUV Car Styling Chair — complete with patient stylists and photo-ready smiles.',
    badge: 'Price on Request',
    duration: '25–30 mins',
    isPopular: true,
    highlight: 'Black SUV Car Chair',
  },
];

export const TOUR_ZONES: TourZonePreset[] = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Full Unisex Salon Floor',
    description:
      'Explore our emerald-and-gold Mohanur studio from above — featuring honeycomb LED ceilings, 6 arched marble mirrors, privacy drapery, spa platform, and aesthetic clinic.',
    cameraPos: [0, 5.2, 10.6],
    targetPos: [0, 1.0, -0.8],
    hotspotPos: [0, 2.8, 0],
    serviceToBook: 'Layer Cut',
  },
  {
    id: 'styling-floor',
    label: 'Styling Floor',
    mobileLabel: 'Styling',
    title: 'Styling Floor & 6 Arched Mirrors',
    description:
      'Emerald leather hydraulic chairs with brushed champagne gold trumpet bases facing 6 marble-framed arched mirrors under honeycomb LED lighting.',
    cameraPos: [3.2, 2.0, 0.6],
    targetPos: [3.6, 1.2, -4.0],
    hotspotPos: [4.2, 2.75, -3.45],
    serviceToBook: 'Layer Cut',
  },
  {
    id: 'kids-suv',
    label: "Kids' SUV Chair",
    mobileLabel: 'Kids SUV',
    title: 'Black SUV Car Styling Chair',
    description:
      'Our signature miniature Black SUV Car haircut chair mounted on a gold hydraulic pedestal for joyful, tear-free kids’ haircuts.',
    cameraPos: [1.35, 1.65, -0.5],
    targetPos: [1.2, 0.9, -3.35],
    hotspotPos: [0.95, 1.25, -3.35],
    serviceToBook: "Fun Kids' Haircut Experience",
  },
  {
    id: 'spa-platform',
    label: 'Pedicure & Wash Spa',
    mobileLabel: 'Spa',
    title: 'Pedicure & Hair-Wash Recliner Spa',
    description:
      'Elevated dark-grey spa platform with 3 teal-emerald recliner chairs, ceramic wash basins, foot-spa tub, and hexagonal apothecary shelves.',
    cameraPos: [1.2, 2.15, 3.3],
    targetPos: [5.0, 1.0, 1.7],
    hotspotPos: [4.9, 1.95, 1.7],
    serviceToBook: 'Spa Pedicure',
  },
  {
    id: 'aesthetic-lounge',
    label: 'Aesthetic & Lounge',
    mobileLabel: 'Aesthetic',
    title: 'Aesthetic Skin Equipment & Lounge',
    description:
      'Three clinical hydra-facial & laser towers against a dark stone accent wall, paired with plush espresso-brown waiting sofas.',
    cameraPos: [-1.4, 2.0, 3.6],
    targetPos: [-5.6, 1.0, 1.4],
    hotspotPos: [-4.7, 1.7, 1.8],
    serviceToBook: 'Hydra-Facial & Skin Machines',
  },
];
