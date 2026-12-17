import { useState } from 'react';
import { motion } from 'motion/react';
import { FOCUS_AREAS } from '../data/portfolioContent';

export function PassionsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  return (
    <section
      id="focus"
      className="relative z-10 py-16 sm:py-20 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8 md:px-12"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12"
      >
        <div className="lg:col-span-7">
          <p className="text-xs tracking-[0.18em] uppercase text-[#5A554E] dark:text-[#ADA599] font-medium mb-2.5">
            {FOCUS_AREAS.eyebrow}
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.1] tracking-tight text-[#1C1B19] dark:text-[#F4EFE6] headline-balance">
            {FOCUS_AREAS.headline}
          </h2>
        </div>
        <p className="lg:col-span-5 text-base leading-relaxed text-[#5A554E] dark:text-[#ADA599]">
          {FOCUS_AREAS.intro}
        </p>
      </motion.div>

      {/* Editorial 2x2 Index with Spotlight Focus & Animated Hairlines */}
      <div
        onMouseLeave={() => setHoveredIndex(null)}
        className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
      >
        {FOCUS_AREAS.items.map((item, idx) => {
          const isDimmed = hoveredIndex !== null && hoveredIndex !== item.index;
          const isHighlighted = hoveredIndex === item.index;

          return (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setHoveredIndex(item.index)}
              onFocus={() => setHoveredIndex(item.index)}
              onBlur={() => setHoveredIndex(null)}
              tabIndex={0}
              className={`relative border-t border-[#1C1B19]/15 dark:border-[#F4EFE6]/15 pt-6 outline-none transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1B19] dark:focus-visible:outline-[#F4EFE6] ${
                isDimmed ? 'md:opacity-45' : 'opacity-100'
              }`}
            >
              {/* Crisp animated top hairline accent on hover/focus */}
              <span
                aria-hidden="true"
                className={`absolute top-[-1px] left-0 h-px bg-[#1C1B19] dark:bg-[#F4EFE6] transition-all duration-300 ease-out ${
                  isHighlighted ? 'w-full' : 'w-0'
                }`}
              />

              <div className="flex items-center gap-2 text-xs text-[#5A554E] dark:text-[#ADA599] tracking-[0.12em] uppercase mb-2.5">
                <span className="tabular-nums">{item.index}</span>
                <span aria-hidden="true">·</span>
                <span>{item.category}</span>
              </div>
              <h3 className="font-serif-editorial text-2xl sm:text-[1.75rem] font-medium text-[#1C1B19] dark:text-[#F4EFE6] mb-2.5 leading-snug transition-transform duration-300 ease-out">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#5A554E] dark:text-[#ADA599]">
                {item.summary}
              </p>
            </motion.article>
          );
        })}
      </div>

      {/* Subtle Single-Line Personal Note */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 pt-6 border-t border-[#1C1B19]/12 dark:border-[#F4EFE6]/12 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
      >
        <span className="text-xs tracking-[0.14em] uppercase text-[#5A554E] dark:text-[#ADA599] shrink-0">
          {FOCUS_AREAS.personalNote.label} · {FOCUS_AREAS.personalNote.title}
        </span>
        <p className="text-sm text-[#5A554E] dark:text-[#ADA599] leading-relaxed">
          {FOCUS_AREAS.personalNote.detail}
        </p>
      </motion.div>
    </section>
  );
}
