import { formatPriceLabel, formatRupiah } from './formatCurrency';

describe('formatRupiah', () => {
  it('formats base prices into Indonesian Rupiah with dot separators', () => {
    expect(formatRupiah(900000)).toBe('Rp 900.000');
    expect(formatRupiah(1500000)).toBe('Rp 1.500.000');
    expect(formatRupiah(2000000)).toBe('Rp 2.000.000');
  });

  it('clamps negative numbers to zero', () => {
    expect(formatRupiah(-5000)).toBe('Rp 0');
  });
});

describe('formatPriceLabel', () => {
  it('supports startingFrom prefix in both ID and EN', () => {
    expect(formatPriceLabel({ amount: 900000, lang: 'id', startingFrom: true })).toBe(
      'Mulai Rp 900.000',
    );
    expect(formatPriceLabel({ amount: 900000, lang: 'en', startingFrom: true })).toBe(
      'From Rp 900.000',
    );
  });

  it('returns custom quote label when isCustom is true or amount is null', () => {
    expect(formatPriceLabel({ amount: null, lang: 'id', isCustom: true })).toBe(
      'Harga Menyesuaikan',
    );
    expect(formatPriceLabel({ amount: null, lang: 'en', isCustom: true })).toBe('Custom Quote');
  });
});
