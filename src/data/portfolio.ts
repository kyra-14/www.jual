import type { LocalizedList, LocalizedText, ServiceCategoryId } from '../types/common';

export interface PortfolioItem {
  id: string;
  category: ServiceCategoryId;
  title: LocalizedText;
  clientType: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  outcome: LocalizedText;
  imageSrc?: string;
  imageAlt?: LocalizedText;
  accentClass: string;
  accentBadge: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'personal-iot-portfolio',
    category: 'landing',
    title: {
      id: 'Portfolio Personal — Teknik Elektronika & IoT',
      en: 'Personal Portfolio — Electronics & IoT',
    },
    clientType: { id: 'Personal Brand', en: 'Personal Brand' },
    imageSrc: `${import.meta.env.BASE_URL}assets/portfolio/personal-iot-portfolio.jpg`,
    imageAlt: {
      id: 'Tampilan website portfolio personal tema gelap untuk bidang IoT, Arduino, dan Desain PCB',
      en: 'Dark-themed personal portfolio website for IoT, Arduino, and PCB Design',
    },
    summary: {
      id: 'Website profil personal dark-mode dengan animasi ketik, showcase skill IoT/Arduino/PCB, serta tautan proyek dan media sosial.',
      en: 'Dark-mode personal portfolio featuring typing intro, IoT/Arduino/PCB skill tags, and direct project & social links.',
    },
    highlights: {
      id: ['Animasi typing intro', 'Showcase proyek & skill', 'Tautan GitHub & sosmed'],
      en: ['Typing hero intro', 'Project & skill showcase', 'GitHub & social links'],
    },
    outcome: {
      id: 'Profil teknis, proyek, dan kontak tersaji dalam satu halaman rapi.',
      en: 'Technical profile, projects, and contacts presented in one clean page.',
    },
    accentClass: 'from-slate-800 to-indigo-900',
    accentBadge: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'smart-maket-iot',
    category: 'custom',
    title: {
      id: 'SMART MAKET IoT — Kontrol Rumah Pintar 6 Ruangan',
      en: 'SMART MAKET IoT — 6-Room Smart Home Control',
    },
    clientType: { id: 'Custom Web & IoT', en: 'Custom Web & IoT' },
    imageSrc: `${import.meta.env.BASE_URL}assets/portfolio/smart-maket-iot.jpg`,
    imageAlt: {
      id: 'Dashboard SMART MAKET IoT dengan denah rumah interaktif 6 ruangan dan saklar ESP8266',
      en: 'SMART MAKET IoT dashboard with interactive 6-room floor plan and ESP8266 switches',
    },
    summary: {
      id: 'Aplikasi web interaktif terhubung ESP8266 dengan denah maket 6 ruangan live, saklar per ruangan, riwayat log, dan dukungan PWA.',
      en: 'Interactive ESP8266-connected web dashboard with live 6-room floor plan, per-room toggles, switch history logs, and PWA support.',
    },
    highlights: {
      id: ['Denah maket interaktif', 'Kontrol GPIO ESP8266', 'Mode HP (PWA) & log real-time'],
      en: ['Interactive floor plan', 'ESP8266 GPIO control', 'Mobile PWA & live logs'],
    },
    outcome: {
      id: 'Kontrol 6 titik lampu maket dan pemantauan pin hardware langsung dari browser.',
      en: 'Direct browser control for 6 room relays and live hardware pin monitoring.',
    },
    accentClass: 'from-slate-800 to-cyan-900',
    accentBadge: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    id: 'minimalist-ecommerce',
    category: 'ecommerce',
    title: {
      id: 'Minimalist — Toko Online Furnitur & Dekorasi',
      en: 'Minimalist — Home & Living Online Store',
    },
    clientType: { id: 'Toko Online Retail', en: 'Retail E-Commerce' },
    imageSrc: `${import.meta.env.BASE_URL}assets/portfolio/minimalist-ecommerce.jpg`,
    imageAlt: {
      id: 'Tampilan toko online Minimalist untuk produk furnitur dan dekorasi rumah',
      en: 'Minimalist online store layout for furniture and home decor products',
    },
    summary: {
      id: 'Etalase toko online bergaya minimalis terang dengan banner koleksi utama, navigasi kategori toko, keranjang belanja, dan grid produk populer.',
      en: 'Light minimalist online storefront featuring a collection hero banner, shop category navigation, cart counter, and popular products grid.',
    },
    highlights: {
      id: ['Desain minimalis bersih', 'Grid produk populer', 'Ikon keranjang & navigasi toko'],
      en: ['Clean minimalist layout', 'Popular products grid', 'Cart badge & shop navigation'],
    },
    outcome: {
      id: 'Katalog produk tampil lapang sehingga foto furnitur dan tombol beli langsung menonjol.',
      en: 'Spacious product showcase keeping furniture photography and purchase CTAs clear.',
    },
    accentClass: 'from-slate-700 to-slate-900',
    accentBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];
