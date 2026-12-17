import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRICING_DISCLAIMER, PRICING_PLANS } from '../config/siteConfig';

export function PricingSection() {
  return (
    <section className="py-20 md:py-28 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
              Transparent Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080808] dark:text-white">
              Great Websites.
              <br />
              Fair Prices.
            </h2>
          </div>

          <Link
            to="/estimate"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-[#252525] px-5 py-2.5 text-sm font-semibold hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Interactive Cost Estimator</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-xl border p-7 sm:p-8 flex flex-col justify-between transition-colors ${
                plan.recommended
                  ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#F0F0F0] dark:bg-[#121212]'
                  : 'border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0C0C0C]'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-[#080808] dark:text-white">
                    {plan.name}
                  </h3>
                  {plan.recommended && (
                    <span className="text-xs font-semibold text-[#4F46E5] dark:text-[#6366F1]">
                      Recommended
                    </span>
                  )}
                </div>

                <div>
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[#080808] dark:text-white">
                    {plan.priceLabel}
                  </div>
                  <div className="text-xs text-[#525252] dark:text-[#A1A1AA] mt-1">{plan.priceNote}</div>
                </div>

                <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                  {plan.description}
                </p>

                <ul className="space-y-3 pt-4 border-t border-zinc-200 dark:border-[#252525]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-[#080808] dark:text-zinc-200">
                      <Check className="h-4 w-4 text-[#4F46E5] dark:text-[#6366F1] mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  to={plan.ctaHref}
                  className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                    plan.recommended
                      ? 'bg-[#4F46E5] dark:bg-[#6366F1] text-white hover:opacity-90'
                      : 'border border-zinc-300 dark:border-[#252525] text-[#080808] dark:text-white hover:border-[#080808] dark:hover:border-white'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs sm:text-sm text-[#525252] dark:text-[#A1A1AA] max-w-3xl">
          {PRICING_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
