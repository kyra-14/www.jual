# Operations Playbook (Day One) — Pixelindo

*Menutup celah pasca-klik WhatsApp yang disorot ketiga lensa pada `founder/board.md`.*

## 1. Siklus Operasional Harian (Senin–Sabtu, 09.00–18.00 WIB)
1. **Pagi (09.00–10.00):** Cek pesan WhatsApp & email masuk (`pixelindo.studeo@gmail.com`), balas pertanyaan baru maksimal 1 jam kerja. *(Terlihat klien)*
2. **Intake & Quotation (10.00–11.00):** Verifikasi ulang hasil Kalkulator Estimasi klien terhadap scope asli (cegah harga pesan WA yang diedit), kirim rincian biaya + biaya tahun ke-2 + invoice DP 50%. *(Terlihat klien)*
3. **Produksi (11.00–16.30):** Setup repo/hosting, bangun layout mobile-first, uji di HP (375px) & desktop (1280px), serta jalankan build/test.
4. **Review & Revisi (16.30–17.30):** Kirim link preview ke klien, catat poin revisi per ronde (maks 2–3x sesuai paket). *(Terlihat klien)*
5. **Closing & Backup (17.30–18.00):** Catat status proyek, transaksi DP/pelunasan, dan jadwal pengingat perpanjangan hosting tahun ke-2.

## 2. SOP 1 Halaman: Dari Chat WA ke Website Live
1. **Validasi Scope (15 menit):** Cocokkan pesan WA dari kalkulator dengan `services.ts` & `estimator.ts`. Konfirmasi estimasi hari kerja & estimasi renewal tahun ke-2.
2. **Kirim Checklist Materi:** Minta klien mengirim: (a) Nama & deskripsi singkat bisnis, (b) Daftar layanan/produk & harga, (c) Logo/foto, (d) Nomor WA, alamat & sosmed, (e) 1–2 referensi gaya web.
3. **DP 50% & Mulai Kerja:** Kirim ringkasan scope tertulis di WA/invoice. Mulai pengerjaan setelah DP diterima.
4. **Preview Link & Revisi:** Kirim tautan staging/preview. Kumpulkan revisi dalam 1 daftar per ronde agar tidak melebar (*scope creep*).
5. **Pelunasan 50% & Go-Live:** Setelah preview disetujui, klien melunasi 50%, lalu arahkan DNS domain resmi & aktifkan SSL HTTPS.
6. **Serah Terima & Garansi 30 Hari:** Kirim daftar akses akun domain/hosting (didaftarkan atas nama klien), panduan singkat penggunaan, dan catat tanggal berakhir garansi bug teknis 30 hari.

## 3. Daftar Biaya Supplier yang Perlu Dicek (untuk `founder-cfo`)
*Belum ada angka supplier yang dikarang; isi harga riil saat Anda memilih vendor:*
- **Domain `.com` / `.id` (per tahun):** Bandingkan harga registrasi & renewal tahun ke-2 di registrar lokal (misal Niagahoster, DomaiNesia, Rumahweb, Cloudflare Registrar untuk `.com`).
- **Hosting / Cloud (per tahun):**
  - *Website statis (Landing/Company sederhana):* GitHub Pages / Cloudflare Pages / Netlify (gratis untuk tier dasar).
  - *E-Commerce / Custom App (butuh backend & database):* VPS / PaaS / Shared Hosting — catat biaya riil per klien per tahun agar margin tidak tergerus.

## 4. Stack Tools Minimal
- **Kode & Deploy:** GitHub + GitHub Actions + GitHub Pages (Rp 0 untuk storefront utama).
- **Komunikasi & Intake:** WhatsApp Business (aktifkan katalog singkat, balasan cepat, & label status: *Lead → Menunggu Materi → Proses → Revisi → Selesai*).
- **Pembukuan & Invoice:** Spreadsheet sederhana (Google Sheets) berisi kolom Tanggal, Klien, Paket, DP, Pelunasan, Biaya Domain/Hosting, Laba Kotor, Tanggal Renewal Tahun ke-2.

## 5. Checklist Legal & Pajak Indonesia (Konfirmasi ke Profesional)
*Bukan nasihat hukum/pajak; aturan dapat berubah:*
- **NIB (Nomor Induk Berusaha) via OSS:** https://oss.go.id/ (cek KBLI aktivitas pemrograman komputer/jasa web untuk usaha perorangan/PT Perorangan).
- **NPWP & Pelaporan Pajak:** Konfirmasi kewajiban PPh Final UMKM (sesuai omzet tahunan) dengan konsultan pajak/DJP (https://www.pajak.go.id/).
- **Kontrak/Syarat Kerja Sederhana:** Tulis jelas di invoice/pesan WA: batas revisi, kepemilikan domain/hosting, definisi bug teknis vs fitur baru, serta biaya tahun ke-2.

## 6. Risk Register (Top 8 Risiko & Mitigasi)
| Risiko | Kemungkinan | Dampak | Rencana Penanganan |
| :--- | :--- | :--- | :--- |
| Klien lambat mengirim materi (proyek mangkrak) | Tinggi | Sedang | Mulai hitung hari kerja **setelah** DP + materi diterima; siapkan template teks sementara. |
| *Scope creep* (minta fitur baru dianggap revisi) | Tinggi | Tinggi | Pisahkan tegas antara *revisi* (ubah teks/warna/layout minor) dan *add-on fitur baru* berbayar. |
| Biaya hosting/renewal Tahun ke-2 menggerus margin | Sedang | Tinggi | Tulis eksplisit "Tahun 1" dan kunci tarif perpanjangan sebelum go-live. |
| Klien mengubah nominal estimasi di teks WA sebelum kirim | Rendah | Sedang | Verifikasi ulang rincian paket & add-ons dari daftar harga resmi sebelum terbit invoice. |
| Domain/DNS belum aktif saat launch | Sedang | Sedang | Siapkan panduan DNS & preview sementara di subdomain staging. |
| Komplain / permintaan refund | Rendah | Tinggi | Gunakan sistem milestone 50/50 + persetujuan preview tertulis sebelum go-live. |
| Developer sakit / overload saat ada >3 proyek bersamaan | Sedang | Tinggi | Batasi slot pengerjaan mingguan dan komunikasikan jadwal antrean di awal chat WA. |
| Kerusakan situs klien akibat perubahan pihak ketiga | Rendah | Sedang | Simpan backup git/database sebelum serah terima & tawarkan add-on maintenance rutin. |
