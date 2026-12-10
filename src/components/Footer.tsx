import { COPYRIGHT_NOTICE, SITE_PROFILE } from '../data/portfolioContent';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#141311] dark:bg-[#070606] text-[#B5ADA1] border-t border-[#FAF8F4]/10 py-8 pb-20 sm:pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 space-y-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="font-serif-editorial text-2xl text-[#FAF8F4]">
              {SITE_PROFILE.name}
            </p>
            <p className="text-xs text-[#9E968A] mt-0.5">
              {SITE_PROFILE.subtitle}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B5ADA1]"
          >
            <a href="#story" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
              My Story
            </a>
            <a href="#about" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
              About &amp; Experience
            </a>
            <a href="#passions" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
              Passions &amp; MUN
            </a>
            <a href="#contact" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
              Contact
            </a>
          </nav>

          <p className="text-xs text-[#8E877D] tabular-nums">
            © {currentYear} {SITE_PROFILE.name}. All rights reserved.
          </p>
        </div>

        <p className="text-[11px] text-[#8E877D] border-t border-[#FAF8F4]/8 pt-4 leading-relaxed">
          {COPYRIGHT_NOTICE}
        </p>
      </div>
    </footer>
  );
}
