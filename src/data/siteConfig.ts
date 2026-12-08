import type { Language, LocalizedText } from '../types/common';

/**
 * KONFIGURASI UTAMA SITUS (EDIT DI SINI)
 * =====================================
 * Ganti `whatsappNumber` dengan nomor WhatsApp bisnis kamu dalam format internasional
 * tanpa tanda `+` atau spasi (contoh: '6281234567890').
 */
export const siteConfig = {
  brandName: 'Pixelindo',
  tagline: {
    id: 'Jasa Pembuatan Website Profesional',
    en: 'Web Development Services',
  } satisfies LocalizedText,

  // PLACEHOLDER — Ganti dengan nomor WhatsApp aktif kamu sebelum rilis
  whatsappNumber: '6281234567890',
  whatsappDisplay: '+62 812-3456-7890',

  // PLACEHOLDER — Ganti dengan email & domain resmi saat DNS sudah aktif
  email: 'halo@pixelindo.example',
  domain: 'pixelindo.example',
  location: {
    id: 'Indonesia (Layanan Remote Seluruh Indonesia)',
    en: 'Indonesia (Remote Service Nationwide & Global)',
  } satisfies LocalizedText,
  operatingHours: {
    id: 'Senin – Sabtu, 09.00 – 20.00 WIB',
    en: 'Monday – Saturday, 09:00 – 20:00 WIB',
  } satisfies LocalizedText,

  defaultLanguage: 'id' as Language,

  assets: {
    icon: '/assets/pixelindo-icon.jpg',
    logoBanner: '/assets/pixelindo-logo.jpg',
  },
} as const;
