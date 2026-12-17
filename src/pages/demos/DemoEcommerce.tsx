import { Heart, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DemoShell } from '../../components/DemoShell';

interface Product {
  id: string;
  name: string;
  category: 'Outerwear' | 'Leather Goods' | 'Objects';
  price: number;
  colors: string[];
  description: string;
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Travertine Linen Blazer',
    category: 'Outerwear',
    price: 7800,
    colors: ['Warm Sand', 'Espresso'],
    description: 'Unstructured single-breasted tailored jacket woven from breathable Belgian flax.',
    image: '/src/assets/images/demo_ecommerce_forma_1797511778028.jpg',
  },
  {
    id: 'p2',
    name: 'Architectural Leather Tote',
    category: 'Leather Goods',
    price: 9400,
    colors: ['Cognac', 'Obsidian'],
    description: 'Full-grain vegetable-tanned leather with reinforced gusset and interior zip pocket.',
    image: '/src/assets/images/demo_ecommerce_forma_1797511778028.jpg',
  },
  {
    id: 'p3',
    name: 'Pleated Wide-Leg Trouser',
    category: 'Outerwear',
    price: 5200,
    colors: ['Warm Sand', 'Slate'],
    description: 'Relaxed drape linen-cotton trouser tailored for effortless warm-weather movement.',
    image: '/src/assets/images/demo_ecommerce_forma_1797511778028.jpg',
  },
  {
    id: 'p4',
    name: 'Sculpted Stone Tray',
    category: 'Objects',
    price: 3600,
    colors: ['Natural Travertine'],
    description: 'Hand-honed natural stone catchall for desk objects, eyewear, and ceramics.',
    image: '/src/assets/images/demo_ecommerce_forma_1797511778028.jpg',
  },
];

