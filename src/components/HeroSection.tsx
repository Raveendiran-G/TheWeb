import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const ROTATING_WORDS = ['Beautiful.', 'Functional.', 'Affordable.', 'Unforgettable.'];

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [activeDeviceFocus, setActiveDeviceFocus] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  useEffect(() => {
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (stageRef.current) {
        gsap.to(stageRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden agency-grid-bg border-b border-zinc-200 dark:border-[#252525]"
    >
      {/* Subtle architectural spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[540px] w-[780px] rounded-full bg-[#4F46E5]/[0.07] dark:bg-[#6366F1]/[0.11] blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-10 pb-12 md:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Typographic Column */}
          <div className="lg:col-span-6 space-y-7">
            <p className="hero-reveal text-xs font-mono-tabular tracking-[0.22em] uppercase text-[#525252] dark:text-[#A1A1AA]">
              DESIGN. DEVELOP. DELIVER.
            </p>

            <h1 className="hero-reveal font-display font-bold tracking-[-0.04em] leading-[1.03] text-4xl sm:text-5xl lg:text-[62px] text-[#080808] dark:text-white">
              Your Business Deserves
              <br />
              a Better Website.
            </h1>

            <div className="hero-reveal h-10 sm:h-12 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#4F46E5] dark:text-[#6366F1]"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="hero-reveal text-base sm:text-lg leading-relaxed text-[#525252] dark:text-[#A1A1AA] max-w-xl">
              We design and develop exceptional digital experiences that help businesses stand out, attract customers and grow — without the premium price tag.
            </p>

            <div className="hero-reveal flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                to="/contact"
                className="rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:opacity-90 transition-opacity"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </MagneticButton>

              <Link
                to="/work"
                className="inline-flex items-center gap-2.5 rounded-full border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#121212] px-6 py-3.5 text-sm sm:text-base font-medium text-[#080808] dark:text-white hover:border-[#080808] dark:hover:border-white transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Explore Our Work</span>
              </Link>
            </div>

            {/* Interactive Device Focus Selector */}
            <div className="hero-reveal pt-4 flex items-center gap-2 text-xs text-[#525252] dark:text-[#A1A1AA]">
              <span className="mr-1">Preview layer:</span>
              {(['desktop', 'tablet', 'mobile'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setActiveDeviceFocus(mode)}
                  className={`px-3 py-1 rounded-full border text-xs capitalize transition-colors cursor-pointer ${
                    activeDeviceFocus === mode
                      ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 text-[#080808] dark:text-white font-medium'
                      : 'border-zinc-200 dark:border-[#252525] hover:border-zinc-400 dark:hover:border-zinc-600'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Right Interactive 3D Multi-Device Interface Composition */}
          <div ref={stageRef} className="lg:col-span-6 relative min-h-[420px] sm:min-h-[500px] flex items-center justify-center">
            <div
              className="relative w-full max-w-[620px] h-[420px] sm:h-[490px]"
              style={{
                perspective: '1400px',
              }}
            >
              <div
                className="relative w-full h-full transition-transform duration-300 ease-out"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                {/* Desktop Browser Interface */}
                <Link
                  to="/demos/real-estate"
                  onMouseEnter={() => setActiveDeviceFocus('desktop')}
                  className={`group block absolute left-0 top-2 w-[88%] sm:w-[82%] rounded-xl border bg-white dark:bg-[#121212] shadow-2xl overflow-hidden transition-all duration-500 ${
                    activeDeviceFocus === 'desktop'
                      ? 'z-30 border-[#4F46E5]/60 dark:border-[#6366F1]/70 scale-[1.01]'
                      : 'z-10 border-zinc-200 dark:border-[#252525] opacity-90'
                  }`}
                  style={{
                    transform: 'translateZ(20px) rotateY(-8deg) rotateX(3deg)',
                  }}
                >
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#181818]">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/50" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/50" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/50" />
                    </div>
                    <span className="text-[11px] font-mono-tabular text-[#525252] dark:text-[#A1A1AA]">
                      elevate-estates.demo
                    </span>
                    <span className="text-[10px] font-medium text-[#4F46E5] dark:text-[#6366F1] opacity-0 group-hover:opacity-100 transition-opacity">
                      Open Demo ↗
                    </span>
                  </div>
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-[#141414]">
                    <img
                      src="/src/assets/images/demo_realestate_elevate_1797511778275.jpg"
                      alt="Elevate Estates luxury architectural website preview"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-5 flex flex-col justify-end text-white">
                      <p className="text-[11px] tracking-widest uppercase text-white/75">
                        Elevate Estates · Real Estate
                      </p>
                      <p className="font-display text-lg sm:text-xl font-semibold">
                        Architectural Residences & Private Portfolios
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Tablet Interface */}
                <Link
                  to="/demos/restaurant"
                  onMouseEnter={() => setActiveDeviceFocus('tablet')}
                  className={`group block absolute right-0 top-14 sm:top-20 w-[56%] sm:w-[52%] rounded-xl border bg-[#14110F] text-[#F6F1EA] shadow-2xl overflow-hidden transition-all duration-500 ${
                    activeDeviceFocus === 'tablet'
                      ? 'z-30 border-[#C88A2E] scale-[1.03]'
                      : 'z-20 border-[#2A2420]'
                  }`}
                  style={{
                    transform: 'translateZ(55px) rotateY(-10deg) rotateX(2deg)',
                  }}
                >
                  <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 text-[10px]">
                    <span className="font-medium tracking-wide">THE SAFFRON TABLE</span>
                    <span className="text-[#C88A2E]">Menu · Reserve</span>
                  </div>
                  <div className="relative h-36 sm:h-44 overflow-hidden">
                    <img
                      src="/src/assets/images/demo_restaurant_saffron_1797511778465.jpg"
                      alt="The Saffron Table restaurant interface preview"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-[#14110F]/30 to-transparent p-3.5 flex flex-col justify-end">
                      <p className="text-[10px] text-[#C88A2E]">Hospitality & Dining</p>
                      <p className="text-sm font-semibold">Digital Menu & Table Booking</p>
                    </div>
                  </div>
                </Link>

                {/* Mobile Smartphone Interface */}
                <Link
                  to="/demos/ecommerce"
                  onMouseEnter={() => setActiveDeviceFocus('mobile')}
                  className={`group block absolute left-8 sm:left-16 bottom-0 w-[165px] sm:w-[190px] rounded-[24px] border-2 bg-[#F7F5F2] text-[#18181B] shadow-2xl overflow-hidden transition-all duration-500 ${
                    activeDeviceFocus === 'mobile'
                      ? 'z-30 border-[#4F46E5] dark:border-[#6366F1] scale-[1.04]'
                      : 'z-20 border-zinc-300 dark:border-zinc-700'
                  }`}
                  style={{
                    transform: 'translateZ(90px) rotateY(6deg) rotateX(2deg)',
                  }}
                >
                  <div className="flex items-center justify-center pt-2 pb-1.5 bg-[#F7F5F2]">
                    <span className="h-1 w-10 rounded-full bg-zinc-300" />
                  </div>
                  <div className="px-3 pb-2 flex items-center justify-between text-[10px] font-semibold">
                    <span>FORMA</span>
                    <span className="text-[#8C6D46]">Bag (2)</span>
                  </div>
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <img
                      src="/src/assets/images/demo_ecommerce_forma_1797511778028.jpg"
                      alt="Forma e-commerce mobile interface preview"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                      <p className="text-[10px] opacity-80">E-Commerce</p>
                      <p className="text-xs font-semibold">Autumn Collection</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Down Indicator */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pb-6 flex items-center justify-between text-xs text-[#525252] dark:text-[#A1A1AA]">
        <span>Scroll to explore capabilities & interactive demos</span>
        <a
          href="#marquee"
          className="inline-flex items-center gap-2 hover:text-[#080808] dark:hover:text-white transition-colors"
        >
          <span>Scroll Down</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
