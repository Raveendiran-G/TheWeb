import { ArrowLeft, ArrowUpRight, Monitor, Smartphone, Tablet } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

type PreviewDevice = 'desktop' | 'tablet' | 'mobile';

interface DemoShellProps {
  brandName: string;
  businessCategoryValue: string;
  children: React.ReactNode;
}

export function DemoShell({ brandName, businessCategoryValue, children }: DemoShellProps) {
  const [device, setDevice] = useState<PreviewDevice>('desktop');
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isEmbedded = searchParams.get('embedded') === '1';

  // When rendered inside the Tablet/Mobile preview iframe, render the demo cleanly without nested toolbars
  if (isEmbedded) {
    return <div className="min-h-screen w-full overflow-x-hidden">{children}</div>;
  }

  const contactUrl = `/contact?category=${encodeURIComponent(businessCategoryValue)}&demo=${encodeURIComponent(brandName)}`;
  const iframeSrc = `${location.pathname}?embedded=1`;

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      {device === 'desktop' ? (
        <div className="flex-1 w-full overflow-x-hidden">
          {children}
          <div className="h-24" aria-hidden="true" />
        </div>
      ) : (
        <div className="flex-1 w-full flex flex-col items-center justify-center px-4 pt-5 pb-24">
          <div className="mb-3 flex items-center gap-2 text-xs text-zinc-400 font-mono-tabular">
            <span>{brandName}</span>
            <span aria-hidden="true">·</span>
            <span>{device === 'tablet' ? 'Tablet Viewport (768px)' : 'Mobile Viewport (390px)'}</span>
          </div>
          <div
            className={`transition-all duration-300 ease-out overflow-hidden bg-white shadow-2xl ${
              device === 'tablet'
                ? 'w-[768px] max-w-full h-[calc(100vh-10rem)] min-h-[520px] rounded-2xl border border-zinc-700'
                : 'w-[390px] max-w-full h-[calc(100vh-10rem)] min-h-[540px] rounded-[34px] border-[6px] border-zinc-800'
            }`}
          >
            <iframe
              key={device}
              src={iframeSrc}
              title={`${brandName} ${device} responsive preview`}
              className="h-full w-full border-0 bg-white"
            />
          </div>
        </div>
      )}

      {/* Floating Demo Toolbar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-3xl">
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 rounded-full border border-zinc-700/80 bg-zinc-900/95 backdrop-blur-md px-3 sm:px-4 py-2 shadow-2xl text-xs">
          <Link
            to="/demos"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-zinc-200 hover:text-white hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to TheWeb</span>
          </Link>

          <div className="hidden md:flex items-center gap-1 rounded-full bg-zinc-950 p-1 border border-zinc-800">
            <button
              type="button"
              onClick={() => setDevice('desktop')}
              aria-label="Desktop preview"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors cursor-pointer ${
                device === 'desktop' ? 'bg-white text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setDevice('tablet')}
              aria-label="Tablet preview"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors cursor-pointer ${
                device === 'tablet' ? 'bg-white text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Tablet className="h-3.5 w-3.5" />
              <span>Tablet</span>
            </button>
            <button
              type="button"
              onClick={() => setDevice('mobile')}
              aria-label="Mobile preview"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors cursor-pointer ${
                device === 'mobile' ? 'bg-white text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Mobile</span>
            </button>
          </div>

          <Link
            to={contactUrl}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#6366F1] px-4 py-1.5 font-semibold text-white hover:bg-[#4F46E5] transition-colors whitespace-nowrap shrink-0"
          >
            <span>I Want a Website Like This</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
