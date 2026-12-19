export interface FleetHighlight {
  id: string;
  filterKey: 'cranes' | 'concrete' | 'aerial';
  categoryLabel: string;
  title: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  equipmentList: {
    name: string;
    detail: string;
  }[];
  oemBrands: string[];
  applications: string[];
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
}

export interface FabricationItem {
  number: string;
  title: string;
  description: string;
}

export const COMPANY_PROFILE_PDF_URL =
  '/assets/aistudio/Prabhu_Krupa_Enterprise_Company_Profile_Corrected_e3768e48.pdf';

export const IMAGES = {
  heroPlant: '/src/assets/images/hero_industrial_plant_1797684558294.jpg',
  aboutEngineer: '/src/assets/images/about_engineer_site_1797684560682.jpg',
  fleetCranes: '/src/assets/images/fleet_heavy_cranes_1797684559455.jpg',
  fleetConcrete: '/src/assets/images/fleet_concrete_haulage_1797684560903.jpg',
  fleetAerial: '/src/assets/images/fleet_aerial_forklift_1797684561878.jpg',
  sandAggregate: '/src/assets/images/service_sand_aggregate_1797684562399.jpg',
  pdfFranna: '/src/assets/images/pdf_franna_crane.jpg',
  pdfTelescopic: '/src/assets/images/pdf_telescopic_crane.jpg',
  pdfCrawlerTower: '/src/assets/images/pdf_crawler_tower_crane.jpg',
  pdfBoomPlacer: '/src/assets/images/pdf_boom_placer.jpg',
  pdfTransitMixer: '/src/assets/images/pdf_transit_mixer.jpg',
  pdfMultiAxle: '/src/assets/images/pdf_multi_axle_trailer.jpg',
  pdfScissorLifter: '/src/assets/images/pdf_scissor_lifter.jpg',
  pdfManlifter: '/src/assets/images/pdf_manlifter.jpg',
  pdfForklift: '/src/assets/images/pdf_heavy_forklift.jpg',
  studioExcavator: '/src/assets/images/studio_excavator_1797686817442.jpg',
  studioPickup: '/src/assets/images/studio_pickup_truck_1797686818196.jpg',
  studioBus: '/src/assets/images/studio_staff_bus_1797686820983.jpg',
  studioTempoTraveller: '/src/assets/images/studio_tempo_traveller_1797686819916.jpg',
  studioMpv: '/src/assets/images/studio_executive_mpv_1797686821108.jpg',
  studioSuv: '/src/assets/images/studio_bolero_suv_1797686822104.jpg',
  studioEicherPro2119: '/src/assets/images/studio_eicher_pro_2119_1797688593282.jpg',
  studioBoleroPickup: '/src/assets/images/studio_bolero_pickup_fb_1797688590780.jpg',
  studioInnovaCrysta: '/src/assets/images/studio_innova_crysta_1797688591906.jpg',
  studioErtigaTour: '/src/assets/images/studio_ertiga_tour_1797688590405.jpg',
  studioForceToofan: '/src/assets/images/studio_force_toofan_1797688591741.jpg',
  studioMarutiEeco: '/src/assets/images/studio_maruti_eeco_1797688592032.jpg',
  studioMahindraBolero: '/src/assets/images/studio_mahindra_bolero_1797688858942.jpg',
} as const;

export const HERO_METRICS = [
  { value: '6+', label: 'Years of industrial experience' },
  { value: '100%', label: 'Site safety compliance' },
  { value: '24/7', label: 'Dedicated on-site support' },
  { value: '20 Units', label: 'Machinery & fleet categories' },
] as const;

export const MISSION_POINTS = [
  {
    label: 'Reliability',
    detail: 'Zero-downtime fleet readiness for continuous project schedules.',
  },
  {
    label: 'Safety',
    detail: 'Strict site compliance standards across lifting and erection.',
  },
  {
    label: 'Value',
    detail: 'Cost-effective rental solutions tailored to project duration.',
  },
] as const;

export const VISION_POINTS = [
  {
    label: 'Leadership',
    detail: 'Setting dependable benchmarks in industrial equipment hiring.',
  },
  {
    label: 'Capability',
    detail: 'Expanding modern fleet capacity across lifting and haulage.',
  },
  {
    label: 'Reach',
    detail: 'Supporting regional, national, and international projects.',
  },
] as const;

