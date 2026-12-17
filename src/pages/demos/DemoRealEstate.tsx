import { Bath, BedDouble, MapPin, Maximize, Menu, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DemoShell } from '../../components/DemoShell';

interface Property {
  id: string;
  title: string;
  location: string;
  type: 'Villa' | 'Penthouse' | 'Estate';
  priceLabel: string;
  priceCrore: number;
  beds: number;
  baths: number;
  sqft: string;
  description: string;
  highlights: string[];
  image: string;
}

const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Glass Pavilion Residence',
    location: 'Alibaug Coastline',
    type: 'Villa',
    priceLabel: '₹14.5 Cr',
    priceCrore: 14.5,
    beds: 5,
    baths: 6,
    sqft: '6,800 sq ft',
    description: 'Cantilevered architectural concrete and low-iron glass residence overlooking calm coastal waters with an infinity lap pool.',
    highlights: ['Private waterfront deck', 'Double-height living gallery', 'Solar thermal heating'],
    image: '/src/assets/images/demo_realestate_elevate_1797511778275.jpg',
  },
  {
    id: 'prop-2',
    title: 'Skyline Terrace Penthouse',
    location: 'Worli Sea Face',
    type: 'Penthouse',
    priceLabel: '₹22.0 Cr',
    priceCrore: 22.0,
    beds: 4,
    baths: 5,
    sqft: '5,200 sq ft',
    description: 'Full-floor corner penthouse framed by wraparound limestone terraces and unobstructed western horizon views.',
    highlights: ['Private elevator vestibule', 'Acoustic study library', '360-degree terrace garden'],
    image: '/src/assets/images/demo_realestate_elevate_1797511778275.jpg',
  },
  {
    id: 'prop-3',
    title: 'Teak & Limestone Courtyard',
    location: 'Sadashivanagar',
    type: 'Estate',
    priceLabel: '₹11.8 Cr',
    priceCrore: 11.8,
    beds: 4,
    baths: 4,
    sqft: '4,950 sq ft',
    description: 'Minimalist courtyard residence centred around mature frangipani trees and hand-trowelled lime plaster walls.',
    highlights: ['Central open-sky courtyard', 'Separate guest pavilion', 'Rainwater harvesting'],
    image: '/src/assets/images/demo_realestate_elevate_1797511778275.jpg',
  },
];

