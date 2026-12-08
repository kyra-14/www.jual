import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eff8ff',
          100: '#dbeefe',
          200: '#bfe2fe',
          300: '#93d1fd',
          400: '#60b6fa',
          500: '#2e93f5',
          600: '#1875e8',
          700: '#125dd4',
          800: '#154cac',
          900: '#174287',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(15, 23, 42, 0.08)',
        pill: '0 12px 32px -8px rgba(15, 23, 42, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
