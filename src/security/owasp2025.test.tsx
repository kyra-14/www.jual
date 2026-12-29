import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import indexHtml from '../../index.html?raw';
import notFoundHtml from '../../public/404.html?raw';
import spaRestoreScript from '../../public/spa-restore.js?raw';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { siteConfig } from '../data/siteConfig';
import { formatRupiah } from '../utils/formatCurrency';
import {
  MAX_WA_MESSAGE_LENGTH,
  buildWhatsAppUrl,
  sanitizeWhatsAppText,
} from '../utils/whatsapp';

function Bomb(): never {
  throw new Error('Simulated render crash');
}

function runSpaRestore(mockLocation: {
  origin: string;
  pathname: string;
  search: string;
  hash: string;
}) {
  const replaceState = vi.fn();
  const runner = new Function('window', 'URL', spaRestoreScript);
  runner({ location: mockLocation, history: { replaceState } }, URL);
  return replaceState;
}

describe('OWASP Top 10:2025 Security & Robustness Controls', () => {
  it('A01/A10: public/spa-restore.js blocks protocol-relative //evil.com redirect and preserves same-origin paths', () => {
    const evilReplace = runSpaRestore({
      origin: 'https://pixelindo.example',
      pathname: '/',
      search: '?//evil.com',
      hash: '',
    });

    expect(evilReplace).toHaveBeenCalledTimes(1);
    const restoredPath = evilReplace.mock.calls[0][2] as string;
    expect(restoredPath.startsWith('//')).toBe(false);
    expect(restoredPath).toBe('/evil.com');

    const validReplace = runSpaRestore({
      origin: 'https://pixelindo.example',
      pathname: '/',
      search: '?/estimator&type=company',
      hash: '#top',
    });
    expect(validReplace).toHaveBeenCalledWith(null, '', '/estimator?type=company#top');
  });

  it('A02/A08: index.html and public/404.html include strict CSP (no unsafe-inline script) and referrer policy', () => {
    expect(indexHtml).toContain('name="referrer" content="strict-origin-when-cross-origin"');
    expect(indexHtml).toContain('http-equiv="Content-Security-Policy"');
    expect(indexHtml).toContain("script-src 'self'");
    expect(indexHtml).toContain('src="/spa-restore.js"');

    expect(notFoundHtml).toContain('name="referrer" content="strict-origin-when-cross-origin"');
    expect(notFoundHtml).toContain('http-equiv="Content-Security-Policy"');
    expect(notFoundHtml).toContain('src="/spa-404.js"');
  });

  it('A05: WhatsApp URL builder strips control/bidi chars, truncates long text, and keeps recipient phone', () => {
    const dirty = 'Halo\u0000\u202E<script>\nLine2';
    expect(sanitizeWhatsAppText(dirty)).toBe('Halo<script>\nLine2');

    const fallbackUrl = buildWhatsAppUrl('Hi', 'abc---');
    expect(fallbackUrl).toMatch(new RegExp(`^https://wa\\.me/${siteConfig.whatsappNumber}\\?text=Hi$`));

    const longUrl = buildWhatsAppUrl('X'.repeat(3000));
    const decodedText = decodeURIComponent(longUrl.split('?text=')[1]);
    expect(decodedText.length).toBe(MAX_WA_MESSAGE_LENGTH);
  });

  it('A10: formatRupiah handles NaN and Infinity safely without returning NaN or ∞', () => {
    expect(formatRupiah(Number.NaN)).toBe('Rp 0');
    expect(formatRupiah(Number.POSITIVE_INFINITY)).toBe('Rp 0');
    expect(formatRupiah(Number.NEGATIVE_INFINITY)).toBe('Rp 0');
  });

  it('A10: ErrorBoundary catches render exceptions and shows safe fallback UI', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );

    expect(screen.getByRole('heading', { name: /Terjadi Kendala Tampilan/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Kembali ke Beranda/i })).toHaveAttribute('href', '/');
    consoleErrorSpy.mockRestore();
  });
});
