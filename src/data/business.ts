export type ServiceCategory = 'all' | 'energy-water' | 'appliances' | 'it-power';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  quoteOption: string;
  summary: string;
  deliverables: string[];
  fit: string;
  supportNote: string;
  specRange: string;
  featured?: boolean;
  accentGradient: string;
}

export const BUSINESS_INFO = {
  brandName: 'VKP Enterprise',
  subBrand: 'SB Solar Product',
  tagline: 'Complete Home & Business Utility Solutions',
  since: 2020,
  phoneDisplay: '97435 75557',
  phoneHref: 'tel:+919743575557',
  whatsappNumber: '919743575557',
  address: 'Linganna Beedhi, J.C. Extension, near Vani Talkies, Kanakapura, Karnataka 562117',
  cityShort: 'Kanakapura, Karnataka',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=V.K.P+Enterprises+Kanakapura',
  copyrightYear: 2026,
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'solar-water-heaters',
    number: '01',
    title: 'Solar Water Heaters & Solutions',
    shortTitle: 'Solar Water Heaters',
    category: 'energy-water',
    categoryLabel: 'Energy & Water',
    quoteOption: 'Solar Water Heater',
    summary:
      'High-efficiency solar thermal water heating systems sized for homes, apartments, and commercial buildings across Kanakapura.',
    deliverables: [
      'Sales & installation for 150L–300L systems',
      'Residential and commercial water heating',
      'Routine maintenance, descaling, and service',
      'Practical energy-saving consultation',
    ],
    fit: 'Independent homes, villas, hostels, and small lodges',
    supportNote: 'On-site inspection, tank & collector servicing, and annual check-ups',
    specRange: '150L – 300L+',
    featured: true,
    accentGradient: 'from-amber-500 via-orange-500 to-amber-600',
  },
  {
    id: 'water-purifiers',
    number: '02',
    title: 'Water Purifiers & Filters',
    shortTitle: 'Water Purifiers',
    category: 'energy-water',
    categoryLabel: 'Energy & Water',
    quoteOption: 'Water Purifier / Filter',
    summary:
      'RO, UV, and multi-stage drinking water purification tailored to local borewell and municipal water conditions.',
    deliverables: [
      'RO, UV and multi-stage purification systems',
      'Domestic & commercial filtration setups',
      'Neat wall-mount sales and installation',
      'Scheduled filter replacement & servicing',
    ],
    fit: 'Kitchens, offices, schools, and commercial premises',
    supportNote: 'Membrane, sediment, and carbon filter changes with AMC plans',
    specRange: 'RO · UV · Filters',
    featured: true,
    accentGradient: 'from-sky-500 via-blue-600 to-cyan-600',
  },
  {
    id: 'kitchen-chimneys',
    number: '03',
    title: 'Kitchen Chimneys & Appliances',
    shortTitle: 'Kitchen Chimneys',
    category: 'appliances',
    categoryLabel: 'Home Appliances',
    quoteOption: 'Kitchen Chimney / Appliance',
    summary:
      'Reliable chimney sales, deep cleaning, duct setup, and general home appliance installation and repair.',
    deliverables: [
      'Chimney sales, mounting, and servicing',
      'Deep cleaning and filter maintenance',
      'Home appliance installation & repair',
      'Responsive general appliance support',
    ],
    fit: 'Modern home kitchens and utility areas',
    supportNote: 'Motor inspection, baffle/oil-collector cleaning, and fault repair',
    specRange: 'Sales · Cleaning · Repair',
    accentGradient: 'from-slate-600 via-slate-700 to-slate-800',
  },
  {
    id: 'ups-power-backup',
    number: '04',
    title: 'UPS & Power Backup',
    shortTitle: 'UPS & Backup',
    category: 'it-power',
    categoryLabel: 'IT & Power',
    quoteOption: 'UPS / Power Backup',
    summary:
      'Uninterrupted power backup for homes, clinics, retail counters, and offices with dependable battery service.',
    deliverables: [
      'UPS sizing, sales, and installation',
      'Home and office power backup setups',
      'Battery replacement & routine checks',
      'On-site troubleshooting and service',
    ],
    fit: 'Homes, desktop workstations, shops, and small offices',
    supportNote: 'Battery health checks, wiring safety review, and rapid replacement',
    specRange: 'Home & Office Backup',
    accentGradient: 'from-teal-600 via-emerald-600 to-teal-700',
  },
  {
    id: 'computer-services',
    number: '05',
    title: 'Computer Sales & Services',
    shortTitle: 'Computers & Laptops',
    category: 'it-power',
    categoryLabel: 'IT & Power',
    quoteOption: 'Computer Sales / Service',
    summary:
      'Desktop and laptop sales, hardware diagnostics, operating system setup, and genuine accessories.',
    deliverables: [
      'Desktop and laptop servicing & upgrades',
      'Hardware troubleshooting & component care',
      'OS and essential software installation',
      'Accessories and everyday peripherals',
    ],
    fit: 'Students, professionals, home offices, and local businesses',
    supportNote: 'In-house IT technician diagnostics and clear repair estimates',
    specRange: 'Desktop · Laptop · OS',
    accentGradient: 'from-indigo-600 via-blue-700 to-indigo-800',
  },
  {
    id: 'it-solutions',
    number: '06',
    title: 'IT Solutions & Technical Support',
    shortTitle: 'IT & Networking',
    category: 'it-power',
    categoryLabel: 'IT & Power',
    quoteOption: 'IT / Networking Support',
    summary:
      'End-to-end office networking, LAN and Wi-Fi planning, printer configuration, and ongoing business IT care.',
    deliverables: [
      'Structured networking, LAN & Wi-Fi setup',
      'Hardware & software technical support',
      'Printer and peripheral configuration',
      'Business IT infrastructure assistance',
    ],
    fit: 'Offices, retail stores, educational centers, and institutions',
    supportNote: 'Direct local support without waiting on distant service centers',
    specRange: 'LAN · Wi-Fi · Printers',
    accentGradient: 'from-blue-700 via-navy-800 to-slate-800',
  },
];

