import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { PortfolioCard } from '../components/PortfolioCard';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { portfolioItems } from '../data/portfolio';
import { serviceCategories } from '../data/services';
import { translations } from '../data/translations';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ServiceCategoryId } from '../types/common';

export default function PortfolioPage() {
  const { lang, pick } = useLanguage();
  const [filter, setFilter] = useState<'all' | ServiceCategoryId>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  useScrollReveal(containerRef, `${lang}-${filter}`);

  const filteredItems =
    filter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  const availableCategories = new Set(portfolioItems.map((item) => item.category));
  const filters: Array<{ id: 'all' | ServiceCategoryId; label: string }> = [
    { id: 'all', label: pick(translations.portfolio.filterAll) },
    ...serviceCategories
      .filter((cat) => availableCategories.has(cat.id))
      .map((cat) => ({ id: cat.id, label: pick(cat.name) })),
  ];

  return (
    <div ref={containerRef} className="mx-auto max-w-6xl px-4 py-8 pb-16 sm:px-6 sm:py-12">
      <SectionHeader
        eyebrow={pick(translations.nav.portfolio)}
        title={pick(translations.portfolio.title)}
        subtitle={pick(translations.portfolio.subtitle)}
      />

      {/* Category Filter */}
      <div
        role="group"
        aria-label="Portfolio Category Filter"
        className="mt-8 flex flex-wrap gap-2"
      >
        {filters.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={active}
              className={`relative min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active ? 'text-white' : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="portfolio-filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-brand-600"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <PortfolioCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
