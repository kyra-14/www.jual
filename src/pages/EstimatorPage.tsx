import { Check, MessageCircle, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { estimatorAddOns, estimatorScales, estimatorServices } from '../data/estimator';
import { translations } from '../data/translations';
import type { ServiceCategoryId } from '../types/common';
import { calculateEstimate } from '../utils/calculateEstimate';
import { formatPriceLabel, formatRupiah } from '../utils/formatCurrency';
import { buildEstimateMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const VALID_SERVICE_IDS = estimatorServices.map((s) => s.id);

export default function EstimatorPage() {
  const { lang, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramService = useMemo<ServiceCategoryId>(() => {
    const param = searchParams.get('type') as ServiceCategoryId | null;
    return param && VALID_SERVICE_IDS.includes(param) ? param : 'landing';
  }, [searchParams]);

  const [serviceId, setServiceId] = useState<ServiceCategoryId>(paramService);
  const [scaleId, setScaleId] = useState<string>(estimatorScales[0].id);
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    setServiceId(paramService);
  }, [paramService]);

  const estimate = useMemo(
    () => calculateEstimate({ serviceId, scaleId, addOnIds }),
    [serviceId, scaleId, addOnIds],
  );

  const toggleAddOn = (id: string) => {
    setAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetAll = () => {
    setServiceId('landing');
    setScaleId(estimatorScales[0].id);
    setAddOnIds([]);
    setNotes('');
    if (searchParams.has('type')) {
      setSearchParams({}, { replace: true });
    }
  };

  const waHref = buildWhatsAppUrl(
    buildEstimateMessage({
      lang,
      serviceName: pick(estimate.service.name),
      scaleName: pick(estimate.scale.name),
      addOnNames: estimate.selectedAddOns.map((addon) => pick(addon.name)),
      estimatedTotal: estimate.totalPrice,
      isCustom: estimate.isCustom,
      notes,
    }),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-16 sm:px-6 sm:py-12">
      <SectionHeader
        eyebrow={pick(translations.nav.estimator)}
        title={pick(translations.estimator.title)}
        subtitle={pick(translations.estimator.subtitle)}
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Form Inputs */}
        <div className="space-y-8 lg:col-span-7">
          {/* Step 1: Website Type */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              {pick(translations.estimator.step1Title)}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {estimatorServices.map((option) => {
                const selected = serviceId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setServiceId(option.id)}
                    aria-pressed={selected}
                    className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                      selected
                        ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-200'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-bold text-slate-900">
                        {pick(option.name)}
                      </span>
                      <span className="mt-1 block text-xs text-slate-600">
                        {pick(option.description)}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
                      {option.originalBasePrice != null &&
                        !option.isCustom &&
                        option.originalBasePrice > option.basePrice && (
                          <s className="text-xs font-medium text-slate-400 line-through">
                            {formatRupiah(option.originalBasePrice)}
                          </s>
                        )}
                      <span className="inline-block text-sm font-extrabold text-brand-700">
                        {formatPriceLabel({
                          amount: option.isCustom ? null : option.basePrice,
                          lang,
                          isCustom: option.isCustom,
                        })}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Scale */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              {pick(translations.estimator.step2Title)}
            </h2>
            <div className="mt-4 space-y-3">
              {estimatorScales.map((option) => {
                const selected = scaleId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setScaleId(option.id)}
                    aria-pressed={selected}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${
                      selected
                        ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-200'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-bold text-slate-900">
                        {pick(option.name)}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-600">
                        {pick(option.description)}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-brand-700 sm:text-sm">
                      {estimate.isCustom
                        ? lang === 'id'
                          ? 'Menyesuaikan'
                          : 'Custom'
                        : option.additionalCost === 0
                          ? '+ Rp 0'
                          : `+ ${formatRupiah(option.additionalCost)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 3: Add-ons */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              {pick(translations.estimator.step3Title)}
            </h2>
            <div className="mt-4 space-y-2.5">
              {estimatorAddOns.map((addon) => {
                const checked = addOnIds.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-brand-600 focus-within:ring-offset-2 ${
                      checked
                        ? 'border-brand-600 bg-brand-50/60 ring-1 ring-brand-200'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddOn(addon.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <div>
                        <span className="block text-sm font-semibold text-slate-900">
                          {pick(addon.name)}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-600">
                          {pick(addon.description)}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-slate-800 sm:text-sm">
                      + {formatRupiah(addon.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Step 4: Notes */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <label htmlFor="estimate-notes" className="block text-base font-bold text-slate-900">
              {pick(translations.estimator.step4Title)}
            </label>
            <textarea
              id="estimate-notes"
              rows={3}
              maxLength={500}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={pick(translations.estimator.notesPlaceholder)}
              className="mt-3 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </section>
        </div>

        {/* Sticky Estimate Summary */}
        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <h2 className="text-lg font-extrabold text-slate-900">
                {pick(translations.estimator.summaryTitle)}
              </h2>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{pick(translations.estimator.resetButton)}</span>
              </button>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500">{pick(translations.estimator.summaryType)}</dt>
                <dd className="font-semibold text-slate-900">{pick(estimate.service.name)}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500">{pick(translations.estimator.summaryScale)}</dt>
                <dd className="font-semibold text-slate-900 text-right">
                  {pick(estimate.scale.name)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-2">
                <dt className="text-slate-500">{pick(translations.estimator.summaryAddOns)}</dt>
                <dd className="text-right font-medium text-slate-800">
                  {estimate.selectedAddOns.length > 0
                    ? `${estimate.selectedAddOns.length} item (${formatRupiah(estimate.addOnsTotal)})`
                    : lang === 'id'
                      ? 'Tidak ada'
                      : 'None'}
                </dd>
              </div>
            </dl>

            <div className="mt-5 rounded-xl bg-slate-950 p-5 text-white">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                {pick(translations.estimator.summaryTotal)}
              </p>
              <motion.div
                key={`${estimate.isCustom}-${estimate.totalPrice}`}
                initial={{ opacity: 0.5, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                aria-live="polite"
                data-testid="estimate-total"
                className="mt-1 text-2xl font-extrabold tracking-tight text-brand-400 sm:text-3xl"
              >
                {estimate.isCustom
                  ? lang === 'id'
                    ? 'Harga Menyesuaikan'
                    : 'Custom Quote'
                  : formatRupiah(estimate.totalPrice)}
              </motion.div>

              {estimate.isCustom && (
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {pick(translations.estimator.customPriceNote)}{' '}
                  {estimate.addOnsTotal > 0 && `(${formatRupiah(estimate.addOnsTotal)})`}
                </p>
              )}
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{pick(translations.estimator.sendWaButton)}</span>
            </a>

            <p className="mt-3 text-center text-xs text-slate-500">
              {pick(translations.estimator.disclaimer)}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