export const USP_PILLARS: PillarItem[] = [
  {
    id: 'modern-fleet',
    title: 'Modern Fleet',
    description: 'Well-maintained heavy machinery ready for immediate site deployment.',
  },
  {
    id: 'certified-operators',
    title: 'Certified Operators',
    description: 'Trained personnel adhering to high safety execution standards.',
  },
  {
    id: 'on-time-delivery',
    title: 'On-Time Delivery',
    description: 'Prompt mobilization backed by dedicated on-site technical support.',
  },
  {
    id: 'flexible-rentals',
    title: 'Flexible Rentals',
    description: 'Competitive short-term and long-term project pricing plans.',
  },
];

export const FLEET_HIGHLIGHTS: FleetHighlight[] = [
  {
    id: 'heavy-cranes',
    filterKey: 'cranes',
    categoryLabel: 'Heavy Cranes & Lifting Machinery',
    title: 'Franna, Telescopic, Crawler & Tower Cranes',
    summary:
      'High-capacity lifting fleets for heavy erection, port infrastructure, plant assembly, and disciplined pick-and-carry operations.',
    imagePath: IMAGES.fleetCranes,
    imageAlt:
      'High-capacity red telescopic crawler crane, yellow lattice boom crawler crane, and green pick-and-carry mobile crane operating in a paved industrial yard.',
    equipmentList: [
      { name: 'FRANNA / Hydra', detail: 'Mobile telescopic pick-and-carry lifting units.' },
      {
        name: 'Telescopic / Crawler Crane',
        detail: 'High-capacity crawler lifting units for demanding terrain.',
      },
      {
        name: 'Crawler & Tower Cranes',
        detail: 'Heavy lattice boom erection fleets for multi-storey and plant lifts.',
      },
    ],
    oemBrands: ['ACE', 'SANY', 'CMG', 'ESCORT'],
    applications: [
      'Industrial plant erection',
      'Structural steel lifting',
      'Port & yard cargo shifting',
      'Heavy machinery installation',
    ],
  },
  {
    id: 'concreting-haulage',
    filterKey: 'concrete',
    categoryLabel: 'Concreting & Heavy Haulage Fleet',
    title: 'Boom Placers, Transit Mixers & Multi-Axle Trailers',
    summary:
      'End-to-end concrete placement and long-bed industrial haulage built to keep high-volume foundations and logistics running uninterrupted.',
    imagePath: IMAGES.fleetConcrete,
    imageAlt:
      'Yellow articulated concrete boom placer pump truck, white ready-mix concrete transit mixer, and dark multi-axle heavy haulage flatbed trailer lined up on a clean industrial site.',
    equipmentList: [
      { name: 'Boom Placer', detail: 'Putzmeister Elephant high-reach concrete pumps.' },
      { name: 'Transit Mixer', detail: 'TATA heavy ready-mix concrete carriers.' },
      {
        name: 'Multi-Axle Trailer',
        detail: 'Long-bed industrial logistics haulage for oversized loads.',
      },
    ],
    oemBrands: ['Putzmeister', 'TATA', 'BharatBenz'],
    applications: [
      'RCC foundations & industrial slabs',
      'Continuous batching plant dispatch',
      'Heavy steel & component transport',
      'Inter-site machinery mobilization',
    ],
  },
  {
    id: 'aerial-material-handling',
    filterKey: 'aerial',
    categoryLabel: 'Aerial Lifts & Material Handling',
    title: 'Scissor Lifters, Manlifters & Heavy Forklifts',
    summary:
      'Certified elevated access platforms and yard handling equipment designed for safe maintenance at height and efficient warehouse movement.',
    imagePath: IMAGES.fleetAerial,
    imageAlt:
      'Orange electric scissor lift platform, heavy yellow industrial yard forklift, and articulated boom manlifter parked neatly inside a steel warehouse staging yard.',
    equipmentList: [
      { name: 'Scissor Lifter', detail: 'Elevated vertical maintenance platforms.' },
      { name: 'Manlifter', detail: 'Articulated high-reach boom lifts for hard-to-reach zones.' },
      { name: 'Heavy Forklift', detail: 'Yard and warehouse cargo handling units.' },
    ],
    oemBrands: ['JLG', 'ACE', 'SANY', 'ZOOMLION'],
    applications: [
      'High-bay electrical & piping works',
      'Structural inspection & painting',
      'Container & pallet yard loading',
      'Plant shutdown maintenance',
    ],
  },
];

