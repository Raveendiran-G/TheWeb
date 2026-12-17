import { Calendar, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { SERVICES_DATA } from '../data/servicesData';

const BUSINESS_CATEGORIES = [
  'Restaurant & Hospitality',
  'Startup / SaaS',
  'Corporate & Consulting',
  'Retail & E-Commerce',
  'Healthcare & Clinic',
  'Real Estate & Architecture',
  'Education & Academy',
  'Personal Brand / Creator',
  'Non-Profit / Organisation',
];

const BUDGET_RANGES = [
  '₹4,999 – ₹10,000 (Essential)',
  '₹12,999 – ₹25,000 (Business)',
  '₹25,000 – ₹60,000 (Custom / E-Commerce)',
  '₹60,000+ (Full Web Application)',
  'Not sure yet — help me scope',
];

const TIMELINES = ['1 – 2 Weeks', '2 – 4 Weeks', '1 – 2 Months', 'Flexible'];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [existingWebsite, setExistingWebsite] = useState('');
  const [businessCategory, setBusinessCategory] = useState(BUSINESS_CATEGORIES[0]);
  const [selectedServices, setSelectedServices] = useState<string[]>(['Website Design & Development']);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [description, setDescription] = useState('');
  const [referenceLinks, setReferenceLinks] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    deliveryMode: string;
  } | null>(null);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const demoParam = searchParams.get('demo');
    const planParam = searchParams.get('plan');
    const serviceParam = searchParams.get('service');

    if (categoryParam && BUSINESS_CATEGORIES.includes(categoryParam)) {
      setBusinessCategory(categoryParam);
    }
    if (demoParam) {
      setDescription((prev) =>
        prev || `Interested in a custom website inspired by the "${demoParam}" live demonstration.`,
      );
    }
    if (planParam === 'Essential') setBudgetRange(BUDGET_RANGES[0]);
    if (planParam === 'Business') setBudgetRange(BUDGET_RANGES[1]);
    if (planParam === 'Advanced') setBudgetRange(BUDGET_RANGES[2]);
    if (serviceParam) {
      setSelectedServices((prev) => (prev.includes(serviceParam) ? prev : [...prev, serviceParam]));
    }
  }, [searchParams]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title],
    );
  };

  const validateStep = (targetStep: 1 | 2 | 3): boolean => {
    setErrorMsg(null);
    if (step === 1 && targetStep > 1) {
      if (fullName.trim().length < 2) {
        setErrorMsg('Please enter your full name.');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMsg('Please enter a valid email address.');
        return false;
      }
      if (phone.trim().length < 6) {
        setErrorMsg('Please enter a valid phone or WhatsApp number.');
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (description.trim().length < 10) {
      setErrorMsg('Please write a brief project description (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          businessName,
          email,
          phone,
          existingWebsite,
          businessCategory,
          services: selectedServices,
          budgetRange,
          timeline,
          description,
          referenceLinks,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to submit enquiry. Please check your entries.');
      } else {
        setSubmittedResult({
          referenceId: data.referenceId,
          deliveryMode: data.deliveryMode,
        });
      }
    } catch {
      setErrorMsg('Unable to reach the server right now. Please try again or contact us via WhatsApp or Email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
                Start a Project
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#080808] dark:text-white">
                Let’s Build Something Extraordinary.
              </h1>
              <p className="text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                Share your goals, timeline, and budget range. We’ll review your requirements and follow up with clear next steps.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={SITE_CONFIG.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/70 dark:bg-[#121212] p-5 hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <MessageCircle className="h-5 w-5 text-[#4F46E5] dark:text-[#6366F1]" />
                  <div>
                    <div className="font-semibold text-sm">WhatsApp Direct</div>
                    <div className="text-xs text-[#525252] dark:text-[#A1A1AA]">{SITE_CONFIG.contact.phoneDisplay}</div>
                  </div>
                </div>
                <span className="text-xs font-semibold">Chat ↗</span>
              </a>

              <a
                href={SITE_CONFIG.social.email}
                className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/70 dark:bg-[#121212] p-5 hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="h-5 w-5 text-[#4F46E5] dark:text-[#6366F1]" />
                  <div>
                    <div className="font-semibold text-sm">Email Studio</div>
                    <div className="text-xs text-[#525252] dark:text-[#A1A1AA]">{SITE_CONFIG.contact.email}</div>
                  </div>
                </div>
                <span className="text-xs font-semibold">Email ↗</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setStep(3);
                  setDescription((d) => d || 'I would like to schedule a 20-minute consultation call to discuss my website project.');
                }}
                className="w-full flex items-center justify-between rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/70 dark:bg-[#121212] p-5 hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <Calendar className="h-5 w-5 text-[#4F46E5] dark:text-[#6366F1]" />
                  <div>
                    <div className="font-semibold text-sm">Schedule a Consultation</div>
                    <div className="text-xs text-[#525252] dark:text-[#A1A1AA]">Pre-fill consultation request in form</div>
                  </div>
                </div>
                <span className="text-xs font-semibold">Select →</span>
              </button>
            </div>
          </div>

          {/* Right Multi-Step Enquiry Form */}
          <div className="lg:col-span-7 rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/50 dark:bg-[#121212] p-6 sm:p-9">
            {submittedResult ? (
              <div className="py-10 space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  Enquiry Recorded — Ref #{submittedResult.referenceId}
                </h2>
                <p className="text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                  Your project brief has been validated and saved by our backend server (mode: {submittedResult.deliveryMode}). For immediate conversation, you can also send your reference ID directly on WhatsApp or Email.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`${SITE_CONFIG.social.whatsapp}%20(Ref:%20${submittedResult.referenceId})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white"
                  >
                    Share Ref on WhatsApp ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedResult(null);
                      setStep(1);
                    }}
                    className="rounded-full border border-zinc-300 dark:border-[#252525] px-6 py-3 text-sm font-semibold cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step Tabs */}
                <div className="flex items-center gap-2 pb-4 border-b border-zinc-200 dark:border-[#252525]">
                  {[
                    { num: 1 as const, label: '01. Your Details' },
                    { num: 2 as const, label: '02. Scope & Budget' },
                    { num: 3 as const, label: '03. Project Brief' },
                  ].map((s) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => {
                        if (validateStep(s.num)) setStep(s.num);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        step === s.num
                          ? 'bg-[#4F46E5] dark:bg-[#6366F1] text-white'
                          : 'text-[#525252] dark:text-[#A1A1AA] hover:text-[#080808] dark:hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1.5">Business or Organisation Name</label>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Company or brand name"
                          className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1.5">Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">Existing Website (if applicable)</label>
                      <input
                        type="text"
                        value={existingWebsite}
                        onChange={(e) => setExistingWebsite(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-medium mb-1.5">Business Category</label>
                      <select
                        value={businessCategory}
                        onChange={(e) => setBusinessCategory(e.target.value)}
                        className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                      >
                        {BUSINESS_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-2">Required Services</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {SERVICES_DATA.map((srv) => {
                          const active = selectedServices.includes(srv.title);
                          return (
                            <button
                              key={srv.slug}
                              type="button"
                              onClick={() => toggleService(srv.title)}
                              className={`px-3.5 py-2.5 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15'
                                  : 'border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]'
                              }`}
                            >
                              {srv.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1.5">Budget Range</label>
                        <select
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                        >
                          {BUDGET_RANGES.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1.5">Expected Timeline</label>
                        <select
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                        >
                          {TIMELINES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5">Project Description *</label>
                      <textarea
                        rows={5}
                        required
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Tell us about your business, key goals, features you need, or pages you have in mind..."
                        className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5">Optional Reference Links</label>
                      <input
                        type="text"
                        value={referenceLinks}
                        onChange={(e) => setReferenceLinks(e.target.value)}
                        placeholder="Any websites or inspirations you admire"
                        className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                      />
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-500 space-y-2.5">
                    <p>{errorMsg}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                          `Hello TheWeb! Name: ${fullName} | Category: ${businessCategory} | Budget: ${budgetRange} | Details: ${description}`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full border border-red-500/40 px-3 py-1 font-semibold hover:bg-red-500/10"
                      >
                        Send via WhatsApp ↗
                      </a>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                          `Project Enquiry — ${businessName || fullName}`,
                        )}&body=${encodeURIComponent(
                          `Name: ${fullName}\nPhone: ${phone}\nCategory: ${businessCategory}\nServices: ${selectedServices.join(', ')}\nBudget: ${budgetRange}\nTimeline: ${timeline}\n\n${description}`,
                        )}`}
                        className="inline-flex items-center rounded-full border border-red-500/40 px-3 py-1 font-semibold hover:bg-red-500/10"
                      >
                        Open Email Draft ↗
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-[#252525]">
                  <button
                    type="button"
                    disabled={step === 1}
                    onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))}
                    className="rounded-full border border-zinc-300 dark:border-[#252525] px-5 py-2.5 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    Back
                  </button>

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={() => {
                        const next = (step + 1) as 2 | 3;
                        if (validateStep(next)) setStep(next);
                      }}
                      className="rounded-full bg-[#080808] dark:bg-white text-white dark:text-[#080808] px-6 py-2.5 text-xs font-semibold cursor-pointer"
                    >
                      Continue →
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-7 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
                    >
                      {submitting ? 'Recording Enquiry...' : 'Submit Project Enquiry'}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
