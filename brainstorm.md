# Brainstorm & Blueprint Website — pixelIndo

Dokumen ini merangkum seluruh hasil diskusi kebutuhan, konsep penggunaan, fitur, tech stack, dan arsitektur untuk website jasa pembuatan web **pixelIndo** yang akan di-hosting di **GitHub Pages**.

---

## 1. Tujuan & Target Klien
- **Brand:** `pixelIndo`
- **Tujuan Utama:** Mengarahkan calon klien yang tertarik dari melihat layanan dan estimasi harga untuk langsung melakukan order/konsultasi ke **WhatsApp** (dengan pesan otomatis berisi detail kebutuhan).
- **Target Klien:**
  - UMKM
  - Personal Brand
  - Company / Korporat
  - Startup
  - Umum
- **Layanan & Harga Dasar:**
  - **Landing Pages:** Mulai dari **Rp 900.000**
  - **Company Website:** Mulai dari **Rp 1.500.000**
  - **E-Commerce / Toko Online:** Mulai dari **Rp 2.000.000**
  - **Custom Application:** **Harga menyesuaikan** (berdasarkan scope/konsultasi)

---

## 2. Alur Penggunaan & Pengelolaan
- **Prioritas Perangkat:** **Mobile-first** (mayoritas pengunjung berasal dari HP), tetap responsif dan nyaman dilihat di desktop/laptop.
- **Alur Pengunjung (User Journey):**
  1. Masuk ke website dan memahami layanan `pixelIndo`.
  2. Melihat **estimasi harga terlebih dahulu** (melalui kartu paket harga maupun kalkulator estimasi interaktif).
  3. Klik tombol order/konsultasi → diarahkan ke **WhatsApp** dengan template pesan yang sudah terisi otomatis (nama paket atau rincian hasil kalkulator estimasi).
- **Kemudahan Pengelolaan (Owner):**
  - Dibuat sesederhana mungkin untuk diperbarui: seluruh konten teks, daftar harga, paket, portofolio, testimoni, FAQ, dan konfigurasi nomor WhatsApp dipisahkan ke file data terstruktur di `src/data/`.
  - Update konten dilakukan cukup dengan mengedit file data lalu `git push` — GitHub Actions akan otomatis build dan deploy ulang ke GitHub Pages.

---

## 3. Fitur & Struktur Halaman (Multi-Page)
- **Fitur Global:**
  - Navigasi responsif: **Floating Pill Navbar** di desktop (`md:` ke atas, berisi brand, 5 menu halaman, dan language toggle) serta **Bottom Tab Bar** fixed di mobile (untuk 5 menu halaman) dengan compact top bar untuk logo `pixelIndo` dan language toggle.
  - **Language Toggle (`ID` / `EN`)** untuk seluruh konten website.
  - **Floating Button WhatsApp** yang selalu mudah diakses di pojok layar (dengan jarak aman di atas bottom tab bar pada layar mobile).
  - **SEO & Social Share Meta:** `<title>`, `<meta name="description">`, `og:title`, `og:description`, dan `og:image` statis (`public/og-image.png`) agar link tampil rapi saat dibagikan ke WhatsApp/sosmed, plus update `document.title` per halaman.
  - **Halaman 404 Khusus:** Rute catch-all (`*`) menampilkan halaman 404 custom (bilingual ID/EN) dengan tombol **Kembali ke Beranda**.
  - Footer dengan ringkasan kontak dan navigasi cepat.
- **Struktur Halaman (Multi-Page):**
  1. **Home (`/`)**
     - Hero section dengan value proposition singkat + CTA ke Estimasi Harga & WhatsApp.
     - Ringkasan 4 kategori layanan + harga mulai.
     - Highlight paket pilihan & akses cepat ke kalkulator estimasi.
     - Preview portofolio unggulan.
     - Testimoni klien & CTA penutup ke WhatsApp.
  2. **Layanan & Paket (`/services`)**
     - Penjelasan detail 4 layanan (Landing Pages, Company Website, E-Commerce, Custom Application).
     - Kartu **Paket Harga Multi-Tier** pada setiap kategori layanan (masing-masing kategori memiliki beberapa tier, dimulai dari harga dasar: Landing Rp 900 rb, Company Rp 1,5 jt, E-Commerce Rp 2 jt, Custom menyesuaikan) lengkap dengan daftar fitur dan tombol **"Pesan Paket via WhatsApp"**.
  3. **Kalkulator Estimasi (`/estimator`)**
     - Pengunjung memilih jenis website (Landing Page, Company, E-Commerce, Custom).
     - Memilih kebutuhan tambahan / add-ons (misalnya: jumlah halaman, integrasi pembayaran, multi-bahasa, copywriting, setup domain & hosting, SEO dasar, maintenance, dll.).
     - Menampilkan **estimasi total/rentang biaya** secara real-time (khusus Custom menampilkan indikasi estimasi konsultasi).
     - Tombol **"Kirim Estimasi ke WhatsApp"** yang merangkum pilihan & total estimasi langsung ke chat WA.
  4. **Portofolio (`/portfolio`)**
     - Showcase proyek (dibuatkan data template/dummy yang realistis untuk tiap kategori).
     - Filter kategori: `Semua`, `Landing Page`, `Company`, `E-Commerce`, `Custom App`.
  5. **FAQ & Kontak (`/faq`)**
     - Pertanyaan yang sering diajukan (alur pengerjaan, estimasi waktu, revisi, sistem pembayaran, domain/hosting, garansi/support).
     - Akses konsultasi langsung ke WhatsApp.

