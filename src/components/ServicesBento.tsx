import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES_DATA } from '../data/servicesData';

function ServiceVisual({ slug }: { slug: string }) {
  switch (slug) {
    case 'web-development':
      return (
        <div className="h-28 w-full rounded-lg border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400/50" />
            </div>
            <span className="text-[10px] font-mono-tabular text-[#525252] dark:text-[#A1A1AA]">100% Responsive</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 h-12 rounded border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#141414] group-hover:border-[#4F46E5]/50 dark:group-hover:border-[#6366F1]/50 transition-colors p-2 flex flex-col justify-center gap-1.5">
              <div className="h-1.5 w-3/4 rounded bg-[#080808]/20 dark:bg-white/25 group-hover:w-full transition-all duration-500" />
              <div className="h-1.5 w-1/2 rounded bg-[#4F46E5]/40 dark:bg-[#6366F1]/60" />
            </div>
            <div className="h-12 rounded border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#141414] p-2 flex flex-col justify-center gap-1">
              <div className="h-2 w-full rounded bg-[#080808]/10 dark:bg-white/15" />
              <div className="h-2 w-2/3 rounded bg-[#080808]/10 dark:bg-white/15" />
            </div>
          </div>
        </div>
      );
    case 'ui-ux-design':
      return (
        <div className="h-28 w-full rounded-lg border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 flex items-center justify-between gap-3">
          <div className="space-y-2 flex-1">
            <div className="h-2 w-2/3 rounded bg-[#080808]/20 dark:bg-white/20" />
            <div className="h-7 rounded-md border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#141414] flex items-center px-2">
              <span className="h-2 w-12 rounded bg-[#4F46E5]/60 dark:bg-[#6366F1]/70 group-hover:w-20 transition-all duration-500" />
            </div>
          </div>
          <div className="h-14 w-14 rounded-lg border border-dashed border-[#4F46E5]/50 dark:border-[#6366F1]/50 flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
            <div className="h-6 w-6 rounded-sm bg-[#4F46E5]/20 dark:bg-[#6366F1]/25 border border-[#4F46E5] dark:border-[#6366F1]" />
          </div>
        </div>
      );
    case 'ecommerce':
      return (
        <div className="h-28 w-full rounded-lg border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 flex items-center gap-2.5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex-1 h-full rounded border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#141414] p-2 flex flex-col justify-between group-hover:-translate-y-0.5 transition-transform duration-300"
              style={{ transitionDelay: `${item * 45}ms` }}
            >
              <div className="h-10 rounded-sm bg-[#080808]/[0.06] dark:bg-white/[0.08]" />
              <div className="flex items-center justify-between">
                <span className="h-1.5 w-6 rounded bg-[#080808]/25 dark:bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-[#4F46E5] dark:bg-[#6366F1]" />
              </div>
            </div>
          ))}
        </div>
      );
    case 'branding':
      return (
        <div className="h-28 w-full rounded-lg border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 flex items-center justify-between">
          <div className="font-display text-2xl font-bold tracking-tighter text-[#080808] dark:text-white group-hover:tracking-normal transition-all duration-300">
            Aa<span className="text-[#4F46E5] dark:text-[#6366F1]">.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-7 w-7 rounded-full bg-[#080808] dark:bg-white border border-zinc-300 dark:border-zinc-700" />
            <span className="h-7 w-7 rounded-full bg-[#4F46E5] dark:bg-[#6366F1] -ml-2 group-hover:ml-0 transition-all duration-300" />
            <span className="h-7 w-7 rounded-full bg-zinc-300 dark:bg-zinc-700 -ml-2 group-hover:ml-0 transition-all duration-300" />
          </div>
        </div>
      );
    case 'web-applications':
      return (
        <div className="h-28 w-full rounded-lg border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 grid grid-cols-4 gap-2">
          <div className="col-span-1 rounded border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#141414] p-1.5 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-[#4F46E5]/50 dark:bg-[#6366F1]/60" />
            <div className="h-1.5 w-3/4 rounded bg-[#080808]/15 dark:bg-white/15" />
            <div className="h-1.5 w-4/5 rounded bg-[#080808]/15 dark:bg-white/15" />
          </div>
          <div className="col-span-3 rounded border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#141414] p-2 flex items-end gap-1.5">
            {[35, 62, 48, 84, 70, 92].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-[#4F46E5]/70 dark:bg-[#6366F1]/80 transition-all duration-500 group-hover:opacity-100 opacity-75"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );
    case 'website-redesign':
      return (
        <div className="h-28 w-full rounded-lg border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 flex items-center gap-3">
          <div className="flex-1 h-full rounded border border-dashed border-zinc-300 dark:border-zinc-700 p-2 opacity-50">
            <div className="h-2 w-8 rounded bg-zinc-400 mb-2" />
            <div className="h-10 w-full rounded bg-zinc-300/40 dark:bg-zinc-700/40" />
          </div>
          <span className="text-xs font-mono-tabular text-[#4F46E5] dark:text-[#6366F1] group-hover:translate-x-1 transition-transform">
            →
          </span>
          <div className="flex-1 h-full rounded border border-[#4F46E5]/40 dark:border-[#6366F1]/50 bg-[#F0F0F0] dark:bg-[#141414] p-2">
            <div className="h-2 w-10 rounded bg-[#4F46E5] dark:bg-[#6366F1] mb-2" />
            <div className="h-10 w-full rounded bg-[#080808]/10 dark:bg-white/10" />
          </div>
        </div>
      );
    case 'seo-performance':
      return (
        <div className="h-28 w-full rounded-lg border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#525252] dark:text-[#A1A1AA]">
            <span>Core Web Vitals</span>
            <span className="text-[#4F46E5] dark:text-[#6366F1] font-semibold">Fast</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 w-full rounded-full bg-[#F0F0F0] dark:bg-[#181818] overflow-hidden">
              <div className="h-full w-4/5 group-hover:w-[96%] transition-all duration-700 rounded-full bg-[#4F46E5] dark:bg-[#6366F1]" />
            </div>
            <div className="h-2 w-full rounded-full bg-[#F0F0F0] dark:bg-[#181818] overflow-hidden">
              <div className="h-full w-3/4 group-hover:w-[92%] transition-all duration-700 rounded-full bg-[#080808]/60 dark:bg-white/60" />
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="h-28 w-full rounded-lg border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3 flex items-center justify-between">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#080808] dark:text-white">Ongoing Care</div>
            <div className="text-[11px] text-[#525252] dark:text-[#A1A1AA]">Backups · Updates · Security</div>
          </div>
          <div className="h-10 w-10 rounded-full border-2 border-[#4F46E5] dark:border-[#6366F1] flex items-center justify-center group-hover:rotate-90 transition-transform duration-500">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#4F46E5] dark:bg-[#6366F1]" />
          </div>
        </div>
      );
  }
}

export function ServicesBento() {
  return (
    <section className="py-20 md:py-28 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080808] dark:text-white">
              Everything You Need.
              <br />
              All Under One Roof.
            </h2>
            <p className="text-base sm:text-lg text-[#525252] dark:text-[#A1A1AA]">
              From the first idea to the final launch, we bring design, technology and business together.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#080808] dark:text-white hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All Services</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_DATA.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className={`group flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/60 dark:bg-[#121212] p-6 transition-all duration-300 hover:border-[#4F46E5] dark:hover:border-[#6366F1] hover:-translate-y-1 ${
                service.featuredSpan ?? ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono-tabular text-xs font-medium text-[#525252] dark:text-[#A1A1AA]">
                    {service.number}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#525252] dark:text-[#A1A1AA] group-hover:text-[#4F46E5] dark:group-hover:text-[#6366F1] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <ServiceVisual slug={service.slug} />

                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#080808] dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                  {service.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-[#252525] flex items-center justify-between text-xs font-medium text-[#080808] dark:text-white">
                <span>Explore Service</span>
                <span className="text-[#4F46E5] dark:text-[#6366F1] opacity-0 group-hover:opacity-100 transition-opacity">
                  Details →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
