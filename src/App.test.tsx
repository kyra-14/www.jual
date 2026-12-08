import { render, screen, within } from '@testing-library/react';
import { MotionConfig } from 'motion/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { LanguageProvider } from './context/LanguageContext';

function renderRoute(initialEntry: string) {
  return render(
    <MotionConfig reducedMotion="user">
      <LanguageProvider initialLang="id">
        <MemoryRouter initialEntries={[initialEntry]}>
          <AppRoutes />
        </MemoryRouter>
      </LanguageProvider>
    </MotionConfig>,
  );
}

describe('Multi-page routing', () => {
  it('renders all primary routes and custom 404 fallback', () => {
    const cases: Array<[string, RegExp, string]> = [
      ['/', /Bangun Website Profesional/i, 'Pixelindo'],
      ['/services', /Layanan & Paket Harga/i, 'Layanan & Paket'],
      ['/estimator', /Kalkulator Estimasi Harga/i, 'Kalkulator Estimasi'],
      ['/portfolio', /Portofolio & Showcase/i, 'Portofolio'],
      ['/faq', /Pertanyaan Umum \(FAQ\)/i, 'FAQ'],
      ['/rute-tidak-dikenal', /Halaman Tidak Ditemukan/i, '404'],
    ];

    for (const [path, headingPattern, expectedTitlePart] of cases) {
      const { unmount } = renderRoute(path);
      const main = screen.getByRole('main');
      expect(within(main).getByRole('heading', { level: 1, name: headingPattern })).toBeInTheDocument();
      expect(document.title).toContain(expectedTitlePart);
      unmount();
    }
  });
});
