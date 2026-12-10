import { useRef } from 'react';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SITE_PROFILE } from '../data/portfolioContent';
import { ProtectedPortrait } from './ProtectedPortrait';

const HERO_HIGHLIGHTS = [
  { label: 'Education', value: 'Teaching & Mentorship' },
  { label: 'Coaching', value: 'Public Speaking & Clarity' },
  { label: 'Writing', value: 'Blogging & Real-Life Stories' },
  { label: 'Ambition', value: 'Future Journalist' },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative z-10 min-h-[calc(100svh-5rem)] flex flex-col justify-between max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-6 pb-6 lg:pt-10 lg:pb-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
        {/* Left Column: Name, Professional Introduction & Short Tagline */}
        <motion.div
          style={{ y: textY }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-3"
          >
            {SITE_PROFILE.subtitle}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-editorial text-5xl sm:text-6xl xl:text-[5.25rem] font-medium leading-[0.98] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] mb-5 headline-balance"
          >
            {SITE_PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-editorial italic text-2xl sm:text-[1.75rem] leading-[1.3] text-[#1C1B19]/90 dark:text-[#F5F1EA]/90 mb-4 max-w-xl headline-balance"
          >
            “{SITE_PROFILE.heroHeadline}”
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-base leading-relaxed text-[#57534E] dark:text-[#B8B0A4] max-w-lg mb-7"
          >
            {SITE_PROFILE.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <motion.a
              href="#about"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 text-sm font-medium bg-[#1C1B19] dark:bg-[#F5F1EA] text-[#FAF8F4] dark:text-[#121110] hover:bg-[#33312E] dark:hover:bg-[#E3DBD0] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
            >
              <span>About &amp; Experience</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              href={SITE_PROFILE.contact.emailHref}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-medium border border-[#1C1B19]/25 dark:border-[#F5F1EA]/25 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#1E1C19] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{SITE_PROFILE.contact.email}</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column: Canvas-Rendered Protected Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: portraitY }}
          className="lg:col-span-5"
        >
          <figure className="mx-auto w-full max-w-[380px] lg:max-w-none bg-[#FFFDF9] dark:bg-[#1A1816] p-3 border border-[#1C1B19]/12 dark:border-[#F5F1EA]/14 shadow-[0_24px_60px_-28px_rgba(28,27,25,0.2)] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)]">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#EAE2D6] dark:bg-[#26231F]">
              <ProtectedPortrait
                src={SITE_PROFILE.portraitSrc}
                alt={SITE_PROFILE.portraitAlt}
              />
            </div>
            <figcaption className="pt-3 px-1 flex items-center justify-between text-xs text-[#6B655E] dark:text-[#9E968A]">
              <span>Protected Portrait</span>
              <span>© {SITE_PROFILE.name}</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>

      {/* Focus & Craft Horizontal Overview Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 pt-6 border-t border-[#1C1B19]/10 dark:border-[#F5F1EA]/12"
      >
        <p className="text-[11px] tracking-[0.18em] uppercase text-[#6B655E] dark:text-[#9E968A] font-medium mb-3">
          Focus &amp; Craft
        </p>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <dt className="text-xs uppercase tracking-[0.12em] text-[#6B655E] dark:text-[#9E968A] mb-0.5">
                {item.label}
              </dt>
              <dd className="font-serif-editorial text-xl font-medium text-[#1C1B19] dark:text-[#F5F1EA]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* Smooth Scroll-Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="pt-5 flex justify-center"
      >
        <a
          href="#story"
          aria-label="Scroll down to floating story clouds"
          className="group inline-flex flex-col items-center gap-1.5 min-h-[44px] px-4 py-1.5 text-xs tracking-[0.16em] uppercase text-[#57534E] dark:text-[#B8B0A4] hover:text-[#1C1B19] dark:hover:text-[#F5F1EA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-8 h-8 border border-[#1C1B19]/20 dark:border-[#F5F1EA]/25 rounded-full group-hover:border-[#1C1B19]/60 dark:group-hover:border-[#F5F1EA]/60 transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
