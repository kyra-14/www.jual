/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Saat live di subpath GitHub Pages (https://kyra-14.github.io/www.jual/), gunakan '/www.jual/'.
  // Setelah custom domain DNS & public/CNAME aktif, ubah kembali menjadi '/'.
  base: '/www.jual/',
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['gsap', 'motion', 'lenis'],
          'icons-vendor': ['lucide-react'],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});
