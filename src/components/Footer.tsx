import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';
import { translations } from '../data/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const { lang, pick } = useLanguage();
  const waHref = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  return (
    <footer className="border-t border-slate-200 bg-white pt-12 pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex overflow-hidden rounded-2xl bg-slate-950 p-3 shadow-soft ring-1 ring-slate-800">
              <img
                src={siteConfig.assets.logoBanner}
                alt={`${siteConfig.brandName} Web Development Services`}
                className="h-12 w-auto object-contain sm:h-14"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              {pick(translations.footer.description)}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              {pick(translations.footer.navigationTitle)}
            </h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-brand-600 transition-colors">
                  {pick(translations.nav.home)}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-600 transition-colors">
                  {pick(translations.nav.services)}
                </Link>
              </li>
              <li>
                <Link to="/estimator" className="hover:text-brand-600 transition-colors">
                  {pick(translations.nav.estimator)}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-brand-600 transition-colors">
                  {pick(translations.nav.portfolio)}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-brand-600 transition-colors">
                  {pick(translations.nav.faq)}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              {pick(translations.footer.contactTitle)}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-slate-800 hover:text-emerald-700"
                >
                  WhatsApp: {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{pick(siteConfig.operatingHours)}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{pick(siteConfig.location)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. {pick(translations.footer.rights)}
          </p>
          <p>{pick(siteConfig.tagline)}</p>
        </div>
      </div>
    </footer>
  );
}
