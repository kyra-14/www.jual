import type { LocalizedText, ServiceCategoryId } from '../types/common';
import { serviceCategories } from './services';

export interface EstimatorServiceOption {
  id: ServiceCategoryId;
  name: LocalizedText;
  description: LocalizedText;
  basePrice: number;
  originalBasePrice?: number;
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

function getServicePricing(id: ServiceCategoryId) {
  const category = serviceCategories.find((item) => item.id === id);
  return {
    basePrice: category?.startingPrice ?? 0,
    originalBasePrice: category?.startingOriginalPrice ?? undefined,
    isCustom: Boolean(category?.isCustom),
  };
}

export const estimatorServices: EstimatorServiceOption[] = [
  {
    id: 'landing',
    name: { id: 'Landing Pages', en: 'Landing Pages' },
    description: {
      id: 'Halaman promosi fokus konversi & closing langsung ke WA',
      en: 'Conversion-focused promotional page built for WA closing',
    },
    ...getServicePricing('landing'),
  },
  {
    id: 'company',
    name: { id: 'Company Website', en: 'Company Website' },
    description: {
      id: 'Profil perusahaan profesional untuk bangun kredibilitas B2B',
      en: 'Professional corporate profile for client & B2B trust',
    },
    ...getServicePricing('company'),
  },
  {
    id: 'ecommerce',
    name: { id: 'E-Commerce / Toko Online', en: 'E-Commerce / Online Store' },
    description: {
      id: 'Katalog produk, keranjang belanja WA, atau checkout otomatis',
      en: 'Product catalog, WhatsApp cart, or automated checkout',
    },
    ...getServicePricing('ecommerce'),
  },
  {
    id: 'custom',
    name: { id: 'Custom Application', en: 'Custom Application' },
    description: {
      id: 'Sistem & alur bisnis khusus sesuai kebutuhan unik Anda',
      en: 'Tailored web application for your unique business workflows',
    },
    ...getServicePricing('custom'),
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
    name: { id: 'Registrasi Domain (.com/.id) & Upgrade Hosting 1 Tahun', en: 'Domain (.com/.id) Registration & 1-Year Hosting Upgrade' },
    description: {
      id: 'Domain 100% atas nama Anda + tambahan kapasitas hosting (paket dasar sudah termasuk hosting & SSL Tahun 1)',
      en: 'Domain 100% under your name + extra hosting capacity (base packages already include Year-1 hosting & SSL)',
    },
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
