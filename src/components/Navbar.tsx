import { useEffect, useState } from 'react';
import { Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { NAV_LINKS, SITE_PROFILE } from '../data/portfolioContent';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F4]/95 dark:bg-[#0E0D0C]/95 backdrop-blur-md border-b border-[#1C1B19]/10 dark:border-[#F4EFE6]/12'
          : 'bg-[#FAF8F4]/80 dark:bg-[#0E0D0C]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Editorial Brand Wordmark */}
        <a
          href="#top"
          className="font-serif-editorial text-2xl font-medium tracking-tight text-[#1C1B19] dark:text-[#F4EFE6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6]"
        >
          {SITE_PROFILE.name}
        </a>

        {/* Zone 2: Clean Single-Line Nav with Active Scroll Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A554E] dark:text-[#ADA599]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-2 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6] ${
                  isActive
                    ? 'text-[#1C1B19] dark:text-[#F4EFE6]'
                    : 'hover:text-[#1C1B19] dark:hover:text-[#F4EFE6]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 right-0 bottom-1 h-px bg-[#1C1B19] dark:bg-[#F4EFE6]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Direct Email Action + Integrated Theme Switch + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 border border-[#1C1B19]/15 dark:border-[#F4EFE6]/16 text-[#1C1B19] dark:text-[#F4EFE6] hover:bg-[#F1ECE2] dark:hover:bg-[#161513] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6]"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={SITE_PROFILE.contact.emailHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2 text-xs font-medium tracking-wide bg-[#1C1B19] dark:bg-[#F4EFE6] text-[#FAF8F4] dark:text-[#0E0D0C] hover:bg-[#34312D] dark:hover:bg-[#E3DBD0] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6]"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span>{SITE_PROFILE.contact.email}</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1B19] dark:text-[#F4EFE6] hover:bg-[#F1ECE2] dark:hover:bg-[#161513] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Hairline Reading Progress */}
      <motion.div
        style={{ scaleX }}
        className="h-px w-full bg-[#1C1B19]/55 dark:bg-[#F4EFE6]/55 origin-left"
      />

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-t border-[#1C1B19]/10 dark:border-[#F4EFE6]/12 bg-[#FAF8F4] dark:bg-[#0E0D0C] px-5 sm:px-8 py-5 space-y-1 shadow-xl"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-center min-h-[48px] px-1 text-base font-medium text-[#1C1B19] dark:text-[#F4EFE6] border-b border-[#1C1B19]/8 dark:border-[#F4EFE6]/10"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-4">
              <a
                href={SITE_PROFILE.contact.emailHref}
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-medium bg-[#1C1B19] dark:bg-[#F4EFE6] text-[#FAF8F4] dark:text-[#0E0D0C]"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{SITE_PROFILE.contact.email}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
