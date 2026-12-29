# Launch Plan — Pixelindo

*Fokus: validasi dengan **3 klien berbayar nyata** sebelum mengeluarkan budget iklan besar.*

## 1. Tes Dunia Nyata Termurah (Wajib Sebelum Paid Ads)
- **Jenis tes:** **3 klien pilot berbayar** pada harga Promo Awal (`Rp 700.000` Landing Page / `Rp 1.200.000` Company / `Rp 1.600.000` E-Commerce).
- **Garis sukses:** **≥ 3 klien DP 50% dalam 30 hari pertama** + izin menampilkan link situs & testimoni asli mereka di halaman Portofolio/Ulasan Pixelindo.
- **Tindak lanjut:** Jika 0–1 klien tertarik setelah 30 outreach & 12 konten, evaluasi kembali niche & penawaran (cek ulang `founder/offer.md` dan `founder/customer.json`) sebelum keluar biaya iklan.

## 2. Hitung Mundur 4 Minggu (Milestone & Pemilik)
| Minggu | Fokus | Tugas Utama (*Critical Path*) | Target |
| :--- | :--- | :--- | :--- |
| **Minggu 1** | Kesiapan Teknis & Domain | *(Pemilik)* Setting DNS custom domain & rename `public/CNAME.example` → `public/CNAME`; konfirmasi hosting Rp 1,8 jt/thn bersifat gabungan; aktifkan GitHub Pages workflow di GitHub Actions. | Situs live di domain resmi |
| **Minggu 2** | Bukti & Kanal | *(Pemilik)* Rapikan profil WA Business (katalog + jam 09.00–18.00 WIB), rekam 3 demo screen-recording di HP, siapkan checklist intake 5 poin di WA. | Siap menerima chat |
| **Minggu 3** | Warm Outreach Pilot | *(Pemilik)* Hubungi 20–30 kontak UMKM/personal brand + unggah konten perdana (IG/TikTok/Status WA) untuk mengisi 3 slot pilot pertama. | 3 chat serius / ≥1 DP |
| **Minggu 4** | Delivery & Review | *(Pemilik)* Selesaikan proyek pilot lewat SOP 6 langkah (`founder/ops.md`), minta testimoni asli & screenshot hasil, lalu ganti testimoni template di `src/data/testimonials.ts`. | 3 testimoni asli live |

## 3. Run Sheet Hari Peluncuran (Jam 09.00–18.00 WIB)
- **09.00–10.00:** Uji final link domain resmi dari HP (Cek tombol `Estimasi`, toggle `ID/EN`, `FloatingWhatsApp`, dan halaman `404`).
- **10.00–11.00:** Post pengumuman go-live di IG/TikTok/Status WA (gunakan Hook #1 dari `founder/marketing.md`).
- **11.00–16.00:** Kirim outreach personal gelombang pertama (10 kontak) & balas semua chat WA yang masuk dalam <1 jam kerja.
- **16.00–18.00:** Catat seluruh lead, paket yang paling banyak ditanyakan, dan keberatan asli pembeli di spreadsheet.

## 4. Evaluasi Hari ke-7, ke-14, dan ke-30
- **Hari ke-7:** Berapa orang membuka kalkulator & berapa chat WA masuk? (Jika 0 chat → cek apakah link bio mudah dilihat & tawaran terlalu umum.)
- **Hari ke-14:** Apa keberatan paling sering muncul di chat WA asli? (Masukkan jawabannya ke `src/data/faq.ts`!)
- **Hari ke-30:** Apakah target 3 klien pilot tercapai dan berapa jam kerja aktual per proyek? Masukkan angka jam kerja & biaya iklan riil ke `founder/numbers.json` untuk menghitung laba bersih final.
