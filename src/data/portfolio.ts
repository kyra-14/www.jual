import type { LocalizedList, LocalizedText, ServiceCategoryId } from '../types/common';

export interface PortfolioItem {
  id: string;
  category: ServiceCategoryId;
  title: LocalizedText;
  clientType: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  outcome: LocalizedText;
  accentClass: string;
  accentBadge: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'kopi-nusantara-lp',
    category: 'landing',
    title: {
      id: 'Kopi Nusantara — Promo Bundling',
      en: 'Kopi Nusantara — Bundle Promo',
    },
    clientType: { id: 'UMKM Kuliner', en: 'F&B SME' },
    summary: {
      id: 'Landing page kampanye produk kopi kemasan dengan tombol pesan langsung ke WhatsApp cabang terdekat.',
      en: 'Product launch landing page for packaged coffee with direct branch WhatsApp ordering.',
    },
    highlights: {
      id: ['Hero CTA cepat', 'Testimoni pembeli', 'Sticky WA button'],
      en: ['Fast hero CTA', 'Customer reviews', 'Sticky WA button'],
    },
    outcome: {
      id: 'Kenaikan klik order WA +42% di minggu pertama iklan.',
      en: '+42% WhatsApp order clicks in the first ad week.',
    },
    accentClass: 'from-sky-500 to-blue-600',
    accentBadge: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'dr-nadia-personal',
    category: 'landing',
    title: {
      id: 'Coach Nadia — Personal Brand & Workshop',
      en: 'Coach Nadia — Personal Brand & Workshop',
    },
    clientType: { id: 'Personal Brand', en: 'Personal Brand' },
    summary: {
      id: 'Halaman profil pembicara & pendaftaran kelas intensif dengan alur jadwal yang rapi di layar HP.',
      en: 'Speaker profile and workshop registration page tuned for clean mobile browsing.',
    },
    highlights: {
      id: ['Profil & kredensial', 'Jadwal batch', 'Registrasi via WA'],
      en: ['Bio & credentials', 'Batch schedule', 'WA registration'],
    },
    outcome: {
      id: '2 batch workshop penuh dalam 10 hari promosi.',
      en: '2 workshop batches sold out within 10 days.',
    },
    accentClass: 'from-indigo-500 to-blue-600',
    accentBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'arjuna-konstruksi',
    category: 'company',
    title: {
      id: 'PT Arjuna Karya — Profil Konstruksi',
      en: 'PT Arjuna Karya — Construction Profile',
    },
    clientType: { id: 'Perusahaan B2B', en: 'B2B Company' },
    summary: {
      id: 'Website perusahaan multi-halaman menampilkan legalitas, galeri proyek, dan permintaan penawaran.',
      en: 'Multi-page company profile showcasing certifications, project gallery, and RFQ flow.',
    },
    highlights: {
      id: ['Katalog proyek', 'Profil legalitas', 'CTA permintaan penawaran'],
      en: ['Project showcase', 'Company credentials', 'RFQ WhatsApp CTA'],
    },
    outcome: {
      id: 'Mempermudah presentasi ke mitra vendor & tender swasta.',
      en: 'Streamlined credibility checks for vendor & private tenders.',
    },
    accentClass: 'from-slate-700 to-slate-900',
    accentBadge: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  {
    id: 'sentra-logistik',
    category: 'company',
    title: {
      id: 'Sentra Kargo — Layanan Logistik Regional',
      en: 'Sentra Kargo — Regional Logistics',
    },
    clientType: { id: 'Company Jasa', en: 'Logistics Company' },
    summary: {
      id: 'Profil perusahaan pengiriman barang antarpulau dengan daftar rute layanan dan kontak CS cepat.',
      en: 'Inter-island freight company website with route coverage and instant CS contact.',
    },
    highlights: {
      id: ['Daftar rute layanan', 'FAQ pengiriman', 'Bilingual ID / EN'],
      en: ['Route coverage list', 'Shipping FAQ', 'Bilingual ID / EN'],
    },
    outcome: {
      id: 'Mengurangi pertanyaan berulang CS hingga 35%.',
      en: 'Reduced repetitive customer inquiries by 35%.',
    },
    accentClass: 'from-cyan-500 to-blue-600',
    accentBadge: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  },
  {
    id: 'batik-sekar-store',
    category: 'ecommerce',
    title: {
      id: 'Batik Sekar — Toko Online & Katalog WA',
      en: 'Batik Sekar — Online Store & WA Cart',
    },
    clientType: { id: 'Brand Fesyen Lokal', en: 'Local Fashion Brand' },
    summary: {
      id: 'Etalase 40+ motif batik dengan filter ukuran/harga dan keranjang belanja yang terhubung ke WhatsApp.',
      en: 'Storefront with 40+ batik items, size/price filters, and WhatsApp cart checkout.',
    },
    highlights: {
      id: ['Filter kategori & ukuran', 'Keranjang belanja WA', 'Galeri zoom produk'],
      en: ['Category & size filter', 'WhatsApp cart', 'Product gallery'],
    },
    outcome: {
      id: 'Order harian lebih tertata tanpa perlu kirim foto manual satu per satu.',
      en: 'Structured daily orders without sending manual product photos.',
    },
    accentClass: 'from-amber-500 to-orange-600',
    accentBadge: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'urban-skincare',
    category: 'ecommerce',
    title: {
      id: 'Lumina Glow — E-Commerce Skincare',
      en: 'Lumina Glow — Skincare E-Commerce',
    },
    clientType: { id: 'Retail Kecantikan', en: 'Beauty Retail' },
    summary: {
      id: 'Toko online dengan checkout otomatis QRIS/VA, kode promo bundling, dan pelacakan resi.',
      en: 'Full online store with automated QRIS/VA checkout, bundle promos, and order tracking.',
    },
    highlights: {
      id: ['Checkout otomatis QRIS', 'Kode voucher promo', 'Dashboard stok'],
      en: ['Automated QRIS checkout', 'Promo voucher codes', 'Inventory dashboard'],
    },
    outcome: {
      id: 'Checkout selesai 2x lebih cepat pada pengguna smartphone.',
      en: '2x faster checkout completion on mobile devices.',
    },
    accentClass: 'from-emerald-500 to-teal-600',
    accentBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'klinik-reservasi-app',
    category: 'custom',
    title: {
      id: 'Klinik Sehat — Sistem Booking Antrean',
      en: 'Klinik Sehat — Appointment Booking App',
    },
    clientType: { id: 'Startup Kesehatan', en: 'HealthTech Startup' },
    summary: {
      id: 'Aplikasi web pemesanan jadwal dokter real-time beserta panel resepsionis dan pengingat WhatsApp.',
      en: 'Real-time doctor slot booking web app with receptionist dashboard and WA reminders.',
    },
    highlights: {
      id: ['Kalender slot real-time', 'Panel admin & dokter', 'Ekspor laporan harian'],
      en: ['Real-time slot calendar', 'Admin & doctor portal', 'Daily report export'],
    },
    outcome: {
      id: 'Antrean tunggu pasien di lokasi berkurang signifikan.',
      en: 'Significantly reduced on-site patient wait times.',
    },
    accentClass: 'from-violet-500 to-indigo-600',
    accentBadge: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    id: 'fleet-ops-portal',
    category: 'custom',
    title: {
      id: 'TrackFleet — Portal Operasional Armada',
      en: 'TrackFleet — Fleet Operations Portal',
    },
    clientType: { id: 'Startup / Korporat', en: 'Startup / Enterprise' },
    summary: {
      id: 'Aplikasi web internal untuk pencatatan jadwal servis kendaraan, biaya BBM, dan approval manajer.',
      en: 'Internal web portal for vehicle maintenance logs, fuel tracking, and manager approvals.',
    },
    highlights: {
      id: ['Multi-role akses', 'Notifikasi jatuh tempo', 'Dashboard analitik'],
      en: ['Role-based access', 'Due-date alerts', 'Analytics dashboard'],
    },
    outcome: {
      id: 'Menggantikan puluhan file spreadsheet yang sebelumnya tersebar.',
      en: 'Replaced dozens of fragmented operational spreadsheets.',
    },
    accentClass: 'from-blue-600 to-indigo-700',
    accentBadge: 'bg-blue-50 text-blue-700 border-blue-200',
  },
];
