import { fireEvent, render, screen } from '@testing-library/react';
import { MotionConfig } from 'motion/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../context/LanguageContext';
import { faqItems } from '../data/faq';
import { portfolioItems } from '../data/portfolio';
import EstimatorPage from './EstimatorPage';
import FaqPage from './FaqPage';
import HomePage from './HomePage';
import NotFoundPage from './NotFoundPage';
import PortfolioPage from './PortfolioPage';
import ServicesPage from './ServicesPage';

function renderWithProviders(ui: React.ReactNode, initialEntry = '/') {
  return render(
    <MotionConfig reducedMotion="user">
      <LanguageProvider initialLang="id">
        <MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>
      </LanguageProvider>
    </MotionConfig>,
  );
}

describe('Feature Pages', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('HomePage renders CTAs to estimator and WhatsApp', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getAllByRole('link', { name: /Hitung Estimasi Harga/i })[0]).toHaveAttribute(
      'href',
      '/estimator',
    );
    expect(screen.getAllByRole('link', { name: /Konsultasi via WhatsApp/i })[0]).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/'),
    );
  });

  it('HomePage allows users to submit a star review, updates summary, and offers WhatsApp submission', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByTestId('reviews-summary')).toHaveTextContent('5.0');
    expect(screen.getByTestId('reviews-summary')).toHaveTextContent('3 ulasan');

    fireEvent.click(screen.getByRole('button', { name: /Tulis Ulasan/i }));
    fireEvent.click(screen.getByRole('button', { name: /Simpan & Tampilkan Ulasan/i }));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), {
      target: { value: 'Andi Wijaya' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Beri rating 4 bintang/i }));
    fireEvent.change(screen.getByLabelText(/Ulasan Anda/i), {
      target: { value: 'Pelayanan cepat dan hasilnya sesuai ekspektasi.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Simpan & Tampilkan Ulasan/i }));

    expect(screen.getByText('Andi Wijaya')).toBeInTheDocument();
    expect(screen.getByTestId('reviews-summary')).toHaveTextContent('4.8');
    expect(screen.getByTestId('reviews-summary')).toHaveTextContent('4 ulasan');

    const waReviewLink = screen.getByRole('link', { name: /Kirim ke WhatsApp Admin/i });
    expect(waReviewLink.getAttribute('href')).toContain('Andi%20Wijaya');
  });

  it('ServicesPage renders multi-tier packages with strikethrough original prices and no percentage/discount badges', () => {
    const { container } = renderWithProviders(<ServicesPage />);
    const orderLinks = screen.getAllByRole('link', { name: /Pesan Paket via WhatsApp/i });
    expect(orderLinks.length).toBeGreaterThanOrEqual(12);
    expect(orderLinks[0].getAttribute('href')).toContain('Landing%20Starter');
    expect(orderLinks[0].getAttribute('href')).toContain('Rp%20700.000');

    const strikeElements = container.querySelectorAll('s.line-through');
    expect(strikeElements.length).toBeGreaterThanOrEqual(9);
    expect(container.textContent).not.toMatch(/%|diskon|discount/i);
  });

  it('EstimatorPage recalculates total and updates WhatsApp URL on interaction', () => {
    renderWithProviders(<EstimatorPage />);
    expect(screen.getByTestId('estimate-total')).toHaveTextContent('Rp 700.000');

    fireEvent.click(screen.getByRole('button', { name: /Company Website/i }));
    expect(screen.getByTestId('estimate-total')).toHaveTextContent('Rp 1.200.000');

    fireEvent.click(screen.getByText(/Registrasi Domain/i));
    expect(screen.getByTestId('estimate-total')).toHaveTextContent('Rp 1.550.000');

    const waButton = screen.getByRole('link', { name: /Kirim Estimasi ke WhatsApp/i });
    expect(waButton.getAttribute('href')).toContain('Rp%201.550.000');

    fireEvent.click(screen.getByRole('button', { name: /Custom Application/i }));
    expect(screen.getByTestId('estimate-total')).toHaveTextContent('Harga Menyesuaikan');
  });

  it('PortfolioPage filters items accurately by category and renders project screenshots', () => {
    renderWithProviders(<PortfolioPage />);
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(3);
    expect(images[0].getAttribute('src')).toContain('/assets/portfolio/');

    const ecommerceCount = portfolioItems.filter((i) => i.category === 'ecommerce').length;

    fireEvent.click(screen.getByRole('button', { name: /E-Commerce/i }));
    const requestLinks = screen.getAllByRole('link', { name: /Mau Website Seperti Ini/i });
    expect(requestLinks).toHaveLength(ecommerceCount);
  });

  it('FaqPage toggles accordion answers and renders WhatsApp consultation CTA', () => {
    renderWithProviders(<FaqPage />);
    const firstQuestion = screen.getByRole('button', { name: faqItems[0].question.id });
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(firstQuestion);
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');

    const secondQuestion = screen.getByRole('button', { name: faqItems[1].question.id });
    fireEvent.click(secondQuestion);
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'true');

    expect(screen.getByRole('link', { name: /Tanya Langsung via WhatsApp/i })).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/'),
    );
  });

  it('NotFoundPage renders 404 heading and Back to Home link', () => {
    renderWithProviders(<NotFoundPage />, '/halaman-hilang');
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Kembali ke Beranda/i })).toHaveAttribute('href', '/');
  });
});
