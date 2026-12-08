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
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:shadow-soft"
    >
      {/* Clean SVG/CSS Browser Preview Mockup */}
      <div className={`relative h-44 bg-gradient-to-br ${item.accentClass} p-4 text-white`}>
        <div className="flex items-center justify-between text-[11px] font-medium opacity-90">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/70" />
            <span className="h-2 w-2 rounded-full bg-white/50" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
          </div>
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 backdrop-blur-sm">
            {pick(item.clientType)}
          </span>
        </div>

        <div className="mt-4 rounded-xl bg-white/15 p-3 backdrop-blur-sm border border-white/20">
          <div className="h-2.5 w-2/3 rounded bg-white/85" />
          <div className="mt-2 h-2 w-full rounded bg-white/55" />
          <div className="mt-1.5 h-2 w-4/5 rounded bg-white/45" />
          <div className="mt-3 flex gap-2">
            <div className="h-5 w-20 rounded-md bg-white/90" />
            <div className="h-5 w-16 rounded-md bg-white/30" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span
            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${item.accentBadge}`}
          >
            {categoryLabel}
          </span>
          <h3 className="mt-2.5 text-lg font-bold text-slate-900">{pick(item.title)}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{pick(item.summary)}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.highlights[lang].map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4 space-y-3">
          <div className="flex items-start gap-2 text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{pick(item.outcome)}</span>
          </div>

          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            <span>{pick(translations.portfolio.wantSimilar)}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
