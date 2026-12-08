import { ArrowLeft, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export default function NotFoundPage() {
  const { pick } = useLanguage();

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-4 py-1 text-sm font-extrabold text-brand-700">
        {translations.notFound.code}
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {pick(translations.notFound.title)}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
        {pick(translations.notFound.subtitle)}
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{pick(translations.notFound.backHome)}</span>
        </Link>
        <Link
          to="/estimator"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          <span>{pick(translations.home.ctaPrimary)}</span>
        </Link>
      </div>
    </section>
  );
}
