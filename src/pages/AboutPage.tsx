import { AboutSection } from '../components/AboutSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { WhyChooseSection } from '../components/WhyChooseSection';

export default function AboutPage() {
  return (
    <>
      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525] agency-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-6">
          <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
            Our Studio Philosophy
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl text-[#080808] dark:text-white">
            Thoughtful Digital Craft, Priced for Real Businesses.
          </h1>
          <p className="text-base sm:text-lg text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
            Every project at TheWeb starts with listening carefully to what your business actually needs—then designing and engineering it cleanly.
          </p>
        </div>
      </section>

      <AboutSection />
      <WhyChooseSection />
      <ProcessTimeline />
      <FinalCtaSection />
    </>
  );
}
