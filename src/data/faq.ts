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
      id: 'Apakah harga yang tertera sudah termasuk hosting, domain, dan bagaimana biaya tahun ke-2?',
      en: 'Do prices include hosting & domain, and what are year-2 renewal costs?',
    },
    answer: {
      id: 'Seluruh paket website di Pixelindo sudah termasuk hosting dan SSL HTTPS aktif untuk 1 tahun pertama tanpa biaya tersembunyi. Jika Anda belum punya nama domain (.com/.id), tersedia add-on registrasi domain mulai Rp 350.000/tahun. Semua akun domain dan hosting didaftarkan atas nama Anda (kepemilikan penuh 100%), dan estimasi biaya perpanjangan tahun ke-2 diinformasikan di depan sebelum pengerjaan dimulai.',
      en: 'All Pixelindo packages include hosting and active SSL HTTPS for the first year with zero hidden fees. If you need a custom domain (.com/.id), domain registration add-ons start from Rp 350,000/year. All domain and hosting accounts remain 100% in your name, and year-2 renewal rates are shared upfront before any work begins.',
    },
  },
  {
    id: 'faq-3',
    question: {
      id: 'Bagaimana alur pengerjaan setelah kirim pesan ke WhatsApp dan sistem pembayarannya?',
      en: 'What is the workflow after contacting WhatsApp and what are the payment terms?',
    },
    answer: {
      id: 'Alur pengerjaan transparan dalam 4 tahap: (1) Diskusi kebutuhan via WhatsApp & checklist materi ringkas (teks/foto/referensi), (2) DP 50% untuk memulai desain & development, (3) Review link preview langsung dari HP/laptop + revisi sesuai paket, (4) Pelunasan 50% sebelum website dipublikasikan dan serah terima penuh akses akun beserta garansi bug teknis 30 hari.',
      en: 'Our 4-step transparent workflow: (1) Scope alignment on WhatsApp + concise content checklist, (2) 50% down payment to begin design & build, (3) Live preview link review on mobile/desktop + included revisions, (4) Remaining 50% before launch, full account handover, and 30-day technical bug warranty.',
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
