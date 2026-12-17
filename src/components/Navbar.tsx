import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { MagneticButton } from './MagneticButton';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our Work', to: '/work' },
  { label: 'Live Demos', to: '/demos' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About Us', to: '/about' },
];

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display font-bold tracking-[-0.04em] text-[#080808] dark:text-white select-none ${className}`}>
      The<span className="font-normal">Web</span>
    </span>
  );
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? 'bg-[#FAFAFA]/85 dark:bg-[#080808]/85 backdrop-blur-md border-b border-zinc-200 dark:border-[#252525]'
            : 'bg-[#FAFAFA]/60 dark:bg-[#080808]/60 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
          <Link
            to="/"
            aria-label="TheWeb Home"
            className="text-xl md:text-2xl whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-sm"
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-sm ${
                    isActive
                      ? 'text-[#080808] dark:text-white'
                      : 'text-[#525252] hover:text-[#080808] dark:text-[#A1A1AA] dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#4F46E5] dark:bg-[#6366F1]"
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#121212] text-[#080808] dark:text-white hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <MagneticButton
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#080808] dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-[#080808] hover:bg-[#4F46E5] dark:hover:bg-[#6366F1] dark:hover:text-white transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#121212] text-[#080808] dark:text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAFAFA] dark:bg-[#080808] px-6 py-6 lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <Link to="/" onClick={() => setMobileOpen(false)} className="text-2xl">
                <Wordmark />
              </Link>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#121212]"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 dark:border-[#252525] bg-[#F0F0F0] dark:bg-[#121212]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <nav aria-label="Mobile Navigation" className="my-10 flex flex-col gap-3">
              {[...NAV_ITEMS, { label: 'Cost Estimator', to: '/estimate' }, { label: 'Contact', to: '/contact' }].map(
                (item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3 border-b border-zinc-200 dark:border-[#252525] font-display text-2xl font-semibold ${
                          isActive ? 'text-[#4F46E5] dark:text-[#6366F1]' : 'text-[#080808] dark:text-white'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-50" />
                    </NavLink>
                  </motion.div>
                ),
              )}
            </nav>

            <div className="pt-4">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-6 py-4 text-base font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
