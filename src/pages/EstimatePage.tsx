import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ESTIMATOR_CONFIG, SITE_CONFIG } from '../config/siteConfig';

export default function EstimatePage() {
  const [step, setStep] = useState(1);
  const [businessTypeId, setBusinessTypeId] = useState(ESTIMATOR_CONFIG.businessTypes[0].id);
  const [websiteTypeId, setWebsiteTypeId] = useState(ESTIMATOR_CONFIG.websiteTypes[0].id);
  const [pageTierId, setPageTierId] = useState(ESTIMATOR_CONFIG.pageTiers[0].id);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['whatsapp', 'seo']);
  const [complexityId, setComplexityId] = useState(ESTIMATOR_CONFIG.complexityLevels[1].id);
  const [timelineId, setTimelineId] = useState(ESTIMATOR_CONFIG.timelines[0].id);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ referenceId: string } | null>(null);

  const business = ESTIMATOR_CONFIG.businessTypes.find((b) => b.id === businessTypeId) ?? ESTIMATOR_CONFIG.businessTypes[0];
  const website = ESTIMATOR_CONFIG.websiteTypes.find((w) => w.id === websiteTypeId) ?? ESTIMATOR_CONFIG.websiteTypes[0];
  const pages = ESTIMATOR_CONFIG.pageTiers.find((p) => p.id === pageTierId) ?? ESTIMATOR_CONFIG.pageTiers[0];
  const complexity = ESTIMATOR_CONFIG.complexityLevels.find((c) => c.id === complexityId) ?? ESTIMATOR_CONFIG.complexityLevels[0];
  const timeline = ESTIMATOR_CONFIG.timelines.find((t) => t.id === timelineId) ?? ESTIMATOR_CONFIG.timelines[0];

  const estimateRange = useMemo(() => {
    const featuresTotal = selectedFeatures.reduce((sum, id) => {
      const f = ESTIMATOR_CONFIG.features.find((item) => item.id === id);
      return sum + (f ? f.cost : 0);
    }, 0);
    const raw = (website.basePrice + pages.addCost + featuresTotal) * business.multiplier * complexity.multiplier * timeline.multiplier;
    const low = Math.round((raw * 0.9) / 100) * 100;
    const high = Math.round((raw * 1.15) / 100) * 100;
    return { low, high };
  }, [business, website, pages, selectedFeatures, complexity, timeline]);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleRequestQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/estimates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          notes,
          estimateSummary: {
            businessType: business.label,
            websiteType: website.label,
            pages: pages.label,
            features: selectedFeatures,
            complexity: complexity.label,
            timeline: timeline.label,
            indicativeRange: `₹${estimateRange.low.toLocaleString('en-IN')} – ₹${estimateRange.high.toLocaleString('en-IN')}`,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit quotation request.');
      } else {
        setConfirmation({ referenceId: data.referenceId });
      }
    } catch {
      setErrorMsg('Network error while connecting to the server. Please try again or contact us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalSteps = 7;

  return (
    <section className="py-14 md:py-24 min-h-[85vh] bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="space-y-4 mb-10">
          <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
            Interactive Cost Estimator
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#080808] dark:text-white">
            Let’s Find the Right Website for Your Business.
          </h1>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono-tabular text-[#525252] dark:text-[#A1A1AA]">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-[#252525] overflow-hidden">
            <div
              className="h-full bg-[#4F46E5] dark:bg-[#6366F1] transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/60 dark:bg-[#121212] p-6 sm:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {step === 1 && (
                <>
                  <h2 className="font-display text-2xl font-bold">1. What kind of business or organisation are you?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ESTIMATOR_CONFIG.businessTypes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBusinessTypeId(item.id)}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                          businessTypeId === item.id
                            ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 font-semibold'
                            : 'border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="font-display text-2xl font-bold">2. What type of website do you need?</h2>
                  <div className="grid grid-cols-1 gap-3">
                    {ESTIMATOR_CONFIG.websiteTypes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setWebsiteTypeId(item.id)}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${
                          websiteTypeId === item.id
                            ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15'
                            : 'border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-base">{item.label}</div>
                          <div className="text-xs text-[#525252] dark:text-[#A1A1AA] mt-0.5">{item.description}</div>
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold shrink-0">
                          From ₹{item.basePrice.toLocaleString('en-IN')}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="font-display text-2xl font-bold">3. Approximate number of pages?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ESTIMATOR_CONFIG.pageTiers.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPageTierId(item.id)}
                        className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                          pageTierId === item.id
                            ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 font-semibold'
                            : 'border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]'
                        }`}
                      >
                        <div className="text-base font-semibold">{item.label}</div>
                        <div className="text-xs text-[#525252] dark:text-[#A1A1AA] mt-1 font-mono-tabular">
                          {item.addCost === 0 ? 'Included in base' : `+ ₹${item.addCost.toLocaleString('en-IN')} indicative`}
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <h2 className="font-display text-2xl font-bold">4. Select required features</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ESTIMATOR_CONFIG.features.map((feat) => {
                      const active = selectedFeatures.includes(feat.id);
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          onClick={() => toggleFeature(feat.id)}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            active
                              ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15'
                              : 'border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-medium">{feat.label}</div>
                            <div className="text-xs font-mono-tabular text-[#525252] dark:text-[#A1A1AA]">
                              + ₹{feat.cost.toLocaleString('en-IN')}
                            </div>
                          </div>
                          {active && <Check className="h-4 w-4 text-[#4F46E5] dark:text-[#6366F1] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {step === 5 && (
                <>
                  <h2 className="font-display text-2xl font-bold">5. Design & animation complexity</h2>
                  <div className="grid grid-cols-1 gap-3">
                    {ESTIMATOR_CONFIG.complexityLevels.map((lvl) => (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setComplexityId(lvl.id)}
                        className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                          complexityId === lvl.id
                            ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15'
                            : 'border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]'
                        }`}
                      >
                        <div className="text-base font-semibold">{lvl.label}</div>
                        <div className="text-xs text-[#525252] dark:text-[#A1A1AA] mt-1">{lvl.note}</div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 6 && (
                <>
                  <h2 className="font-display text-2xl font-bold">6. Expected delivery timeline</h2>
                  <div className="grid grid-cols-1 gap-3">
                    {ESTIMATOR_CONFIG.timelines.map((tl) => (
                      <button
                        key={tl.id}
                        type="button"
                        onClick={() => setTimelineId(tl.id)}
                        className={`p-5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                          timelineId === tl.id
                            ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 font-semibold'
                            : 'border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]'
                        }`}
                      >
                        <span>{tl.label}</span>
                        <span className="text-xs font-mono-tabular text-[#525252] dark:text-[#A1A1AA]">
                          {tl.multiplier === 1 ? 'Standard Rate' : `×${tl.multiplier} Priority`}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 7 && (
                <div className="space-y-6">
                  <div className="rounded-xl border border-[#4F46E5]/40 dark:border-[#6366F1]/50 bg-[#FAFAFA] dark:bg-[#080808] p-6 space-y-3">
                    <div className="text-xs font-mono-tabular uppercase tracking-wider text-[#4F46E5] dark:text-[#6366F1]">
                      Indicative Project Estimate
                    </div>
                    <div className="font-display text-3xl sm:text-5xl font-bold tabular-nums text-[#080808] dark:text-white">
                      ₹{estimateRange.low.toLocaleString('en-IN')} – ₹{estimateRange.high.toLocaleString('en-IN')}
                    </div>
                    <p className="text-xs text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                      Please note: This estimate is purely indicative and not a binding quotation. Final pricing depends on exact project requirements, content readiness, hosting, and third-party API integrations.
                    </p>
                    <div className="pt-2 text-xs text-[#525252] dark:text-[#A1A1AA] border-t border-zinc-200 dark:border-[#252525]">
                      {business.label} · {website.label} · {pages.label} · {complexity.label} · {timeline.label}
                    </div>
                  </div>

                  {confirmation ? (
                    <div className="rounded-xl border border-emerald-600/40 bg-emerald-500/10 p-6 space-y-3">
                      <div className="flex items-center gap-2 font-semibold text-base">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        <span>Quotation Request Recorded ({confirmation.referenceId})</span>
                      </div>
                      <p className="text-sm text-[#525252] dark:text-[#A1A1AA]">
                        Your estimate breakdown and contact details have been saved on our server. You can also continue directly on our{' '}
                        <Link to="/contact" className="text-[#4F46E5] dark:text-[#6366F1] underline">
                          Contact Page
                        </Link>
                        .
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleRequestQuote} className="space-y-4">
                      <h3 className="font-display text-xl font-bold">Request a Final Quotation</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          required
                          placeholder="Your Full Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Email Address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                        />
                      </div>
                      <input
                        type="tel"
                        placeholder="Phone / WhatsApp Number (optional)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                      />
                      <textarea
                        rows={3}
                        placeholder="Additional notes or links (optional)"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] px-4 py-3 text-sm"
                      />
                      {errorMsg && (
                        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-500 space-y-2">
                          <p className="font-medium">{errorMsg}</p>
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                                `Hello TheWeb! Estimate request for ${business.label} (${website.label}, ${pages.label}): ₹${estimateRange.low.toLocaleString('en-IN')} – ₹${estimateRange.high.toLocaleString('en-IN')}.`,
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center rounded-full border border-red-500/40 px-3 py-1 font-semibold hover:bg-red-500/10"
                            >
                              Send via WhatsApp ↗
                            </a>
                            <a
                              href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                                `Website Estimate Request — ${name || business.label}`,
                              )}&body=${encodeURIComponent(
                                `Business: ${business.label}\nWebsite: ${website.label}\nPages: ${pages.label}\nComplexity: ${complexity.label}\nTimeline: ${timeline.label}\nIndicative Range: ₹${estimateRange.low.toLocaleString('en-IN')} – ₹${estimateRange.high.toLocaleString('en-IN')}\n\nNotes: ${notes}`,
                              )}`}
                              className="inline-flex items-center rounded-full border border-red-500/40 px-3 py-1 font-semibold hover:bg-red-500/10"
                            >
                              Send via Email ↗
                            </a>
                          </div>
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-full bg-[#4F46E5] dark:bg-[#6366F1] py-3.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
                      >
                        {submitting ? 'Submitting Request...' : 'Submit Estimate & Request Final Quotation'}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-[#252525] flex items-center justify-between">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-[#252525] px-5 py-2.5 text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>

            {step < totalSteps ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
                className="inline-flex items-center gap-2 rounded-full bg-[#080808] dark:bg-white text-white dark:text-[#080808] px-6 py-2.5 text-xs font-semibold cursor-pointer"
              >
                <span>Next Step</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setConfirmation(null);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-[#252525] px-5 py-2.5 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Start Over</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
