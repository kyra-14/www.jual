# CFO Report — Unit Economics Pixelindo

*Catatan: Angka di bawah adalah proyeksi operasional sebelum upah/gaji owner & tim, internet, tools tambahan, budget iklan (CAC), dan pajak. Bukan nasihat keuangan, pajak, atau hukum — konsultasikan struktur pajak & pembukuan dengan akuntan sebelum ekspansi.*

## Ringkasan CFO (Skenario Utama: Hosting Rp 1,8 jt/tahun Gabungan)
- **Kontribusi per proyek:** **Rp 1.020.000** (~**99,0%** sebelum biaya tetap & upah) dari rata-rata harga konservatif **Rp 1.030.000** minus biaya admin estimasi Rp 10.000.
- **Titik impas (Break-even):** **1 proyek / bulan** (cukup menutup biaya hosting Rp 150.000/bulan).
- **Pada kapasitas penuh (10 proyek/bulan):** Omzet **Rp 10.300.000/bulan**, sisa operasional **Rp 10.050.000/bulan** (**97,6%** sebelum upah/iklan/pajak).
- **Modal awal kas (Tahun 1 di muka):** **Rp 1.800.000** untuk bayar hosting/domain tahun pertama — tertutup di **bulan ke-1** (saat 2 proyek awal masuk).
- **⚠️ Garis Paling Kritis yang Wajib Dikonfirmasi:** Jika **Rp 1.800.000** ternyata adalah biaya **per klien** (bukan server gabungan), maka setiap proyek **RUGI Rp 770.000** (margin **-76,2%**, rugi Tahun 1 **-Rp 66.480.000**). Pastikan 100% bahwa Rp 1,8 jt adalah biaya paket hosting gabungan/VPS untuk menampung banyak klien.

---

## 1. Ekonomi per Unit (1 Proyek Campuran Konservatif)
| Komponen | Nilai (Rp) | Keterangan |
| :--- | ---: | :--- |
| Harga jual rata-rata (`50%` Landing, `30%` Company, `20%` E-Com) | 1.030.000 | Dari `src/data/services.ts` |
| Biaya variabel estimasi (admin transfer) | 10.000 | Estimasi sementara |
| **Kontribusi per proyek** | **1.020.000** | **99,0%** sebelum biaya tetap & upah |

## 2. Biaya Tetap & Proyeksi Tahun 1 (Ramp 2 → 10 Proyek/Bulan)
- **Biaya tetap bulanan (hosting/domain Rp 1,8 jt ÷ 12):** Rp 150.000/bulan (Rp 1.800.000/tahun)
- **Total proyek Tahun 1 (ramp `[2,3,4,5,6,7,8,9,10,10,10,10]`):** **84 proyek**
- **Omzet Tahun 1:** **Rp 86.520.000**
- **Total biaya variabel Tahun 1:** Rp 840.000
- **Total biaya tetap hosting Tahun 1:** Rp 1.800.000
- **Laba operasional Tahun 1 (sebelum upah/iklan/pajak):** **Rp 83.880.000**
- **Setelah dikurangi pengeluaran awal Rp 1.800.000:** **Rp 82.080.000**

## 3. Analisis Sensitivitas (What-If)
| Skenario | Proyek Tahun 1 | Laba Operasional Thn 1 | Margin di Kapasitas |
| :--- | ---: | ---: | ---: |
| **Dasar (hosting gabungan)** | 84 | **Rp 83.880.000** | **97,6%** |
| Harga turun `-10%` | 84 | Rp 75.228.000 | 97,3% |
| Volume turun `-20%` | 67,2 | Rp 66.744.000 | 97,2% |
| Biaya variabel naik `+15%` | 84 | Rp 83.754.000 | 97,4% |
| **Bahaya: Rp 1,8 jt *per klien*** | 84 | **-Rp 66.480.000 (RUGI)** | **-76,2%** |

## 4. Tiga Cara Meningkatkan Margin Bersih
1. **Dorong tier menengah (`isPopular`):** Jika rata-rata proyek naik ke paket *Business/Growth* (misal Rp 1.050.000 – Rp 1.900.000), omzet pada kapasitas yang sama (10 proyek/bulan) naik drastis tanpa menambah jam kerja proporsional.
2. **Upsell add-on bermargin tinggi:** Registrasi domain (`.com/.id`), copywriting, SEO on-page, dan maintenance 3 bulan (+Rp 300 rb–Rp 650 rb per klien).
3. **Pisahkan upah developer & budget iklan (CAC):** Sisihkan alokasi tetap per proyek (misal untuk waktu kerja owner/freelancer & iklan) agar angka Rp 83,88 jt di atas tidak tercampur dengan uang pribadi.

## 5. Jawaban Pertanyaan Dewan (`founder-board`)
- ✅ Hosting Rp 1,8 jt/tahun **sangat sehat** jika bersifat gabungan/multi-domain.
- ⏳ Masih perlu input pemilik: **biaya iklan/akuisisi per klien**, **biaya internet/tools bulanan**, dan **nilai upah waktu kerja per proyek**.
