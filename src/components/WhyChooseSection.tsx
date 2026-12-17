import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const HIGHLIGHTS = [
  {
    title: 'Affordable pricing',
    detail: 'Structured packages starting at ₹4,999 so small businesses never settle for weak templates.',
  },
  {
    title: 'Custom-built designs',
    detail: 'Every layout, typographic hierarchy, and colour system is crafted specifically for your brand.',
  },
  {
    title: 'Mobile-first development',
    detail: 'Designed first for thumbs and small viewports, then expanded gracefully to wide desktops.',
  },
  {
    title: 'Fast-loading websites',
    detail: 'Optimised assets, clean code splitting, and zero bloated plugins slowing down visitors.',
  },
  {
    title: 'Advanced functionality',
    detail: 'Bookings, digital menus, online stores, dashboards, and payment flows built cleanly.',
  },
  {
    title: 'Transparent communication',
    detail: 'Clear scope, clear timelines, and direct collaboration without agency runaround.',
  },
  {
    title: 'Scalable architecture',
    detail: 'Start with a focused 5-page site and expand into full web applications whenever ready.',
  },
  {
    title: 'Ongoing support',
    detail: 'Reliable post-launch maintenance, updates, and guidance as your business grows.',
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-20 md:py-28 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
              Why Choose TheWeb
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080808] dark:text-white leading-[1.08]">
              Premium Doesn’t Have to Mean Expensive.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
              We believe every business deserves an exceptional digital presence, regardless of its size or budget.
            </p>

            {/* Minimal Architectural Comparison Visual */}
            <div className="rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/70 dark:bg-[#121212] p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-medium text-[#525252] dark:text-[#A1A1AA]">
                <span>How TheWeb compares</span>
                <span className="font-mono-tabular">Value Architecture</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-[#080808] dark:text-white">Custom Design & Code Quality</span>
                    <span className="text-[#4F46E5] dark:text-[#6366F1]">Agency Grade</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-[#252525]">
                    <div className="h-full w-[94%] rounded-full bg-[#4F46E5] dark:bg-[#6366F1]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-[#080808] dark:text-white">Entry Cost Barrier</span>
                    <span className="text-[#525252] dark:text-[#A1A1AA]">Accessible (from ₹4,999)</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-[#252525]">
                    <div className="h-full w-[28%] rounded-full bg-[#080808] dark:bg-white" />
                  </div>
                </div>
              </div>
              <Link
                to="/estimate"
                className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#4F46E5] dark:text-[#6366F1] hover:underline"
              >
                <span>Estimate your project cost</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Split Editorial List */}
          <div className="lg:col-span-7 divide-y divide-zinc-200 dark:divide-[#252525] border-y border-zinc-200 dark:border-[#252525]">
            {HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.title}
                className="group py-6 sm:py-7 flex items-start gap-5 transition-colors hover:bg-[#F0F0F0]/50 dark:hover:bg-[#121212]/70 px-3 -mx-3 rounded-lg"
              >
                <span className="font-mono-tabular text-xs text-[#525252] dark:text-[#A1A1AA] pt-1.5 shrink-0">
                  0{idx + 1}
                </span>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#080808] dark:text-white">
                      {item.title}
                    </h3>
                    <Check className="h-4 w-4 text-[#4F46E5] dark:text-[#6366F1] shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
