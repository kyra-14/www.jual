import { MotionConfig } from 'motion/react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { translations } from './data/translations';
import { usePageMeta } from './hooks/usePageMeta';
import EstimatorPage from './pages/EstimatorPage';
import FaqPage from './pages/FaqPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import PortfolioPage from './pages/PortfolioPage';
import ServicesPage from './pages/ServicesPage';

export function AppRoutes() {
  const { pathname } = useLocation();
  const { pick } = useLanguage();

  const meta =
    pathname === '/'
      ? translations.seo.home
      : pathname === '/services'
        ? translations.seo.services
        : pathname === '/estimator'
          ? translations.seo.estimator
          : pathname === '/portfolio'
            ? translations.seo.portfolio
            : pathname === '/faq'
              ? translations.seo.faq
              : translations.seo.notFound;

  usePageMeta({
    title: pick(meta.title),
    description: pick(meta.description),
  });

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/estimator" element={<EstimatorPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AppRoutes />
          </BrowserRouter>
        </LanguageProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
