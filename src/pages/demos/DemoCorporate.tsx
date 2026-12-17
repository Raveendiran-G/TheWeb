import { ArrowRight, Building2, CheckCircle2, Globe2, Menu, ShieldCheck, Users, X } from 'lucide-react';
import { useState } from 'react';
import { DEMO_IMAGES } from '../../assets/demoImages';
import { DemoShell } from '../../components/DemoShell';

const CASE_STUDIES = [
  {
    id: 'cs1',
    client: 'Meridian Logistics',
    sector: 'Supply Chain Transformation',
    outcome: 'Consolidated 14 regional scheduling sheets into one real-time operations hub.',
    details: 'Nexora Solutions architected a cloud-native dispatch portal and executive reporting layer over a 10-week engagement.',
  },
  {
    id: 'cs2',
    client: 'Crestline Financial',
    sector: 'Enterprise Cloud Governance',
    outcome: 'Reduced monthly compliance reporting cycles from 6 days to under 4 hours.',
    details: 'Automated audit trails, role-based access controls, and unified data pipelines across three regional offices.',
  },
];

const OPEN_ROLES = [
  { title: 'Senior Systems Architect', department: 'Engineering', location: 'Bengaluru / Hybrid' },
  { title: 'Enterprise Strategy Associate', department: 'Advisory', location: 'Mumbai' },
  { title: 'Product Security Lead', department: 'Security', location: 'Remote' },
];

