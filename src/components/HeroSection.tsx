import { useRef } from 'react';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SITE_PROFILE } from '../data/portfolioContent';
import { ProtectedPortrait } from './ProtectedPortrait';

const MARQUEE_ITEMS = [
  'Educator',
  'Public Speaking Coach',
  'Writer & Blogger',
  'Future Journalist',
  'Model United Nations',
  'Voice for Justice',
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.045]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section id="top" ref={heroRef} className="relative z-10 overflow-hidden">
      <div className="min-h-[calc(100svh-7.5rem)] flex flex-col justify-between max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-8 pb-8 lg:pt-12 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center my-auto">
          {/* Left Column: Masked Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="overflow-hidden mb-4">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#5A554E] dark:text-[#ADA599] font-medium"
              >
                {SITE_PROFILE.subtitle}
              </motion.p>
            </div>

            <div className="overflow-hidden mb-6">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-editorial text-5xl sm:text-6xl xl:text-[5.5rem] font-medium leading-[0.96] tracking-tight text-[#1C1B19] dark:text-[#F4EFE6] headline-balance"
              >
                {SITE_PROFILE.name}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial italic text-2xl sm:text-[1.85rem] leading-[1.32] text-[#1C1B19]/90 dark:text-[#F4EFE6]/90 mb-5 max-w-xl headline-balance"
            >
              “{SITE_PROFILE.heroHeadline}”
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-base leading-[1.75] text-[#5A554E] dark:text-[#ADA599] max-w-lg mb-8"
            >
              {SITE_PROFILE.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <a
                href="#about"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 text-sm font-medium bg-[#1C1B19] dark:bg-[#F4EFE6] text-[#FAF8F4] dark:text-[#0E0D0C] hover:bg-[#34312D] dark:hover:bg-[#E3DBD0] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6]"
              >
                <span>About &amp; Experience</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={SITE_PROFILE.contact.emailHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-medium border border-[#1C1B19]/25 dark:border-[#F4EFE6]/25 text-[#1C1B19] dark:text-[#F4EFE6] hover:bg-[#F1ECE2] dark:hover:bg-[#161513] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6]"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{SITE_PROFILE.contact.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Editorial Magazine Portrait Plate with Crop Registration Marks */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: portraitY }}
            className="lg:col-span-5"
          >
            <figure className="mx-auto w-full max-w-[390px] lg:max-w-none group relative">
              {/* Architectural editorial corner crop marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -left-2 w-3 h-3 border-t border-l border-[#1C1B19]/35 dark:border-[#F4EFE6]/35 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-2 w-3 h-3 border-t border-r border-[#1C1B19]/35 dark:border-[#F4EFE6]/35 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -left-2 w-3 h-3 border-b border-l border-[#1C1B19]/35 dark:border-[#F4EFE6]/35 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 w-3 h-3 border-b border-r border-[#1C1B19]/35 dark:border-[#F4EFE6]/35 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />

              <div className="border border-[#1C1B19]/12 dark:border-[#F4EFE6]/14 p-2.5 sm:p-3 bg-[#FFFDF9] dark:bg-[#161513]">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <motion.div
                    style={{ scale: portraitScale }}
                    className="w-full h-full will-change-transform"
                  >
                    <ProtectedPortrait
                      src={SITE_PROFILE.portraitSrc}
                      alt={SITE_PROFILE.portraitAlt}
                    />
                  </motion.div>
                </div>
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#5A554E] dark:text-[#ADA599] tracking-wide">
                <span>{SITE_PROFILE.portraitPlateLabel}</span>
                <span>© {SITE_PROFILE.name}</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Quiet Editorial Scroll Anchor */}
        <div className="pt-8 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About & Experience"
            className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-xs tracking-[0.16em] uppercase text-[#5A554E] dark:text-[#ADA599] hover:text-[#1C1B19] dark:hover:text-[#F4EFE6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6]"
          >
            <span>Explore</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Quiet Editorial Discipline Ribbon Divider */}
      <div
        aria-hidden="true"
        className="editorial-marquee-wrap border-t border-[#1C1B19]/10 dark:border-[#F4EFE6]/10 bg-[#FAF8F4]/60 dark:bg-[#0E0D0C]/60 py-3.5 overflow-hidden"
      >
        <div className="animate-editorial-marquee text-[11px] tracking-[0.22em] uppercase text-[#5A554E]/80 dark:text-[#ADA599]/80 select-none">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={idx} className="inline-flex items-center gap-6 pr-6 whitespace-nowrap">
                <span>{item}</span>
                <span className="opacity-40">·</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
