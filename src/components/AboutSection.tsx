import { motion } from 'motion/react';
import { ABOUT_EXPERIENCE } from '../data/portfolioContent';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 bg-[#F1ECE2]/90 dark:bg-[#1E1C19]/92 border-y border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Journalism Dream & Personal Journey */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-2.5">
                {ABOUT_EXPERIENCE.eyebrow}
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] mb-6 headline-balance">
                {ABOUT_EXPERIENCE.headline}
              </h2>
            </motion.div>

            <div className="space-y-4 text-base leading-[1.72] text-[#44403C] dark:text-[#CFC8BC]">
              {ABOUT_EXPERIENCE.storyParagraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Right Column: Teaching Experience & Current Coaching Role */}
          <div className="lg:col-span-6 space-y-4">
            {ABOUT_EXPERIENCE.experienceCards.map((card, idx) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -2 }}
                className="bg-[#FFFDF9] dark:bg-[#1A1816] border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 p-5 sm:p-6 transition-shadow hover:shadow-[0_14px_30px_-22px_rgba(28,27,25,0.2)]"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E] dark:text-[#9E968A] font-medium mb-1.5">
                  {card.label}
                </p>
                <h3 className="font-serif-editorial text-2xl font-medium text-[#1C1B19] dark:text-[#F5F1EA] leading-snug mb-1.5">
                  {card.value}
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
                  {card.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
