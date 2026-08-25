import type { NavItem, Industry, PricingTier, ProcessStep } from '../types'

// Navigation items
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', children: [
    { label: 'Website Development', href: '/services/website-development', description: 'Custom websites built for performance and scale' },
    { label: 'App Development', href: '/services/app-development', description: 'Native and cross-platform mobile apps' },
    { label: 'Enterprise Solutions', href: '/services/enterprise-solutions', description: 'Portals, ERP modules, and API ecosystems' },
    { label: 'Digital Consulting', href: '/services/digital-consulting', description: 'Technology strategy and transformation advisory' },
  ]},
  { label: 'Industries', href: '/industries' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export interface CompanyInfo {
  name: string
  legalName: string
  parentUrl: string
  shortName: string
  tagline: string
  email: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  recognition: string[]
  social: {
    linkedin: string
    twitter: string
    github: string
    instagram: string
  }
}

// Company info
export const COMPANY: CompanyInfo = {
  name: 'BRC STAR',
  legalName: 'BRC STAR OPC Private Limited',
  parentUrl: 'https://brcstar.in',
  shortName: 'BRC STAR',
  tagline: 'Your Digital Partner for Scalable Business Solutions',
  email: 'contact@brcstar.in',
  phone: '+91 99241 00759',
  address: {
    street: 'Surat',
    city: 'Surat',
    state: 'Gujarat',
    country: 'India',
    pincode: '',
  },
  recognition: [
    'DPIIT Recognized Startup',
    'iStart Rajasthan Incubated',
  ],
  social: {
    linkedin: '#',
    twitter: '#',
    github: '#',
    instagram: '#',
  },
}

// Industries data
export const INDUSTRIES: Industry[] = [
  { name: 'EV & Mobility', slug: 'ev-mobility', icon: 'Zap', description: 'Digital platforms for electric vehicle ecosystems, fleet management, and mobility-as-a-service solutions.' },
  { name: 'Retail & E-Commerce', slug: 'retail-ecommerce', icon: 'ShoppingCart', description: 'Scalable commerce platforms, inventory management, and omnichannel retail technology.' },
  { name: 'Healthcare', slug: 'healthcare', icon: 'Heart', description: 'Patient portals, telemedicine platforms, and healthcare data management systems.' },
  { name: 'Education', slug: 'education', icon: 'GraduationCap', description: 'Learning management systems, EdTech platforms, and institutional management software.' },
  { name: 'Manufacturing', slug: 'manufacturing', icon: 'Factory', description: 'Production management, supply chain digitization, and Industry 4.0 solutions.' },
  { name: 'Real Estate', slug: 'real-estate', icon: 'Building', description: 'Property management platforms, listing portals, and construction project management tools.' },
]

export interface ProjectStatusPipelineItem {
  value: string
  label: string
  color: string
}

// Project status pipeline
export const PROJECT_STATUS_PIPELINE: ProjectStatusPipelineItem[] = [
  { value: 'ENQUIRY', label: 'Enquiry', color: 'bg-gray-500' },
  { value: 'SCOPING', label: 'Scoping', color: 'bg-blue-500' },
  { value: 'QUOTED', label: 'Quoted', color: 'bg-purple-500' },
  { value: 'IN_PROGRESS', label: 'In Progress', color: 'bg-yellow-500' },
  { value: 'QA', label: 'Quality Assurance', color: 'bg-orange-500' },
  { value: 'DELIVERED', label: 'Delivered', color: 'bg-green-500' },
  { value: 'SUPPORT', label: 'Support', color: 'bg-teal-500' },
]

export interface TechStackItem {
  name: string
  category: string
}

// Technology stack for trust signals
export const TECH_STACK: TechStackItem[] = [
  { name: 'Next.js', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'React Native', category: 'Mobile' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Prisma', category: 'ORM' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Figma', category: 'Design' },
]

// Pricing tiers for website development
export const WEBSITE_PRICING_TIERS: PricingTier[] = [
  {
    name: 'Basic',
    price: '₹25,000 – ₹50,000',
    description: 'Ideal for personal websites and small business landing pages',
    features: [
      'Up to 5 pages',
      'Responsive design',
      'Contact form',
      'Basic SEO setup',
      'Social media integration',
      '1 month support',
    ],
    notIncluded: ['CMS integration', 'E-commerce', 'Custom animations', 'API integrations', 'Multi-language'],
    popular: false,
  },
  {
    name: 'Standard',
    price: '₹50,000 – ₹1,50,000',
    description: 'For growing businesses needing a professional online presence',
    features: [
      'Up to 15 pages',
      'Custom design',
      'CMS integration',
      'Advanced SEO',
      'Blog setup',
      'Analytics integration',
      'Performance optimization',
      '3 months support',
    ],
    notIncluded: ['E-commerce', 'Custom portal', 'API integrations', 'Multi-language'],
    popular: true,
  },
  {
    name: 'Advanced',
    price: '₹1,50,000 – ₹3,00,000',
    description: 'Complex websites with advanced functionality and integrations',
    features: [
      'Up to 30 pages',
      'Custom design system',
      'E-commerce (basic)',
      'Third-party API integrations',
      'User authentication',
      'Admin dashboard',
      'Multi-language support',
      'Performance optimization',
      '6 months support',
    ],
    notIncluded: ['Custom portal', 'Enterprise features'],
    popular: false,
  },
  {
    name: 'Enterprise',
    price: '₹3,00,000 – ₹8,00,000',
    description: 'Enterprise-grade web applications with complex business logic',
    features: [
      'Unlimited pages',
      'Custom architecture',
      'Role-based access control',
      'Complex API ecosystem',
      'Real-time features',
      'Advanced security',
      'CI/CD pipeline',
      'Load testing',
      '12 months support',
    ],
    notIncluded: [],
    popular: false,
  },
  {
    name: 'Portal',
    price: '₹8,00,000 – ₹15,00,000+',
    description: 'Multi-tenant portals, SaaS platforms, and complex ecosystems',
    features: [
      'Multi-tenant architecture',
      'Custom workflow engine',
      'Advanced analytics dashboard',
      'Payment gateway integration',
      'Document management',
      'Notification system',
      'Third-party integrations',
      'Dedicated DevOps',
      '24/7 priority support',
    ],
    notIncluded: [],
    popular: false,
  },
]

// Pricing tiers for app development
export const APP_PRICING_TIERS: PricingTier[] = [
  {
    name: 'Basic',
    price: '₹50,000 – ₹1,50,000',
    description: 'Simple mobile apps with core functionality',
    features: [
      'Single platform (Android or iOS)',
      'Up to 5 screens',
      'Basic UI/UX',
      'Push notifications',
      'Basic API integration',
      '1 month support',
    ],
    popular: false,
  },
  {
    name: 'Standard',
    price: '₹1,50,000 – ₹4,00,000',
    description: 'Feature-rich apps for established businesses',
    features: [
      'Cross-platform (Android + iOS)',
      'Up to 15 screens',
      'Custom UI/UX design',
      'User authentication',
      'Payment integration',
      'Analytics',
      'Offline support',
      '3 months support',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '₹4,00,000 – ₹15,00,000+',
    description: 'Complex enterprise mobility solutions',
    features: [
      'Cross-platform with native modules',
      'Unlimited screens',
      'Custom architecture',
      'Role-based access',
      'Real-time sync',
      'Offline-first architecture',
      'CI/CD pipeline',
      'Load testing',
      '12 months support',
    ],
    popular: false,
  },
]

// Development process steps
export const DEVELOPMENT_PROCESS: ProcessStep[] = [
  { step: 1, title: 'Discovery', description: 'Understanding your business goals, target audience, and technical requirements through structured workshops.' },
  { step: 2, title: 'Architecture', description: 'Designing the system architecture, data models, and technology stack tailored to your specific needs.' },
  { step: 3, title: 'Design', description: 'Creating wireframes, prototypes, and visual designs that align with your brand and user expectations.' },
  { step: 4, title: 'Build', description: 'Iterative development in sprint cycles with regular demos, ensuring transparency and alignment throughout.' },
  { step: 5, title: 'QA & Testing', description: 'Comprehensive testing including functional, performance, security, and cross-browser/device testing.' },
  { step: 6, title: 'Deploy & Support', description: 'Production deployment with monitoring, documentation, and ongoing maintenance support.' },
]