---

## 4. Desain & Tema Visual
- **Tema:** **Light Modern & Profesional**
- **Karakter Visual:**
  - Latar bersih (putih / abu-abu terang `slate`) dengan kontras teks yang kuat agar nyaman dibaca di layar HP.
  - Aksen warna profesional (misal biru/indigo untuk elemen utama, serta hijau terukur atau kontras jelas untuk CTA WhatsApp).
  - Tata letak rapi, tipografi modern, spasi lega, dan kartu komponen yang bersih.

---

## 5. Tech Stack
- **Core:** Vite + React + TypeScript
- **Styling:** Tailwind CSS
- **Routing:** React Router (`react-router-dom`)
- **Animasi & Smooth Scroll:**
  - `gsap` + `ScrollTrigger` (animasi scroll-reveal & stagger antar section/kartu)
  - `motion` (`motion/react` untuk micro-interaction UI: active pill navbar/tab bar, accordion FAQ, transisi halaman & kartu)
  - `lenis` (smooth scroll yang tersinkronisasi dengan GSAP `ScrollTrigger` & reset posisi saat ganti rute)
- **Ikon:** Lucide React
- **Deployment:** GitHub Pages + GitHub Actions

---

## 6. Arsitektur Project
### A. Pola Pemisahan Data & UI
Seluruh data dan terjemahan dipisahkan dari komponen UI agar mudah dirawat tanpa menyentuh kode logika/tampilan:

```text
www.jual/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Auto build & deploy ke GitHub Pages
├── public/
│   ├── CNAME                   # Placeholder/konfigurasi custom domain
│   └── 404.html                # Fallback SPA routing untuk GitHub Pages
├── src/
│   ├── components/             # Komponen reusable (Navbar, Footer, FloatingWA, PackageCard, dll.)
│   ├── context/                # LanguageContext (state & switcher ID/EN)
│   ├── data/
│   │   ├── siteConfig.ts       # Nama brand (pixelIndo), nomor WA placeholder, sosmed/kontak
│   │   ├── translations.ts     # Kamus teks UI bahasa Indonesia & Inggris
│   │   ├── services.ts         # Daftar layanan & paket harga (Landing, Company, E-Commerce, Custom)
│   │   ├── estimator.ts        # Konfigurasi item & add-ons kalkulator estimasi harga
│   │   ├── portfolio.ts        # Data showcase portofolio (template awal)
│   │   ├── testimonials.ts     # Data testimoni klien (template awal)
│   │   └── faq.ts              # Daftar FAQ (ID/EN)
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── EstimatorPage.tsx
│   │   ├── PortfolioPage.tsx
│   │   └── FaqPage.tsx
│   ├── utils/
│   │   ├── formatCurrency.ts   # Format Rupiah (Rp)
│   │   └── whatsapp.ts         # Generator URL https://wa.me/... dengan pesan ter-encode
│   ├── App.tsx                 # Konfigurasi Router & Layout utama
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.ts
└── vite.config.ts              # Konfigurasi base: '/' untuk custom domain
```

### B. Catatan Teknis GitHub Pages (Multi-Page + Custom Domain)
- **Aset Brand & Visual:**
  - Menggunakan 2 gambar brand dari pemilik: **ikon kotak** (untuk favicon, badge logo di navbar/top bar) dan **logo banner header** (untuk dark showcase/footer/basis `og:image`), karena keduanya berlatar hitam pekat sehingga dibingkai rapi agar selaras dengan tema light modern.
  - Thumbnail portofolio menggunakan komponen mockup SVG/CSS lokal agar ringan, tajam, dan bebas broken link.
- **Custom Domain & Routing:**
  - Karena domain sudah dimiliki tetapi DNS belum disetting, disiapkan `public/CNAME.example` agar preview sementara di GitHub Pages tidak terblokir (siap diubah menjadi `public/CNAME` saat DNS aktif).
  - `vite.config.ts` menyiapkan `base` yang mudah disesuaikan (default `'/'` untuk custom domain, atau `'/nama-repo/'` bila preview sementara via subpath).
- **Multi-Page Routing:** Karena GitHub Pages hanya melayani file statis, refresh langsung pada sub-route (misal `/estimator` atau `/portfolio`) ditangani menggunakan pola SPA fallback (`public/404.html` + script redirect di `index.html`) agar URL tetap bersih tanpa hash (`#`).
- **Nomor WhatsApp:** Menggunakan nomor placeholder di `src/data/siteConfig.ts` agar mudah diganti di satu tempat sebelum website dipublikasikan.

---

## 7. Langkah Selanjutnya (Saat Mulai Coding)
1. Inisialisasi project `Vite + React + TypeScript + Tailwind CSS` dan `react-router-dom` + `lucide-react`.
2. Setup `LanguageContext` (ID/EN) dan seluruh file data di `src/data/` (termasuk paket, kalkulator, portofolio template, testimoni, dan FAQ).
3. Bangun komponen layout global (`Navbar`, `Footer`, `FloatingWhatsApp`) dengan tema light modern & mobile-first.
4. Bangun 5 halaman (`Home`, `Services & Packages`, `Estimator`, `Portfolio`, `FAQ`).
5. Setup konfigurasi GitHub Pages (`404.html` fallback, `CNAME` placeholder, dan `.github/workflows/deploy.yml`).
6. Verifikasi build produksi (`npm run build`) dan uji responsivitas serta alur link WhatsApp.
