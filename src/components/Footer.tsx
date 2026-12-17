import { COPYRIGHT_NOTICE, NAV_LINKS, SITE_PROFILE } from '../data/portfolioContent';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#141311] dark:bg-[#050504] text-[#ADA599] border-t border-[#FAF8F4]/10 py-9">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 space-y-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <a
              href="#top"
              className="font-serif-editorial text-2xl text-[#FAF8F4] hover:opacity-85 transition-opacity"
            >
              {SITE_PROFILE.name}
            </a>
            <p className="text-xs text-[#9B9387] mt-0.5">{SITE_PROFILE.subtitle}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs text-[#C4BCB0]"
          >
            <a href="#top" className="py-1.5 hover:text-[#FAF8F4] transition-colors">
              Home
            </a>
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-1.5 hover:text-[#FAF8F4] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-[#9B9387] tabular-nums">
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
