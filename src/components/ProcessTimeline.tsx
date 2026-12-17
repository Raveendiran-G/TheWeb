import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'We understand your business, audience and requirements.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'We create a distinctive visual experience tailored to your brand.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'We transform the design into a responsive and functional website.',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'We test functionality, performance and user experience.',
  },
  {
    number: '05',
    title: 'Launch',
    description: 'We bring your website online and help you get started.',
  },
  {
    number: '06',
    title: 'Support',
    description: 'We provide ongoing assistance based on your selected support plan.',
  },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 75%',
              scrub: true,
            },
          },
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-20 md:py-28 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl space-y-4 mb-16">
          <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
            Our Process
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080808] dark:text-white">
            From Idea to Internet.
          </h2>
        </div>

        <div className="relative pl-8 sm:pl-12">
          {/* Background vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-zinc-200 dark:bg-[#252525]"
          />
          {/* Scroll-driven active progress line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] -ml-[0.5px] origin-top bg-[#4F46E5] dark:bg-[#6366F1]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/50 dark:bg-[#121212] p-6 sm:p-7 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs font-semibold text-[#4F46E5] dark:text-[#6366F1]">
                    Step {step.number}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#080808] dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
