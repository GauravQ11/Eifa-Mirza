import { motion } from 'motion/react';
import { ABOUT_EXPERIENCE } from '../data/portfolioContent';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 bg-[#F1ECE2]/70 dark:bg-[#161513] border-y border-[#1C1B19]/10 dark:border-[#F4EFE6]/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative & Journalism Direction */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs tracking-[0.18em] uppercase text-[#5A554E] dark:text-[#ADA599] font-medium mb-3">
              {ABOUT_EXPERIENCE.eyebrow}
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.1] tracking-tight text-[#1C1B19] dark:text-[#F4EFE6] mb-6 headline-balance">
              {ABOUT_EXPERIENCE.headline}
            </h2>

            <div className="space-y-4 text-base leading-[1.75] text-[#44403C] dark:text-[#D5CEC3]">
              {ABOUT_EXPERIENCE.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Tactile Hairline Ledger */}
          <div className="lg:col-span-6 divide-y divide-[#1C1B19]/12 dark:divide-[#F4EFE6]/12 border-y border-[#1C1B19]/12 dark:border-[#F4EFE6]/12">
            {ABOUT_EXPERIENCE.ledger.map((entry, idx) => (
              <motion.div
                key={entry.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group py-6 first:pt-5 last:pb-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline transition-colors duration-200 hover:bg-[#FAF8F4]/45 dark:hover:bg-[#1E1C19]/55 px-2 -mx-2"
              >
                <div className="sm:col-span-4 flex items-center gap-2.5 text-xs tracking-[0.12em] uppercase text-[#5A554E] dark:text-[#ADA599]">
                  <span className="tabular-nums transition-transform duration-200 group-hover:translate-x-0.5">
                    {entry.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.label}</span>
                </div>

                <div className="sm:col-span-8">
                  <h3 className="font-serif-editorial text-2xl font-medium text-[#1C1B19] dark:text-[#F4EFE6] leading-snug mb-1.5 transition-transform duration-200 group-hover:translate-x-0.5">
                    {entry.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5A554E] dark:text-[#ADA599]">
                    {entry.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
