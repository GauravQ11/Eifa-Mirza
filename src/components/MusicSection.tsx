import { Music } from 'lucide-react';
import { motion } from 'motion/react';
import { MUSIC_SECTION } from '../data/portfolioContent';
import { SafeImage } from './SafeImage';

export function MusicSection() {
  return (
    <section
      id="music"
      className="relative z-10 bg-[#F1ECE2]/85 dark:bg-[#1E1C19]/92 border-y border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 py-20 lg:py-28"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Quiet Acoustic Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5"
          >
            <div className="bg-[#FFFDF9] dark:bg-[#1A1816] p-3 border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6] dark:bg-[#26231F]">
                <SafeImage
                  src={MUSIC_SECTION.imageSrc}
                  alt={MUSIC_SECTION.imageAlt}
                  loading="lazy"
                  fallbackTitle="Music & Singing"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>

          {/* Subtle Personal Note on Singing */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7"
          >
            <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-3">
              {MUSIC_SECTION.eyebrow}
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#1C1B19] dark:text-[#F5F1EA] mb-5 headline-balance">
              {MUSIC_SECTION.headline}
            </h2>
            <p className="text-base leading-[1.75] text-[#44403C] dark:text-[#CFC8BC] mb-8 max-w-xl">
              {MUSIC_SECTION.description}
            </p>

            {/* Future Audio / Video Recording Slot with Subtle Animated Cadence */}
            <div className="bg-[#FFFDF9] dark:bg-[#1A1816] border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 p-5 sm:p-6 flex items-start gap-4">
              <div className="w-11 h-11 shrink-0 border border-[#1C1B19]/15 dark:border-[#F5F1EA]/18 bg-[#FAF8F4] dark:bg-[#121110] flex items-center justify-center text-[#1C1B19] dark:text-[#F5F1EA]">
                <Music className="w-4 h-4" strokeWidth={1.6} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif-editorial text-xl font-medium text-[#1C1B19] dark:text-[#F5F1EA]">
                    {MUSIC_SECTION.archiveTitle}
                  </h3>
                  {/* Minimalist ambient cadence bars */}
                  <div className="flex items-end gap-1 h-4" aria-hidden="true">
                    {[0.6, 1, 0.45, 0.85].map((scale, i) => (
                      <motion.span
                        key={i}
                        animate={{ scaleY: [scale, 0.35, 1, scale] }}
                        transition={{
                          duration: 1.6 + i * 0.22,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="w-[2px] h-full bg-[#1C1B19]/45 dark:bg-[#F5F1EA]/45 origin-bottom"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#57534E] dark:text-[#B8B0A4] mt-1 leading-relaxed">
                  {MUSIC_SECTION.archiveStatus}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
