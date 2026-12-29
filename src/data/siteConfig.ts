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

  whatsappNumber: '6281584499317',
  whatsappDisplay: '+62 815-8449-9317',

  email: 'pixelindo.studeo@gmail.com',
  // PLACEHOLDER — Ganti dengan domain resmi saat DNS sudah aktif
  domain: 'kyrawa-company.my.id',
  location: {
    id: 'Indonesia (Layanan Remote Seluruh Indonesia)',
    en: 'Indonesia (Remote Service Nationwide & Global)',
  } satisfies LocalizedText,
  operatingHours: {
    id: 'Senin – Sabtu, 09.00 – 18.00 WIB',
    en: 'Monday – Saturday, 09:00 – 18:00 WIB',
  } satisfies LocalizedText,

  defaultLanguage: 'id' as Language,

  assets: {
    icon: `${import.meta.env.BASE_URL}assets/pixelindo-icon.jpg`,
    logoBanner: `${import.meta.env.BASE_URL}assets/pixelindo-logo.jpg`,
  },
} as const;
