import type { LocalizedText } from '../types/common';

export interface TestimonialItem {
  id: string;
  name: string;
  role: LocalizedText;
  serviceUsed: LocalizedText;
  quote: LocalizedText;
}

export const testimonials: TestimonialItem[] = [
  {
    id: 'testi-1',
    name: 'Rizky Pratama',
    role: { id: 'Owner Kedai Kopi Nusantara (UMKM)', en: 'Owner of Kopi Nusantara (SME)' },
    serviceUsed: { id: 'Landing Page Growth', en: 'Landing Page Growth' },
    quote: {
      id: 'Enak banget karena dari awal sudah tahu estimasi biayanya. Tampilan di HP ringan dan calon pembeli tinggal klik langsung masuk WhatsApp.',
      en: 'Super transparent pricing from the start. The mobile layout is fast and buyers can order via WhatsApp in one tap.',
    },
  },
  {
    id: 'testi-2',
    name: 'Nadia Kusuma',
    role: { id: 'Career Coach & Pembicara', en: 'Career Coach & Speaker' },
    serviceUsed: { id: 'Landing Campaign Pro', en: 'Landing Campaign Pro' },
    quote: {
      id: 'Web personal brand saya jadi terlihat jauh lebih kredibel. Proses revisinya cepat dan komunikasinya langsung nyambung.',
      en: 'My personal brand immediately looked much more credible. Revisions were fast and communication was effortless.',
    },
  },
  {
    id: 'testi-3',
    name: 'Hendra Wijaya',
    role: { id: 'Direktur PT Arjuna Karya', en: 'Director at PT Arjuna Karya' },
    serviceUsed: { id: 'Company Business Authority', en: 'Company Business Authority' },
    quote: {
      id: 'Sekarang saat ikut tender atau kenalan dengan klien baru, cukup kirim link company profile Pixelindo. Rapi dan profesional.',
      en: 'Now when pitching to partners or tenders, we just share our Pixelindo-built site. Clean, fast, and professional.',
    },
  },
  {
    id: 'testi-4',
    name: 'Sinta Maharani',
    role: { id: 'Founder Lumina Glow', en: 'Founder of Lumina Glow' },
    serviceUsed: { id: 'Smart Online Shop', en: 'Smart Online Shop' },
    quote: {
      id: 'Katalog produknya gampang dipakai pelanggan lewat HP. Orderan masuk lebih tertata dan tim kami hemat banyak waktu.',
      en: 'Customers find it super easy to browse on mobile. Orders come in structured and save our team hours every day.',
    },
  },
];
