import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { PortfolioItem } from '../data/portfolio';
import { serviceCategories } from '../data/services';
import { translations } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  const { lang, pick } = useLanguage();
  const category = serviceCategories.find((cat) => cat.id === item.category);
  const categoryLabel = category ? pick(category.name) : item.category;

  const waMessage =
    lang === 'id'
      ? `Halo Pixelindo, saya tertarik membuat website serupa dengan portofolio "${pick(item.title)}" (${categoryLabel}).`
      : `Hi Pixelindo, I am interested in a website similar to "${pick(item.title)}" (${categoryLabel}).`;

  return (
    <article
      data-reveal
      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
    >
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <span
            className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold ${item.accentBadge}`}
          >
            {categoryLabel}
          </span>
          <span className="text-[11px] font-medium text-slate-500">
            {pick(item.clientType)}
          </span>
        </div>

        {item.imageSrc && (
          <div className="mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <img
              src={item.imageSrc}
              alt={item.imageAlt ? pick(item.imageAlt) : pick(item.title)}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}

        <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">{pick(item.title)}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{pick(item.summary)}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {item.highlights[lang].map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-start gap-2 rounded-lg border border-emerald-200/60 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>{pick(item.outcome)}</span>
        </div>

        <a
          href={buildWhatsAppUrl(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
        >
          <span>{pick(translations.portfolio.wantSimilar)}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
