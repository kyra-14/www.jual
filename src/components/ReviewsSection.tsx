import { CheckCircle2, MessageCircle, PenSquare, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { testimonials } from '../data/testimonials';
import { translations } from '../data/translations';
import {
  REVIEW_FIELD_LIMITS,
  calculateReviewStats,
  loadStoredReviews,
  saveStoredReview,
  type UserReview,
} from '../utils/reviews';
import { buildReviewSubmissionMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface DisplayReview {
  id: string;
  name: string;
  role: string;
  serviceUsed: string;
  rating: number;
  quote: string;
  isUserSubmitted: boolean;
}

function StarDisplay({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={label}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={`h-4 w-4 ${
            value <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const { lang, pick } = useLanguage();
  const [userReviews, setUserReviews] = useState<UserReview[]>(() => loadStoredReviews());
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [serviceUsed, setServiceUsed] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<UserReview | null>(null);
  const [wasPersisted, setWasPersisted] = useState(true);

  const allReviews = useMemo<DisplayReview[]>(() => {
    const submitted: DisplayReview[] = userReviews.map((item) => ({
      id: item.id,
      name: item.name,
      role: item.role,
      serviceUsed: item.serviceUsed,
      rating: item.rating,
      quote: item.quote,
      isUserSubmitted: true,
    }));

    const base: DisplayReview[] = testimonials.map((item) => ({
      id: item.id,
      name: item.name,
      role: pick(item.role),
      serviceUsed: pick(item.serviceUsed),
      rating: item.rating,
      quote: pick(item.quote),
      isUserSubmitted: false,
    }));

    return [...submitted, ...base];
  }, [userReviews, pick]);

  const stats = useMemo(() => calculateReviewStats(allReviews), [allReviews]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !quote.trim()) {
      setErrorMsg(pick(translations.home.reviewValidationError));
      return;
    }

    const { reviews: updated, persisted } = saveStoredReview({
      name,
      role,
      serviceUsed,
      rating,
      quote,
    });

    setUserReviews(updated);
    setWasPersisted(persisted);
    setLastSubmitted(updated[0] ?? null);
    setName('');
    setRole('');
    setServiceUsed('');
    setRating(5);
    setQuote('');
    setErrorMsg('');
    setIsFormOpen(false);
  };

  const waReviewHref = lastSubmitted
    ? buildWhatsAppUrl(
        buildReviewSubmissionMessage({
          lang,
          name: lastSubmitted.name,
          role: lastSubmitted.role,
          serviceUsed: lastSubmitted.serviceUsed,
          rating: lastSubmitted.rating,
          quote: lastSubmitted.quote,
        }),
      )
    : null;

  const draftWaHref =
    name.trim() && quote.trim()
      ? buildWhatsAppUrl(
          buildReviewSubmissionMessage({
            lang,
            name,
            role,
            serviceUsed,
            rating,
            quote,
          }),
        )
      : null;

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="reviews-heading">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2
            id="reviews-heading"
            className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            {pick(translations.home.testimonialsTitle)}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {pick(translations.home.testimonialsSubtitle)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            aria-live="polite"
            data-testid="reviews-summary"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
          >
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            <span className="font-extrabold text-slate-900">{stats.average.toFixed(1)}</span>
            <span className="text-slate-400">/ 5</span>
            <span className="text-xs text-slate-500">
              ({stats.count} {pick(translations.home.reviewsSummarySuffix)})
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsFormOpen((prev) => !prev);
              setErrorMsg('');
            }}
            aria-expanded={isFormOpen}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <PenSquare className="h-4 w-4" aria-hidden="true" />
            <span>
              {isFormOpen
                ? pick(translations.home.closeReviewButton)
                : pick(translations.home.writeReviewButton)}
            </span>
          </button>
        </div>
      </div>

      {lastSubmitted && waReviewHref && (
        <div
          role="status"
          className="mt-6 flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>
              {wasPersisted
                ? pick(translations.home.reviewSavedNotice)
                : pick(translations.home.reviewSessionOnlyNotice)}
            </span>
          </div>
          <a
            href={waReviewHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{pick(translations.home.reviewSendWaButton)}</span>
          </a>
        </div>
      )}

      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <div className="flex flex-col gap-1 border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900 sm:text-lg">
              {pick(translations.home.reviewFormTitle)}
            </h3>
            <p className="text-xs leading-relaxed text-slate-500">
              {pick(translations.home.reviewFormNote)}
            </p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="review-name" className="block text-xs font-semibold text-slate-700">
                {pick(translations.home.reviewNameLabel)}
              </label>
              <input
                id="review-name"
                type="text"
                maxLength={REVIEW_FIELD_LIMITS.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={pick(translations.home.reviewNamePlaceholder)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="review-role" className="block text-xs font-semibold text-slate-700">
                {pick(translations.home.reviewRoleLabel)}
              </label>
              <input
                id="review-role"
                type="text"
                maxLength={REVIEW_FIELD_LIMITS.role}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder={pick(translations.home.reviewRolePlaceholder)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="review-service" className="block text-xs font-semibold text-slate-700">
                {pick(translations.home.reviewServiceLabel)}
              </label>
              <input
                id="review-service"
                type="text"
                maxLength={REVIEW_FIELD_LIMITS.serviceUsed}
                value={serviceUsed}
                onChange={(e) => setServiceUsed(e.target.value)}
                placeholder={pick(translations.home.reviewServicePlaceholder)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700">
                {pick(translations.home.reviewRatingLabel)}
              </span>
              <div
                role="group"
                aria-label={pick(translations.home.reviewRatingLabel)}
                className="mt-1.5 flex items-center gap-1.5"
              >
                {[1, 2, 3, 4, 5].map((value) => {
                  const active = value <= rating;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      aria-pressed={rating === value}
                      aria-label={
                        lang === 'id' ? `Beri rating ${value} bintang` : `Rate ${value} stars`
                      }
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                        active
                          ? 'border-amber-300 bg-amber-50 text-amber-500'
                          : 'border-slate-200 bg-white text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <Star
                        className={`h-5 w-5 ${active ? 'fill-amber-400 text-amber-400' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-semibold text-slate-600">{rating}/5</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="review-quote" className="block text-xs font-semibold text-slate-700">
              {pick(translations.home.reviewQuoteLabel)}
            </label>
            <textarea
              id="review-quote"
              rows={3}
              maxLength={REVIEW_FIELD_LIMITS.quote}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder={pick(translations.home.reviewQuotePlaceholder)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none"
              required
            />
          </div>

          {errorMsg && (
            <p role="alert" className="mt-3 text-xs font-semibold text-red-600">
              {errorMsg}
            </p>
          )}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              {pick(translations.home.reviewSubmitButton)}
            </button>

            {draftWaHref && (
              <a
                href={draftWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{pick(translations.home.reviewSendWaButton)}</span>
              </a>
            )}
          </div>
        </form>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {allReviews.map((item) => {
          const starLabel =
            lang === 'id' ? `${item.rating} dari 5 bintang` : `${item.rating} out of 5 stars`;
          return (
            <article
              key={item.id}
              data-reveal
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <StarDisplay rating={item.rating} label={starLabel} />
                  {item.isUserSubmitted && (
                    <span className="rounded-md border border-brand-200 bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">
                      {pick(translations.home.reviewLocalBadge)}
                    </span>
                  )}
                </div>

                <blockquote className="mt-4 border-l-2 border-brand-600 pl-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-100 pt-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  {item.role && <p className="text-xs text-slate-500">{item.role}</p>}
                </div>
                {item.serviceUsed && (
                  <span className="text-xs font-medium text-slate-500">{item.serviceUsed}</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
