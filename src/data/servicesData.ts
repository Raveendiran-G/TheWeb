export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroStatement: string;
  overview: string;
  idealFor: string[];
  deliverables: string[];
  processSteps: { title: string; detail: string }[];
  startingGuide: string;
  typicalTimeline: string;
  featuredSpan?: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    slug: 'web-development',
    title: 'Website Design & Development',
    shortTitle: 'Web Development',
    summary: 'Custom-built, responsive websites designed around your business goals.',
    heroStatement: 'Bespoke websites engineered for clarity, speed, and lasting trust.',
    overview:
      'Every business has a distinct rhythm and audience. We design and build websites from first principles—avoiding bloated templates—so your brand commands immediate credibility across phones, tablets, and wide desktop screens.',
    idealFor: [
      'Growing local businesses launching a flagship digital presence',
      'Startups needing a credible launch website before fundraising',
      'Organisations replacing slow or fragmented legacy pages',
    ],
    deliverables: [
      'Custom visual architecture & responsive layouts',
      'Clean, accessible TypeScript / React / Next.js codebase',
      'Interactive enquiry forms with validation & WhatsApp routing',
      'On-page SEO structure, Open Graph cards & sitemap',
    ],
    processSteps: [
      { title: 'Brand & Audience Alignment', detail: 'Clarify your positioning, key user journeys, and conversion priorities.' },
      { title: 'Interface & Content Architecture', detail: 'Structure copy hierarchy, editorial typography, and responsive breakpoints.' },
      { title: 'Production Engineering', detail: 'Build with modular components, smooth motion, and strict performance budgets.' },
      { title: 'Verification & Launch', detail: 'Cross-device QA, domain configuration, and production deployment.' },
    ],
    startingGuide: 'Starts at ₹4,999 (Essential) · ₹12,999 (Business)',
    typicalTimeline: '1 – 4 weeks depending on scope',
    featuredSpan: 'lg:col-span-2',
  },
  {
    number: '02',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    summary: 'Intuitive digital interfaces that make every interaction effortless.',
    heroStatement: 'Human-centred interfaces where clarity removes every ounce of friction.',
    overview:
      'Great design is felt in how naturally a visitor understands what you offer and takes the next step. We craft coherent design systems, wireframes, and interactive prototypes built around real user behaviour.',
    idealFor: [
      'Digital products preparing for engineering handoff',
      'Businesses seeing high bounce rates on key conversion flows',
      'Teams establishing a unified visual design language',
    ],
    deliverables: [
      'User flow mapping & information architecture',
      'High-fidelity desktop & mobile interface designs',
      'Reusable typography, colour & component token library',
      'Interactive clickable prototypes for stakeholder review',
    ],
    processSteps: [
      { title: 'Journey Audit', detail: 'Identify friction points and simplify decision pathways.' },
      { title: 'Wireframe Blueprints', detail: 'Test hierarchy and layout density before visual styling.' },
      { title: 'Visual Design System', detail: 'Establish typography, spacing rhythm, contrast, and motion intent.' },
      { title: 'Developer Handoff', detail: 'Document component states, edge cases, and responsive rules.' },
    ],
    startingGuide: 'Included in Business Plan or scoped independently',
    typicalTimeline: '1 – 3 weeks',
  },
  {
    number: '03',
    slug: 'ecommerce',
    title: 'E-Commerce Development',
    shortTitle: 'E-Commerce',
    summary: 'Powerful online stores with product management, checkout and payment integration.',
    heroStatement: 'High-converting digital storefronts built to showcase products and simplify checkout.',
    overview:
      'An online store should feel as considered as a physical flagship. We engineer fast, filterable catalogues, persistent wishlists, frictionless carts, and integrated payment flows designed for mobile shoppers.',
    idealFor: [
      'Fashion, lifestyle, and artisanal retail brands selling direct-to-consumer',
      'Specialty food & beverage stores taking scheduled orders',
      'Multi-category catalogues migrating away from rigid marketplace fees',
    ],
    deliverables: [
      'Filterable & searchable product catalogue',
      'Product detail pages with variant selection & gallery zoom',
      'Shopping cart, wishlist & streamlined checkout flow',
      'Payment gateway, order confirmation & inventory management setup',
    ],
    processSteps: [
      { title: 'Catalogue Structuring', detail: 'Organise categories, variants, pricing rules, and search attributes.' },
      { title: 'Storefront Experience', detail: 'Design editorial product grids and quick-add interactions.' },
      { title: 'Checkout & Payments', detail: 'Integrate payment providers, tax calculations, and order alerts.' },
      { title: 'Store Launch Testing', detail: 'Verify end-to-end checkout, mobile touch ergonomics, and speed.' },
    ],
    startingGuide: 'Custom quotation based on catalogue & integrations',
    typicalTimeline: '3 – 6 weeks',
  },
  {
    number: '04',
    slug: 'branding',
    title: 'Branding & Graphic Design',
    shortTitle: 'Branding',
    summary: 'Distinctive logos, visual identities and professional marketing materials.',
    heroStatement: 'Cohesive brand identities that make your business unmistakable at a glance.',
    overview:
      'Before a visitor reads a single paragraph, your visual identity sets expectations. We develop crisp wordmarks, colour systems, typographic pairings, and digital brand collateral built for modern screens and print.',
    idealFor: [
      'New ventures building a memorable identity from day one',
      'Established businesses modernising an outdated visual mark',
      'Organisations launching sub-brands or digital campaigns',
    ],
    deliverables: [
      'Primary wordmark, symbol & monochrome variations',
      'Curated colour palette & typography pairing guide',
      'Social media templates & launch graphic assets',
      'Compact brand usage guidelines for consistent execution',
    ],
    processSteps: [
      { title: 'Brand Positioning', detail: 'Define personality, tonal attributes, and market differentiation.' },
      { title: 'Concept Exploration', detail: 'Develop distinct typographic and geometric directions.' },
      { title: 'Identity Refinement', detail: 'Polish proportions across dark/light surfaces and small sizes.' },
      { title: 'Asset Kit Delivery', detail: 'Export scalable SVG, PNG, and digital template kits.' },
    ],
    startingGuide: 'Available as an add-on or standalone package',
    typicalTimeline: '1 – 2 weeks',
  },
  {
    number: '05',
    slug: 'web-applications',
    title: 'Web Applications',
    shortTitle: 'Web Applications',
    summary: 'Custom dashboards, booking systems, customer portals and business management platforms.',
    heroStatement: 'Tailored browser-based software that streamlines operations and delights customers.',
    overview:
      'When standard websites aren’t enough, we build custom web applications—from appointment schedulers and client portals to internal operations dashboards—designed cleanly around your exact workflow.',
    idealFor: [
      'Clinics, studios, and hospitality venues managing bookings online',
      'Service organisations offering client status dashboards',
      'Teams replacing fragile spreadsheets with dedicated internal tools',
    ],
    deliverables: [
      'Role-aware portals & authenticated user workflows',
      'Interactive booking, scheduling, or order management engines',
      'Database modelling & structured API endpoints',
      'Clean administrative interfaces with tabular clarity',
    ],
    processSteps: [
      { title: 'Workflow Specification', detail: 'Map user roles, data models, and operational edge cases.' },
      { title: 'Interactive Prototyping', detail: 'Validate dashboard ergonomics and daily task flows.' },
      { title: 'Full-Stack Engineering', detail: 'Implement secure APIs, persistent storage, and responsive UI.' },
      { title: 'Reliability & Handover', detail: 'Verify data validation, error handling, and team onboarding.' },
    ],
    startingGuide: 'Custom quotation under the Advanced plan',
    typicalTimeline: '4 – 8 weeks',
    featuredSpan: 'lg:col-span-2',
  },
  {
    number: '06',
    slug: 'website-redesign',
    title: 'Website Redesign',
    shortTitle: 'Website Redesign',
    summary: 'Transform outdated websites into modern, high-performing digital experiences.',
    heroStatement: 'Breathe fresh clarity, speed, and modern credibility into your existing site.',
    overview:
      'If your current website looks dated, feels clunky on mobile, or fails to reflect the real quality of your business, a structured redesign transforms perception without losing your hard-earned search equity.',
    idealFor: [
      'Businesses whose services outgrew an early-stage website',
      'Companies losing mobile visitors to slow, non-responsive layouts',
      'Teams shifting from generic builders to custom performance',
    ],
    deliverables: [
      'Comprehensive UX, speed & visual audit of the current site',
      'URL redirect plan to protect existing search rankings',
      'Modernised visual language & restructured page copy flow',
      'Smooth transition with minimal downtime',
    ],
    processSteps: [
      { title: 'Existing Site Audit', detail: 'Review analytics, bottlenecks, and content gaps.' },
      { title: 'Re-architecture', detail: 'Streamline navigation and sharpen core value propositions.' },
      { title: 'Visual & Code Rebuild', detail: 'Craft a faster, mobile-first replacement.' },
      { title: 'Safe Migration', detail: 'Verify links, metadata, and redirects at cutover.' },
    ],
    startingGuide: 'Scoped from ₹6,999 depending on page count',
    typicalTimeline: '2 – 4 weeks',
  },
  {
    number: '07',
    slug: 'seo-performance',
    title: 'SEO & Performance',
    shortTitle: 'SEO & Performance',
    summary: 'Optimised websites built for speed, accessibility and search visibility.',
    heroStatement: 'Clean technical foundations that help customers find you faster.',
    overview:
      'Speed and search visibility are architectural, not an afterthought. We optimise asset delivery, semantic HTML, structured metadata, and accessibility standards so your site loads smoothly and communicates clearly with search engines.',
    idealFor: [
      'Websites suffering from sluggish load times or layout shifts',
      'Local and regional businesses targeting organic search discovery',
      'Teams preparing high-value landing pages for paid campaigns',
    ],
    deliverables: [
      'Semantic heading hierarchy & structured Schema metadata',
      'Image compression, lazy loading & bundle optimisation',
      'Open Graph & social sharing card configuration',
      'XML sitemap, robots directives & accessibility checks',
    ],
    processSteps: [
      { title: 'Technical Baseline', detail: 'Measure Core Web Vitals, indexing, and semantic structure.' },
      { title: 'Asset & Code Tuning', detail: 'Eliminate render-blocking assets and layout shifts.' },
      { title: 'Metadata & Schema', detail: 'Implement clear titles, descriptions, and structured data.' },
      { title: 'Verification Pass', detail: 'Confirm clean indexing signals across key pages.' },
    ],
    startingGuide: 'Included across builds or as a targeted sprint',
    typicalTimeline: '1 – 2 weeks',
  },
  {
    number: '08',
    slug: 'maintenance',
    title: 'Maintenance & Support',
    shortTitle: 'Maintenance',
    summary: 'Keep your website secure, updated and performing at its best.',
    heroStatement: 'Dependable ongoing care so your digital presence stays sharp after launch.',
    overview:
      'A great website is a living business asset. Our flexible post-launch support keeps dependencies patched, content updated, backups verified, and new sections shipped whenever your business evolves.',
    idealFor: [
      'Businesses without an in-house web developer',
      'Organisations requiring regular seasonal updates or menu/catalogue edits',
      'Growing teams wanting priority turnaround for new pages',
    ],
    deliverables: [
      'Scheduled dependency, security & uptime checks',
      'Routine text, imagery & seasonal banner updates',
      'Automated backup verification & recovery readiness',
      'Direct support channel for quick adjustments',
    ],
    processSteps: [
      { title: 'Onboarding Audit', detail: 'Document hosting, domain DNS, and repository setup.' },
      { title: 'Monitoring Setup', detail: 'Establish regular health checks and backup routines.' },
      { title: 'Monthly Enhancements', detail: 'Execute requested content and visual refinements.' },
      { title: 'Continuous Review', detail: 'Keep performance crisp as content grows.' },
    ],
    startingGuide: 'Flexible monthly or on-demand support plans',
    typicalTimeline: 'Ongoing',
  },
];
