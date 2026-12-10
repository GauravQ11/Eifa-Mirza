import { SITE_PROFILE } from '../data/portfolioContent';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#141311] dark:bg-[#070606] text-[#B5ADA1] border-t border-[#FAF8F4]/10 py-10 pb-20 sm:pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-serif-editorial text-2xl text-[#FAF8F4]">
            {SITE_PROFILE.name}
          </p>
          <p className="text-xs text-[#9E968A] mt-1">
            {SITE_PROFILE.subtitle}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B5ADA1]"
        >
          <a href="#gallery" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
            Gallery
          </a>
          <a href="#about" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
            About
          </a>
          <a href="#philosophy" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
            Philosophy
          </a>
          <a href="#speaking" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
            Speaking
          </a>
          <a href="#coaching" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
            Coaching
          </a>
          <a href="#contact" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
            Contact
          </a>
        </nav>

        <p className="text-xs text-[#8E877D] tabular-nums">
          © {currentYear} {SITE_PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
