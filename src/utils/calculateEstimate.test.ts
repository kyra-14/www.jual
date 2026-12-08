import { calculateEstimate } from './calculateEstimate';

describe('calculateEstimate', () => {
  it('returns exact base price for essential Landing Page with no add-ons', () => {
    const result = calculateEstimate({
      serviceId: 'landing',
      scaleId: 'essential',
      addOnIds: [],
    });

    expect(result.isCustom).toBe(false);
    expect(result.basePrice).toBe(900000);
    expect(result.scalePrice).toBe(0);
    expect(result.addOnsTotal).toBe(0);
    expect(result.totalPrice).toBe(900000);
  });

  it('adds scale cost and unique selected add-ons accurately', () => {
    const result = calculateEstimate({
      serviceId: 'company',
      scaleId: 'standard',
      addOnIds: ['domain-hosting', 'seo-speed', 'domain-hosting'],
    });

    // 1.500.000 + 450.000 + 350.000 + 300.000 = 2.600.000
    expect(result.isCustom).toBe(false);
    expect(result.basePrice).toBe(1500000);
    expect(result.scalePrice).toBe(450000);
    expect(result.addOnsTotal).toBe(650000);
    expect(result.selectedAddOns).toHaveLength(2);
    expect(result.totalPrice).toBe(2600000);
  });

  it('flags Custom Application as isCustom and only sums selected add-ons', () => {
    const result = calculateEstimate({
      serviceId: 'custom',
      scaleId: 'extensive',
      addOnIds: ['maintenance'],
    });

    expect(result.isCustom).toBe(true);
    expect(result.basePrice).toBe(0);
    expect(result.scalePrice).toBe(0);
    expect(result.addOnsTotal).toBe(450000);
    expect(result.totalPrice).toBe(450000);
  });
});
