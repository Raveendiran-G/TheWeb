import { AnimatePresence, motion } from 'motion/react';
import {
  BarChart3,
  Bot,
  Calendar,
  CreditCard,
  FileEdit,
  Globe,
  LayoutDashboard,
  MessageCircle,
  Send,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { useState } from 'react';

interface FeatureDemoItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  summary: string;
}

const FEATURES: FeatureDemoItem[] = [
  { id: 'booking', label: 'Online booking systems', icon: Calendar, headline: 'Real-Time Slot & Table Booking', summary: 'Allow clients to choose services, pick open dates, and receive instant confirmation.' },
  { id: 'menus', label: 'Digital menus', icon: UtensilsCrossed, headline: 'Interactive Filterable Menus', summary: 'Clean category tabs, dietary markers, and live table-tray ordering without PDFs.' },
  { id: 'ecommerce', label: 'E-commerce stores', icon: ShoppingBag, headline: 'Direct-to-Consumer Storefronts', summary: 'Fast product discovery, variant selectors, wishlists, and streamlined bags.' },
  { id: 'payments', label: 'Payment integrations', icon: CreditCard, headline: 'Seamless Checkout & Invoices', summary: 'UPI, card, and wallet checkout flows integrated cleanly into your user journey.' },
  { id: 'dashboards', label: 'Customer dashboards', icon: LayoutDashboard, headline: 'Client Portals & Status Views', summary: 'Dedicated spaces for customers to track orders, deliverables, or appointments.' },
  { id: 'whatsapp', label: 'WhatsApp integration', icon: MessageCircle, headline: 'One-Tap WhatsApp Routing', summary: 'Pre-filled enquiry messages sent straight to your business WhatsApp.' },
  { id: 'animations', label: 'Interactive animations', icon: Sparkles, headline: 'Purposeful Motion Design', summary: 'GPU-accelerated reveals and tactile micro-interactions that guide attention.' },
  { id: 'cms', label: 'Content management systems', icon: FileEdit, headline: 'Self-Editable Content Blocks', summary: 'Update headlines, photos, prices, and articles without touching code.' },
  { id: 'analytics', label: 'Business analytics', icon: BarChart3, headline: 'Clear Conversion Insights', summary: 'Privacy-conscious page performance and enquiry funnel visibility.' },
  { id: 'ai-chat', label: 'AI chatbot integrations', icon: Bot, headline: 'Guided Visitor Assistance', summary: 'Smart Q&A assistants grounded in your services, timings, and policies.' },
  { id: 'enquiry', label: 'Custom enquiry systems', icon: Send, headline: 'Structured Lead Capture', summary: 'Multi-step project qualifiers that collect budget, timeline, and scope upfront.' },
  { id: 'multilingual', label: 'Multilingual websites', icon: Globe, headline: 'Instant Language Switching', summary: 'Serve regional and international audiences with clean localised routes.' },
];

