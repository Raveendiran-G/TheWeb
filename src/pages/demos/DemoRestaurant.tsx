import { Check, Clock, MapPin, Menu, Minus, Plus, ShoppingBag, UtensilsCrossed, X } from 'lucide-react';
import { useState } from 'react';
import { DEMO_IMAGES } from '../../assets/demoImages';
import { DemoShell } from '../../components/DemoShell';

interface Dish {
  id: string;
  name: string;
  category: 'Small Plates' | 'Mains' | 'Desserts' | 'Cellar';
  price: number;
  dietary: string;
  description: string;
}

const MENU_ITEMS: Dish[] = [
  {
    id: 'dish-1',
    name: 'Charred Burrata & Saffron Oil',
    category: 'Small Plates',
    price: 620,
    dietary: 'Vegetarian',
    description: 'Heirloom tomatoes, toasted pistachio crumb, warm sourdough.',
  },
  {
    id: 'dish-2',
    name: 'Smoked Aubergine Tartare',
    category: 'Small Plates',
    price: 540,
    dietary: 'Vegan · Gluten-Free',
    description: 'Pomegranate molasses, sesame crisp, preserved lemon.',
  },
  {
    id: 'dish-3',
    name: 'Kashmiri Saffron Risotto',
    category: 'Mains',
    price: 890,
    dietary: 'Vegetarian',
    description: 'Aged carnaroli rice, blistered almonds, herb oil, edible blossoms.',
  },
  {
    id: 'dish-4',
    name: 'Wood-Fired Sea Bass',
    category: 'Mains',
    price: 1180,
    dietary: 'Gluten-Free',
    description: 'Fennel velouté, charred leek, coastal herbs.',
  },
  {
    id: 'dish-5',
    name: 'Cardamom & Honey Mille-Feuille',
    category: 'Desserts',
    price: 480,
    dietary: 'Vegetarian',
    description: 'Caramelised puff pastry, whipped mascarpone, roasted fig.',
  },
  {
    id: 'dish-6',
    name: 'Spiced Blood Orange Negroni (Zero-Proof)',
    category: 'Cellar',
    price: 380,
    dietary: 'Botanical',
    description: 'Cold-pressed blood orange, gentian root, charred rosemary.',
  },
];

