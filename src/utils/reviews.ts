export interface UserReview {
  id: string;
  name: string;
  role: string;
  serviceUsed: string;
  rating: number;
  quote: string;
  createdAt: string;
  isUserSubmitted: true;
}

export interface NewUserReviewInput {
  name: string;
  role: string;
  serviceUsed: string;
  rating: number;
  quote: string;
}

export interface SaveReviewResult {
  reviews: UserReview[];
  persisted: boolean;
}

export const USER_REVIEWS_STORAGE_KEY = 'pixelindo_user_reviews_v1';
export const MAX_STORED_REVIEWS = 20;
export const REVIEW_FIELD_LIMITS = {
  name: 80,
  role: 80,
  serviceUsed: 80,
  quote: 500,
} as const;

function clampRating(rating: number): number {
  if (!Number.isFinite(rating)) return 5;
  return Math.min(5, Math.max(1, Math.round(rating)));
}

function generateReviewId(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return `user-review-${globalThis.crypto.randomUUID()}`;
  }
  return `user-review-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getSafeStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

function isValidStoredReview(value: unknown): value is UserReview {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    item.id.trim().length > 0 &&
    typeof item.name === 'string' &&
    item.name.trim().length > 0 &&
    typeof item.quote === 'string' &&
    item.quote.trim().length > 0 &&
    typeof item.rating === 'number' &&
    Number.isFinite(item.rating) &&
    item.rating >= 1 &&
    item.rating <= 5
  );
}

/**
 * Memuat daftar ulasan pengguna dari localStorage secara aman dengan batas panjang dan jumlah.
 */
export function loadStoredReviews(): UserReview[] {
  const storage = getSafeStorage();
  if (!storage) return [];

  try {
    const raw = storage.getItem(USER_REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(isValidStoredReview)
      .slice(0, MAX_STORED_REVIEWS)
      .map((item) => ({
        id: item.id.slice(0, 64),
        name: item.name.trim().slice(0, REVIEW_FIELD_LIMITS.name),
        role:
          typeof item.role === 'string'
            ? item.role.trim().slice(0, REVIEW_FIELD_LIMITS.role)
            : '',
        serviceUsed:
          typeof item.serviceUsed === 'string'
            ? item.serviceUsed.trim().slice(0, REVIEW_FIELD_LIMITS.serviceUsed)
            : '',
        rating: clampRating(item.rating),
        quote: item.quote.trim().slice(0, REVIEW_FIELD_LIMITS.quote),
        createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
        isUserSubmitted: true,
      }));
  } catch {
    return [];
  }
}

/**
 * Menyimpan ulasan pengguna baru ke localStorage (terbaru di urutan awal, max 20) serta status persistensi.
 */
export function saveStoredReview(input: NewUserReviewInput): SaveReviewResult {
  const existing = loadStoredReviews();
  const nextReview: UserReview = {
    id: generateReviewId(),
    name: input.name.trim().slice(0, REVIEW_FIELD_LIMITS.name),
    role: input.role.trim().slice(0, REVIEW_FIELD_LIMITS.role),
    serviceUsed: input.serviceUsed.trim().slice(0, REVIEW_FIELD_LIMITS.serviceUsed),
    rating: clampRating(input.rating),
    quote: input.quote.trim().slice(0, REVIEW_FIELD_LIMITS.quote),
    createdAt: new Date().toISOString(),
    isUserSubmitted: true,
  };

  const updated = [nextReview, ...existing].slice(0, MAX_STORED_REVIEWS);
  const storage = getSafeStorage();
  let persisted = false;
  if (storage) {
    try {
      storage.setItem(USER_REVIEWS_STORAGE_KEY, JSON.stringify(updated));
      persisted = true;
    } catch {
      persisted = false;
    }
  }
  return { reviews: updated, persisted };
}

/**
 * Menghitung rata-rata rating (1 desimal) dan jumlah total ulasan secara akurat.
 */
export function calculateReviewStats(reviews: ReadonlyArray<{ rating: number }>): {
  average: number;
  count: number;
} {
  if (reviews.length === 0) {
    return { average: 0, count: 0 };
  }
  const sum = reviews.reduce((acc, item) => acc + clampRating(item.rating), 0);
  const average = Math.round((sum / reviews.length) * 10) / 10;
  return { average, count: reviews.length };
}