export type MachineCategoryKey =
  | 'cranes'
  | 'aerial'
  | 'concrete'
  | 'haulage'
  | 'transport';

export interface MachineItem {
  id: string;
  number: string;
  name: string;
  category: string;
  filterKey: MachineCategoryKey;
  oemBrands: string;
  description: string;
  idealFor: string;
  imagePath?: string;
}

export const MACHINES_CATALOG: MachineItem[] = [
  // Cranes & Lifting
  {
    id: 'franna-hydra',
    number: '01',
    name: 'Franna / Farana (Hydra) Crane',
    category: 'Cranes & Lifting',
    filterKey: 'cranes',
    oemBrands: 'ACE · ESCORT · SANY · CMG',
    description: 'Mobile telescopic pick-and-carry lifting unit built for fast yard and site movement.',
    idealFor: 'Material shifting, loading & unloading, plant erection',
    imagePath: IMAGES.pdfFranna,
  },
  {
    id: 'telescopic-crane',
    number: '02',
    name: 'Telescopic Crane',
    category: 'Cranes & Lifting',
    filterKey: 'cranes',
    oemBrands: 'SANY · ACE · CMG · ESCORT',
    description: 'High-capacity extendable boom crane for precision heavy lifts at variable heights.',
    idealFor: 'Steel erection, industrial installation, heavy rigging',
    imagePath: IMAGES.pdfTelescopic,
  },
  {
    id: 'crawler-crane',
    number: '03',
    name: 'Crawler Crane',
    category: 'Cranes & Lifting',
    filterKey: 'cranes',
    oemBrands: 'SANY · CMG · ACE',
    description: 'Tracked heavy lattice-boom crane offering maximum stability on unpaved terrain.',
    idealFor: 'Port projects, power plants, heavy foundation lifts',
    imagePath: IMAGES.pdfCrawlerTower,
  },
  {
    id: 'tower-crane',
    number: '04',
    name: 'Tower Crane',
    category: 'Cranes & Lifting',
    filterKey: 'cranes',
    oemBrands: 'SANY · CMG · ACE',
    description: 'Fixed high-elevation lattice crane engineered for long-duration vertical construction.',
    idealFor: 'High-rise structures, large silos & industrial complexes',
    imagePath: IMAGES.pdfCrawlerTower,
  },

  // Aerial & Yard
  {
    id: 'manlifter',
    number: '05',
    name: 'Manlifter (Boom Lift)',
    category: 'Aerial & Yard',
    filterKey: 'aerial',
    oemBrands: 'JLG · SANY · ZOOMLION',
    description: 'Articulated high-reach boom lift platform for safe elevated personnel access.',
    idealFor: 'High-bay maintenance, piping alignment, painting',
    imagePath: IMAGES.pdfManlifter,
  },
  {
    id: 'scissor-lifter',
    number: '06',
    name: 'Scissor Lifter',
    category: 'Aerial & Yard',
    filterKey: 'aerial',
    oemBrands: 'JLG · SANY · ZOOMLION',
    description: 'Elevated vertical maintenance platform providing steady indoor and outdoor reach.',
    idealFor: 'Electrical installation, warehouse fit-out, ceiling works',
    imagePath: IMAGES.pdfScissorLifter,
  },
  {
    id: 'heavy-forklift',
    number: '07',
    name: 'Heavy Forklift',
    category: 'Aerial & Yard',
    filterKey: 'aerial',
    oemBrands: 'ACE · SANY · ZOOMLION',
    description: 'Heavy-duty industrial yard and warehouse forklift for rapid pallet and cargo handling.',
    idealFor: 'Dock loading, steel bundles, warehouse logistics',
    imagePath: IMAGES.pdfForklift,
  },

  // Concrete & Earth
  {
    id: 'boom-placer',
    number: '08',
    name: 'Boom Placer',
    category: 'Concrete & Earth',
    filterKey: 'concrete',
    oemBrands: 'Putzmeister',
    description: 'Putzmeister Elephant articulated concrete pump for accurate elevated pouring.',
    idealFor: 'Large RCC slabs, columns, piers & industrial foundations',
    imagePath: IMAGES.pdfBoomPlacer,
  },
  {
    id: 'transit-mixer',
    number: '09',
    name: 'Transit Mixer',
    category: 'Concrete & Earth',
    filterKey: 'concrete',
    oemBrands: 'TATA',
    description: 'Heavy-duty ready-mix concrete carrier drum truck maintaining mix consistency.',
    idealFor: 'Continuous batching plant to site concrete dispatch',
    imagePath: IMAGES.pdfTransitMixer,
  },
  {
    id: 'excavator',
    number: '10',
    name: 'Excavator',
    category: 'Concrete & Earth',
    filterKey: 'concrete',
    oemBrands: 'TATA · Multi-Brand Fleet',
    description: 'Hydraulic earthmoving machine for heavy digging, trenching, and debris clearing.',
    idealFor: 'Site grading, foundation pits, drainage & roadworks',
    imagePath: IMAGES.studioExcavator,
  },

  // Heavy Haulage
  {
    id: 'multi-axle-trailer',
    number: '11',
    name: 'Multi-Axle Flatbed Trailer',
    category: 'Heavy Haulage',
    filterKey: 'haulage',
    oemBrands: 'BharatBenz · TATA',
    description: 'Long-bed multi-axle haulage trailer built for oversized industrial cargo and steel.',
    idealFor: 'Machinery mobilization, girders, turbines & plant modules',
    imagePath: IMAGES.pdfMultiAxle,
  },

  // Staff & Labour Fleet
  {
    id: 'tempo',
    number: '12',
    name: 'Tempo (Eicher Pro 2119)',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Eicher',
    description: 'Heavy-duty commercial cargo tempo built for industrial material deliveries and site runs.',
    idealFor: 'Hardware, steel bundles, heavy tools & daily material shuttles',
    imagePath: IMAGES.studioEicherPro2119,
  },
  {
    id: 'pickup',
    number: '13',
    name: 'Pickup (Mahindra Bolero Pik-Up FB MS)',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Mahindra',
    description: 'Rugged flat-bed steel cargo pickup engineered for industrial yards and rapid site response.',
    idealFor: 'Field maintenance kits, spare parts & quick runs',
    imagePath: IMAGES.studioBoleroPickup,
  },
  {
    id: 'bus',
    number: '14',
    name: 'Bus',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Multi-Brand Fleet',
    description: 'Full-capacity shift transport bus keeping large site crews punctual and safe.',
    idealFor: 'Daily labour mobilization across Mundra & Kachchh',
    imagePath: IMAGES.studioBus,
  },
  {
    id: 'tempo-traveller',
    number: '15',
    name: 'Tempo Traveller',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Multi-Brand Fleet',
    description: 'Multi-seater group passenger van designed for comfortable team transfers.',
    idealFor: 'Engineering teams, supervisors & inspection visits',
    imagePath: IMAGES.studioTempoTraveller,
  },
  {
    id: 'innova',
    number: '16',
    name: 'Innova Crysta',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Toyota',
    description: 'Executive 7-seater MPV offering dependable comfort for management and client travel.',
    idealFor: 'Project managers, auditors & airport transfers',
    imagePath: IMAGES.studioInnovaCrysta,
  },
  {
    id: 'ertiga',
    number: '17',
    name: 'Ertiga Tour',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Maruti Suzuki',
    description: 'Efficient 7-seater commercial staff MPV ideal for regular site coordination.',
    idealFor: 'Daily office-to-site staff commute & supervisory rounds',
    imagePath: IMAGES.studioErtigaTour,
  },
  {
    id: 'bolero',
    number: '18',
    name: 'Mahindra Bolero',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Mahindra',
    description: 'Durable all-terrain utility SUV engineered for demanding coastal and desert sites.',
    idealFor: 'Rough-terrain site inspections & field engineers',
    imagePath: IMAGES.studioMahindraBolero,
  },
  {
    id: 'toofan',
    number: '19',
    name: 'Toofan (Force Trax)',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Force Motors',
    description: 'Spacious multi-utility crew-mover built for high-frequency site trips.',
    idealFor: 'Skilled labour squads & shift changeovers',
    imagePath: IMAGES.studioForceToofan,
  },
  {
    id: 'eeco',
    number: '20',
    name: 'Eeco',
    category: 'Staff & Labour Fleet',
    filterKey: 'transport',
    oemBrands: 'Maruti Suzuki',
    description: 'Compact multi-purpose van for agile team movement and light tool transport.',
    idealFor: 'Quick support errands & small crew shuttle runs',
    imagePath: IMAGES.studioMarutiEeco,
  },
];