export default function DemoRestaurant() {
  const [filter, setFilter] = useState<'All' | Dish['category']>('All');
  const [tray, setTray] = useState<Record<string, number>>({ 'dish-3': 1 });
  const [orderPlaced, setOrderPlaced] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [resDate, setResDate] = useState('2026-12-20');
  const [resTime, setResTime] = useState('20:00');
  const [resGuests, setResGuests] = useState('2 Guests');
  const [resName, setResName] = useState('');
  const [resConfirmed, setResConfirmed] = useState<string | null>(null);

  const filteredDishes = MENU_ITEMS.filter((d) => filter === 'All' || d.category === filter);

  const adjustTray = (id: string, delta: number) => {
    setOrderPlaced(null);
    setTray((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const trayItems = Object.entries(tray)
    .map(([id, qty]) => {
      const dish = MENU_ITEMS.find((d) => d.id === id);
      return dish ? { ...dish, qty } : null;
    })
    .filter((x): x is Dish & { qty: number } => Boolean(x));

  const trayTotal = trayItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resName.trim()) return;
    setResConfirmed(`Reservation simulation confirmed for ${resName.trim()} · ${resGuests} on ${resDate} at ${resTime}.`);
  };

  return (
    <DemoShell brandName="The Saffron Table" businessCategoryValue="Restaurant & Hospitality">
      <div
        className="min-h-screen bg-[#14110F] text-[#F6F1EA] overflow-x-hidden"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="bg-[#1F1A16] border-b border-[#332A22] px-4 py-2 text-center text-[11px] sm:text-xs text-[#D6C7B2]">
          Interactive Demo Website · Table reservations & orders shown here are live simulations.
        </div>

        {/* Restaurant Navigation */}
        <header className="sticky top-0 z-30 bg-[#14110F]/95 backdrop-blur-md border-b border-[#2A231D]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
            <a
              href="#top"
              className="text-xl sm:text-2xl tracking-tight text-[#F6F1EA] whitespace-nowrap shrink-0"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
            >
              The Saffron Table
            </a>
            <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.18em] text-[#D6C7B2]">
              <a href="#menu" className="hover:text-[#C88A2E] transition-colors">Menu</a>
              <a href="#story" className="hover:text-[#C88A2E] transition-colors">Kitchen</a>
              <a href="#reserve" className="hover:text-[#C88A2E] transition-colors">Reservations</a>
              <a href="#location" className="hover:text-[#C88A2E] transition-colors">Location</a>
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#reserve"
                className="rounded-full border border-[#C88A2E] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#C88A2E] hover:bg-[#C88A2E] hover:text-[#14110F] transition-colors whitespace-nowrap"
              >
                Book Table
              </a>
              <button
                type="button"
                onClick={() => setMobileNavOpen((v) => !v)}
                aria-label="Toggle restaurant menu"
                className="md:hidden h-9 w-9 rounded-full border border-[#2A231D] flex items-center justify-center text-[#F6F1EA]"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <nav className="md:hidden border-t border-[#2A231D] bg-[#1A1512] px-4 py-3 flex flex-col gap-2 text-xs uppercase tracking-[0.16em] text-[#D6C7B2]">
              <a href="#menu" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-[#2A231D]">Menu</a>
              <a href="#story" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-[#2A231D]">Kitchen</a>
              <a href="#reserve" onClick={() => setMobileNavOpen(false)} className="py-2 border-b border-[#2A231D]">Reservations</a>
              <a href="#location" onClick={() => setMobileNavOpen(false)} className="py-2">Location</a>
            </nav>
          )}
        </header>

        {/* Hero */}
        <section id="top" className="relative overflow-hidden border-b border-[#2A231D]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C88A2E]">
                Contemporary Seasonal Dining
              </p>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#F6F1EA]"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Fire, Saffron, and Slow Evenings.
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#C9BEB0] max-w-lg">
                An intimate kitchen celebrating heirloom grains, open-flame cooking, and botanical pairings in the heart of the city.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#menu"
                  className="rounded-full bg-[#C88A2E] px-6 py-3 text-xs sm:text-sm font-semibold text-[#14110F] hover:bg-[#DBA045] transition-colors whitespace-nowrap"
                >
                  Explore Menu & Order
                </a>
                <a
                  href="#reserve"
                  className="rounded-full border border-[#3B3128] px-6 py-3 text-xs sm:text-sm font-medium text-[#F6F1EA] hover:border-[#C88A2E] transition-colors whitespace-nowrap"
                >
                  Reserve a Table
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#2A231D] shadow-2xl">
                <img
                  src={DEMO_IMAGES.restaurant}
                  alt="Artisanal saffron risotto at The Saffron Table"
                  referrerPolicy="no-referrer"
                  className="w-full h-[260px] sm:h-[360px] md:h-[430px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Digital Menu & Interactive Ordering Demo */}
        <section id="menu" className="py-12 sm:py-16 md:py-24 border-b border-[#2A231D]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#C88A2E] mb-2">Evening Menu</p>
                <h2
                  className="text-3xl sm:text-5xl text-[#F6F1EA]"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                >
                  Seasonal Plates & Cellar
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['All', 'Small Plates', 'Mains', 'Desserts', 'Cellar'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      filter === tab
                        ? 'bg-[#C88A2E] text-[#14110F]'
                        : 'border border-[#2A231D] text-[#C9BEB0] hover:border-[#C88A2E]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredDishes.map((dish) => {
                  const qty = tray[dish.id] ?? 0;
                  return (
                    <div
                      key={dish.id}
                      className="rounded-xl border border-[#2A231D] bg-[#1B1613] p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <h3
                            className="text-xl font-semibold text-[#F6F1EA]"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                          >
                            {dish.name}
                          </h3>
                          <span className="font-mono-tabular text-sm font-semibold text-[#C88A2E] shrink-0">
                            ₹{dish.price}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#A89A89]">
                          {dish.category} · {dish.dietary}
                        </div>
                        <p className="text-xs leading-relaxed text-[#C9BEB0]">{dish.description}</p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#2A231D]">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => adjustTray(dish.id, 1)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C88A2E] hover:underline cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add to Demo Order</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => adjustTray(dish.id, -1)}
                              className="h-7 w-7 rounded-full border border-[#3B3128] flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-mono-tabular text-xs">{qty}</span>
                            <button
                              type="button"
                              onClick={() => adjustTray(dish.id, 1)}
                              className="h-7 w-7 rounded-full border border-[#3B3128] flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Ordering Tray */}
              <div className="lg:col-span-4 rounded-xl border border-[#332A22] bg-[#1B1613] p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <ShoppingBag className="h-4 w-4 text-[#C88A2E]" />
                    <span>Order Demonstration</span>
                  </div>
                  <span className="text-xs text-[#A89A89]">Simulation</span>
                </div>

                {trayItems.length === 0 ? (
                  <p className="text-xs text-[#A89A89] py-6 text-center">
                    Add dishes from the menu to test interactive table or takeaway ordering.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {trayItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-2 text-xs">
                        <span>
                          {item.qty}× {item.name}
                        </span>
                        <span className="font-mono-tabular shrink-0">₹{item.price * item.qty}</span>
                      </div>
                    ))}
                    <div className="pt-3 border-t border-[#2A231D] flex items-center justify-between font-semibold text-sm">
                      <span>Estimated Total</span>
                      <span className="font-mono-tabular text-[#C88A2E]">₹{trayTotal}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOrderPlaced(`Demo order #ST-${Math.floor(1000 + Math.random() * 9000)} simulated.`)}
                      className="w-full rounded-full bg-[#C88A2E] py-2.5 text-xs font-semibold text-[#14110F] hover:bg-[#DBA045] transition-colors cursor-pointer"
                    >
                      Place Simulated Order
                    </button>
                  </div>
                )}

                {orderPlaced && (
                  <div className="rounded-lg border border-[#C88A2E]/40 bg-[#C88A2E]/10 p-3 text-xs text-[#F6F1EA] flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#C88A2E] shrink-0 mt-0.5" />
                    <span>{orderPlaced} No payment was charged.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Table Reservation & Location */}
        <section id="reserve" className="py-12 sm:py-16 md:py-24 border-b border-[#2A231D]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div id="story" className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C88A2E]">Visit Us</p>
              <h2
                className="text-3xl sm:text-4xl text-[#F6F1EA]"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Reserve Your Evening Table.
              </h2>
              <p className="text-sm leading-relaxed text-[#C9BEB0]">
                From intimate two-top corners to the chef’s hearth counter, reserve instantly online.
              </p>

              <div id="location" className="space-y-3 pt-2 text-sm text-[#D6C7B2]">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#C88A2E] shrink-0" />
                  <span>14 Courtyard Lane, Indiranagar · Concept Address</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[#C88A2E] shrink-0" />
                  <span>Tue – Sun · 12:30 PM to 11:30 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <UtensilsCrossed className="h-4 w-4 text-[#C88A2E] shrink-0" />
                  <span>Tasting & À La Carte Service</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleReserve}
              className="lg:col-span-7 rounded-2xl border border-[#2A231D] bg-[#1B1613] p-5 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-[#A89A89] mb-1.5">Date</label>
                  <input
                    type="date"
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full rounded-lg border border-[#332A22] bg-[#14110F] px-3 py-2.5 text-sm text-[#F6F1EA]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A89A89] mb-1.5">Time</label>
                  <select
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className="w-full rounded-lg border border-[#332A22] bg-[#14110F] px-3 py-2.5 text-sm text-[#F6F1EA]"
                  >
                    <option value="19:00">07:00 PM</option>
                    <option value="20:00">08:00 PM</option>
                    <option value="21:00">09:00 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#A89A89] mb-1.5">Party Size</label>
                  <select
                    value={resGuests}
                    onChange={(e) => setResGuests(e.target.value)}
                    className="w-full rounded-lg border border-[#332A22] bg-[#14110F] px-3 py-2.5 text-sm text-[#F6F1EA]"
                  >
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#A89A89] mb-1.5">Guest Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={resName}
                  onChange={(e) => setResName(e.target.value)}
                  className="w-full rounded-lg border border-[#332A22] bg-[#14110F] px-3.5 py-2.5 text-sm text-[#F6F1EA]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#C88A2E] py-3 text-sm font-semibold text-[#14110F] hover:bg-[#DBA045] transition-colors cursor-pointer"
              >
                Confirm Simulated Reservation
              </button>

              {resConfirmed && (
                <div className="rounded-lg border border-[#C88A2E]/40 bg-[#C88A2E]/10 p-3.5 text-xs text-[#F6F1EA]">
                  {resConfirmed}
                </div>
              )}
            </form>
          </div>
        </section>

        <footer className="py-8 px-4 sm:px-6 mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89A89] text-center">
          <span>The Saffron Table · Concept Restaurant Experience</span>
          <span>Built as a Live Demo by TheWeb</span>
        </footer>
      </div>
    </DemoShell>
  );
}
