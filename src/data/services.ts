import type { LocalizedList, LocalizedText, ServiceCategoryId } from '../types/common';

export interface PackageTier {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  price: number | null;
  isCustom?: boolean;
  isPopular?: boolean;
  deliveryDays: LocalizedText;
  features: LocalizedList;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  name: LocalizedText;
  shortDesc: LocalizedText;
  targetAudience: LocalizedText;
  startingPrice: number | null;
  isCustom?: boolean;
  tiers: PackageTier[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'landing',
    name: {
      id: 'Landing Pages',
      en: 'Landing Pages',
    },
    shortDesc: {
      id: 'Halaman promosi fokus konversi tinggi untuk produk, jasa, event, atau personal brand.',
      en: 'High-converting promotional pages built for products, services, events, or personal brands.',
    },
    targetAudience: {
      id: 'UMKM, Personal Brand & Campaign Iklan',
      en: 'SMEs, Personal Brands & Ad Campaigns',
    },
    startingPrice: 900000,
    tiers: [
      {
        id: 'landing-starter',
        name: { id: 'Landing Starter', en: 'Landing Starter' },
        tagline: {
          id: 'Cepat online untuk promosi produk/jasa tunggal',
          en: 'Fast launch for a single product or service offer',
        },
        price: 900000,
        deliveryDays: { id: '3 – 4 hari kerja', en: '3 – 4 business days' },
        features: {
          id: [
            '1 Halaman utama (hingga 5 section)',
            'Desain responsif mobile-first',
            'Tombol CTA langsung ke WhatsApp',
            'Integrasi Google Maps / Sosmed',
            'Revisi minor 2x',
          ],
          en: [
            '1 Main page (up to 5 sections)',
            'Mobile-first responsive layout',
            'Direct WhatsApp CTA buttons',
            'Google Maps / social links integration',
            '2x minor revisions',
          ],
        },
      },
      {
        id: 'landing-growth',
        name: { id: 'Landing Growth', en: 'Landing Growth' },
        tagline: {
          id: 'Paling pas untuk iklan Meta/Google Ads & lead generation',
          en: 'Ideal for Meta/Google Ads & lead generation funnels',
        },
        price: 1350000,
        isPopular: true,
        deliveryDays: { id: '4 – 6 hari kerja', en: '4 – 6 business days' },
        features: {
          id: [
            '1 Halaman lengkap (hingga 8 section + FAQ)',
            'Copywriting CTA terstruktur & tajam',
            'Pixel / Google Analytics tracking siap pasang',
            'Optimasi kecepatan & SEO on-page dasar',
            'Revisi 3x + bantuan setup domain',
          ],
          en: [
            'Full landing page (up to 8 sections + FAQ)',
            'Conversion-focused CTA copywriting',
            'Meta Pixel / Google Analytics ready',
            'Speed & basic on-page SEO optimization',
            '3x revisions + domain setup assistance',
          ],
        },
      },
      {
        id: 'landing-pro',
        name: { id: 'Landing Campaign Pro', en: 'Landing Campaign Pro' },
        tagline: {
          id: 'Untuk personal brand atau brand dengan micro-interaction premium',
          en: 'For personal brands & campaigns needing premium motion',
        },
        price: 1850000,
        deliveryDays: { id: '5 – 7 hari kerja', en: '5 – 7 business days' },
        features: {
          id: [
            'Desain custom + animasi scroll interaktif',
            'Multi-bahasa (ID / EN) opsional',
            'Form lead ke WhatsApp / Email',
            'Free maintenance & update teks 1 bulan',
            'Revisi fleksibel hingga final',
          ],
          en: [
            'Custom visual design + scroll animations',
            'Optional bilingual toggle (ID / EN)',
            'Pre-filled WhatsApp / Email lead form',
            '1-month free maintenance & text updates',
            'Flexible revisions until final sign-off',
          ],
        },
      },
    ],
  },
  {
    id: 'company',
    name: {
      id: 'Company Website',
      en: 'Company Website',
    },
    shortDesc: {
      id: 'Website profil perusahaan yang rapi, terpercaya, dan membangun kredibilitas di mata klien & mitra.',
      en: 'Credible company profile websites designed to build trust with clients and business partners.',
    },
    targetAudience: {
      id: 'Company, Agensi, Konsultan & Startup',
      en: 'Companies, Agencies, Consultants & Startups',
    },
    startingPrice: 1500000,
    tiers: [
      {
        id: 'company-sme',
        name: { id: 'SME Profile', en: 'SME Profile' },
        tagline: {
          id: 'Profil bisnis profesional untuk UMKM & jasa lokal',
          en: 'Clean business profile for growing SMEs & service firms',
        },
        price: 1500000,
        deliveryDays: { id: '5 – 7 hari kerja', en: '5 – 7 business days' },
        features: {
          id: [
            'Hingga 5 halaman (Home, Tentang, Layanan, Galeri, Kontak)',
            'Desain modern selaras identitas brand',
            'Tombol konsultasi & floating WhatsApp',
            'SEO dasar & struktur heading rapi',
            'Revisi 2x',
          ],
          en: [
            'Up to 5 pages (Home, About, Services, Gallery, Contact)',
            'Modern design matched to brand identity',
            'Consultation CTA & floating WhatsApp',
            'Basic SEO & clean heading hierarchy',
            '2x revisions',
          ],
        },
      },
      {
        id: 'company-business',
        name: { id: 'Business Authority', en: 'Business Authority' },
        tagline: {
          id: 'Lengkap dengan portofolio, studi kasus & kalkulator/katalog',
          en: 'Complete with portfolio showcase, case studies & catalog',
        },
        price: 2400000,
        isPopular: true,
        deliveryDays: { id: '7 – 10 hari kerja', en: '7 – 10 business days' },
        features: {
          id: [
            'Hingga 8 halaman + halaman Portofolio/Produk',
            'Email bisnis & integrasi Google Workspace/Form',
            'Animasi modern & performa tinggi',
            'Optimasi SEO & Open Graph media sosial',
            'Revisi 3x + panduan update konten',
          ],
          en: [
            'Up to 8 pages + Portfolio/Product showcase',
            'Business email & contact form integration',
            'Modern motion & high performance score',
            'SEO & Open Graph social preview setup',
            '3x revisions + content update guide',
          ],
        },
      },
      {
        id: 'company-corporate',
        name: { id: 'Corporate Multi-Lang', en: 'Corporate Multi-Lang' },
        tagline: {
          id: 'Untuk perusahaan B2B & startup yang menjangkau pasar global',
          en: 'Built for B2B companies & startups reaching global clients',
        },
        price: 3500000,
        deliveryDays: { id: '10 – 14 hari kerja', en: '10 – 14 business days' },
        features: {
          id: [
            'Hingga 12 halaman + Toggle Bilingual (ID / EN)',
            'Halaman Karir, Berita/Artikel, & Profil Tim',
            'Prioritas support & backup berkala 3 bulan',
            'Audit kecepatan & aksesibilitas menyeluruh',
            'Revisi fleksibel sesuai milestone',
          ],
          en: [
            'Up to 12 pages + Bilingual Toggle (ID / EN)',
            'Careers, News/Insights & Team pages',
            'Priority support & 3-month backup',
            'Full speed & accessibility audit',
            'Milestone-based flexible revisions',
          ],
        },
      },
    ],
  },
  {
    id: 'ecommerce',
    name: {
      id: 'E-Commerce / Toko Online',
      en: 'E-Commerce / Online Store',
    },
    shortDesc: {
      id: 'Toko online modern dari katalog WhatsApp hingga checkout otomatis dengan manajemen produk mudah.',
      en: 'Modern online storefronts from WhatsApp-cart catalogs to automated checkout and inventory.',
    },
    targetAudience: {
      id: 'Toko Retail, Brand Fesyen, F&B & Distributor',
      en: 'Retail Stores, Fashion Brands, F&B & Distributors',
    },
    startingPrice: 2000000,
    tiers: [
      {
        id: 'ecom-wa',
        name: { id: 'Katalog WA Store', en: 'WhatsApp Catalog Store' },
        tagline: {
          id: 'Katalog produk rapi dengan keranjang langsung checkout ke WA',
          en: 'Clean product catalog with cart checkout sent straight to WA',
        },
        price: 2000000,
        deliveryDays: { id: '6 – 8 hari kerja', en: '6 – 8 business days' },
        features: {
          id: [
            'Halaman katalog + filter kategori & pencarian',
            'Input awal hingga 25 produk & varian',
            'Keranjang belanja otomatis kirim list order ke WA',
            'Tampilan mobile-first layaknya aplikasi belanja',
            'Revisi 2x',
          ],
          en: [
            'Catalog page + category filter & search',
            'Initial upload up to 25 products & variants',
            'Shopping cart sending formatted order to WA',
            'App-like mobile-first shopping UX',
            '2x revisions',
          ],
        },
      },
      {
        id: 'ecom-smart',
        name: { id: 'Smart Online Shop', en: 'Smart Online Shop' },
        tagline: {
          id: 'Toko online lengkap dengan payment gateway & hitung ongkir',
          en: 'Full online store with payment gateway & shipping calculation',
        },
        price: 3400000,
        isPopular: true,
        deliveryDays: { id: '10 – 14 hari kerja', en: '10 – 14 business days' },
        features: {
          id: [
            'Dashboard admin kelola produk, stok & pesanan',
            'Integrasi payment gateway (QRIS, VA, E-Wallet)',
            'Hitung ongkos kirim otomatis ekspedisi lokal',
            'Input awal hingga 50 produk + voucher promo',
            'Training penggunaan dashboard + support 1 bulan',
          ],
          en: [
            'Admin dashboard for products, stock & orders',
            'Payment gateway integration (QRIS, VA, E-Wallet)',
            'Automated local courier shipping rates',
            'Initial upload up to 50 products + promo codes',
            'Admin training + 1-month technical support',
          ],
        },
      },
      {
        id: 'ecom-scale',
        name: { id: 'Commerce Scale', en: 'Commerce Scale' },
        tagline: {
          id: 'Untuk brand berkembang dengan fitur member, reseller & multi-kurir',
          en: 'For scaling brands needing member pricing & custom workflows',
        },
        price: 5200000,
        deliveryDays: { id: '14 – 21 hari kerja', en: '14 – 21 business days' },
        features: {
          id: [
            'Semua fitur Smart Online Shop tanpa batas produk',
            'Akun member, riwayat order & harga grosir/reseller',
            'Notifikasi status pesanan otomatis ke WhatsApp/Email',
            'Optimasi SEO produk & laporan penjualan',
            'Support prioritas 3 bulan',
          ],
          en: [
            'All Smart Online Shop features with unlimited SKUs',
            'Customer accounts, order history & wholesale tiers',
            'Automated WhatsApp/Email order notifications',
            'Product SEO optimization & sales reports',
            '3-month priority support',
          ],
        },
      },
    ],
  },
  {
    id: 'custom',
    name: {
      id: 'Custom Application',
      en: 'Custom Application',
    },
    shortDesc: {
      id: 'Aplikasi web khusus sesuai alur bisnis unik Anda — mulai dari booking system, portal internal, hingga SaaS MVP.',
      en: 'Tailor-made web applications for your unique business logic — booking systems, internal portals, or SaaS MVPs.',
    },
    targetAudience: {
      id: 'Startup, Korporat & Bisnis dengan Alur Khusus',
      en: 'Startups, Enterprises & Custom Workflows',
    },
    startingPrice: null,
    isCustom: true,
    tiers: [
      {
        id: 'custom-mvp',
        name: { id: 'Startup MVP', en: 'Startup MVP' },
        tagline: {
          id: 'Validasi ide produk digital dengan cepat & terukur',
          en: 'Validate your digital product idea quickly and leanly',
        },
        price: null,
        isCustom: true,
        deliveryDays: { id: '2 – 4 minggu', en: '2 – 4 weeks' },
        features: {
          id: [
            'Workshop perancangan alur & wireframe inti',
            'Autentikasi user & role dasar',
            'Database & API terstruktur siap dikembangkan',
            'Estimasi biaya transparan sesuai scope fitur',
          ],
          en: [
            'Core flow & wireframe planning workshop',
            'User authentication & basic roles',
            'Scalable database & structured API',
            'Transparent quote based on agreed scope',
          ],
        },
      },
      {
        id: 'custom-portal',
        name: { id: 'Internal Portal / Booking', en: 'Internal Portal / Booking' },
        tagline: {
          id: 'Sistem reservasi, CRM ringan, kasir, atau dashboard operasional',
          en: 'Reservation systems, lightweight CRM, POS, or ops dashboards',
        },
        price: null,
        isCustom: true,
        isPopular: true,
        deliveryDays: { id: '3 – 6 minggu', en: '3 – 6 weeks' },
        features: {
          id: [
            'Multi-role akses (Admin, Staff, Klien)',
            'Manajemen data, laporan & ekspor PDF/Excel',
            'Integrasi WhatsApp Gateway / pihak ketiga',
            'Dokumentasi penggunaan & serah terima source code',
          ],
          en: [
            'Multi-role access (Admin, Staff, Client)',
            'Data management, reporting & PDF/Excel export',
            'WhatsApp Gateway / third-party API integrations',
            'Usage documentation & full source code handover',
          ],
        },
      },
      {
        id: 'custom-enterprise',
        name: { id: 'Enterprise / Full System', en: 'Enterprise / Full System' },
        tagline: {
          id: 'Arsitektur khusus dengan integrasi kompleks & SLA dukungan',
          en: 'Dedicated architecture with complex integrations & SLA support',
        },
        price: null,
        isCustom: true,
        deliveryDays: { id: 'Menyesuaikan roadmap', en: 'Based on roadmap' },
        features: {
          id: [
            'Arsitektur modular & audit keamanan aplikasi',
            'Integrasi ERP, payment, atau API eksternal',
            'Staging environment & automated testing',
            'Kontrak maintenance & pengembangan berkelanjutan',
          ],
          en: [
            'Modular architecture & security hardening',
            'ERP, payment, or external API integrations',
            'Staging environment & automated test suite',
            'Ongoing maintenance & feature retainer',
          ],
        },
      },
    ],
  },
];
