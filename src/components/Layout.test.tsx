import { fireEvent, render, screen } from '@testing-library/react';
import { MotionConfig } from 'motion/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';
import { Layout } from './Layout';

function renderWithLayout(initialEntry = '/') {
  return render(
    <MotionConfig reducedMotion="user">
      <LanguageProvider initialLang="id">
        <MemoryRouter initialEntries={[initialEntry]}>
          <Layout>
            <div>Page Body</div>
          </Layout>
        </MemoryRouter>
      </LanguageProvider>
    </MotionConfig>,
  );
}

describe('Global Layout, Navbar & Floating WhatsApp', () => {
  it('renders desktop floating pill nav, mobile bottom tab bar, and toggles ID/EN', () => {
    renderWithLayout('/');

    expect(screen.getByRole('navigation', { name: 'Primary Navigation' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Mobile Bottom Navigation' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Estimasi/i }).length).toBeGreaterThanOrEqual(2);

    const enButtons = screen.getAllByRole('button', { name: 'EN' });
    fireEvent.click(enButtons[0]);

    expect(screen.getAllByRole('link', { name: /Estimator/i }).length).toBeGreaterThanOrEqual(2);
  });

  it('renders Floating WhatsApp button pointing to configured phone number', () => {
    renderWithLayout('/');

    const floatingWa = screen.getByRole('link', { name: /Hubungi Pixelindo via WhatsApp/i });
    expect(floatingWa).toHaveAttribute('href', expect.stringContaining(`https://wa.me/${siteConfig.whatsappNumber}`));
  });
});
