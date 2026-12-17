import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_INFO, SITE_PROFILE } from '../data/portfolioContent';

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
      className="relative z-10 bg-[#1C1B19] dark:bg-[#080707] text-[#FAF8F4] border-t border-[#1C1B19]/10 dark:border-[#F4EFE6]/10 py-16 sm:py-20"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.18em] uppercase text-[#C4BCB0] font-medium mb-3">
            {CONTACT_INFO.eyebrow}
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-[#FAF8F4] mb-4 headline-balance">
            {CONTACT_INFO.headline}
          </h2>
          <p className="text-base leading-relaxed text-[#D5CEC3] max-w-lg mx-auto mb-8">
            {CONTACT_INFO.intro}
          </p>

          <a
            href={SITE_PROFILE.contact.emailHref}
            className="inline-flex items-center justify-center gap-3 font-serif-editorial text-3xl sm:text-4xl text-[#FAF8F4] hover:text-[#DFD7CA] transition-colors break-all mb-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF8F4]"
          >
            <Mail className="w-6 h-6 text-[#C4BCB0] shrink-0" />
            <span>{SITE_PROFILE.contact.email}</span>
          </a>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
            <a
              href={SITE_PROFILE.contact.emailHref}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 text-sm font-medium bg-[#FAF8F4] text-[#1C1B19] hover:bg-[#E3DBD0] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-medium border border-[#FAF8F4]/25 text-[#D5CEC3] hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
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
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
