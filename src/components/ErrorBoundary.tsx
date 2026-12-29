import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error UI fallback ditangani secara aman tanpa membocorkan stack trace ke pengguna
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Terjadi Kendala Tampilan / Something Went Wrong
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Silakan muat ulang halaman atau kembali ke beranda.
          </p>
          <a
            href="/"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Kembali ke Beranda
          </a>
        </main>
      );
    }

    return this.props.children;
  }
}