export const QUOTE_OPTIONS = [
  'Solar Water Heater',
  'Water Purifier / Filter',
  'Kitchen Chimney / Appliance',
  'UPS / Power Backup',
  'Computer Sales / Service',
  'IT / Networking Support',
  'Annual Maintenance (AMC)',
];

export const STATS = [
  { value: '2020', label: 'Serving Kanakapura since', numeric: 2020, suffix: '' },
  { value: '6+', label: 'Product & service lines', numeric: 6, suffix: '+' },
  { value: '2', label: 'Dedicated in-house teams', numeric: 2, suffix: '' },
  { value: 'AMC', label: 'Annual maintenance & repairs', numeric: null, suffix: '' },
];

export const WHY_ITEMS = [
  {
    title: 'Expert Team',
    description: 'Dedicated IT specialist & appliance service technician under one roof.',
    iconKey: 'users',
  },
  {
    title: 'One Roof',
    description: 'Solar, water purification, appliances, UPS, computers, and IT in one place.',
    iconKey: 'layers',
  },
  {
    title: 'Sales + Service',
    description: 'Reliable installation, preventive maintenance, and responsive after-sales support.',
    iconKey: 'wrench',
  },
  {
    title: 'Affordable',
    description: 'Practical, value-for-money recommendations tailored to your actual need.',
    iconKey: 'wallet',
  },
  {
    title: 'Customer First',
    description: 'Built on transparent advice and long-term local relationships.',
    iconKey: 'handshake',
  },
  {
    title: 'Home & Business',
    description: 'Serving residential homes, offices, shops, and commercial establishments.',
    iconKey: 'building',
  },
  {
    title: 'Local in Kanakapura',
    description: 'Walk-in access near Vani Talkies and quicker on-site response nearby.',
    iconKey: 'pin',
  },
];

export const TEAMS = [
  {
    number: '01',
    title: 'IT & Technical Support',
    lead: 'In-House IT Professional',
    description:
      'Computers, laptops, structured networking, Wi-Fi and LAN setup, printers, UPS power backup, and office IT infrastructure handled directly by our IT specialist.',
    scopes: ['Computers & OS', 'Wi-Fi / LAN', 'UPS & Batteries', 'Printers & Peripherals'],
  },
  {
    number: '02',
    title: 'Home Appliances & Water',
    lead: 'Dedicated Appliance Specialist',
    description:
      'Solar water heaters, RO/UV water purifiers, kitchen chimneys, and everyday home appliance installation, cleaning, maintenance, and repair.',
    scopes: ['Solar Water Heaters', 'RO / UV Purifiers', 'Kitchen Chimneys', 'AMC & Repairs'],
  },
];

export interface ComparisonRow {
  factor: string;
  typical: string;
  vkp: string;
  keyDiff: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    factor: 'Location',
    typical: 'Bengaluru / Mysuru, outside Kanakapura',
    vkp: 'Local shop in Kanakapura',
    keyDiff: true,
  },
  {
    factor: 'Range',
    typical: 'Often one or two categories',
    vkp: 'Solar, water, chimney, UPS, computers & IT',
    keyDiff: true,
  },
  {
    factor: 'Pricing',
    typical: '“Get latest price” on request',
    vkp: 'Free quote, clear and affordable',
    keyDiff: false,
  },
  {
    factor: 'Service',
    typical: 'Mostly product supply',
    vkp: 'Installation, AMC, repairs, support',
    keyDiff: true,
  },
  {
    factor: 'Contact',
    typical: 'Enquiry forms, call-backs',
    vkp: 'Direct call, WhatsApp, walk-in',
    keyDiff: false,
  },
  {
    factor: 'Business trust',
    typical: 'Varies by listing',
    vkp: 'Local team, serving since 2020',
    keyDiff: true,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Enquire',
    short: 'Call, WhatsApp or visit us.',
    detail:
      'Reach out on 97435 75557, send a WhatsApp enquiry, or walk into our Kanakapura shop near Vani Talkies.',
  },
  {
    step: '02',
    title: 'Free Quote',
    short: 'Right product for your budget and need.',
    detail:
      'We assess your household size, water condition, or IT workload and recommend a clear, affordable option.',
  },
  {
    step: '03',
    title: 'Installation',
    short: 'Neat and safe setup by our team.',
    detail:
      'Clean mounting, plumbing, electrical, or network configuration done carefully with proper handover.',
  },
  {
    step: '04',
    title: 'Support',
    short: 'AMC, service and repairs.',
    detail:
      'Dependable local after-sales care for filter changes, chimney cleaning, battery checks, and IT troubleshooting.',
  },
];