export const SAND_AGGREGATE_POINTS = [
  {
    title: 'Full Responsibility',
    detail: 'End-to-end quality assurance from sourcing to site dumping.',
  },
  {
    title: 'Graded Materials',
    detail: 'Clean river sand and washed crushed aggregates in project grades.',
  },
  {
    title: 'Reliable Logistics',
    detail: 'Uninterrupted site stockpiling across all over Kachchh.',
  },
] as const;

export const CIVIL_WORK_POINTS = [
  {
    label: 'Structures',
    detail: 'Foundations, RCC, and structural steel works.',
  },
  {
    label: 'Finishing',
    detail: 'Masonry, plastering, waterproofing, and industrial flooring.',
  },
  {
    label: 'Infrastructure',
    detail: 'Industrial roads, drainage, and site grading.',
  },
] as const;

export const MANPOWER_POINTS = [
  {
    label: 'Leadership',
    detail: 'Experienced project engineers and site supervisors.',
  },
  {
    label: 'Workforce',
    detail: 'Skilled and unskilled site labor mobilized to demand.',
  },
  {
    label: 'Resources',
    detail: 'Fully backed by owned machinery, equipment, and site tools.',
  },
] as const;

export const FABRICATION_SERVICES: FabricationItem[] = [
  {
    number: '01',
    title: 'Structural & Heavy Fabrication',
    description: 'Industrial sheds, beams, trusses, platforms, staircases, and canopies.',
  },
  {
    number: '02',
    title: 'Sheet Metal & Custom Works',
    description: 'CNC laser cutting, bending, enclosures, storage tanks, and hoppers.',
  },
  {
    number: '03',
    title: 'Piping & Site Erection',
    description: 'Process piping fabrication, precision alignment, and maintenance support.',
  },
  {
    number: '04',
    title: 'Industrial Surface Treatment',
    description: 'Shot blasting, epoxy painting, powder coating, and galvanizing.',
  },
];