export default function DemoCorporate() {
  const [selectedCase, setSelectedCase] = useState(CASE_STUDIES[0]);
  const [deptFilter, setDeptFilter] = useState('All');
  const [appliedRole, setAppliedRole] = useState<string | null>(null);
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryEmail, setEnquiryEmail] = useState('');
  const [enquirySent, setEnquirySent] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const visibleRoles = OPEN_ROLES.filter((r) => deptFilter === 'All' || r.department === deptFilter);

  return (
    <DemoShell brandName="Nexora Solutions" businessCategoryValue="Corporate & Consulting">
      <div
        className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <div className="bg-[#0F172A] text-slate-300 px-4 py-2 text-center text-[11px] sm:text-xs">
          Interactive Demo Website · Corporate enquiries and applications here are client-side simulations.
        </div>

        {/* Corporate Navbar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
            <a href="#overview" className="text-xl font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0">
              Nexora<span className="text-[#1D4ED8]">.</span>
            </a>
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
              <a href="#overview" className="hover:text-[#1D4ED8]">Overview</a>
              <a href="#services" className="hover:text-[#1D4ED8]">Capabilities</a>
              <a href="#cases" className="hover:text-[#1D4ED8]">Case Studies</a>
              <a href="#team" className="hover:text-[#1D4ED8]">Leadership</a>
              <a href="#careers" className="hover:text-[#1D4ED8]">Careers</a>
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#contact"
                className="rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
              >
                Partner With Us
              </a>
              <button
                type="button"
                onClick={() => setMobileNavOpen((v) => !v)}
                aria-label="Toggle corporate menu"
                className="md:hidden h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <nav className="md:hidden border-t border-slate-200 bg-slate-50 px-4 py-3 flex flex-col gap-2 text-sm font-medium text-slate-700">
              <a href="#overview" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-slate-200">Overview</a>
              <a href="#services" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-slate-200">Capabilities</a>
              <a href="#cases" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-slate-200">Case Studies</a>
              <a href="#team" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-slate-200">Leadership</a>
              <a href="#careers" onClick={() => setMobileNavOpen(false)} className="py-2">Careers</a>
            </nav>
          )}
        </header>

        {/* Hero */}
        <section id="overview" className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Enterprise Advisory & Systems Engineering
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#0F172A]">
                Structured Technology for Modern Enterprises.
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                Nexora Solutions partners with mid-market and enterprise organisations to modernise internal workflows, cloud infrastructure, and executive visibility.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#cases"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                >
                  <span>Review Case Studies</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#0F172A] whitespace-nowrap"
                >
                  <span>Schedule Briefing</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-lg">
                <img
                  src={DEMO_IMAGES.corporate}
                  alt="Nexora Solutions corporate atrium"
                  referrerPolicy="no-referrer"
                  className="w-full h-[240px] sm:h-[340px] md:h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Advisory Services */}
        <section id="services" className="py-12 sm:py-16 md:py-20 border-b border-slate-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8 sm:mb-10">Core Advisory Pillars</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Building2, title: 'Digital Transformation', desc: 'Modernising fragmented operational tools into unified web platforms.' },
                { icon: ShieldCheck, title: 'Security & Governance', desc: 'Role-based controls, audit logging, and resilient cloud architecture.' },
                { icon: Globe2, title: 'Enterprise Integrations', desc: 'Connecting ERP, CRM, and billing engines seamlessly via clean APIs.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-xl border border-slate-200 p-6 space-y-3 bg-white">
                    <Icon className="h-6 w-6 text-[#1D4ED8]" />
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Case Studies */}
        <section id="cases" className="py-12 sm:py-16 md:py-20 border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Selected Case Studies</h2>
              {CASE_STUDIES.map((cs) => (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => setSelectedCase(cs)}
                  className={`w-full text-left rounded-xl border p-5 transition-colors cursor-pointer ${
                    selectedCase.id === cs.id
                      ? 'border-[#1D4ED8] bg-white shadow-sm'
                      : 'border-slate-200 bg-white/60 hover:bg-white'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#1D4ED8]">{cs.sector}</div>
                  <div className="text-lg font-bold mt-1">{cs.client}</div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                {selectedCase.sector}
              </span>
              <h3 className="text-2xl font-bold">{selectedCase.client}</h3>
              <p className="text-base font-medium text-slate-800">{selectedCase.outcome}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedCase.details}</p>
            </div>
          </div>
        </section>

        {/* Leadership & Careers */}
        <section id="team" className="py-12 sm:py-16 md:py-20 border-b border-slate-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[#1D4ED8] text-xs font-semibold uppercase tracking-wider">
                <Users className="h-4 w-4" />
                <span>Leadership</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Experienced Delivery Practice</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'Rohan Deshmukh', role: 'Managing Director' },
                  { name: 'Ananya Menon', role: 'Head of Systems Architecture' },
                ].map((person) => (
                  <div key={person.name} className="rounded-xl border border-slate-200 p-5">
                    <div className="font-bold text-base">{person.name}</div>
                    <div className="text-xs text-slate-500 mt-1">{person.role} · Concept Profile</div>
                  </div>
                ))}
              </div>
            </div>

            <div id="careers" className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Careers</h2>
                <div className="flex flex-wrap gap-1.5">
                  {['All', 'Engineering', 'Advisory', 'Security'].map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setDeptFilter(dept)}
                      className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                        deptFilter === dept ? 'bg-[#0F172A] text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {visibleRoles.map((role) => (
                  <div
                    key={role.title}
                    className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-semibold text-sm">{role.title}</div>
                      <div className="text-xs text-slate-500">
                        {role.department} · {role.location}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAppliedRole(role.title)}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      {appliedRole === role.title ? 'Applied (Demo)' : 'Apply'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Business Enquiry Form */}
        <section id="contact" className="py-12 sm:py-16 md:py-20 bg-slate-50">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-center mb-3">Business Enquiry</h2>
            <p className="text-sm text-slate-600 text-center mb-8">
              Submit a simulated corporate enquiry to preview how Nexora routes inbound client requests.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!enquiryName.trim() || !enquiryEmail.trim()) return;
                setEnquirySent(true);
              }}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4"
            >
              <input
                type="text"
                required
                placeholder="Full Name & Organisation"
                value={enquiryName}
                onChange={(e) => setEnquiryName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Work Email Address"
                value={enquiryEmail}
                onChange={(e) => setEnquiryEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1D4ED8] py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
              >
                Send Corporate Enquiry (Demo)
              </button>
              {enquirySent && (
                <div className="flex items-center gap-2 text-xs text-[#1D4ED8] font-medium pt-1">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Simulation complete: Enquiry received for {enquiryName}.</span>
                </div>
              )}
            </form>
          </div>
        </section>

        <footer className="border-t border-slate-200 py-8 px-4 sm:px-6 mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 text-center">
          <span>Nexora Solutions · Concept Corporate Platform</span>
          <span>Live Demo crafted by TheWeb</span>
        </footer>
      </div>
    </DemoShell>
  );
}
