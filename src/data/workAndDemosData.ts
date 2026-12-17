import { DEMO_IMAGES } from '../assets/demoImages';

export interface DemoProject {
  id: string;
  slug: string;
  name: string;
  brandName: string;
  industry: string;
  businessCategoryValue: string;
  route: string;
  image: string;
  tagline: string;
  description: string;
  servicesProvided: string[];
  palette: string[];
  typography: string;
  highlights: string[];
  layoutType: 'full' | 'half';
}

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'restaurant',
    slug: 'restaurant',
    name: 'The Saffron Table',
    brandName: 'The Saffron Table',
    industry: 'Restaurant & Fine Dining',
    businessCategoryValue: 'Restaurant & Hospitality',
    route: '/demos/restaurant',
    image: DEMO_IMAGES.restaurant,
    tagline: 'Contemporary dining, interactive menu, table booking & ordering demo.',
    description:
      'An atmospheric editorial website built for a contemporary dining room—combining filterable seasonal menus, an interactive table ordering demonstration, chef’s gallery, and a streamlined reservation flow.',
    servicesProvided: ['UI/UX Design', 'Website Development', 'Online Ordering Demo', 'Reservation Flow'],
    palette: ['#14110F', '#F6F1EA', '#C88A2E'],
    typography: 'Cormorant Garamond · Plus Jakarta Sans',
    highlights: ['Category Menu Filters', 'Simulated Table Ordering Tray', 'Table Reservation Widget'],
    layoutType: 'full',
  },
  {
    id: 'ecommerce',
    slug: 'ecommerce',
    name: 'Forma',
    brandName: 'Forma',
    industry: 'Lifestyle & Fashion E-Commerce',
    businessCategoryValue: 'Retail & E-Commerce',
    route: '/demos/ecommerce',
    image: DEMO_IMAGES.ecommerce,
    tagline: 'Minimalist direct-to-consumer store with cart, wishlist & checkout demo.',
    description:
      'A tactile, gallery-paced online store showcasing curated apparel and leather objects with instant search, category filters, wishlist saving, product detail drawers, and a simulated checkout experience.',
    servicesProvided: ['E-Commerce Development', 'UI/UX Design', 'Cart & Checkout Flow', 'Product Motion'],
    palette: ['#F7F5F2', '#18181B', '#8C6D46'],
    typography: 'Playfair Display · Manrope',
    highlights: ['Live Search & Filters', 'Sliding Cart & Wishlist', 'Demonstration Checkout'],
    layoutType: 'half',
  },
  {
    id: 'realestate',
    slug: 'real-estate',
    name: 'Elevate Estates',
    brandName: 'Elevate Estates',
    industry: 'Luxury Real Estate',
    businessCategoryValue: 'Real Estate & Architecture',
    route: '/demos/real-estate',
    image: DEMO_IMAGES.realEstate,
    tagline: 'Architectural property showcase with filters, detail modals & viewing requests.',
    description:
      'An architectural publication-inspired real estate platform featuring multi-parameter property filtering, detailed residence specs, interactive preview galleries, and private viewing request forms.',
    servicesProvided: ['Website Development', 'Branding', 'Interactive Filtering', 'Lead Capture'],
    palette: ['#F4F2EE', '#111111', '#B4976B'],
    typography: 'Cormorant Garamond · Manrope',
    highlights: ['Multi-Criteria Property Filters', 'Interactive Residence Modals', 'Private Viewing Scheduler'],
    layoutType: 'half',
  },
  {
    id: 'corporate',
    slug: 'corporate',
    name: 'Nexora Solutions',
    brandName: 'Nexora Solutions',
    industry: 'Corporate & Advisory',
    businessCategoryValue: 'Corporate & Consulting',
    route: '/demos/corporate',
    image: DEMO_IMAGES.corporate,
    tagline: 'Clean B2B corporate platform with case studies, leadership & careers.',
    description:
      'A crisp, authoritative digital presence for an advisory and technology firm—featuring practice areas, expandable case study briefs, leadership profiles, filterable open roles, and structured client enquiry routing.',
    servicesProvided: ['Website Redesign', 'UI/UX Design', 'SEO & Performance', 'Business Enquiry'],
    palette: ['#FFFFFF', '#0F172A', '#1D4ED8'],
    typography: 'DM Sans · Plus Jakarta Sans',
    highlights: ['Expandable Case Studies', 'Filterable Careers Board', 'Executive Enquiry Form'],
    layoutType: 'full',
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    name: 'Carewell',
    brandName: 'Carewell',
    industry: 'Healthcare & Private Clinic',
    businessCategoryValue: 'Healthcare & Clinic',
    route: '/demos/healthcare',
    image: DEMO_IMAGES.healthcare,
    tagline: 'Warm, trustworthy clinic experience with doctor profiles & booking.',
    description:
      'Designed to put patients at ease from the first click—combining medical department guides, filterable specialist profiles, an interactive appointment slot scheduler, and accessible patient FAQs.',
    servicesProvided: ['Web Application', 'UI/UX Design', 'Appointment Booking', 'Accessibility'],
    palette: ['#F8FBFB', '#134E4A', '#0D9488'],
    typography: 'Outfit · Plus Jakarta Sans',
    highlights: ['Department & Doctor Directory', 'Interactive Slot Booking', 'Patient FAQ Accordion'],
    layoutType: 'half',
  },
  {
    id: 'education',
    slug: 'education',
    name: 'Horizon Academy',
    brandName: 'Horizon Academy',
    industry: 'Educational Institution',
    businessCategoryValue: 'Education & Academy',
    route: '/demos/education',
    image: DEMO_IMAGES.education,
    tagline: 'Modern academic hub with course catalogue, faculty & event RSVPs.',
    description:
      'An energetic, well-structured campus platform built for prospective students and families—offering filterable courses, admission timelines, faculty highlights, interactive event RSVPs, and admissions enquiry forms.',
    servicesProvided: ['Website Development', 'Course Catalogue', 'UI/UX Design', 'Admissions Funnel'],
    palette: ['#FAFAF9', '#18181B', '#2563EB'],
    typography: 'Bricolage Grotesque · DM Sans',
    highlights: ['Filterable Course Catalogue', 'Campus Events & RSVP Demo', 'Student Admissions Form'],
    layoutType: 'half',
  },
];
