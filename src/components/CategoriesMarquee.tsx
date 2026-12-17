const CATEGORIES = [
  'RESTAURANTS',
  'STARTUPS',
  'CORPORATE',
  'HEALTHCARE',
  'EDUCATION',
  'E-COMMERCE',
  'REAL ESTATE',
  'PERSONAL BRANDS',
];

export function CategoriesMarquee() {
  return (
    <section
      id="marquee"
      className="py-12 md:py-16 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 mb-8">
        <p className="font-display text-sm sm:text-base font-medium text-[#525252] dark:text-[#A1A1AA]">
          Built for Every Kind of Business.
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 sm:gap-12">
          {[...CATEGORIES, ...CATEGORIES].map((cat, idx) => (
            <div key={`${cat}-${idx}`} className="flex items-center gap-8 sm:gap-12 shrink-0">
              <span className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080808] dark:text-white">
                {cat}
              </span>
              <span
                aria-hidden="true"
                className="text-xl sm:text-3xl text-[#4F46E5] dark:text-[#6366F1] select-none"
              >
                ✳
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
