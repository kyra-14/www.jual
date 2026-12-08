# Product Requirements Document (PRD) — pixelIndo

**Versi:** 1.0  
**Sumber:** [brainstorm.md](./brainstorm.md)  
**Target Hosting:** GitHub Pages (Static Site + Custom Domain)

---

## 1. Ringkasan Produk
**pixelIndo** adalah website profil usaha dan katalog jasa pembuatan website yang dirancang untuk mengonversi pengunjung menjadi calon klien aktif melalui **WhatsApp**. Pengunjung diarahkan untuk melihat transparansi estimasi biaya terlebih dahulu—baik lewat kartu paket maupun kalkulator estimasi interaktif—sebelum langsung menghubungi tim via WhatsApp dengan pesan kebutuhan yang sudah terisi otomatis.

### Target Pengguna
- **Calon Klien:** UMKM, Personal Brand, Company/Korporat, Startup, dan Umum (mayoritas mengakses dari smartphone).
- **Pemilik Bisnis (Admin/Owner):** Mengelola konten harga, paket, portofolio, testimoni, FAQ, dan nomor WhatsApp langsung melalui file data di repository tanpa menyentuh kode komponen UI.

---

## 2. Ruang Lingkup (Scope)
### Termasuk dalam Rilis v1 (In-Scope)
- Website **multi-page** berbasis `Vite + React + TypeScript + Tailwind CSS`.
- **Animasi & Interaksi Halus:** `lenis` (smooth scroll), `gsap` + `ScrollTrigger` (animasi scroll-reveal), dan `motion` (micro-interaction UI & transisi komponen) dengan dukungan `prefers-reduced-motion`.
- Tema **Light Modern & Profesional** dengan pendekatan desain **mobile-first**.
- **Language Toggle (`ID` / `EN`)** untuk seluruh antarmuka dan data konten.
- **4 Kategori Layanan & Harga Dasar:**
  - Landing Pages — mulai dari **Rp 900.000**
  - Company Website — mulai dari **Rp 1.500.000**
  - E-Commerce / Toko Online — mulai dari **Rp 2.000.000**
  - Custom Application — **Harga menyesuaikan** (konsultasi)
- **Kartu Paket Harga** + **Kalkulator Estimasi Harga Interaktif** yang terhubung ke WhatsApp.
- Halaman **Portofolio** dengan filter kategori, **Testimoni**, **FAQ**, **Halaman 404 Khusus**, dan **Floating WhatsApp Button**.
- **SEO & Social Share Metadata:** `<title>`, `<meta name="description">`, `og:title`, `og:description`, dan `og:image`.
- Pemisahan penuh layer data (`src/data/`) dari layer presentasi (`src/components/`, `src/pages/`).
- Konfigurasi deployment otomatis ke GitHub Pages + dukungan custom domain (`CNAME`) + SPA routing fallback (`404.html`).

### Di Luar Rilis v1 (Out-of-Scope)
- Backend server, database, atau sistem login/dashboard admin berbasis web.
- Payment gateway / checkout transaksi online langsung di website (pembayaran didiskusikan via WhatsApp).
- Live chat internal (digantikan sepenuhnya oleh WhatsApp).

---

## 3. Alur Pengguna Utama (User Flow)
1. Pengunjung mendarat di **Home (`/`)** dan langsung melihat value proposition, ringkasan layanan, serta CTA menuju **Estimasi Harga** atau **WhatsApp**.
2. Pengunjung membuka **Layanan & Paket (`/services`)** untuk membandingkan paket siap pakai, atau membuka **Kalkulator Estimasi (`/estimator`)** untuk menyusun kebutuhan spesifik.
3. Setelah melihat estimasi biaya, pengunjung menekan tombol **Pesan / Kirim Estimasi ke WhatsApp**.
4. Sistem membuka `https://wa.me/<nomor>` dengan pesan terformat rapi berisi bahasa aktif, layanan/paket yang dipilih, daftar add-ons (jika dari kalkulator), dan total estimasi harga.

---

## 4. Kebutuhan Fungsional (Functional Requirements)

