import type { LocalizedText, ServiceCategoryId } from '../types/common';

export interface EstimatorServiceOption {
  id: ServiceCategoryId;
  name: LocalizedText;
  description: LocalizedText;
  basePrice: number;
  isCustom: boolean;
}

export interface EstimatorScaleOption {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  additionalCost: number;
}

export interface EstimatorAddOnOption {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
}

export const estimatorServices: EstimatorServiceOption[] = [
  {
    id: 'landing',
    name: { id: 'Landing Pages', en: 'Landing Pages' },
    description: { id: 'Mulai Rp 900.000 — fokus promosi & closing WA', en: 'From Rp 900.000 — promo & WA conversion' },
    basePrice: 900000,
    isCustom: false,
  },
  {
    id: 'company',
    name: { id: 'Company Website', en: 'Company Website' },
    description: { id: 'Mulai Rp 1.500.000 — profil perusahaan profesional', en: 'From Rp 1.500.000 — corporate profile' },
    basePrice: 1500000,
    isCustom: false,
  },
  {
    id: 'ecommerce',
    name: { id: 'E-Commerce / Toko Online', en: 'E-Commerce / Online Store' },
    description: { id: 'Mulai Rp 2.000.000 — katalog & keranjang belanja', en: 'From Rp 2.000.000 — catalog & shopping flow' },
    basePrice: 2000000,
    isCustom: false,
  },
  {
    id: 'custom',
    name: { id: 'Custom Application', en: 'Custom Application' },
    description: { id: 'Harga menyesuaikan — sistem & alur khusus', en: 'Custom quote — tailored web application' },
    basePrice: 0,
    isCustom: true,
  },
];

export const estimatorScales: EstimatorScaleOption[] = [
  {
    id: 'essential',
    name: { id: 'Esensial (1–3 Halaman / MVP)', en: 'Essential (1–3 Pages / MVP)' },
    description: { id: 'Struktur ringkas, cepat online tanpa tambahan biaya skala', en: 'Lean structure for fast launch at base cost' },
    additionalCost: 0,
  },
  {
    id: 'standard',
    name: { id: 'Standar (4–7 Halaman / Modul)', en: 'Standard (4–7 Pages / Modules)' },
    description: { id: 'Cocok untuk profil lengkap atau katalog menengah', en: 'Ideal for full business profiles or mid-size catalogs' },
    additionalCost: 450000,
  },
  {
    id: 'extensive',
    name: { id: 'Ekstensif (8+ Halaman / Kompleks)', en: 'Extensive (8+ Pages / Complex)' },
    description: { id: 'Struktur luas, banyak section/kategori & alur lengkap', en: 'Broad structure, multiple sections & complete workflows' },
    additionalCost: 950000,
  },
];

export const estimatorAddOns: EstimatorAddOnOption[] = [
  {
    id: 'domain-hosting',
    name: { id: 'Setup Domain (.com/.id) & Hosting 1 Tahun', en: 'Domain (.com/.id) & 1-Year Hosting Setup' },
    description: { id: 'Dibantu registrasi, DNS, dan SSL HTTPS aktif', en: 'Registration, DNS configuration, and active SSL HTTPS' },
    price: 350000,
  },
  {
    id: 'copywriting',
    name: { id: 'Copywriting & Penulisan Konten', en: 'Conversion Copywriting & Content' },
    description: { id: 'Penulisan headline, deskripsi layanan & CTA terarah', en: 'Structured headlines, service descriptions & CTAs' },
    price: 300000,
  },
  {
    id: 'bilingual',
    name: { id: 'Fitur Multi-Bahasa (ID / EN)', en: 'Bilingual Toggle (ID / EN)' },
    description: { id: 'Toggle bahasa Indonesia & Inggris di seluruh halaman', en: 'Indonesian & English language switcher across pages' },
    price: 400000,
  },
  {
    id: 'seo-speed',
    name: { id: 'Optimasi SEO On-Page & Performa', en: 'On-Page SEO & Speed Optimization' },
    description: { id: 'Meta tags, Open Graph, sitemap & optimasi aset', en: 'Meta tags, Open Graph, sitemap & asset optimization' },
    price: 300000,
  },
  {
    id: 'payment-gateway',
    name: { id: 'Integrasi Payment Gateway / Checkout Otomatis', en: 'Payment Gateway / Automated Checkout' },
    description: { id: 'Dukungan QRIS, Virtual Account & e-wallet otomatis', en: 'Automated QRIS, Virtual Account & e-wallet payments' },
    price: 650000,
  },
  {
    id: 'maintenance',
    name: { id: 'Maintenance & Backup 3 Bulan', en: '3-Month Maintenance & Backup' },
    description: { id: 'Update konten ringan, monitoring & backup rutin', en: 'Minor content updates, monitoring & scheduled backups' },
    price: 450000,
  },
];