export function FeaturesShowcase() {
  const [activeId, setActiveId] = useState<string>('booking');

  // Interactive demo mini-states
  const [selectedSlot, setSelectedSlot] = useState('11:30 AM');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [menuFilter, setMenuFilter] = useState<'All' | 'Mains' | 'Drinks'>('All');
  const [cartQty, setCartQty] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card'>('UPI');
  const [cmsHeadline, setCmsHeadline] = useState('Handcrafted Design for Local Brands');
  const [lang, setLang] = useState<'EN' | 'HI' | 'FR'>('EN');
  const [chatReply, setChatReply] = useState('Hello! Ask about our launch timelines or pricing.');
  const [animScale, setAnimScale] = useState(false);

  const activeFeature = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0];

  const renderInteractiveStage = () => {
    switch (activeId) {
      case 'booking':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#525252] dark:text-[#A1A1AA]">
              <span>Thursday · Consultation Slot</span>
              <span>30 min session</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['10:00 AM', '11:30 AM', '03:00 PM', '04:30 PM', '06:00 PM', '07:15 PM'].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    setBookingConfirmed(false);
                  }}
                  className={`py-2.5 px-2 rounded-lg border text-xs font-mono-tabular transition-colors cursor-pointer ${
                    selectedSlot === slot
                      ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5] dark:bg-[#6366F1] text-white'
                      : 'border-zinc-200 dark:border-[#252525] hover:border-zinc-400 dark:hover:border-zinc-600'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setBookingConfirmed(true)}
              className="w-full py-2.5 rounded-lg bg-[#080808] dark:bg-white text-white dark:text-[#080808] text-xs font-semibold cursor-pointer"
            >
              {bookingConfirmed ? `Demo Confirmed for ${selectedSlot}` : `Confirm ${selectedSlot} Slot`}
            </button>
          </div>
        );

      case 'menus':
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              {(['All', 'Mains', 'Drinks'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMenuFilter(tab)}
                  className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    menuFilter === tab
                      ? 'bg-[#080808] dark:bg-white text-white dark:text-[#080808]'
                      : 'bg-zinc-200/70 dark:bg-[#1E1E1E]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="space-y-2.5">
              {[
                { name: 'Kashmiri Saffron Risotto', cat: 'Mains', price: '₹780' },
                { name: 'Charred Aubergine & Tahini', cat: 'Mains', price: '₹540' },
                { name: 'Smoked Cardamom Tonic', cat: 'Drinks', price: '₹320' },
              ]
                .filter((item) => menuFilter === 'All' || item.cat === menuFilter)
                .map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 dark:border-[#252525]"
                  >
                    <div>
                      <div className="text-sm font-medium">{item.name}</div>
                      <div className="text-[11px] text-[#525252] dark:text-[#A1A1AA]">{item.cat}</div>
                    </div>
                    <span className="font-mono-tabular text-sm font-semibold">{item.price}</span>
                  </div>
                ))}
            </div>
          </div>
        );

      case 'ecommerce':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 dark:border-[#252525]">
              <div>
                <div className="text-sm font-semibold">Linen Overshirt · Sand</div>
                <div className="text-xs text-[#525252] dark:text-[#A1A1AA]">Size M · In Stock</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCartQty((q) => Math.max(1, q - 1))}
                  className="h-7 w-7 rounded border border-zinc-300 dark:border-[#252525] cursor-pointer"
                >
                  -
                </button>
                <span className="font-mono-tabular text-sm w-5 text-center">{cartQty}</span>
                <button
                  type="button"
                  onClick={() => setCartQty((q) => q + 1)}
                  className="h-7 w-7 rounded border border-zinc-300 dark:border-[#252525] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm pt-2 border-t border-zinc-200 dark:border-[#252525]">
              <span className="text-[#525252] dark:text-[#A1A1AA]">Cart Subtotal</span>
              <span className="font-mono-tabular font-bold">₹{(cartQty * 3400).toLocaleString('en-IN')}</span>
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              {(['UPI', 'Card'] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`flex-1 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                    paymentMethod === method
                      ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15'
                      : 'border-zinc-200 dark:border-[#252525]'
                  }`}
                >
                  Pay via {method}
                </button>
              ))}
            </div>
            <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-[#252525] text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#525252] dark:text-[#A1A1AA]">Method</span>
                <span className="font-medium">{paymentMethod === 'UPI' ? 'Instant UPI Intent' : 'Encrypted Card Gateway'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#525252] dark:text-[#A1A1AA]">Settlement Flow</span>
                <span className="font-mono-tabular text-[#4F46E5] dark:text-[#6366F1]">Server-Verified Webhook</span>
              </div>
            </div>
          </div>
        );

      case 'dashboards':
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg border border-zinc-200 dark:border-[#252525]">
                <div className="text-[11px] text-[#525252] dark:text-[#A1A1AA]">Active Milestones</div>
                <div className="font-mono-tabular text-xl font-bold mt-1">04 / 06</div>
              </div>
              <div className="p-3 rounded-lg border border-zinc-200 dark:border-[#252525]">
                <div className="text-[11px] text-[#525252] dark:text-[#A1A1AA]">Next Deliverable</div>
                <div className="text-sm font-semibold mt-1.5">UI Prototype</div>
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-[#252525] overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-[#4F46E5] dark:bg-[#6366F1]" />
            </div>
          </div>
        );

      case 'whatsapp':
        return (
          <div className="space-y-3">
            <div className="p-3 rounded-lg border border-zinc-200 dark:border-[#252525] text-xs leading-relaxed">
              “Hi! I saw your Business Website package and would like to discuss a launch next month.”
            </div>
            <div className="text-[11px] text-[#525252] dark:text-[#A1A1AA] flex items-center justify-between">
              <span>Auto-populated with selected service & plan</span>
              <span className="font-medium text-[#4F46E5] dark:text-[#6366F1]">Ready to send ↗</span>
            </div>
          </div>
        );

      case 'animations':
        return (
          <div className="space-y-4">
            <div className="h-24 rounded-lg border border-zinc-200 dark:border-[#252525] flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{
                  scale: animScale ? 1.15 : 1,
                  rotate: animScale ? 8 : 0,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="px-5 py-2.5 rounded-full bg-[#4F46E5] dark:bg-[#6366F1] text-white text-xs font-semibold"
              >
                Smooth Spring Physics
              </motion.div>
            </div>
            <button
              type="button"
              onClick={() => setAnimScale((v) => !v)}
              className="w-full py-2 rounded-lg border border-zinc-300 dark:border-[#252525] text-xs font-medium cursor-pointer"
            >
              Trigger Micro-Interaction
            </button>
          </div>
        );

      case 'cms':
        return (
          <div className="space-y-3">
            <label className="block text-[11px] text-[#525252] dark:text-[#A1A1AA]">
              Edit live preview headline:
            </label>
            <input
              type="text"
              value={cmsHeadline}
              onChange={(e) => setCmsHeadline(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-[#252525] bg-transparent px-3 py-2 text-xs focus:outline-none focus:border-[#4F46E5]"
            />
            <div className="p-3 rounded-lg border border-zinc-200 dark:border-[#252525] font-display text-base font-bold">
              {cmsHeadline || 'Your Headline Here'}
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-3">
            <div className="flex items-end gap-2 h-24 pt-2">
              {[42, 58, 51, 74, 68, 89, 96].map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    className="w-full rounded-t bg-[#4F46E5]/80 dark:bg-[#6366F1]"
                    style={{ height: `${val}%` }}
                  />
                  <span className="text-[10px] font-mono-tabular text-[#525252] dark:text-[#A1A1AA]">
                    D{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'ai-chat':
        return (
          <div className="space-y-3">
            <div className="p-3 rounded-lg border border-zinc-200 dark:border-[#252525] text-xs leading-relaxed">
              {chatReply}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setChatReply('Essential starts at ₹4,999 (up to 5 pages) and Business starts at ₹12,999.')}
                className="px-2.5 py-1 rounded border border-zinc-300 dark:border-[#252525] text-[11px] cursor-pointer"
              >
                Ask Pricing
              </button>
              <button
                type="button"
                onClick={() => setChatReply('Typical launch takes 1–2 weeks for Essential sites and 2–4 weeks for Business builds.')}
                className="px-2.5 py-1 rounded border border-zinc-300 dark:border-[#252525] text-[11px] cursor-pointer"
              >
                Ask Timeline
              </button>
            </div>
          </div>
        );

      case 'enquiry':
        return (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded border border-zinc-200 dark:border-[#252525] flex justify-between">
              <span className="text-[#525252] dark:text-[#A1A1AA]">Business Category</span>
              <span className="font-medium">Auto-selected from demo</span>
            </div>
            <div className="p-2.5 rounded border border-zinc-200 dark:border-[#252525] flex justify-between">
              <span className="text-[#525252] dark:text-[#A1A1AA]">Validation</span>
              <span className="font-medium text-[#4F46E5] dark:text-[#6366F1]">Email & URL Checked</span>
            </div>
          </div>
        );

      default: {
        const copy = {
          EN: 'Extraordinary Websites. Accessible Prices.',
          HI: 'असाधारण वेबसाइट्स। सुलभ कीमतें।',
          FR: 'Sites Web Remarquables. Prix Accessibles.',
        };
        return (
          <div className="space-y-3">
            <div className="flex gap-2">
              {(['EN', 'HI', 'FR'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-3 py-1 rounded text-xs font-mono-tabular cursor-pointer ${
                    lang === code
                      ? 'bg-[#4F46E5] dark:bg-[#6366F1] text-white'
                      : 'border border-zinc-200 dark:border-[#252525]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-[#252525] font-display text-base font-semibold">
              {copy[lang]}
            </div>
          </div>
        );
      }
    }
  };

  return (
    <section className="py-20 md:py-28 border-b border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl space-y-4 mb-12">
          <p className="text-xs font-mono-tabular tracking-[0.2em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
            Interactive Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080808] dark:text-white">
            More Than Just a Website.
          </h2>
          <p className="text-base sm:text-lg text-[#525252] dark:text-[#A1A1AA]">
            Select any capability below to preview how interactive business tools behave inside a custom build.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selectable Feature Buttons */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              const isActive = feat.id === activeId;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => setActiveId(feat.id)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#4F46E5] dark:border-[#6366F1] bg-[#4F46E5]/10 dark:bg-[#6366F1]/15 text-[#080808] dark:text-white'
                      : 'border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/50 dark:bg-[#121212] text-[#525252] dark:text-[#A1A1AA] hover:text-[#080808] dark:hover:text-white'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#4F46E5] dark:text-[#6366F1]' : ''}`} />
                  <span className="text-xs sm:text-sm font-medium leading-snug">{feat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Working Interface Preview */}
          <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0]/70 dark:bg-[#121212] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <div className="text-xs font-mono-tabular text-[#4F46E5] dark:text-[#6366F1]">
                    Interactive Module Preview
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#080808] dark:text-white">
                    {activeFeature.headline}
                  </h3>
                  <p className="text-sm text-[#525252] dark:text-[#A1A1AA]">{activeFeature.summary}</p>
                </div>

                <div className="rounded-xl border border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] p-5">
                  {renderInteractiveStage()}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
