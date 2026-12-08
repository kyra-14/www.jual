# Pixelindo — Web Development Services

Website resmi **Pixelindo** untuk menampilkan layanan pembuatan website, paket harga multi-tier, kalkulator estimasi biaya interaktif, portofolio, dan konsultasi langsung ke WhatsApp.

## Tech Stack
- **Vite + React + TypeScript + Tailwind CSS**
- **React Router** (multi-page dengan SPA fallback `404.html` untuk GitHub Pages)
- **GSAP + ScrollTrigger**, **Motion**, dan **Lenis**
- **Vitest + Testing Library**

## Cara Update Konten & Harga (Tanpa Sentuh UI)
Seluruh data terpisah di `src/data/`:
- `src/data/siteConfig.ts` — ganti `whatsappNumber`, `whatsappDisplay`, `email`, dan `domain`.
- `src/data/services.ts` — atur 4 kategori layanan dan paket multi-tier.
- `src/data/estimator.ts` — atur opsi skala dan daftar add-ons kalkulator estimasi.
- `src/data/portfolio.ts`, `src/data/testimonials.ts`, `src/data/faq.ts`, `src/data/translations.ts` — edit konten bilingual (`id` / `en`).

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

## Deploy ke GitHub Pages & Custom Domain
1. Workflow otomatis tersedia di `.github/workflows/deploy.yml` (berjalan setiap push ke branch `main`).
2. Di GitHub repository: **Settings → Pages → Source**, pilih **GitHub Actions**.
3. **Jika memakai custom domain** setelah DNS diarahkan:
   - Rename `public/CNAME.example` menjadi `public/CNAME` dan isi dengan domain Anda (misal `pixelindo.com`).
   - Pastikan `base: '/'` di `vite.config.ts` dan `pathSegmentsToKeep = 0` di `public/404.html`.
4. **Jika preview sementara di `username.github.io/nama-repo/`** sebelum DNS aktif:
   - Ubah `base: '/nama-repo/'` di `vite.config.ts` dan `pathSegmentsToKeep = 1` di `public/404.html`.
