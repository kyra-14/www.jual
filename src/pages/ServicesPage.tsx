import { Calculator } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PackageCard } from '../components/PackageCard';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { serviceCategories } from '../data/services';
import { translations } from '../data/translations';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ServiceCategoryId } from '../types/common';
import { formatPriceLabel, formatRupiah } from '../utils/formatCurrency';

export default function ServicesPage() {
  const { lang, pick } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategoryId>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(containerRef, `${lang}-${activeCategory}`);

  const visibleCategories =
    activeCategory === 'all'
      ? serviceCategories
      : serviceCategories.filter((cat) => cat.id === activeCategory);

  return (
    <div ref={containerRef} className="mx-auto max-w-6xl px-4 py-8 pb-16 sm:px-6 sm:py-12">
      <SectionHeader
        eyebrow={pick(translations.nav.services)}
        title={pick(translations.services.title)}
        subtitle={pick(translations.services.subtitle)}
      />

      {/* Category Quick Filter */}
      <div
        role="group"
        aria-label={pick(translations.services.title)}
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          aria-pressed={activeCategory === 'all'}
          className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            activeCategory === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900'
          }`}
        >
          {pick(translations.portfolio.filterAll)}
        </button>

        {serviceCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            aria-pressed={activeCategory === cat.id}
            className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeCategory === cat.id
                ? 'bg-brand-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900'
            }`}
          >
            {pick(cat.name)}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-14">
        {visibleCategories.map((category) => (
          <section key={category.id} aria-labelledby={`service-${category.id}`}>
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  {pick(category.targetAudience)}
                </p>
                <h2
                  id={`service-${category.id}`}
                  className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl"
                >
                  {pick(category.name)}
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-slate-600">{pick(category.shortDesc)}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand-50 px-3.5 py-1.5 text-sm font-bold text-brand-700 border border-brand-200 sm:self-auto">
                {category.startingOriginalPrice != null &&
                  category.startingPrice != null &&
                  category.startingOriginalPrice > category.startingPrice && (
                    <s className="text-xs font-medium text-slate-400 line-through">
                      {formatRupiah(category.startingOriginalPrice)}
                    </s>
                  )}
                <span>
                  {formatPriceLabel({
                    amount: category.startingPrice,
                    lang,
                    startingFrom: !category.isCustom,
                    isCustom: category.isCustom,
                  })}
                </span>
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {category.tiers.map((tier) => (
                <PackageCard key={tier.id} serviceName={pick(category.name)} tier={tier} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Delivery Workflow & Transparency Guarantees */}
      <section
        data-reveal
        aria-labelledby="delivery-workflow-heading"
        className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="max-w-2xl">
          <h2 id="delivery-workflow-heading" className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            {pick(translations.services.ownershipTitle)}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {pick(translations.services.ownershipSubtitle)}
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {translations.services.workflowSteps[lang].map((step) => (
            <div key={step.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Estimator Prompt Banner */}
      <div
        data-reveal
        className="mt-14 flex flex-col gap-5 rounded-3xl border border-brand-200 bg-brand-50/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div>
          <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
            {pick(translations.services.customBannerTitle)}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {pick(translations.services.customBannerDesc)}
          </p>
        </div>
        <Link
          to="/estimator"
          className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          <span>{pick(translations.services.goToEstimator)}</span>
        </Link>
      </div>
    </div>
  );
}
