export type ServiceCategory =
  | 'All'
  | 'Kitchen'
  | 'Bathroom'
  | 'Basement'
  | 'Exterior'

export interface NicassaService {
  id: string
  title: string
  shortLabel: string
  category: Exclude<ServiceCategory, 'All'>
  tagline: string
  description: string
  image: string
  startingPrice: string
  timeline: string
  highlights: string[]
  featured?: boolean
}

export interface ProjectMaterial {
  id: string
  name: string
  spec: string
  quantity: string
  cost: string
  unitCost: string
  image: string
}

export interface NicassaProject {
  id: string
  title: string
  category: Exclude<ServiceCategory, 'All'>
  status: 'Active' | 'Completed'
  progress: number
  budgetSpent: string
  budgetTotal: string
  estimatedCost: string
  summary: string
  beforeImage: string
  afterImage: string
  materials: ProjectMaterial[]
}

export interface ClientTestimonial {
  id: string
  author: string
  rating: number
  projectType: string
  quote: string
}

export interface RemodelGoalOption {
  id: 'stay' | 'sell'
  title: string
  subtitle: string
  description: string
  swatches: string[]
  highlights: string[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const NICASSA_MEDIA = {
  logo: 'https://nicassa.com/wp-content/uploads/2026/06/1-1_DFS-254-1024x314.jpg',
  heroLiving:
    'https://nicassa.com/wp-content/uploads/2026/06/img_0723_DFS-254-scaled.jpeg',
  craftsmanship:
    'https://nicassa.com/wp-content/uploads/2026/06/img_2536_DFS-254-scaled.jpeg',
  remodelShowcase:
    'https://nicassa.com/wp-content/uploads/2026/06/img_8995_DFS-254-scaled.jpeg',
  agingInPlace:
    'https://nicassa.com/wp-content/uploads/2026/06/22dc8e1d-5488-400d-93a5-5a01e9719029_DFS-254.jpeg',
  kitchenBathFeature:
    'https://nicassa.com/wp-content/uploads/2026/06/AI-Search-shutterstock_1024163458-scaled.jpg',
  interiorFinish:
    'https://nicassa.com/wp-content/uploads/2026/06/Fotolia_1012873_X.jpg',
  kitchen:
    'https://nicassa.com/wp-content/uploads/2026/09/kitchen-remodelling.jpg',
  bathroom:
    'https://nicassa.com/wp-content/uploads/2026/09/Bathroom-Remodeling-Contractors.jpg',
  basement:
    'https://nicassa.com/wp-content/uploads/2026/09/basement-finishing-remodeling.jpg',
  concrete:
    'https://nicassa.com/wp-content/uploads/2026/09/Concrete-Masonry-Services.jpg',
  roofing:
    'https://nicassa.com/wp-content/uploads/2026/09/Roofing-Exterior-Repairs.jpg',
} as const

export const NICASSA_BUSINESS = {
  name: 'Nicassa Construction & Remodeling',
  shortName: 'Nicassa',
  motto: 'Do it as if Life depends on it!',
  experience: 'Over 8 Years of Industry Experience',
  region: 'Mentor & Northeast Ohio',
  credentials: 'Fully Insured & Bonded General Remodeling Contractor',
  address: '9118 Tyler Blvd, Mentor, OH 44060',
  phoneDisplay: '(440) 283-9242',
  phoneHref: 'tel:+14402839242',
  email: 'Services@nicassa.com',
  emailHref: 'mailto:Services@nicassa.com',
  website: 'https://nicassa.com',
  rating: '4.5',
  summary:
    'Nicassa Construction and Remodeling is your trusted partner for all your remodeling needs in Northeast Ohio, delivering exceptional craftsmanship, clean job sites, and personalized service.',
} as const

export const NICASSA_SERVICES: NicassaService[] = [
  {
    id: 'kitchen-remodeling',
    title: 'Kitchen Remodeling',
    shortLabel: 'Kitchen',
    category: 'Kitchen',
    tagline: 'Precision cabinetry, layouts & premium finishes',
    description:
      'Custom kitchen remodeling in Lake County & Northeast Ohio — from custom cabinetry and islands to flooring, backsplash tile, lighting, and trim.',
    image: NICASSA_MEDIA.kitchen,
    startingPrice: '$14,500',
    timeline: '3–6 Weeks',
    highlights: [
      'Custom cabinetry & soft-close hardware',
      'Quartz & granite countertop installation',
      'Tile backsplash, flooring & recessed lighting',
    ],
    featured: true,
  },
  {
    id: 'bathroom-remodeling',
    title: 'Bathroom Remodeling',
    shortLabel: 'Bathroom',
    category: 'Bathroom',
    tagline: 'Turn your outdated bath into a private oasis',
    description:
      'Full bathroom renovations including barrier-free walk-in showers, custom tile work, vanities, plumbing fixtures, and aging-in-place safety upgrades.',
    image: NICASSA_MEDIA.bathroom,
    startingPrice: '$8,900',
    timeline: '2–4 Weeks',
    highlights: [
      'Barrier-free & walk-in tile showers',
      'Custom vanities & waterproof flooring',
      'Grab bars & wider accessible doorways',
    ],
  },
  {
    id: 'basement-finishing',
    title: 'Basement Finishing',
    shortLabel: 'Basement',
    category: 'Basement',
    tagline: 'Custom living spaces & in-law suites',
    description:
      'Transform unfinished basements into warm family rooms, home offices, entertainment lounges, or complete in-law suites with drywall, trim, and flooring.',
    image: NICASSA_MEDIA.basement,
    startingPrice: '$18,000',
    timeline: '4–8 Weeks',
    highlights: [
      'Framing, insulation & precision drywall',
      'Egress windows & custom lighting layouts',
      'In-law suites, wet bars & media spaces',
    ],
  },
  {
    id: 'concrete-masonry',
    title: 'Concrete & Masonry',
    shortLabel: 'Concrete',
    category: 'Exterior',
    tagline: 'Durable driveways, patios & sidewalks',
    description:
      'Built-to-last residential concrete driveways, stamped patios, walkways, steps, and masonry repairs engineered for Northeast Ohio seasons.',
    image: NICASSA_MEDIA.concrete,
    startingPrice: '$4,200',
    timeline: '1–2 Weeks',
    highlights: [
      'Reinforced concrete driveways & aprons',
      'Custom backyard patios & walkways',
      'Masonry tuckpointing & structural repair',
    ],
  },
  {
    id: 'roofing-exterior',
    title: 'Roofing & Exterior',
    shortLabel: 'Roofing',
    category: 'Exterior',
    tagline: 'Protect your home with reliable exterior care',
    description:
      'Residential roofing repairs, siding replacement, storm damage restoration, and exterior painting that boost curb appeal and protect your investment.',
    image: NICASSA_MEDIA.roofing,
    startingPrice: '$3,500',
    timeline: '3–10 Days',
    highlights: [
      'Storm-damaged siding & trim replacement',
      'Roof leak diagnostics & shingle repair',
      'Exterior painting & curb appeal upgrades',
    ],
  },
]

export const NICASSA_PROJECTS: NicassaProject[] = [
  {
    id: 'mentor-kitchen-oasis',
    title: 'Mentor Custom Kitchen',
    category: 'Kitchen',
    status: 'Active',
    progress: 65,
    budgetSpent: '$14,300',
    budgetTotal: '$22,000',
    estimatedCost: '$22,000',
    summary:
      'Open-concept Lake County kitchen transformation blending custom shaker cabinetry, warm quartz surfaces, and precision trim work.',
    beforeImage: NICASSA_MEDIA.craftsmanship,
    afterImage: NICASSA_MEDIA.kitchen,
    materials: [
      {
        id: 'm1',
        name: 'Shaker Maple Cabinetry',
        spec: 'Soft-close custom millwork',
        quantity: '18 units',
        cost: '$8,400',
        unitCost: '$466 / unit',
        image: NICASSA_MEDIA.kitchen,
      },
      {
        id: 'm2',
        name: 'Engineered White Oak',
        spec: 'Wide-plank waterproof flooring',
        quantity: '340 sq ft',
        cost: '$3,100',
        unitCost: '$9.10 / sq ft',
        image: NICASSA_MEDIA.interiorFinish,
      },
      {
        id: 'm3',
        name: 'Recessed LED & Pendants',
        spec: 'Warm 3000K dimmable fixtures',
        quantity: 'x8',
        cost: '$1,450',
        unitCost: '$181 / each',
        image: NICASSA_MEDIA.kitchenBathFeature,
      },
    ],
  },
  {
    id: 'lake-county-bath-oasis',
    title: 'Barrier-Free Bath Oasis',
    category: 'Bathroom',
    status: 'Completed',
    progress: 100,
    budgetSpent: '$11,400',
    budgetTotal: '$11,400',
    estimatedCost: '$11,400',
    summary:
      'Aging-in-place primary bath remodel with zero-threshold tile shower, widened doorway, and custom double vanity.',
    beforeImage: NICASSA_MEDIA.agingInPlace,
    afterImage: NICASSA_MEDIA.bathroom,
    materials: [
      {
        id: 'b1',
        name: 'Porcelain Shower Tile',
        spec: 'Slip-resistant matte finish',
        quantity: '160 sq ft',
        cost: '$2,800',
        unitCost: '$17.50 / sq ft',
        image: NICASSA_MEDIA.bathroom,
      },
      {
        id: 'b2',
        name: 'Frameless Glass Enclosure',
        spec: '3/8" tempered clear glass',
        quantity: '1 panel',
        cost: '$1,950',
        unitCost: '$1,950 / set',
        image: NICASSA_MEDIA.kitchenBathFeature,
      },
    ],
  },
  {
    id: 'northeast-basement-suite',
    title: 'Custom Basement Suite',
    category: 'Basement',
    status: 'Completed',
    progress: 100,
    budgetSpent: '$24,500',
    budgetTotal: '$25,000',
    estimatedCost: '$24,500',
    summary:
      'Full lower-level finish creating an entertainment lounge, guest suite, and custom built-in shelving.',
    beforeImage: NICASSA_MEDIA.remodelShowcase,
    afterImage: NICASSA_MEDIA.basement,
    materials: [
      {
        id: 'bs1',
        name: 'Moisture-Guard Drywall',
        spec: 'Level-4 smooth skim finish',
        quantity: '920 sq ft',
        cost: '$4,600',
        unitCost: '$5.00 / sq ft',
        image: NICASSA_MEDIA.basement,
      },
      {
        id: 'bs2',
        name: 'Luxury Vinyl Plank',
        spec: 'Acoustic underlayment core',
        quantity: '780 sq ft',
        cost: '$5,200',
        unitCost: '$6.67 / sq ft',
        image: NICASSA_MEDIA.heroLiving,
      },
    ],
  },
  {
    id: 'mentor-concrete-patio',
    title: 'Stamped Patio & Driveway',
    category: 'Exterior',
    status: 'Active',
    progress: 40,
    budgetSpent: '$3,100',
    budgetTotal: '$7,800',
    estimatedCost: '$7,800',
    summary:
      'High-PSI reinforced concrete driveway apron and outdoor patio built to withstand Northeast Ohio freeze-thaw cycles.',
    beforeImage: NICASSA_MEDIA.roofing,
    afterImage: NICASSA_MEDIA.concrete,
    materials: [
      {
        id: 'c1',
        name: '4500 PSI Fiber Concrete',
        spec: 'Air-entrained exterior mix',
        quantity: '11 cu yd',
        cost: '$3,900',
        unitCost: '$354 / yd',
        image: NICASSA_MEDIA.concrete,
      },
    ],
  },
]

export const REMODEL_GOALS: RemodelGoalOption[] = [
  {
    id: 'stay',
    title: 'Remodel to Stay',
    subtitle: 'Aging-in-place comfort',
    description:
      'Safe, accessible upgrades like wider doorways and barrier-free showers designed for years of independence.',
    swatches: ['#F3EFE8', '#D8C7AD', '#9E907B', '#4B4A47'],
    highlights: ['Wider doorways', 'Barrier-free showers', 'Non-slip finishes'],
  },
  {
    id: 'sell',
    title: 'Remodel to Sell',
    subtitle: 'Maximize ROI & value',
    description:
      'Strategic kitchen updates, fresh interiors, and curb appeal enhancements that attract buyers faster.',
    swatches: ['#E8EFEA', '#A8C2B4', '#5A7D6D', '#234234'],
    highlights: ['Kitchen ROI upgrades', 'Curb appeal boost', 'Modern lighting'],
  },
]

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 't1',
    author: 'Scott Borger',
    rating: 5,
    projectType: 'Repeat Client • Interior Remodel',
    quote:
      'I have used Nic a few times and he has not disappointed me yet! Fine detailed work and a reasonable price.',
  },
  {
    id: 't2',
    author: 'Timothy Warmuth',
    rating: 5,
    projectType: 'Kitchen Cabinetry Adjustment',
    quote:
      'Nicardo did a fantastic job — I was in a bind and a few hours later he was over taking care of my problem. Friendly, professional, and a job well done.',
  },
  {
    id: 't3',
    author: 'Ed Klein',
    rating: 5,
    projectType: 'Drywall & Interior Finish',
    quote:
      'Nic responded very quickly both to my request for a quote and to scheduling and completing the work. He and his crew kept the house clean and matched the drywall.',
  },
  {
    id: 't4',
    author: 'Brandon Scott',
    rating: 5,
    projectType: 'Multi-Project Facility Work',
    quote:
      'Had them work on multiple projects at our facility. Will definitely use them again. They did an exceptional job and went above and beyond.',
  },
  {
    id: 't5',
    author: 'Jim Eden',
    rating: 5,
    projectType: 'Exterior Siding Repair',
    quote:
      'Professional, personable, and fixed siding that had blown off of my house.',
  },
]

export const NICASSA_FAQS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'Are you licensed, insured, and bonded?',
    answer:
      'Yes. Nicassa Construction And Remodeling is a fully insured and bonded general remodeling contractor serving Mentor, Lake County, and Northeast Ohio.',
  },
  {
    id: 'faq2',
    question: 'What areas in Northeast Ohio do you serve?',
    answer:
      'Based at 9118 Tyler Blvd in Mentor, OH 44060, we serve homeowners and commercial facilities across Lake County, Mentor, Willoughby, Painesville, and Greater Cleveland.',
  },
  {
    id: 'faq3',
    question: 'Do you handle both small repairs and full remodels?',
    answer:
      'Yes! From handyman and siding repairs to full kitchen, bathroom, basement finishing, and concrete/masonry projects, we bring the same attention to detail.',
  },
  {
    id: 'faq4',
    question: 'How do I get a free quote?',
    answer:
      'Use the Plan tab in this app to select your service and describe your project, or call us directly at (440) 283-9242.',
  },
]
