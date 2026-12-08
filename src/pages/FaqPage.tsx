import { ChevronDown, Clock, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { faqItems } from '../data/faq';
import { siteConfig } from '../data/siteConfig';
import { translations } from '../data/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function FaqPage() {
  const { lang, pick } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);
  const waHref = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-16 sm:px-6 sm:py-12">
      <SectionHeader
        eyebrow={pick(translations.nav.faq)}
        title={pick(translations.faq.title)}
        subtitle={pick(translations.faq.subtitle)}
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Accordion List */}
        <div className="space-y-3 lg:col-span-8">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50"
                >
                  <span className="text-sm font-bold text-slate-900 sm:text-base">
                    {pick(item.question)}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand-600' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                        {pick(item.answer)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Direct Consultation Card */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold text-slate-900">
              {pick(translations.faq.contactCardTitle)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {pick(translations.faq.contactCardDesc)}
            </p>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              <span>{pick(siteConfig.operatingHours)}</span>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{pick(translations.faq.contactButton)}</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
