import { Calculator, FolderKanban, HelpCircle, Home, Layers, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';
import { translations } from '../data/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const navItems = [
  { to: '/', key: 'home', icon: Home },
  { to: '/services', key: 'services', icon: Layers },
  { to: '/estimator', key: 'estimator', icon: Calculator },
  { to: '/portfolio', key: 'portfolio', icon: FolderKanban },
  { to: '/faq', key: 'faq', icon: HelpCircle },
] as const;

export function Navbar() {
  const { lang, setLang, pick } = useLanguage();
  const { pathname } = useLocation();
  const waHref = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  return (
    <>
      {/* Desktop Floating Pill Navbar */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 hidden justify-center px-4 md:flex">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-slate-200/90 bg-white/90 px-2.5 py-1.5 shadow-[0_16px_40px_-12px_rgba(15,23,42,0.22)] ring-1 ring-slate-900/[0.04] backdrop-blur-xl lg:gap-5 lg:px-3.5 lg:py-2"
        >
          <Link
            to="/"
            className="flex items-center gap-2 rounded-full pl-1 pr-2 py-1 transition-opacity hover:opacity-90"
          >
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-slate-950 ring-1 ring-slate-200">
              <img
                src={siteConfig.assets.icon}
                alt={`${siteConfig.brandName} icon`}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="text-sm font-bold tracking-tight text-slate-900">
              {siteConfig.brandName}
            </span>
          </Link>

          <ul className="flex items-center gap-0.5 lg:gap-1">
            {navItems.map((item) => {
              const label = pick(translations.nav[item.key]);
              const isActive = pathname === item.to;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={`relative inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors lg:px-3.5 lg:py-2 ${isActive ? 'text-brand-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-brand-50 ring-1 ring-brand-200"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                className={`rounded-full px-2.5 py-1 transition-colors ${lang === 'id'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                  }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-full px-2.5 py-1 transition-colors ${lang === 'en'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                  }`}
              >
                EN
              </button>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pick(translations.nav.ctaChat)}</span>
            </a>
          </div>
        </nav>
      </header>

      {/* Mobile Compact Top Brand Bar + Language Switcher */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl bg-slate-950 ring-1 ring-slate-200">
              <img
                src={siteConfig.assets.icon}
                alt={`${siteConfig.brandName} icon`}
                className="h-full w-full object-cover"
              />
            </span>
            <div>
              <span className="block text-sm font-bold leading-tight text-slate-900">
                {siteConfig.brandName}
              </span>
              <span className="block text-[11px] leading-tight text-slate-500">
                {pick(siteConfig.tagline)}
              </span>
            </div>
          </Link>

          <div
            role="group"
            aria-label="Mobile language switch"
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={`min-h-[34px] rounded-full px-2.5 py-1 transition-colors ${lang === 'id' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] rounded-full px-2.5 py-1 transition-colors ${lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom Tab Bar */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-slate-200/90 bg-white/95 px-1.5 py-1.5 shadow-[0_14px_34px_-8px_rgba(15,23,42,0.22)] ring-1 ring-slate-900/[0.05] backdrop-blur-xl md:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const label = pick(translations.nav[item.key]);
            const isActive = pathname === item.to;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={`relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-medium transition-colors ${isActive ? 'text-brand-700 font-semibold' : 'text-slate-500 hover:text-slate-800'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-brand-50 ring-1 ring-brand-200"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                  <span className="relative z-10 truncate max-w-full">{label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
