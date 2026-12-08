import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const { lang, pick } = useLanguage();
  const waHref = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  return (
    <motion.a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={pick(translations.floatingWa.ariaLabel)}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="fixed right-4 bottom-20 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 ring-2 ring-white transition-colors hover:bg-emerald-700 md:right-6 md:bottom-6"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">{pick(translations.floatingWa.label)}</span>
    </motion.a>
  );
}
