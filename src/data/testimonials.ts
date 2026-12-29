import type { LocalizedText } from '../types/common';

export interface TestimonialItem {
  id: string;
  name: string;
  role: LocalizedText;
  serviceUsed: LocalizedText;
  rating: number;
  quote: LocalizedText;
}

export const testimonials: TestimonialItem[] = [
  {
    id: 'testi-1',
    name: 'Rizky Ramadhani',
    role: { id: 'Pelajar Teknik Elektronika & Kreator IoT', en: 'Electronics Student & IoT Maker' },
    serviceUsed: { id: 'Portfolio Personal — Teknik Elektronika & IoT', en: 'Personal Portfolio — Electronics & IoT' },
    rating: 5,
    quote: {
      id: 'Website portfolio saya jadi rapi untuk menampilkan proyek Arduino, desain PCB, dan tautan GitHub saat melamar magang maupun lomba.',
      en: 'My portfolio now presents Arduino projects, PCB designs, and GitHub links cleanly for internships and competitions.',
    },
  },
  {
    id: 'testi-2',
    name: 'Dimas Saputra',
    role: { id: 'Pengembang Proyek Smart Home IoT', en: 'Smart Home IoT Project Lead' },
    serviceUsed: { id: 'SMART MAKET IoT — 6 Ruangan', en: 'SMART MAKET IoT — 6 Rooms' },
    rating: 5,
    quote: {
      id: 'Kontrol 6 saklar lampu maket lewat denah interaktif berjalan responsif di desktop maupun HP PWA, lengkap dengan pemetaan pin ESP8266.',
      en: 'Controlling 6 room switches via the interactive floor plan works smoothly on desktop and mobile PWA with clear ESP8266 pin mapping.',
    },
  },
  {
    id: 'testi-3',
    name: 'Putri Andini',
    role: { id: 'Pemilik Minimalist Home Living', en: 'Owner of Minimalist Home Living' },
    serviceUsed: { id: 'Minimalist — Toko Online Furnitur', en: 'Minimalist — Online Furniture Store' },
    rating: 5,
    quote: {
      id: 'Tampilan toko yang terang dan minimalis bikin foto produk furnitur terlihat menonjol. Pembeli lebih mudah menelusuri katalog dari HP.',
      en: 'The bright minimalist layout highlights our furniture photos clearly, making it easy for shoppers to browse the catalog on mobile.',
    },
  },
];
