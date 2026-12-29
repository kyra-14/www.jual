import { beforeEach, describe, expect, it } from 'vitest';
import {
  MAX_STORED_REVIEWS,
  USER_REVIEWS_STORAGE_KEY,
  calculateReviewStats,
  loadStoredReviews,
  saveStoredReview,
} from './reviews';

describe('reviews storage & stats utilities', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('calculates accurate average rating and count', () => {
    expect(calculateReviewStats([])).toEqual({ average: 0, count: 0 });
    expect(calculateReviewStats([{ rating: 5 }, { rating: 5 }, { rating: 5 }, { rating: 4 }])).toEqual({
      average: 4.8,
      count: 4,
    });
  });

  it('saves and loads user reviews from localStorage safely', () => {
    const result = saveStoredReview({
      name: 'Budi Santoso',
      role: 'Owner Kedai',
      serviceUsed: 'Landing Starter',
      rating: 4,
      quote: 'Cepat dan rapi tampilannya.',
    });

    expect(result.persisted).toBe(true);
    const loaded = loadStoredReviews();
    expect(loaded).toHaveLength(1);
    expect(loaded[0].name).toBe('Budi Santoso');
    expect(loaded[0].rating).toBe(4);
    expect(loaded[0].isUserSubmitted).toBe(true);
  });

  it('returns empty array when stored JSON is malformed or contains invalid elements', () => {
    window.localStorage.setItem(USER_REVIEWS_STORAGE_KEY, '{invalid-json');
    expect(loadStoredReviews()).toEqual([]);

    window.localStorage.setItem(
      USER_REVIEWS_STORAGE_KEY,
      JSON.stringify([
        ['not-an-object'],
        { id: '   ', name: 'Bad', quote: 'Missing id', rating: 5 },
        { id: 'ok-1', name: 'Valid User', quote: 'Mantap', rating: Number.NaN },
      ]),
    );
    expect(loadStoredReviews()).toEqual([]);
  });

  it('enforces max review count, field lengths, and reports storage write failures', () => {
    for (let i = 0; i < MAX_STORED_REVIEWS + 5; i += 1) {
      saveStoredReview({
        name: `User ${i} ` + 'A'.repeat(120),
        role: 'Role',
        serviceUsed: 'Landing',
        rating: 5,
        quote: 'B'.repeat(700),
      });
    }

    const loaded = loadStoredReviews();
    expect(loaded).toHaveLength(MAX_STORED_REVIEWS);
    expect(loaded[0].name.length).toBeLessThanOrEqual(80);
    expect(loaded[0].quote.length).toBeLessThanOrEqual(500);

    const originalStorage = window.localStorage;
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      writable: true,
      value: {
        length: originalStorage.length,
        key: (index: number) => originalStorage.key(index),
        getItem: (key: string) => originalStorage.getItem(key),
        setItem: () => {
          throw new Error('QuotaExceededError');
        },
        removeItem: (key: string) => originalStorage.removeItem(key),
        clear: () => originalStorage.clear(),
      },
    });

    try {
      const failedResult = saveStoredReview({
        name: 'Quota User',
        role: '',
        serviceUsed: '',
        rating: 5,
        quote: 'Testing quota failure',
      });

      expect(failedResult.persisted).toBe(false);
    } finally {
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        writable: true,
        value: originalStorage,
      });
    }
  });
});
