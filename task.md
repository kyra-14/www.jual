# Task Breakdown — pixelIndo

Daftar tugas disusun **urut dari fondasi**, dibuat **kecil/atomik**, dan setiap tugas memiliki **kriteria tes yang dapat diverifikasi**.

---

## Phase 1: Fondasi Project & Konfigurasi Dasar
- [x] **1.1 Inisialisasi Vite + React + TypeScript**
  - Setup `package.json`, `tsconfig.json`, dan `vite.config.ts` dengan `base: '/'` untuk custom domain GitHub Pages.
  - **Tes:** Jalankan `npx tsc --noEmit` dan `npm run build` tanpa error.
- [x] **1.2 Setup Tailwind CSS, Tema Light Modern, Aset Brand & SEO/OG Meta**
  - Konfigurasi Tailwind CSS, font utama di `index.html`, token warna dasar (`src/index.css`), salin 2 gambar brand pemilik ke `public/assets/` (ikon & header logo) serta siapkan `og:image`, `<title>`, `<meta name="description">`, `og:title`, dan `og:description` di `index.html`.
  - **Tes:** Jalankan `npm run build` dan verifikasi class Tailwind terkompilasi serta seluruh tag meta/OG dan aset gambar ada di hasil build `dist/`.
- [x] **1.3 Setup Routing, Ikon, Animasi & Test Runner**
  - Install `react-router-dom`, `lucide-react`, `gsap`, `motion`, `lenis`, serta `vitest` + `@testing-library/react` + `jsdom` untuk automated testing.
  - **Tes:** Jalankan `npx vitest run` dengan 1 smoke test awal dan pastikan status **PASS**.

---

## Phase 2: Utilitas Inti & Kontrak Data (Foundation Layer)
- [x] **2.1 Konfigurasi Situs & Formatter Rupiah**
  - Buat `src/data/siteConfig.ts` (brand `pixelIndo`, nomor WhatsApp placeholder, info domain/sosmed) dan `src/utils/formatCurrency.ts`.
  - **Tes:** Unit test `formatCurrency`: `900000` → `Rp 900.000`, `1500000` → `Rp 1.500.000`, `2000000` → `Rp 2.000.000`, serta format rentang/custom.
- [x] **2.2 Builder Link WhatsApp (`src/utils/whatsapp.ts`)**
  - Buat fungsi pembangun URL `https://wa.me/...` untuk chat umum, order paket, dan kirim hasil kalkulator estimasi (mendukung format pesan ID & EN).
  - **Tes:** Unit test memastikan nomor dibersihkan dari karakter non-digit, teks di-encode dengan benar, serta memuat nama paket/rincian add-on dan estimasi biaya.
- [x] **2.3 Language Context & Kamus Awal (`ID` / `EN`)**
  - Buat `src/context/LanguageContext.tsx` dan struktur awal `src/data/translations.ts`.
  - **Tes:** Unit test hook/context: default bahasa `id`, toggle berpindah ke `en` dan kembali ke `id`, dan helper terjemahan mengembalikan string sesuai bahasa aktif.

---

## Phase 3: Layer Data Bisnis & Konten Template (`src/data/`)
- [x] **3.1 Data Layanan & Paket Harga Multi-Tier (`src/data/services.ts`)**
  - Definisikan 4 kategori layanan dengan beberapa tier paket per kategori (Landing Page mulai Rp 900.000, Company mulai Rp 1.500.000, E-Commerce mulai Rp 2.000.000, Custom beberapa tier menyesuaikan/konsultasi) lengkap ID/EN.
  - **Tes:** `npx tsc --noEmit` lulus + unit test memverifikasi keempat kategori tersedia, masing-masing punya >1 tier, dan harga awal sesuai PRD.
- [x] **3.2 Data & Logika Kalkulator Estimasi (`src/data/estimator.ts` & `src/utils/calculateEstimate.ts`)**
  - Definisikan opsi jenis website, skala/halaman, dan add-ons, serta pure function perhitungan estimasi harga.
  - **Tes:** Unit test kalkulasi:
    - Pilihan dasar Landing Page menghasilkan `900000`.
    - Penambahan skala & add-ons menjumlahkan total dengan akurat.
    - Pilihan Custom mengembalikan flag `isCustom: true` tanpa memaksa angka tetap.
- [x] **3.3 Data Portofolio, Testimoni & FAQ (`src/data/`)**
  - Buat `portfolio.ts` (minimal 1–2 proyek template per kategori), `testimonials.ts`, dan `faq.ts` dalam format bilingual ID/EN.
  - **Tes:** `npx tsc --noEmit` lulus + unit test memastikan tidak ada field terjemahan kosong dan seluruh kategori portofolio valid.

---

## Phase 4: Komponen Layout Global & Routing
- [x] **4.1 Navbar Responsif (Floating Pill Desktop & Bottom Tab Bar Mobile) + Language Toggle**
  - Bangun `src/components/Navbar.tsx`: **Floating Pill Navbar** di desktop (`md:` ke atas), **Bottom Tab Bar** fixed untuk 5 rute utama di mobile, serta compact top bar di mobile untuk logo `pixelIndo` dan tombol switch `ID / EN`.
  - **Tes:** Component test: klik tombol toggle mengganti label menu ID ↔ EN; seluruh 5 link navigasi tampil pada desktop floating pill dan mobile bottom tab bar dengan `aria-current`/active state yang tepat.
