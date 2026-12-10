import { motion } from 'motion/react';
import { ABOUT_SECTION } from '../data/portfolioContent';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 bg-[#F1ECE2]/90 dark:bg-[#1E1C19]/92 border-y border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Biography */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-3">
                {ABOUT_SECTION.eyebrow}
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] mb-8 headline-balance">
                {ABOUT_SECTION.headline}
              </h2>
            </motion.div>

            <div className="space-y-5 text-base sm:text-[1.0625rem] leading-[1.75] text-[#44403C] dark:text-[#CFC8BC]">
              {ABOUT_SECTION.paragraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Right Column: Personality & Multi-Disciplinary Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:pt-8">
            {ABOUT_SECTION.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="bg-[#FFFDF9] dark:bg-[#1A1816] border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 p-6 sm:p-7 transition-shadow hover:shadow-[0_14px_34px_-22px_rgba(28,27,25,0.22)]"
              >
                <span className="text-xs text-[#6B655E] dark:text-[#9E968A] tabular-nums block mb-2">
                  {pillar.number}.
                </span>
                <h3 className="font-serif-editorial text-2xl font-medium text-[#1C1B19] dark:text-[#F5F1EA] mb-2.5 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
                  {pillar.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
