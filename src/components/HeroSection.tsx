import { useRef } from 'react';
import { ArrowDown, ArrowRight, Phone } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SITE_PROFILE } from '../data/portfolioContent';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative z-10 min-h-[calc(100svh-4rem)] flex flex-col justify-between max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-8 pb-8 lg:pt-12 lg:pb-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch my-auto">
        {/* Left Column: Staggered Editorial Typography & Direct Actions */}
        <motion.div
          style={{ y: textY }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-4"
          >
            {SITE_PROFILE.subtitle}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-editorial text-5xl sm:text-6xl xl:text-[5.25rem] font-medium leading-[0.98] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] mb-6 headline-balance"
          >
            {SITE_PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-editorial italic text-2xl sm:text-3xl leading-[1.3] text-[#1C1B19]/90 dark:text-[#F5F1EA]/90 mb-6 max-w-xl headline-balance"
          >
            “{SITE_PROFILE.heroHeadline}”
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-[1.0625rem] leading-relaxed text-[#57534E] dark:text-[#B8B0A4] max-w-xl mb-8"
          >
            {SITE_PROFILE.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 sm:gap-5"
          >
            <motion.a
              href="#gallery"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3.5 text-sm font-medium bg-[#1C1B19] dark:bg-[#F5F1EA] text-[#FAF8F4] dark:text-[#121110] hover:bg-[#33312E] dark:hover:bg-[#E3DBD0] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
            >
              <span>Explore Gallery &amp; Story</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              href={`tel:${SITE_PROFILE.contact.phoneHref}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 text-sm font-medium border border-[#1C1B19]/25 dark:border-[#F5F1EA]/25 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#1E1C19] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
            >
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">{SITE_PROFILE.contact.phoneDisplay}</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column: Main Visual Focus — Portrait of Eifa Mirza with Parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: portraitY }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <figure className="bg-[#FFFDF9] dark:bg-[#1A1816] p-3 sm:p-4 border border-[#1C1B19]/12 dark:border-[#F5F1EA]/14 shadow-[0_24px_60px_-28px_rgba(28,27,25,0.18)] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)] max-w-xl w-full lg:ml-auto">
            <div className="aspect-square w-full overflow-hidden bg-[#EAE2D6] dark:bg-[#26231F]">
              <motion.div style={{ scale: portraitScale }} className="w-full h-full">
                <SafeImage
                  src={SITE_PROFILE.heroPortraitSrc}
                  alt={SITE_PROFILE.heroPortraitAlt}
                  loading="eager"
                  fallbackTitle={SITE_PROFILE.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </motion.div>
            </div>
            <figcaption className="pt-3.5 pb-1 px-1 flex items-center justify-between gap-4 text-xs text-[#57534E] dark:text-[#B8B0A4]">
              <span>{SITE_PROFILE.heroPortraitCaption}</span>
              <span className="tabular-nums text-[#6B655E] dark:text-[#9E968A]">Portrait</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>

      {/* Smooth Scroll-Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="pt-8 flex justify-center"
      >
        <a
          href="#gallery"
          aria-label="Scroll down to photography gallery"
          className="group inline-flex flex-col items-center gap-2 min-h-[48px] px-4 py-2 text-xs tracking-[0.16em] uppercase text-[#57534E] dark:text-[#B8B0A4] hover:text-[#1C1B19] dark:hover:text-[#F5F1EA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F5F1EA]"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-9 h-9 border border-[#1C1B19]/20 dark:border-[#F5F1EA]/25 rounded-full group-hover:border-[#1C1B19]/60 dark:group-hover:border-[#F5F1EA]/60 transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
