import { estimatorServices } from './estimator';
import { faqItems } from './faq';
import { portfolioItems } from './portfolio';
import { serviceCategories } from './services';
import { testimonials } from './testimonials';
import type { ServiceCategoryId } from '../types/common';

describe('Business data integrity', () => {
  it('provides all 4 service categories with multiple tiers, Year-1 hosting clarity, and estimator price parity', () => {
    const byId = Object.fromEntries(serviceCategories.map((c) => [c.id, c]));
    const estById = Object.fromEntries(estimatorServices.map((e) => [e.id, e]));

    expect(Object.keys(byId)).toEqual(['landing', 'company', 'ecommerce', 'custom']);
    expect(byId.landing.startingPrice).toBe(700000);
    expect(byId.landing.startingOriginalPrice).toBe(900000);
    expect(byId.company.startingPrice).toBe(1200000);
    expect(byId.company.startingOriginalPrice).toBe(1500000);
    expect(byId.ecommerce.startingPrice).toBe(1600000);
    expect(byId.ecommerce.startingOriginalPrice).toBe(2000000);
    expect(byId.custom.startingPrice).toBeNull();
    expect(byId.custom.isCustom).toBe(true);

    for (const category of serviceCategories) {
      expect(category.tiers.length).toBeGreaterThan(1);
      expect(category.name.id.trim().length).toBeGreaterThan(0);
      expect(category.name.en.trim().length).toBeGreaterThan(0);
      expect(estById[category.id]?.basePrice).toBe(category.startingPrice ?? 0);
      expect(estById[category.id]?.isCustom).toBe(Boolean(category.isCustom));

      for (const tier of category.tiers) {
        expect(tier.features.id.length).toBeGreaterThan(0);
        expect(tier.features.en.length).toBeGreaterThan(0);
        expect(tier.features.id.some((f) => /hosting/i.test(f) && /Tahun 1/i.test(f))).toBe(true);
        expect(tier.features.en.some((f) => /hosting/i.test(f) && /Year 1/i.test(f))).toBe(true);
        if (!tier.isCustom && tier.price !== null) {
          expect(tier.originalPrice).toBeTypeOf('number');
          expect(tier.originalPrice!).toBeGreaterThan(tier.price);
        }
      }
    }
  });

  it('has valid categories and complete bilingual fields in portfolio, testimonials, and FAQ', () => {
    const validCategories: ServiceCategoryId[] = ['landing', 'company', 'ecommerce', 'custom'];
    expect(portfolioItems).toHaveLength(3);

    for (const item of portfolioItems) {
      expect(validCategories).toContain(item.category);
      expect(item.imageSrc).toMatch(/^\/assets\/portfolio\//);
      expect(item.title.id.trim()).not.toBe('');
      expect(item.title.en.trim()).not.toBe('');
      expect(item.summary.id.trim()).not.toBe('');
      expect(item.summary.en.trim()).not.toBe('');
    }

    for (const testi of testimonials) {
      expect(testi.quote.id.trim()).not.toBe('');
      expect(testi.quote.en.trim()).not.toBe('');
    }

    for (const faq of faqItems) {
      expect(faq.question.id.trim()).not.toBe('');
      expect(faq.question.en.trim()).not.toBe('');
      expect(faq.answer.id.trim()).not.toBe('');
      expect(faq.answer.en.trim()).not.toBe('');
    }
  });
});
