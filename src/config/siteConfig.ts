export interface PricingPlan {
  id: 'essential' | 'business' | 'advanced';
  name: string;
  priceLabel: string;
  priceNote: string;
  description: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const SITE_CONFIG = {
  brandName: 'TheWeb',
  tagline: 'Extraordinary Websites. Accessible Prices.',
  heroLabel: 'Design. Develop. Deliver.',
  contact: {
    email: 'hello@theweb.studio',
    phoneDisplay: '+91 98765 43210',
    whatsappNumber: '919876543210',
    whatsappMessage: 'Hello TheWeb! I would like to discuss a new website project.',
    consultationLink: '/contact?intent=consultation',
    location: 'Remote-First Digital Studio',
  },
  social: {
    instagram: 'https://instagram.com/thewebstudio',
    linkedin: 'https://linkedin.com/company/thewebstudio',
    email: 'mailto:hello@theweb.studio',
    whatsapp: 'https://wa.me/919876543210?text=Hello%20TheWeb!%20I%20would%20like%20to%20discuss%20a%20project.',
  },
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'essential',
    name: 'Essential',
    priceLabel: '₹4,999',
    priceNote: 'Indicative starting price',
    description:
      'A sharp, high-trust digital foundation designed for local businesses, independent practitioners, and early-stage ventures.',
    features: [
      'Up to 5 pages',
      'Responsive design across desktop & mobile',
      'Validated contact form',
      'WhatsApp integration',
      'Basic SEO setup',
      'Social media integration',
    ],
    ctaLabel: 'Get Started',
    ctaHref: '/contact?plan=Essential',
  },
  {
    id: 'business',
    name: 'Business',
    priceLabel: '₹12,999',
    priceNote: 'Indicative starting price',
    description:
      'Our flagship package for growing brands seeking custom UI/UX direction, rich motion choreography, and self-managed content.',
    recommended: true,
    features: [
      'Up to 10 pages',
      'Custom UI/UX design',
      'Advanced animations',
      'Business-specific functionality',
      'CMS integration',
      'Performance optimisation',
      'Analytics integration',
    ],
    ctaLabel: 'Build My Website',
    ctaHref: '/contact?plan=Business',
  },
  {
    id: 'advanced',
    name: 'Advanced',
    priceLabel: 'Custom quotation',
    priceNote: 'Scoped to technical requirements',
    description:
      'Bespoke digital systems engineered for commerce, multi-user portals, bookings, and external service integrations.',
    features: [
      'Custom web applications',
      'E-commerce functionality',
      'Booking systems',
      'Customer dashboards',
      'Database integration',
      'Third-party API integrations',
      'Advanced business functionality',
    ],
    ctaLabel: 'Discuss Your Project',
    ctaHref: '/contact?plan=Advanced',
  },
];

export const PRICING_DISCLAIMER =
  'Final pricing depends on project requirements, hosting, third-party integrations, content volume, and functional complexity. All starting prices above are indicative.';

export const ESTIMATOR_CONFIG = {
  businessTypes: [
    { id: 'restaurant', label: 'Restaurant & Hospitality', multiplier: 1.0 },
    { id: 'startup', label: 'Startup / SaaS', multiplier: 1.15 },
    { id: 'corporate', label: 'Corporate & Consulting', multiplier: 1.1 },
    { id: 'ecommerce', label: 'Retail & E-Commerce', multiplier: 1.25 },
    { id: 'healthcare', label: 'Healthcare & Clinic', multiplier: 1.15 },
    { id: 'realestate', label: 'Real Estate & Architecture', multiplier: 1.2 },
    { id: 'education', label: 'Education & Academy', multiplier: 1.1 },
    { id: 'personal', label: 'Personal Brand / Creator', multiplier: 0.95 },
  ],
  websiteTypes: [
    { id: 'informational', label: 'Business Showcase Website', basePrice: 4999, description: 'Editorial brand presence with services and lead capture.' },
    { id: 'redesign', label: 'Website Redesign & Upgrade', basePrice: 6999, description: 'Modern visual overhaul, speed optimisation, and clean architecture.' },
    { id: 'ecommerce', label: 'Online Store / E-Commerce', basePrice: 14999, description: 'Product catalogue, cart, checkout, and payment integration.' },
    { id: 'booking', label: 'Booking & Appointment Platform', basePrice: 12999, description: 'Interactive slot selection, reservations, and automated confirmations.' },
    { id: 'webapp', label: 'Custom Web Application / Portal', basePrice: 24999, description: 'Dashboards, user accounts, database workflows, and custom logic.' },
  ],
  pageTiers: [
    { id: '1-5', label: '1 – 5 Pages', addCost: 0 },
    { id: '6-10', label: '6 – 10 Pages', addCost: 4500 },
    { id: '11-20', label: '11 – 20 Pages', addCost: 9500 },
    { id: '20+', label: '20+ Pages / Dynamic Routes', addCost: 16000 },
  ],
  features: [
    { id: 'cms', label: 'Content Management System (CMS)', cost: 3500 },
    { id: 'payments', label: 'Online Payment Gateway', cost: 4000 },
    { id: 'whatsapp', label: 'WhatsApp & Instant Enquiry Routing', cost: 1200 },
    { id: 'booking', label: 'Interactive Booking / Table Calendar', cost: 4500 },
    { id: 'analytics', label: 'Analytics & Conversion Tracking', cost: 1500 },
    { id: 'multilingual', label: 'Multilingual Support', cost: 4500 },
    { id: 'ai-chat', label: 'AI Assistant / Smart FAQ Integration', cost: 6000 },
    { id: 'seo', label: 'Technical SEO & Schema Setup', cost: 2500 },
  ],
  complexityLevels: [
    { id: 'clean', label: 'Clean & Minimal', multiplier: 1.0, note: 'Crisp typography, subtle hover feedback, fast load.' },
    { id: 'editorial', label: 'Editorial Motion', multiplier: 1.2, note: 'Scroll-triggered reveals, smooth transitions, custom layouts.' },
    { id: 'flagship', label: 'Flagship Interactive', multiplier: 1.45, note: 'Bespoke 3D/parallax choreography and custom interactive components.' },
  ],
  timelines: [
    { id: 'relaxed', label: 'Standard (3 – 5 Weeks)', multiplier: 1.0 },
    { id: 'priority', label: 'Priority (2 – 3 Weeks)', multiplier: 1.2 },
    { id: 'express', label: 'Express Launch (7 – 12 Days)', multiplier: 1.4 },
  ],
};
