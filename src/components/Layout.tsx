import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useSmoothScroll(pathname);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1 pt-4 md:pt-24">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
