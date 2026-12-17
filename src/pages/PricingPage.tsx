import { FaqSection } from '../components/FaqSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PricingSection } from '../components/PricingSection';

export default function PricingPage() {
  return (
    <>
      <section className="py-16 md:py-20 border-b border-zinc-200 dark:border-[#252525] agency-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-5">
          <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
            Investment & Plans
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-[#080808] dark:text-white">
            Honest Pricing Built for Real Businesses.
          </h1>
          <p className="text-base sm:text-lg text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
            Start lean with an Essential foundation or build custom interactive workflows tailored to your growth stage.
          </p>
        </div>
      </section>

      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
