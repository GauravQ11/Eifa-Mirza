import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_PROFILE } from '../data/portfolioContent';

export function ContactSection() {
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
      id="contact"
      className="relative z-10 bg-[#1C1B19] dark:bg-[#0B0A09] text-[#FAF8F4] border-t border-[#FAF8F4]/10 py-16 sm:py-20"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.18em] uppercase text-[#C8C0B4] font-medium mb-2.5">
            Contact
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-[#FAF8F4] mb-4 headline-balance">
            Connect with Me
          </h2>
          <p className="text-base leading-relaxed text-[#D6CFC5] max-w-lg mx-auto mb-8">
            For public speaking coaching, talks, writing collaborations, or educational guidance, feel free to reach out to me by email.
          </p>

          <motion.a
            href={SITE_PROFILE.contact.emailHref}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-3 font-serif-editorial text-3xl sm:text-4xl text-[#FAF8F4] hover:text-[#E3DBD0] transition-colors break-all mb-8"
          >
            <Mail className="w-6 h-6 text-[#C8C0B4] shrink-0" />
            <span>{SITE_PROFILE.contact.email}</span>
          </motion.a>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
            <motion.a
              href={SITE_PROFILE.contact.emailHref}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 text-sm font-medium bg-[#FAF8F4] text-[#1C1B19] hover:bg-[#E3DBD0] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Send Email</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Copy email address"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-medium border border-[#FAF8F4]/25 text-[#D6CFC5] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10 transition-colors cursor-pointer whitespace-nowrap"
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
      </div>
    </section>
  );
}
