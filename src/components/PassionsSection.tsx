import { motion } from 'motion/react';
import { PASSIONS_ACHIEVEMENTS } from '../data/portfolioContent';

export function PassionsSection() {
  return (
    <section
      id="passions"
      className="relative z-10 py-16 sm:py-20 lg:py-24 max-w-7xl mx-auto px-5 sm:px-6 md:px-10"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mb-10 sm:mb-12"
      >
        <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-2.5">
          {PASSIONS_ACHIEVEMENTS.eyebrow}
        </p>
        <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] mb-4 headline-balance">
          {PASSIONS_ACHIEVEMENTS.headline}
        </h2>
        <p className="text-base leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
          {PASSIONS_ACHIEVEMENTS.intro}
        </p>
      </motion.div>

      {/* 4 Combined Boxes: Writing & Blogging, Public Speaking, MUN, Social Causes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PASSIONS_ACHIEVEMENTS.items.map((item, idx) => (
          <motion.article
            key={item.number}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
              duration: 0.5,
              delay: idx * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -4 }}
            className="bg-[#FFFDF9] dark:bg-[#1A1816] border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 p-6 transition-shadow hover:shadow-[0_14px_34px_-22px_rgba(28,27,25,0.22)]"
          >
            <span className="text-xs text-[#6B655E] dark:text-[#9E968A] tabular-nums block mb-2">
              {item.number}.
            </span>
            <h3 className="font-serif-editorial text-2xl font-medium text-[#1C1B19] dark:text-[#F5F1EA] mb-2 leading-snug">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
              {item.summary}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
