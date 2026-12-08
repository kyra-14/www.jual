import { ArrowRight, Calculator, Code2, Globe, MessageCircle, Quote, Rocket, ShoppingBag } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { PackageCard } from '../components/PackageCard';
import { PortfolioCard } from '../components/PortfolioCard';
import { useLanguage } from '../context/LanguageContext';
import { portfolioItems } from '../data/portfolio';
import { serviceCategories } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { testimonials } from '../data/testimonials';
import { translations } from '../data/translations';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ServiceCategoryId } from '../types/common';
import { formatPriceLabel } from '../utils/formatCurrency';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const categoryIcons: Record<ServiceCategoryId, typeof Rocket> = {
  landing: Rocket,
  company: Globe,
  ecommerce: ShoppingBag,
  custom: Code2,
};

export default function HomePage() {
  const { lang, pick } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(containerRef, lang);

  const waHref = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  // Ambil 1 tier unggulan dari tiap kategori (total 4 kartu)
  const featuredPackages = serviceCategories.map((cat) => {
    const popular = cat.tiers.find((t) => t.isPopular) ?? cat.tiers[0];
    return { serviceName: pick(cat.name), tier: popular };
  });

  const previewPortfolio = portfolioItems.slice(0, 3);

  return (
    <div ref={containerRef} className="space-y-16 pb-16 sm:space-y-24 sm:pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-6 sm:pt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
                {pick(translations.home.badge)}
              </span>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                {pick(translations.home.heroTitle)}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {pick(translations.home.heroSubtitle)}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/estimator"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-700"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>{pick(translations.home.ctaPrimary)}</span>
                </Link>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{pick(translations.home.ctaSecondary)}</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 sm:max-w-lg">
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <p className="text-[11px] font-medium text-slate-500">
                    {pick(translations.home.statsLabel1)}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                    {pick(translations.home.statsValue1)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <p className="text-[11px] font-medium text-slate-500">
                    {pick(translations.home.statsLabel2)}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                    {pick(translations.home.statsValue2)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <p className="text-[11px] font-medium text-slate-500">
                    {pick(translations.home.statsLabel3)}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                    {pick(translations.home.statsValue3)}
                  </p>
                </div>
              </div>
            </div>

            {/* Dark Brand Showcase Card blending uploaded black-bg logo cleanly */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 text-white shadow-xl">
                <div className="flex justify-center rounded-2xl bg-black/70 p-4 border border-slate-800/80">
                  <img
                    src={siteConfig.assets.logoBanner}
                    alt={`${siteConfig.brandName} Web Development Services`}
                    className="h-24 w-auto object-contain sm:h-28"
                  />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs">
                  {serviceCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/estimator?type=${cat.id}`}
                      className="rounded-xl border border-slate-800 bg-slate-900/90 p-3 transition-colors hover:border-brand-500/60 hover:bg-slate-900"
                    >
                      <span className="block font-semibold text-slate-100">{pick(cat.name)}</span>
                      <span className="mt-1 block font-bold text-brand-400">
                        {formatPriceLabel({
                          amount: cat.startingPrice,
                          lang,
                          startingFrom: !cat.isCustom,
                          isCustom: cat.isCustom,
                        })}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {pick(translations.home.servicesSectionTitle)}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {pick(translations.home.servicesSectionSubtitle)}
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>{pick(translations.home.viewAllPackages)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCategories.map((cat) => {
            const Icon = categoryIcons[cat.id];
            return (
              <div
                key={cat.id}
                data-reveal
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-300 hover:shadow-soft"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{pick(cat.name)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pick(cat.shortDesc)}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-brand-700">
                    {formatPriceLabel({
                      amount: cat.startingPrice,
                      lang,
                      startingFrom: !cat.isCustom,
                      isCustom: cat.isCustom,
                    })}
                  </span>
                  <Link
                    to={`/estimator?type=${cat.id}`}
                    className="text-xs font-semibold text-slate-600 hover:text-brand-700"
                  >
                    {pick(translations.nav.estimator)} →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Packages Preview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {pick(translations.home.popularPackagesTitle)}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {pick(translations.home.popularPackagesSubtitle)}
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>{pick(translations.home.viewAllPackages)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredPackages.map(({ serviceName, tier }) => (
            <PackageCard key={tier.id} serviceName={serviceName} tier={tier} />
          ))}
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {pick(translations.home.portfolioPreviewTitle)}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {pick(translations.home.portfolioPreviewSubtitle)}
            </p>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>{pick(translations.home.viewAllPortfolio)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {previewPortfolio.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {pick(translations.home.testimonialsTitle)}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {pick(translations.home.testimonialsSubtitle)}
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item) => (
            <article
              key={item.id}
              data-reveal
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div>
                <Quote className="h-6 w-6 text-brand-300" aria-hidden="true" />
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  “{pick(item.quote)}”
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-3">
                <p className="text-sm font-bold text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">{pick(item.role)}</p>
                <span className="mt-1.5 inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-medium text-brand-700">
                  {pick(item.serviceUsed)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-reveal
          className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-brand-950 px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {pick(translations.home.finalCtaTitle)}
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                {pick(translations.home.finalCtaSubtitle)}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/estimator"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>{pick(translations.home.ctaPrimary)}</span>
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{pick(translations.home.ctaSecondary)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