- [x] **4.2 Footer & Floating WhatsApp Button**
  - Bangun `src/components/Footer.tsx` (dengan padding bawah aman di mobile agar tidak tertutup bottom tab bar) dan `src/components/FloatingWhatsApp.tsx` (posisi aman di atas bottom tab bar pada mobile) yang terhubung ke `whatsapp.ts`.
  - **Tes:** Component test memastikan `FloatingWhatsApp` merender link `https://wa.me/...` valid sesuai `siteConfig.ts`.
- [x] **4.3 Konfigurasi Multi-Page Router, Page Metadata, Lenis & GSAP Sync (`src/App.tsx`)**
  - Hubungkan rute `/`, `/services`, `/estimator`, `/portfolio`, `/faq`, serta catch-all `*` ke `NotFoundPage`, sinkronisasi `document.title` & meta description per rute/bahasa, inisialisasi `Lenis` + `ScrollTrigger`, `MotionConfig` (`reducedMotion="user"`), dan scroll-to-top via Lenis saat perpindahan rute.
  - **Tes:** Router test memastikan setiap path merender halaman targetnya, rute tak dikenal merender `NotFoundPage`, `document.title` berubah per rute, dan cleanup Lenis/ScrollTrigger berjalan bersih saat unmount.

---

## Phase 5: Implementasi Halaman Fitur (Page by Page)
- [x] **5.1 Halaman Home (`src/pages/HomePage.tsx`)**
  - Implementasi Hero CTA (ke Estimasi & WA), ringkasan 4 layanan + harga mulai, preview paket populer, preview portofolio, testimoni, dan CTA penutup.
  - **Tes:** Component test render HomePage (ID & EN), verifikasi tombol CTA mengarah ke `/estimator` dan `https://wa.me/...`.
- [x] **5.2 Halaman Layanan & Paket (`src/pages/ServicesPage.tsx` + `PackageCard.tsx`)**
  - Tampilkan detail 4 layanan dan kartu paket harga dengan tombol **"Pesan Paket via WhatsApp"**.
  - **Tes:** Component test memastikan setiap paket menampilkan harga sesuai data dan URL WA membawa nama paket terpilih.
- [x] **5.3 Halaman Kalkulator Estimasi (`src/pages/EstimatorPage.tsx`)**
  - Form interaktif mobile-first (pilih jenis web, skala, add-ons), panel ringkasan estimasi real-time, dan tombol **"Kirim Estimasi ke WhatsApp"**.
  - **Tes:** Component test interaksi: mengubah jenis web dan mencentang add-on langsung memperbarui total estimasi di layar dan parameter pesan di link WA; memilih Custom menampilkan label harga menyesuaikan.
- [x] **5.4 Halaman Portofolio (`src/pages/PortfolioPage.tsx`)**
  - Grid kartu proyek dengan tombol filter (`Semua`, `Landing Page`, `Company`, `E-Commerce`, `Custom App`).
  - **Tes:** Component test filter: klik filter kategori hanya menampilkan item dengan kategori yang sesuai.
- [x] **5.5 Halaman FAQ & Kontak (`src/pages/FaqPage.tsx`)**
  - Accordion FAQ interaktif ID/EN dan kartu kontak konsultasi langsung ke WhatsApp.
  - **Tes:** Component test: klik pertanyaan membuka jawaban dan klik ulang menutupnya; tombol konsultasi WA merender link valid.
- [x] **5.6 Halaman 404 Khusus (`src/pages/NotFoundPage.tsx`)**
  - Bangun halaman 404 custom bertema light modern (ID/EN) dengan tombol **"Kembali ke Beranda"** (`Link` ke `/`).
  - **Tes:** Component test: navigasi ke rute acak (misal `/tidak-ada`) merender `NotFoundPage` dan tombol mengarah ke `/`.

---

## Phase 6: Deployment GitHub Pages & Verifikasi Akhir
- [x] **6.1 Setup SPA Fallback & Template Custom Domain GitHub Pages**
  - Buat `public/CNAME.example` (template domain siap rename ke `CNAME` setelah DNS aktif), `public/404.html`, dan script pemulihan rute di `index.html`.
  - **Tes:** Jalankan `npm run build`, cek `dist/404.html` dan `dist/CNAME.example` tersedia di hasil build.
- [x] **6.2 Setup GitHub Actions Auto-Deploy**
  - Buat `.github/workflows/deploy.yml` untuk install dependencies, run checks, build, dan deploy ke GitHub Pages.
  - **Tes:** Periksa kesesuaian script di `deploy.yml` dengan script di `package.json`.
- [x] **6.3 Regresi Penuh & Uji Responsivitas**
  - Jalankan seluruh suite pengecekan akhir dan verifikasi tampilan di viewport mobile (`375px`) dan desktop (`1280px`) untuk mode `ID` dan `EN`.
  - **Tes:** `npx tsc --noEmit`, `npx vitest run`, dan `npm run build` seluruhnya lulus (exit code `0`) tanpa horizontal overflow di layar mobile.