export default function DemoEcommerce() {
  const [category, setCategory] = useState<'All' | Product['category']>('All');
  const [search, setSearch] = useState('');
  const [wishlist, setWishlist] = useState<string[]>(['p2']);
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1 });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = category === 'All' || p.category === category;
      const matchesQuery = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [category, search]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const adjustCart = (id: string, delta: number) => {
    setCheckoutDone(false);
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const cartList = Object.entries(cart)
    .map(([id, qty]) => {
      const prod = PRODUCTS.find((p) => p.id === id);
      return prod ? { ...prod, qty } : null;
    })
    .filter((x): x is Product & { qty: number } => Boolean(x));

  const cartCount = cartList.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cartList.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <DemoShell brandName="Forma" businessCategoryValue="Retail & E-Commerce">
      <div
        className="min-h-screen bg-[#F7F5F2] text-[#18181B] overflow-x-hidden"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        <div className="bg-[#18181B] text-[#F7F5F2] px-4 py-2 text-center text-[11px] sm:text-xs">
          Interactive Demo Website · Cart, wishlist, and checkout are demonstration simulations.
        </div>

        {/* Store Header */}
        <header className="sticky top-0 z-30 bg-[#F7F5F2]/95 backdrop-blur-md border-b border-[#E5E0D8]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
            <span
              className="text-xl sm:text-2xl tracking-tight font-semibold whitespace-nowrap shrink-0"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              FORMA
            </span>

            <div className="hidden md:flex items-center gap-2 border border-[#DCD6CC] bg-white rounded-full px-4 py-1.5 w-72">
              <Search className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search collection..."
                className="w-full text-xs bg-transparent focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 text-xs font-medium shrink-0">
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <Heart className="h-4 w-4 text-[#8C6D46]" />
                <span className="font-mono-tabular">({wishlist.length})</span>
              </span>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#18181B] px-3.5 py-2 text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Bag ({cartCount})</span>
              </button>
            </div>
          </div>
        </header>

        {/* Editorial Hero */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center border-b border-[#E5E0D8]">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6D46] font-semibold">
              Autumn Studio Edition
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl leading-[1.06]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Tactile Forms for Everyday Living.
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed">
              Small-batch tailored garments and architectural leather goods crafted in quiet neutral tones.
            </p>
            <a
              href="#catalogue"
              className="inline-block rounded-full bg-[#18181B] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-white hover:bg-[#8C6D46] transition-colors whitespace-nowrap"
            >
              Shop Catalogue
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-[#E5E0D8]">
              <img
                src="/src/assets/images/demo_ecommerce_forma_1797511778028.jpg"
                alt="Forma autumn tailoring and leather tote"
                referrerPolicy="no-referrer"
                className="w-full h-[280px] sm:h-[380px] md:h-[440px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Filterable Product Catalogue */}
        <section id="catalogue" className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
          {/* Mobile Search Input */}
          <div className="md:hidden mb-4 flex items-center gap-2 border border-[#DCD6CC] bg-white rounded-full px-4 py-2">
            <Search className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search collection..."
              className="w-full text-xs bg-transparent focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex flex-wrap gap-2">
              {(['All', 'Outerwear', 'Leather Goods', 'Objects'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#18181B] text-white'
                      : 'border border-[#DCD6CC] bg-white hover:border-[#18181B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs text-zinc-500 font-mono-tabular">
              {filteredProducts.length} pieces
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => {
              const wished = wishlist.includes(product.id);
              return (
                <div key={product.id} className="group flex flex-col justify-between bg-white rounded-xl border border-[#E5E0D8] overflow-hidden">
                  <div className="relative overflow-hidden bg-[#ECE8E1]">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-60 sm:h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                      onClick={() => setSelectedProduct(product)}
                    />
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
                      className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <Heart className={`h-4 w-4 ${wished ? 'fill-[#8C6D46] text-[#8C6D46]' : 'text-zinc-700'}`} />
                    </button>
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="text-[11px] text-zinc-500">{product.category}</div>
                      <h3
                        className="text-base font-semibold cursor-pointer hover:underline"
                        onClick={() => setSelectedProduct(product)}
                      >
                        {product.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-sm font-semibold">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          adjustCart(product.id, 1);
                          setCartOpen(true);
                        }}
                        className="text-xs font-semibold text-[#8C6D46] hover:underline cursor-pointer"
                      >
                        + Add to Bag
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Product Detail Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-[#F7F5F2] max-w-xl w-full rounded-2xl overflow-hidden border border-[#DCD6CC] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-[#8C6D46]">{selectedProduct.category}</span>
                <button type="button" onClick={() => setSelectedProduct(null)} className="cursor-pointer">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <h3 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                {selectedProduct.name}
              </h3>
              <p className="text-sm text-zinc-600">{selectedProduct.description}</p>
              <div className="text-xs text-zinc-500">Available tones: {selectedProduct.colors.join(' · ')}</div>
              <div className="flex items-center justify-between pt-3 border-t border-[#E5E0D8]">
                <span className="font-mono-tabular text-lg font-bold">
                  ₹{selectedProduct.price.toLocaleString('en-IN')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    adjustCart(selectedProduct.id, 1);
                    setSelectedProduct(null);
                    setCartOpen(true);
                  }}
                  className="rounded-full bg-[#18181B] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sliding Cart & Demo Checkout Drawer */}
        {cartOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
            <div className="w-full max-w-md bg-[#F7F5F2] h-full p-5 sm:p-6 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                  <h3 className="text-lg font-bold">Shopping Bag ({cartCount})</h3>
                  <button type="button" onClick={() => setCartOpen(false)} className="cursor-pointer">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {cartList.length === 0 ? (
                  <p className="text-sm text-zinc-500 py-10 text-center">Your bag is empty.</p>
                ) : (
                  <div className="divide-y divide-[#E5E0D8] mt-2">
                    {cartList.map((item) => (
                      <div key={item.id} className="py-4 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold">{item.name}</div>
                          <div className="text-xs text-zinc-500 font-mono-tabular">
                            ₹{item.price.toLocaleString('en-IN')}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => adjustCart(item.id, -1)}
                            className="h-7 w-7 rounded border border-[#DCD6CC] flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono-tabular text-xs w-4 text-center">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => adjustCart(item.id, 1)}
                            className="h-7 w-7 rounded border border-[#DCD6CC] flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#E5E0D8] space-y-4">
                <div className="flex justify-between font-bold text-base">
                  <span>Subtotal</span>
                  <span className="font-mono-tabular">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <button
                  type="button"
                  disabled={cartList.length === 0}
                  onClick={() => setCheckoutDone(true)}
                  className="w-full rounded-full bg-[#18181B] py-3 text-xs font-semibold uppercase tracking-wider text-white disabled:opacity-40 cursor-pointer"
                >
                  Complete Demonstration Checkout
                </button>
                {checkoutDone && (
                  <div className="rounded-lg border border-[#8C6D46] bg-white p-3 text-xs text-[#18181B]">
                    Demo checkout completed! No real payment or order was processed.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <footer className="border-t border-[#E5E0D8] py-8 px-4 sm:px-6 mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 text-center">
          <span>Forma Studio · Concept E-Commerce Storefront</span>
          <span>Live Demo built by TheWeb</span>
        </footer>
      </div>
    </DemoShell>
  );
}
