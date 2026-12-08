import type { LocalizedText } from '../types/common';

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      id: 'Berapa lama proses pembuatan website di Pixelindo?',
      en: 'How long does it take to build a website with Pixelindo?',
    },
    answer: {
      id: 'Landing Page umumnya selesai dalam 3–6 hari kerja, Company Website 5–14 hari kerja, dan E-Commerce 6–21 hari kerja tergantung kelengkapan materi. Untuk Custom Application, timeline disepakati setelah diskusi fitur.',
      en: 'Landing Pages typically take 3–6 business days, Company Websites 5–14 days, and E-Commerce 6–21 days depending on content readiness. Custom Application timelines are set after scope alignment.',
    },
  },
  {
    id: 'faq-2',
    question: {
      id: 'Apakah harga yang tertera sudah termasuk domain dan hosting?',
      en: 'Do the listed prices include domain and hosting?',
    },
    answer: {
      id: 'Harga dasar berfokus pada jasa desain & pengembangan website agar lebih transparan. Jika Anda belum punya domain/hosting, Anda bisa mencentang add-on Setup Domain & Hosting di Kalkulator Estimasi atau konsultasi via WhatsApp.',
      en: 'Base prices cover design & development for clarity. If you do not have a domain or hosting yet, you can add the Domain & Hosting Setup option in the Price Estimator or ask us on WhatsApp.',
    },
  },
  {
    id: 'faq-3',
    question: {
      id: 'Bagaimana sistem pembayaran dan alur pengerjaannya?',
      en: 'What are the payment terms and workflow?',
    },
    answer: {
      id: 'Alurnya sederhana: (1) Konsultasi & pilih paket/estimasi di WA, (2) DP 50% untuk mulai desain & development, (3) Review preview link & revisi, (4) Pelunasan 50% sebelum website dipublikasikan ke domain utama Anda.',
      en: 'Simple workflow: (1) Consult & confirm scope on WhatsApp, (2) 50% down payment to start design & build, (3) Preview link review & revisions, (4) Remaining 50% upon launch to your live domain.',
    },
  },
  {
    id: 'faq-4',
    question: {
      id: 'Apakah saya bisa request revisi jika ada bagian yang kurang pas?',
      en: 'Can I request revisions if something needs adjustment?',
    },
    answer: {
      id: 'Tentu. Setiap paket sudah termasuk kuota revisi (2–3 kali atau fleksibel pada paket pro) meliputi penyesuaian teks, warna, gambar, dan tata letak sesuai ruang lingkup awal.',
      en: 'Yes. Every package includes revision rounds (2–3 rounds or flexible on pro tiers) covering copy, colors, imagery, and layout adjustments within the agreed scope.',
    },
  },
  {
    id: 'faq-5',
    question: {
      id: 'Bagaimana jika materi teks dan foto bisnis saya belum siap?',
      en: 'What if my business copy and photos are not ready yet?',
    },
    answer: {
      id: 'Tidak masalah. Tim kami bisa menyiapkan kerangka struktur dan teks awal (tersedia juga layanan copywriting tambahan), sementara foto dapat menggunakan aset berlisensi yang relevan sebelum foto asli Anda masuk.',
      en: 'No problem. We can prepare the layout structure and starter copy (with optional copywriting add-on), and use clean licensed stock imagery until your official photos are ready.',
    },
  },
  {
    id: 'faq-6',
    question: {
      id: 'Apakah website dijamin rapi dibuka dari HP?',
      en: 'Is the website guaranteed to look good on mobile phones?',
    },
    answer: {
      id: 'Ya, seluruh website Pixelindo dibangun dengan pendekatan mobile-first sehingga tombol WhatsApp, menu, dan informasi harga nyaman diakses dari smartphone sekaligus tetap proporsional di laptop/desktop.',
      en: 'Yes, every Pixelindo website is built mobile-first so WhatsApp buttons, menus, and pricing sections feel effortless on smartphones while remaining crisp on laptops and desktops.',
    },
  },
  {
    id: 'faq-7',
    question: {
      id: 'Apakah ada garansi atau dukungan setelah website online?',
      en: 'Is there warranty or support after the website goes live?',
    },
    answer: {
      id: 'Setiap proyek mendapat garansi perbaikan bug teknis gratis selama 30 hari setelah rilis. Untuk update berkala dan backup rutin, tersedia opsi maintenance bulanan/triwulanan yang terjangkau.',
      en: 'Every project includes a 30-day free technical bug-fix warranty after launch. For regular content updates and backups, affordable maintenance plans are also available.',
    },
  },
];
