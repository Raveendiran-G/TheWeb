import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { SERVICES_DATA } from '../data/servicesData';
import NotFoundPage from './LegalPages';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  return (
    <>
      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525] agency-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-6">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#525252] dark:text-[#A1A1AA] hover:text-[#080808] dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Services</span>
          </Link>

          <div className="text-xs font-mono-tabular text-[#4F46E5] dark:text-[#6366F1]">
            Service {service.number}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl text-[#080808] dark:text-white">
            {service.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
            {service.heroStatement}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              <span>Request This Service</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/estimate"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-[#252525] px-6 py-3 text-sm font-semibold"
            >
              <span>Estimate Project Cost</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">Overview</h2>
              <p className="text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                {service.overview}
              </p>
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">How We Deliver It</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.processSteps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/50 dark:bg-[#121212] p-5 space-y-2"
                  >
                    <div className="font-mono-tabular text-xs text-[#4F46E5] dark:text-[#6366F1]">
                      Phase 0{idx + 1}
                    </div>
                    <h3 className="font-display font-semibold text-base">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/60 dark:bg-[#121212] p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold mb-3">What’s Included</h3>
                <ul className="space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="h-4 w-4 text-[#4F46E5] dark:text-[#6366F1] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-zinc-200 dark:border-[#252525]">
                <h3 className="font-display text-lg font-bold mb-3">Ideal For</h3>
                <ul className="space-y-2 text-sm text-[#525252] dark:text-[#A1A1AA]">
                  {service.idealFor.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-zinc-200 dark:border-[#252525] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-[#525252] dark:text-[#A1A1AA]">Pricing Guide</div>
                  <div className="font-semibold mt-1">{service.startingGuide}</div>
                </div>
                <div>
                  <div className="text-[#525252] dark:text-[#A1A1AA]">Typical Timeline</div>
                  <div className="font-semibold mt-1">{service.typicalTimeline}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
