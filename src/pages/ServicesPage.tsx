import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { SERVICES_DATA } from '../data/servicesData';

export default function ServicesPage() {
  return (
    <>
      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525] agency-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-6">
          <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
            Capabilities & Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-[#080808] dark:text-white">
            Everything You Need.
            <br />
            All Under One Roof.
          </h1>
          <p className="text-base sm:text-lg text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
            From strategy and visual identity to custom web engineering, e-commerce, and post-launch care—explore each discipline in detail.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/50 dark:bg-[#121212] p-7 sm:p-9 flex flex-col justify-between gap-6 hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs font-semibold text-[#4F46E5] dark:text-[#6366F1]">
                    {service.number}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#525252] dark:text-[#A1A1AA] group-hover:text-[#4F46E5] dark:group-hover:text-[#6366F1] transition-colors" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808] dark:text-white">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                  {service.overview}
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-200 dark:border-[#252525] flex flex-wrap items-center justify-between gap-3 text-xs text-[#525252] dark:text-[#A1A1AA]">
                <span>{service.startingGuide}</span>
                <span className="font-semibold text-[#080808] dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#6366F1]">
                  View Service Details →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
