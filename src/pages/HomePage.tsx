import { AboutSection } from '../components/AboutSection';
import { CategoriesMarquee } from '../components/CategoriesMarquee';
import { FaqSection } from '../components/FaqSection';
import { FeaturedWorkSection } from '../components/FeaturedWorkSection';
import { FeaturesShowcase } from '../components/FeaturesShowcase';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { HeroSection } from '../components/HeroSection';
import { PricingSection } from '../components/PricingSection';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { ServicesBento } from '../components/ServicesBento';
import { WhyChooseSection } from '../components/WhyChooseSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesMarquee />
      <ServicesBento />
      <FeaturedWorkSection />
      <WhyChooseSection />
      <FeaturesShowcase />
      <ProcessTimeline />
      <PricingSection />
      <AboutSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
