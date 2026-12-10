import { useEffect, useState } from 'react';
import { Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { SITE_PROFILE } from '../data/portfolioContent';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Speaking', href: '#speaking' },
  { label: 'Coaching', href: '#coaching' },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F4]/92 dark:bg-[#121110]/92 backdrop-blur-md border-b border-[#1C1B19]/10 dark:border-[#F5F1EA]/12'
          : 'bg-[#FAF8F4]/75 dark:bg-[#121110]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
        >
          {SITE_PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line text nav links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#57534E] dark:text-[#B8B0A4]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 hover:text-[#1C1B19] dark:hover:text-[#F5F1EA] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-px after:w-0 after:bg-[#1C1B19] dark:after:bg-[#F5F1EA] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action (Scroll to Contact / Direct Phone) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 text-xs font-medium tracking-wide bg-[#1C1B19] dark:bg-[#F5F1EA] text-[#FAF8F4] dark:text-[#121110] hover:bg-[#33312E] dark:hover:bg-[#E3DBD0] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="tabular-nums">{SITE_PROFILE.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#1E1C19] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full bg-[#1C1B19]/70 dark:bg-[#F5F1EA]/70 origin-left"
      />

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 bg-[#FAF8F4] dark:bg-[#121110] px-5 sm:px-6 py-5 space-y-1 shadow-xl"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-center min-h-[48px] px-2 text-base font-medium text-[#1C1B19] dark:text-[#F5F1EA] border-b border-[#1C1B19]/8 dark:border-[#F5F1EA]/10"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="flex items-center min-h-[48px] px-2 text-base font-medium text-[#1C1B19] dark:text-[#F5F1EA] border-b border-[#1C1B19]/8 dark:border-[#F5F1EA]/10"
            >
              Contact
            </a>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${SITE_PROFILE.contact.phoneHref}`}
                onClick={handleLinkClick}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-medium bg-[#1C1B19] dark:bg-[#F5F1EA] text-[#FAF8F4] dark:text-[#121110]"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">Call {SITE_PROFILE.contact.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-medium border border-[#1C1B19]/20 dark:border-[#F5F1EA]/25 text-[#1C1B19] dark:text-[#F5F1EA] cursor-pointer"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
