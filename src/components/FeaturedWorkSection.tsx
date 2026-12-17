import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { DEMO_PROJECTS } from '../data/workAndDemosData';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedWorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.work-mockup-card').forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080808] dark:text-white">
              Don’t Just Take Our Word for It.
              <br />
              Experience Our Work.
            </h2>
            <p className="text-base sm:text-lg text-[#525252] dark:text-[#A1A1AA]">
              Every showcase below is a concept demonstration you can launch, resize, and test live in your browser.
            </p>
          </div>
          <Link
            to="/demos"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-[#252525] px-5 py-2.5 text-sm font-semibold hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open All 6 Live Demos</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DEMO_PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`work-mockup-card group rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/50 dark:bg-[#121212] overflow-hidden flex flex-col ${
                project.layoutType === 'full' ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Animated Browser Window Mockup */}
              <div className="border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#161616] px-4 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="ml-2 text-xs font-mono-tabular text-[#525252] dark:text-[#A1A1AA] truncate">
                    theweb.studio{project.route}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#525252] dark:text-[#A1A1AA] whitespace-nowrap">
                  Concept Demonstration
                </span>
              </div>

              <div className={`grid grid-cols-1 ${project.layoutType === 'full' ? 'lg:grid-cols-12' : ''} flex-1`}>
                <div
                  className={`relative overflow-hidden bg-zinc-900 ${
                    project.layoutType === 'full' ? 'lg:col-span-7 min-h-[280px] sm:min-h-[380px]' : 'h-64 sm:h-72'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.name} — ${project.industry} concept website preview`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs font-medium text-white/85">{project.industry}</span>
                    <div className="flex items-center gap-1.5">
                      {project.palette.map((hex) => (
                        <span
                          key={hex}
                          className="h-3.5 w-3.5 rounded-full border border-white/30"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                    project.layoutType === 'full' ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="text-xs text-[#525252] dark:text-[#A1A1AA] flex flex-wrap items-center gap-2">
                      <span>{project.industry}</span>
                      <span aria-hidden="true">·</span>
                      <span>Concept Project</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080808] dark:text-white">
                      {project.name}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                      {project.description}
                    </p>

                    <div className="pt-2">
                      <div className="text-xs font-semibold text-[#080808] dark:text-white mb-1.5">
                        Services Provided
                      </div>
                      <p className="text-xs text-[#525252] dark:text-[#A1A1AA]">
                        {project.servicesProvided.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-200 dark:border-[#252525]">
                    <Link
                      to={project.route}
                      className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                    >
                      <span>Launch Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/work#${project.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-[#252525] px-5 py-2.5 text-sm font-medium text-[#080808] dark:text-white hover:border-[#080808] dark:hover:border-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explore Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
