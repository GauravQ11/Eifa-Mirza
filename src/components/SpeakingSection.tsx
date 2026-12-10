import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_PROFILE, SPEAKING_SECTION } from '../data/portfolioContent';

export function SpeakingSection() {
  return (
    <section
      id="speaking"
      className="relative z-10 border-t border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 py-20 sm:py-24 lg:py-28 max-w-7xl mx-auto px-5 sm:px-6 md:px-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Speaking Approach & Direct Phone/WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-3">
            {SPEAKING_SECTION.eyebrow}
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] mb-6 headline-balance">
            {SPEAKING_SECTION.headline}
          </h2>

          <p className="text-base sm:text-[1.0625rem] leading-[1.75] text-[#44403C] dark:text-[#CFC8BC] mb-8">
            {SPEAKING_SECTION.approach}
          </p>

          {/* Speaking Themes */}
          <div className="mb-8 pt-6 border-t border-[#1C1B19]/10 dark:border-[#F5F1EA]/12">
            <h3 className="text-xs tracking-[0.16em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-4">
              Key Speaking Themes
            </h3>
            <ul className="space-y-3">
              {SPEAKING_SECTION.themes.map((theme, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex items-baseline gap-4 text-sm sm:text-base text-[#1C1B19] dark:text-[#F5F1EA]"
                >
                  <span className="text-xs text-[#6B655E] dark:text-[#9E968A] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{theme}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
            <motion.a
              href={`tel:${SITE_PROFILE.contact.phoneHref}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3.5 text-sm font-medium bg-[#1C1B19] dark:bg-[#F5F1EA] text-[#FAF8F4] dark:text-[#121110] hover:bg-[#33312E] dark:hover:bg-[#E3DBD0] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">Call {SITE_PROFILE.contact.phoneDisplay}</span>
            </motion.a>

            <motion.a
              href={`https://wa.me/${SITE_PROFILE.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3.5 text-sm font-medium border border-[#1C1B19]/25 dark:border-[#F5F1EA]/25 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#1E1C19] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Speaking Invite on WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Right: Motivational Thoughts & Editable Event Slots */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          {SPEAKING_SECTION.quotes.map((quote, idx) => (
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 bg-[#F1ECE2]/75 dark:bg-[#1E1C19] border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 font-serif-editorial italic text-xl sm:text-2xl text-[#1C1B19] dark:text-[#F5F1EA] leading-snug"
            >
              “{quote}”
            </motion.blockquote>
          ))}

          {/* Editable Event Details */}
          <div className="bg-[#FFFDF9] dark:bg-[#1A1816] border border-[#1C1B19]/10 dark:border-[#F5F1EA]/12 p-6 sm:p-8">
            <p className="text-xs tracking-[0.16em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-4">
              Speaking Engagements (Editable Schedule)
            </p>
            <div className="divide-y divide-[#1C1B19]/10 dark:divide-[#F5F1EA]/12">
              {SPEAKING_SECTION.events.map((ev) => (
                <div key={ev.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 text-xs text-[#6B655E] dark:text-[#9E968A] mb-1">
                    <span>{ev.format}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ev.dateLabel}</span>
                  </div>
                  <h4 className="font-serif-editorial text-xl font-medium text-[#1C1B19] dark:text-[#F5F1EA]">
                    {ev.title}
                  </h4>
                  <p className="text-sm text-[#57534E] dark:text-[#B8B0A4]">{ev.venue}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
