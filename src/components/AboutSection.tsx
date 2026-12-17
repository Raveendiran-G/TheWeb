import { motion } from 'motion/react';

const MANIFESTO_LINES = [
  'Clarity over clutter.',
  'Craft over templates.',
  'Fair pricing over inflated retainers.',
  'Technology built around people.',
];

export function AboutSection() {
  return (
    <section className="py-20 md:py-28 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
              About TheWeb
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080808] dark:text-white leading-[1.08]">
              We Build Digital Experiences.
              <br />
              Not Just Web Pages.
            </h2>
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
              <p>
                TheWeb was created with a simple belief: exceptional digital design should be accessible to everyone. We combine creativity, technology and thoughtful strategy to build websites that not only look impressive but also solve real business problems.
              </p>
              <p>
                Whether you’re launching a startup, growing a local business or transforming an established organisation, we’re here to turn your vision into a powerful digital experience.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/60 dark:bg-[#121212] p-7 sm:p-9 space-y-6">
            <div className="text-xs font-mono-tabular text-[#525252] dark:text-[#A1A1AA]">
              Design Manifesto
            </div>
            <div className="space-y-5">
              {MANIFESTO_LINES.map((line, idx) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="pb-4 border-b last:border-b-0 last:pb-0 border-zinc-200 dark:border-[#252525] flex items-baseline gap-4"
                >
                  <span className="font-mono-tabular text-xs text-[#4F46E5] dark:text-[#6366F1]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-semibold text-[#080808] dark:text-white">
                    {line}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
