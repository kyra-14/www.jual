import { Check, Clock, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { PackageTier } from '../data/services';
import { translations } from '../data/translations';
import { formatPriceLabel, formatRupiah } from '../utils/formatCurrency';
import { buildPackageOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface PackageCardProps {
  serviceName: string;
  tier: PackageTier;
}

export function PackageCard({ serviceName, tier }: PackageCardProps) {
  const { lang, pick } = useLanguage();
  const priceLabel = formatPriceLabel({
    amount: tier.price,
    lang,
    isCustom: tier.isCustom,
  });

  const originalPriceLabel =
    tier.originalPrice && tier.price !== null && tier.originalPrice > tier.price
      ? formatRupiah(tier.originalPrice)
      : null;

  const waHref = buildWhatsAppUrl(
    buildPackageOrderMessage({
      lang,
      serviceName,
      tierName: pick(tier.name),
      priceLabel,
    }),
  );

  return (
    <article
      data-reveal
      className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition-colors ${
        tier.isPopular
          ? 'border-brand-600 ring-1 ring-brand-600/20'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
              {serviceName}
            </p>
            <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900">{pick(tier.name)}</h3>
          </div>
          {tier.isPopular && (
            <span className="inline-flex shrink-0 items-center rounded-md bg-brand-600 px-2.5 py-1 text-[11px] font-semibold text-white">
              {pick(translations.services.popularBadge)}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-slate-600">{pick(tier.tagline)}</p>

        <div className="mt-5 rounded-xl bg-slate-50 px-4 py-3 border border-slate-100">
          {originalPriceLabel && (
            <div className="flex flex-wrap items-center gap-2">
              <s className="text-sm font-medium text-slate-400 line-through">
                {originalPriceLabel}
              </s>
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                {pick(translations.services.promoBadge)}
              </span>
            </div>
          )}
          <div className="text-2xl font-extrabold tracking-tight text-slate-900">{priceLabel}</div>
          <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            <span>{pick(tier.deliveryDays)}</span>
          </div>
        </div>

        <ul className="mt-5 space-y-2.5">
          {tier.features[lang].map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
          tier.isPopular
            ? 'bg-brand-600 text-white hover:bg-brand-700'
            : 'bg-slate-900 text-white hover:bg-slate-800'
        }`}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>{pick(translations.services.orderButton)}</span>
      </a>
    </article>
  );
}
