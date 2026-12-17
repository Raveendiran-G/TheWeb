import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { DEMO_PROJECTS } from '../data/workAndDemosData';

export default function WorkPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const industries = ['All', ...DEMO_PROJECTS.map((p) => p.industry)];

  const filtered = DEMO_PROJECTS.filter(
    (p) => selectedIndustry === 'All' || p.industry === selectedIndustry,
  );

  return (
    <>
      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525] agency-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-6">
          <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
            Concept Portfolio & Demonstrations
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-[#080808] dark:text-white">
            Don’t Just Take Our Word for It. Experience Our Work.
          </h1>
          <p className="text-base sm:text-lg text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
            Each showcase below is a fictional concept project engineered by TheWeb as an interactive demonstration of design range and technical craft.
          </p>

          <div className="flex flex-wrap gap-2 pt-3">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                  selectedIndustry === ind
                    ? 'bg-[#4F46E5] dark:bg-[#6366F1] text-white'
                    : 'border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#121212] text-[#525252] dark:text-[#A1A1AA]'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-zinc-200 dark:border-[#252525]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-12">
          {filtered.map((project, idx) => (
            <article
              id={project.id}
              key={project.id}
              className="rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/50 dark:bg-[#121212] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className={`lg:col-span-7 relative min-h-[300px] ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="text-xs text-[#525252] dark:text-[#A1A1AA]">
                    {project.industry} · Concept Demonstration
                  </div>
                  <h2 className="font-display text-3xl font-bold text-[#080808] dark:text-white">
                    {project.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                    {project.description}
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-semibold">Interactive Highlights</div>
                    <ul className="text-xs text-[#525252] dark:text-[#A1A1AA] space-y-1">
                      {project.highlights.map((h) => (
                        <li key={h}>· {h}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-xs text-[#525252] dark:text-[#A1A1AA]">
                    <span className="font-semibold text-[#080808] dark:text-white">Typography: </span>
                    {project.typography}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-zinc-200 dark:border-[#252525]">
                  <Link
                    to={project.route}
                    className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <span>Launch Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/contact?category=${encodeURIComponent(project.businessCategoryValue)}&demo=${encodeURIComponent(project.brandName)}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-[#252525] px-5 py-2.5 text-sm font-medium"
                  >
                    <span>Request Similar Build</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