export interface ContactLine {
  priority: string;
  label: string;
  display: string;
  raw: string;
  waDigits: string;
  telHref: string;
  smsHref: string;
}

export const PRIMARY_PHONE: ContactLine = {
  priority: '1st Priority',
  label: 'Primary Desk & Quotes',
  display: '+91 99133 58173',
  raw: '+919913358173',
  waDigits: '919913358173',
  telHref: 'tel:+919913358173',
  smsHref: 'sms:+919913358173',
};

export const MAINTENANCE_PHONE: ContactLine = {
  priority: 'Fleet Desk',
  label: 'Machine & Fleet Maintenance',
  display: '+91 63558 10658',
  raw: '+916355810658',
  waDigits: '916355810658',
  telHref: 'tel:+916355810658',
  smsHref: 'sms:+916355810658',
};

export const CIVIL_MANPOWER_PHONE: ContactLine = {
  priority: 'Civil & Labour Desk',
  label: 'Manpower Supply & Civil Work',
  display: '+91 78638 52639',
  raw: '+917863852639',
  waDigits: '917863852639',
  telHref: 'tel:+917863852639',
  smsHref: 'sms:+917863852639',
};

export const SUPPORT_PHONE: ContactLine = {
  priority: 'Admin & Office Desk',
  label: 'Admin, Office & General Support',
  display: '+91 99133 58720',
  raw: '+919913358720',
  waDigits: '919913358720',
  telHref: 'tel:+919913358720',
  smsHref: 'sms:+919913358720',
};

export const CONTACT_INFO = {
  companyName: 'Prabhu Krupa Enterprise',
  addressLine1: 'Office No. 4, Opp. Adani MPL Colony,',
  addressLine2: 'Mota Kandagara Siracha Road, Siracha,',
  addressLine3: 'Mundra – 370435, Kachchh, Gujarat',
  phones: [
    PRIMARY_PHONE,
    MAINTENANCE_PHONE,
    CIVIL_MANPOWER_PHONE,
    SUPPORT_PHONE,
  ] as ContactLine[],
  email: 'prabhukrupa.ent@outlook.com',
  associateFirms: ['Harbhole Enterprises', 'KP Enterprise'],
} as const;

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export function buildSmsUrl(rawPhone: string, message: string): string {
  return `sms:${rawPhone}?body=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