export default function DemoRealEstate() {
  const [typeFilter, setTypeFilter] = useState<'All' | Property['type']>('All');
  const [minBeds, setMinBeds] = useState<number>(0);
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [enquiryName, setEnquiryName] = useState('');
  const [enquirySent, setEnquirySent] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const filtered = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchType = typeFilter === 'All' || p.type === typeFilter;
      const matchBeds = p.beds >= minBeds;
      return matchType && matchBeds;
    });
  }, [typeFilter, minBeds]);

  return (
    <DemoShell brandName="Elevate Estates" businessCategoryValue="Real Estate & Architecture">
      <div
        className="min-h-screen bg-[#F4F2EE] text-[#111111] overflow-x-hidden"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        <div className="bg-[#111111] text-[#F4F2EE] px-4 py-2 text-center text-[11px] sm:text-xs">
          Interactive Demo Website · Property listings & private viewing requests are concept simulations.
        </div>

        {/* Luxury Editorial Header */}
        <header className="sticky top-0 z-30 bg-[#F4F2EE]/95 backdrop-blur-md border-b border-[#DFDBD2]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
            <a
              href="#top"
              className="text-lg sm:text-2xl tracking-wide uppercase whitespace-nowrap shrink-0"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 }}
            >
              Elevate Estates
            </a>
            <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.18em] text-zinc-700">
              <a href="#listings" className="hover:text-[#B4976B]">Residences</a>
              <a href="#philosophy" className="hover:text-[#B4976B]">Architecture</a>
              <a href="#viewing" className="hover:text-[#B4976B]">Private Viewing</a>
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#viewing"
                className="border border-[#111111] px-4 py-1.5 text-xs uppercase tracking-widest font-semibold hover:bg-[#111111] hover:text-white transition-colors whitespace-nowrap"
              >
                Inquire
              </a>
              <button
                type="button"
                onClick={() => setMobileNavOpen((v) => !v)}
                aria-label="Toggle real estate menu"
                className="md:hidden h-9 w-9 border border-[#CFC9BE] flex items-center justify-center text-[#111111]"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <nav className="md:hidden border-t border-[#DFDBD2] bg-white px-4 py-3 flex flex-col gap-2 text-xs uppercase tracking-[0.16em] text-zinc-800">
              <a href="#listings" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-zinc-200">Residences</a>
              <a href="#philosophy" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-zinc-200">Architecture</a>
              <a href="#viewing" onClick={() => setMobileNavOpen(false)} className="py-2">Private Viewing</a>
            </nav>
          )}
        </header>

        {/* Hero */}
        <section id="top" className="relative border-b border-[#DFDBD2]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#8E734B] font-semibold">
                Architectural Brokerage
              </p>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.04]"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Homes Shaped by Light and Horizon.
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Curating architect-designed villas, coastal retreats, and urban penthouses for discerning collectors.
              </p>
              <a
                href="#listings"
                className="inline-block bg-[#111111] px-6 py-3.5 text-xs uppercase tracking-widest font-semibold text-white hover:bg-[#8E734B] transition-colors whitespace-nowrap"
              >
                View Curated Portfolio
              </a>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#DFDBD2]">
                <img
                  src="/src/assets/images/demo_realestate_elevate_1797511778275.jpg"
                  alt="Glass Pavilion architectural residence at twilight"
                  referrerPolicy="no-referrer"
                  className="w-full h-[250px] sm:h-[360px] md:h-[440px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Filters & Listings */}
        <section id="listings" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 border-b border-[#DFDBD2]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
                Available Residences
              </h2>
              <p className="text-xs text-zinc-600 mt-1">Filter by architectural typology or bedroom count.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Villa', 'Penthouse', 'Estate'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTypeFilter(t)}
                    className={`px-3 py-1.5 text-xs uppercase tracking-wider border cursor-pointer ${
                      typeFilter === t
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'border-[#CFC9BE] bg-white text-zinc-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(Number(e.target.value))}
                className="border border-[#CFC9BE] bg-white px-3 py-1.5 text-xs"
              >
                <option value={0}>Any Bedrooms</option>
                <option value={4}>4+ Bedrooms</option>
                <option value={5}>5+ Bedrooms</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {filtered.map((prop) => (
              <article key={prop.id} className="bg-white border border-[#DFDBD2] flex flex-col justify-between group">
                <div>
                  <div className="relative overflow-hidden">
                    <img
                      src={prop.image}
                      alt={prop.title}
                      referrerPolicy="no-referrer"
                      className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                      onClick={() => setActiveProperty(prop)}
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#8E734B] font-semibold uppercase tracking-wider">
                      <span>{prop.type}</span>
                      <span className="font-mono-tabular text-[#111111]">{prop.priceLabel}</span>
                    </div>
                    <h3
                      className="text-2xl cursor-pointer hover:underline"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                      onClick={() => setActiveProperty(prop)}
                    >
                      {prop.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-600">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{prop.location}</span>
                    </div>
                    <div className="flex items-center gap-4 pt-2 text-xs text-zinc-600 font-mono-tabular">
                      <span className="inline-flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" /> {prop.beds}</span>
                      <span className="inline-flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {prop.baths}</span>
                      <span className="inline-flex items-center gap-1"><Maximize className="h-3.5 w-3.5" /> {prop.sqft}</span>
                    </div>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <button
                    type="button"
                    onClick={() => setActiveProperty(prop)}
                    className="w-full border border-[#111111] py-2.5 text-xs uppercase tracking-widest font-semibold hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                  >
                    Inspect Residence
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Property Modal */}
        {activeProperty && (
          <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
            <div className="bg-[#F4F2EE] max-w-2xl w-full border border-[#DFDBD2] p-5 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-[#8E734B] font-semibold">
                  {activeProperty.type} · {activeProperty.location}
                </span>
                <button type="button" onClick={() => setActiveProperty(null)} className="cursor-pointer">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <img
                src={activeProperty.image}
                alt={activeProperty.title}
                referrerPolicy="no-referrer"
                className="w-full h-52 sm:h-64 object-cover"
              />
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl sm:text-3xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
                  {activeProperty.title}
                </h3>
                <span className="font-mono-tabular text-lg sm:text-xl font-bold shrink-0">{activeProperty.priceLabel}</span>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed">{activeProperty.description}</p>
              <ul className="space-y-1.5 text-xs text-zinc-700">
                {activeProperty.highlights.map((h) => (
                  <li key={h}>· {h}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Private Viewing Enquiry */}
        <section id="viewing" className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
          <div id="philosophy" className="text-center space-y-3 mb-8">
            <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
              Request a Private Viewing
            </h2>
            <p className="text-sm text-zinc-600">
              Schedule a simulated private architectural tour with our advisory team.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!enquiryName.trim()) return;
              setEnquirySent(`Private viewing simulation registered for ${enquiryName.trim()}.`);
            }}
            className="bg-white border border-[#DFDBD2] p-5 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={enquiryName}
                onChange={(e) => setEnquiryName(e.target.value)}
                className="border border-[#CFC9BE] px-4 py-2.5 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="border border-[#CFC9BE] px-4 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#111111] py-3 text-xs uppercase tracking-widest font-semibold text-white hover:bg-[#8E734B] transition-colors cursor-pointer"
            >
              Request Viewing (Demo)
            </button>
            {enquirySent && <p className="text-xs text-[#8E734B] font-medium">{enquirySent}</p>}
          </form>
        </section>

        <footer className="border-t border-[#DFDBD2] py-8 px-4 sm:px-6 mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-600 text-center">
          <span>Elevate Estates · Concept Real Estate Portfolio</span>
          <span>Live Demo built by TheWeb</span>
        </footer>
      </div>
    </DemoShell>
  );
}
