import { useState } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_PROFILE } from '../data/portfolioContent';

export function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.contact.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 bg-[#1C1B19] dark:bg-[#0B0A09] text-[#FAF8F4] border-t border-[#FAF8F4]/10 py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.18em] uppercase text-[#C8C0B4] font-medium mb-3">
            Direct Contact
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-[#FAF8F4] mb-5 headline-balance">
            Connect Directly with Eifa Mirza
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#D6CFC5] max-w-xl mx-auto mb-10">
            For coaching, classes, motivational speaking invitations, or direct guidance, reach out by phone or WhatsApp.
          </p>

          <motion.a
            href={`tel:${SITE_PROFILE.contact.phoneHref}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-3 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl text-[#FAF8F4] hover:text-[#E3DBD0] transition-colors tabular-nums mb-10"
          >
            <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-[#C8C0B4]" />
            <span>{SITE_PROFILE.contact.phoneDisplay}</span>
          </motion.a>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <motion.a
              href={`tel:${SITE_PROFILE.contact.phoneHref}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 text-sm font-medium bg-[#FAF8F4] text-[#1C1B19] hover:bg-[#E3DBD0] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </motion.a>

            <motion.a
              href={`https://wa.me/${SITE_PROFILE.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3.5 text-sm font-medium border border-[#FAF8F4]/30 text-[#FAF8F4] hover:bg-[#FAF8F4]/10 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyPhone}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Copy phone number"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3.5 text-sm font-medium border border-[#FAF8F4]/25 text-[#D6CFC5] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedPhone ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Copied Number</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Number</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
