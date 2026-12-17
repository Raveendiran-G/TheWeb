import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { ThemeProvider } from './context/ThemeContext';
import HomePage from './pages/HomePage';

const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const DemosHubPage = lazy(() => import('./pages/DemosHubPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const EstimatePage = lazy(() => import('./pages/EstimatePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/LegalPages'));
const PrivacyPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.TermsPage })));

const DemoRestaurant = lazy(() => import('./pages/demos/DemoRestaurant'));
const DemoCorporate = lazy(() => import('./pages/demos/DemoCorporate'));
const DemoEcommerce = lazy(() => import('./pages/demos/DemoEcommerce'));
const DemoHealthcare = lazy(() => import('./pages/demos/DemoHealthcare'));
const DemoRealEstate = lazy(() => import('./pages/demos/DemoRealEstate'));
const DemoEducation = lazy(() => import('./pages/demos/DemoEducation'));

const ROUTE_TITLES: Record<string, string> = {
  '/': 'TheWeb — Extraordinary Websites. Accessible Prices.',
  '/services': 'Services — TheWeb Digital Agency',
  '/work': 'Our Work — TheWeb Concept Portfolio',
  '/demos': 'Live Interactive Demos — TheWeb',
  '/demos/restaurant': 'The Saffron Table — Live Restaurant Demo by TheWeb',
  '/demos/corporate': 'Nexora Solutions — Live Corporate Demo by TheWeb',
  '/demos/ecommerce': 'Forma — Live E-Commerce Demo by TheWeb',
  '/demos/healthcare': 'Carewell Clinic — Live Healthcare Demo by TheWeb',
  '/demos/real-estate': 'Elevate Estates — Live Real Estate Demo by TheWeb',
  '/demos/education': 'Horizon Academy — Live Education Demo by TheWeb',
  '/pricing': 'Pricing — TheWeb',
  '/estimate': 'Project Cost Estimator — TheWeb',
  '/about': 'About Us — TheWeb',
  '/contact': 'Start a Project — Contact TheWeb',
  '/privacy': 'Privacy Policy — TheWeb',
  '/terms': 'Terms and Conditions — TheWeb',
};

function AppRouterContent() {
  const location = useLocation();
  const isDemoRoute = location.pathname.startsWith('/demos/') && location.pathname !== '/demos';

  useEffect(() => {
    const title = ROUTE_TITLES[location.pathname] || 'TheWeb — Extraordinary Websites. Accessible Prices.';
    document.title = title;
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  const isEmbedded = new URLSearchParams(location.search).get('embedded') === '1';

  useEffect(() => {
    if (isEmbedded || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isEmbedded]);

  const routeFallback = (
    <div className="min-h-[60vh] flex items-center justify-center text-sm text-[#525252] dark:text-[#A1A1AA]">
      Loading...
    </div>
  );

  const routesTree = (
    <Suspense fallback={routeFallback}>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/demos" element={<DemosHubPage />} />
            <Route path="/demos/restaurant" element={<DemoRestaurant />} />
            <Route path="/demos/corporate" element={<DemoCorporate />} />
            <Route path="/demos/ecommerce" element={<DemoEcommerce />} />
            <Route path="/demos/healthcare" element={<DemoHealthcare />} />
            <Route path="/demos/real-estate" element={<DemoRealEstate />} />
            <Route path="/demos/education" element={<DemoEducation />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/estimate" element={<EstimatePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Suspense>
  );

  if (isDemoRoute) {
    return <main>{routesTree}</main>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#080808] dark:bg-[#080808] dark:text-white">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">{routesTree}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRouterContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