| ID | Fitur | Deskripsi Kebutuhan | Kriteria Penerimaan (Acceptance Criteria) |
| :--- | :--- | :--- | :--- |
| **FR-01** | Navigasi Multi-Page & SPA Fallback | Mendukung 5 rute utama: `/`, `/services`, `/estimator`, `/portfolio`, `/faq`. Desktop menggunakan **Floating Pill Navbar**; mobile menggunakan **Bottom Tab Bar** (dengan top bar ringkas untuk brand & toggle bahasa). | Semua rute merender halaman yang benar; refresh langsung di sub-rute pada GitHub Pages tidak menghasilkan error 404 permanen; tidak ada horizontal scroll di layar 375px; bottom tab bar dan floating WA tidak saling bertumpuk. |
| **FR-02** | Language Toggle (`ID` / `EN`) | Switcher bahasa di Navbar yang mengubah seluruh label UI, layanan, paket, kalkulator, portofolio, testimoni, FAQ, dan template pesan WhatsApp. | Klik toggle langsung mengganti bahasa di seluruh halaman aktif tanpa reload; seluruh teks memiliki padanan ID dan EN. |
| **FR-03** | Katalog Layanan & Paket Harga | Menampilkan 4 layanan utama beserta kartu paket **multi-tier** per kategori (tiap kategori memiliki beberapa pilihan tier, dimulai dari Landing Rp 900 rb, Company Rp 1,5 jt, E-Commerce Rp 2 jt, dan Custom menyesuaikan). | Setiap kategori menampilkan beberapa kartu tier dengan nama paket, harga/indikasi mulai, daftar fitur, dan tombol order WA yang membawa nama paket serta harga. |
| **FR-04** | Kalkulator Estimasi Harga | Pengguna memilih 1 jenis website dasar, opsi skala/halaman, dan 0..N add-ons. Total estimasi terhitung real-time. | Perubahan pilihan langsung memperbarui angka estimasi (format `Rp x.xxx.xxx`). Jika memilih Custom Application, menampilkan status "Harga Menyesuaikan" + estimasi add-ons jika ada. Tombol kirim WA merangkum seluruh item terpilih. |
| **FR-05** | Portofolio & Filter Kategori | Menampilkan daftar proyek template/showcase dengan filter: `Semua`, `Landing Page`, `Company`, `E-Commerce`, `Custom App`. | Klik kategori menyaring daftar portofolio secara instan; setiap kartu menampilkan judul, kategori, deskripsi singkat, dan fitur/hasil utama. |
| **FR-06** | Testimoni & FAQ | Testimoni klien tampil di Home/halaman relevan; FAQ menggunakan accordion interaktif untuk pertanyaan umum (proses, revisi, pembayaran, domain/hosting, garansi). | Accordion FAQ dapat dibuka/tutup dengan klik/tap; halaman tetap terbaca jelas di mobile. |
| **FR-07** | Integrasi WhatsApp Terpusat | Nomor WA disimpan di 1 tempat (`src/data/siteConfig.ts`) menggunakan placeholder. Tersedia Floating WA Button di semua halaman. | Seluruh link WA (Floating Button, CTA Hero, Paket, Kalkulator, FAQ) bersumber dari helper yang sama dan menghasilkan URL `https://wa.me/...` valid ter-encode. |
| **FR-08** | Arsitektur Data Terpisah | Seluruh konfigurasi dan konten tersimpan di `src/data/*` dengan tipe TypeScript yang ketat. | Mengubah harga, nomor WA, atau menambah item portofolio cukup dengan mengedit file di `src/data/` tanpa mengubah kode halaman/komponen. |
| **FR-09** | SEO & Open Graph Meta | `index.html` memiliki `<title>`, `<meta name="description">`, `og:title`, `og:description`, dan `og:image` (`public/og-image.png`); setiap halaman memperbarui `document.title` & meta description sesuai rute dan bahasa. | Tag meta & Open Graph lengkap tersedia di `dist/index.html`, file `og:image` tersedia di `dist/`, dan navigasi antar halaman memperbarui judul tab browser. |
| **FR-10** | Halaman 404 Khusus | Rute yang tidak dikenal (`*`) merender halaman 404 custom (`NotFoundPage`) dengan tampilan sesuai tema `pixelIndo`, mendukung ID/EN, dan tombol **"Kembali ke Beranda"**. | Membuka URL tak dikenal (misal `/halaman-tidak-ada`) menampilkan halaman 404 khusus beserta tombol yang mengarahkan kembali ke `/`. |

---

## 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)
- **Responsivitas (Mobile-First):** Optimal pada viewport mobile (`360px`–`430px`) dan tetap proporsional di tablet/desktop (`768px`–`1440px`). Ukuran target tap minimal `44px` untuk tombol utama & toggle.
- **Desain & Aksesibilitas:** Tema Light Modern & Profesional (latar putih/slate terang, kontras teks memadai, fokus ring terlihat saat navigasi keyboard, atribut `aria-label` pada tombol ikon/toggle/accordion, serta menghormati `prefers-reduced-motion` untuk animasi GSAP/Motion/Lenis).
- **Performa & Build:** Zero runtime backend; bundle produksi ringan via Vite; lulus pengecekan `tsc --noEmit` dan `npm run build` tanpa error.
- **Kualitas & Testabilitas:** Logika inti (format Rupiah, kalkulasi estimasi, builder URL WhatsApp, context bahasa, serta render & interaksi komponen kunci) tercakup oleh automated test.

---

## 6. Risiko & Mitigasi
| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| Refresh sub-rute di GitHub Pages menghasilkan 404 | Pengunjung gagal membuka link langsung seperti `/estimator` | Gunakan pola `public/404.html` + script pemulihan rute di `index.html` bersama `BrowserRouter`. |
| Nomor WhatsApp placeholder lupa diganti sebelum rilis | Pesan calon klien tidak masuk ke pemilik | Pisahkan nomor WA di paling atas `src/data/siteConfig.ts` dengan komentar penanda yang jelas dan dokumentasi di README/komentar. |
| Inkonsistensi terjemahan ID/EN saat tambah data | Ada teks kosong atau fallback rusak | Terapkan interface TypeScript strict untuk setiap objek bilingual `{ id: ..., en: ... }`. |
