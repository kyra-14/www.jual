import type { Language } from '../types/common';

/**
 * Memformat angka ke format Rupiah Indonesia dengan pemisah ribuan titik (contoh: Rp 900.000).
 */
export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(safeAmount);
  return `Rp ${formatted}`;
}

export interface PriceLabelOptions {
  amount: number | null;
  lang: Language;
  startingFrom?: boolean;
  isCustom?: boolean;
}

/**
 * Mengembalikan label harga siap tampil untuk kartu layanan/paket atau ringkasan estimasi.
 */
export function formatPriceLabel({
  amount,
  lang,
  startingFrom = false,
  isCustom = false,
}: PriceLabelOptions): string {
  if (isCustom || amount === null) {
    return lang === 'id' ? 'Harga Menyesuaikan' : 'Custom Quote';
  }

  const formatted = formatRupiah(amount);
  if (!startingFrom) {
    return formatted;
  }

  return lang === 'id' ? `Mulai ${formatted}` : `From ${formatted}`;
}
