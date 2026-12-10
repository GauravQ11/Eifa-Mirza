import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { COACHING_SECTION, SITE_PROFILE } from '../data/portfolioContent';

export function CoachingSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="coaching"
      className="relative z-10 py-20 sm:py-24 lg:py-32 max-w-6xl mx-auto px-5 sm:px-6 md:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#FFFDF9] dark:bg-[#1A1816] border border-[#1C1B19]/12 dark:border-[#F5F1EA]/12 p-7 sm:p-12 lg:p-16 text-center"
      >
        <p className="text-xs tracking-[0.18em] uppercase text-[#57534E] dark:text-[#B8B0A4] font-medium mb-3">
          {COACHING_SECTION.eyebrow}
        </p>

        <h2 className="font-serif-editorial text-4xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-[#1C1B19] dark:text-[#F5F1EA] mb-5 headline-balance">
          {COACHING_SECTION.headline}
        </h2>

        <p className="text-base sm:text-lg leading-relaxed text-[#57534E] dark:text-[#B8B0A4] max-w-xl mx-auto mb-8">
          {COACHING_SECTION.description}
        </p>

        <p className="font-serif-editorial text-2xl sm:text-4xl font-medium text-[#1C1B19] dark:text-[#F5F1EA] break-all mb-8">
          {SITE_PROFILE.contact.email}
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
          <motion.a
            href={`${SITE_PROFILE.contact.emailHref}?subject=${encodeURIComponent('Coaching & Classes Enquiry')}`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 text-sm font-medium bg-[#1C1B19] dark:bg-[#F5F1EA] text-[#FAF8F4] dark:text-[#121110] hover:bg-[#33312E] dark:hover:bg-[#E3DBD0] transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>Email for Coaching</span>
          </motion.a>

          <motion.button
            type="button"
            onClick={handleCopyEmail}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Copy email address"
            className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 text-sm font-medium border border-[#1C1B19]/25 dark:border-[#F5F1EA]/25 text-[#1C1B19] dark:text-[#F5F1EA] hover:bg-[#F1ECE2] dark:hover:bg-[#26231F] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 shrink-0" />
                <span>Copied Email</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" />
                <span>Copy Email</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
