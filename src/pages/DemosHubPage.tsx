import { ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { DEMO_PROJECTS } from '../data/workAndDemosData';

export default function DemosHubPage() {
  return (
    <>
      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525] agency-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-6">
          <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
            Interactive Sample Websites
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl text-[#080808] dark:text-white">
            Explore Real Functional Websites, Not Static Screenshots.
          </h1>
          <p className="text-base sm:text-lg text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
            Every sample website below runs on its own route with bespoke typography, distinct colour palettes, interactive filters, booking flows, and responsive Desktop, Tablet, and Mobile preview controls.
          </p>
          <div className="flex items-center gap-5 text-xs text-[#525252] dark:text-[#A1A1AA] pt-1">
            <span className="inline-flex items-center gap-1.5"><Monitor className="h-4 w-4" /> Desktop View</span>
            <span className="inline-flex items-center gap-1.5"><Tablet className="h-4 w-4" /> Tablet View</span>
            <span className="inline-flex items-center gap-1.5"><Smartphone className="h-4 w-4" /> Mobile View</span>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {DEMO_PROJECTS.map((demo, idx) => (
            <div
              key={demo.id}
              className="group rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/60 dark:bg-[#121212] overflow-hidden flex flex-col justify-between hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={demo.image}
                    alt={`${demo.name} live demo preview`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="font-mono-tabular">Demo 0{idx + 1}</span>
                    <span>{demo.industry}</span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h2 className="font-display text-2xl font-bold text-[#080808] dark:text-white">
                    {demo.name}
                  </h2>
                  <p className="text-sm text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                    {demo.tagline}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-xs text-[#525252] dark:text-[#A1A1AA]">
                    <span>{demo.typography}</span>
                    <div className="flex gap-1">
                      {demo.palette.map((hex) => (
                        <span
                          key={hex}
                          className="h-3.5 w-3.5 rounded-full border border-zinc-300 dark:border-zinc-700"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  to={demo.route}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4F46E5] dark:bg-[#6366F1] py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
