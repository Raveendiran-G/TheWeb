import { ArrowUp, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { useTheme } from '../context/ThemeContext';
import { Wordmark } from './Navbar';

export function Footer() {
  const { theme, toggleTheme } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 dark:border-[#252525] bg-[#FAFAFA] dark:bg-[#080808] text-[#080808] dark:text-white pt-16 md:pt-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-16 border-b border-zinc-200 dark:border-[#252525]">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block text-2xl">
              <Wordmark />
            </Link>
            <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA] max-w-sm">
              {SITE_CONFIG.tagline} Custom-built digital experiences, web applications, and brand identities tailored for ambitious businesses.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#525252] dark:text-[#A1A1AA] mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link to="/#process" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#525252] dark:text-[#A1A1AA] mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/services/web-development" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Website Development
                  </Link>
                </li>
                <li>
                  <Link to="/services/ui-ux-design" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    UI/UX Design
                  </Link>
                </li>
                <li>
                  <Link to="/services/branding" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Branding
                  </Link>
                </li>
                <li>
                  <Link to="/services/ecommerce" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    E-Commerce
                  </Link>
                </li>
                <li>
                  <Link to="/services/web-applications" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Web Applications
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#525252] dark:text-[#A1A1AA] mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/demos" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Live Demos
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/estimate" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    Cost Estimator
                  </Link>
                </li>
                <li>
                  <Link to="/#faq" className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors">
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#525252] dark:text-[#A1A1AA] mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.social.email}
                    className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#4F46E5] dark:hover:text-[#6366F1] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 text-xs text-[#525252] dark:text-[#A1A1AA]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} TheWeb. All rights reserved.</span>
            <Link to="/privacy" className="hover:text-[#080808] dark:hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#080808] dark:hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-[#252525] px-3 py-1.5 hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-[#252525] px-3 py-1.5 hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="pt-4 pb-2 select-none pointer-events-none" aria-hidden="true">
          <div className="font-display font-extrabold tracking-[-0.055em] leading-[0.82] text-[22vw] sm:text-[18vw] lg:text-[15.5vw] text-center text-[#080808]/[0.06] dark:text-white/[0.06]">
            TheWeb
          </div>
        </div>
      </div>
    </footer>
  );
}
