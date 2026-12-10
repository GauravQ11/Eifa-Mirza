import { motion } from 'motion/react';
import { TEACHING_PHILOSOPHY } from '../data/portfolioContent';

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative z-10 py-16 sm:py-20 lg:py-24 max-w-7xl mx-auto px-5 sm:px-6 md:px-10"
    >
      {/* Compact Header & Theme Quote */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mb-10 sm:mb-12"
      >
        <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-3">
          Teaching Philosophy
        </p>
        <blockquote className="font-serif-editorial text-3xl sm:text-4xl font-medium leading-[1.16] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] headline-balance">
          “{TEACHING_PHILOSOPHY.quote}”
        </blockquote>
      </motion.div>

      {/* Editorial Boxes Matching Upper Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {TEACHING_PHILOSOPHY.principles.map((item, idx) => (
          <motion.div
            key={item.index}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
              duration: 0.5,
              delay: idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -4 }}
            className="bg-[#FFFDF9] dark:bg-[#1A1816] border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 p-6 transition-shadow hover:shadow-[0_14px_34px_-22px_rgba(28,27,25,0.22)]"
          >
            <span className="text-xs text-[#6B655E] dark:text-[#9E968A] tabular-nums block mb-2">
              {item.index}.
            </span>
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-medium text-[#1C1B19] dark:text-[#F5F1EA] mb-2 leading-snug">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B0A4]">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
