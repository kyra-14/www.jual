import { siteConfig } from '../data/siteConfig';
import type { Language } from '../types/common';
import { formatRupiah } from './formatCurrency';

export const MAX_WA_MESSAGE_LENGTH = 1500;

export function sanitizePhoneNumber(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

/**
 * Menghapus karakter kontrol ASCII berbahaya (selain newline/tab) dan Unicode Bidi override.
 */
export function sanitizeWhatsAppText(input: string): string {
  // eslint-disable-next-line no-control-regex
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '');
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = siteConfig.whatsappNumber): string {
  const digits = sanitizePhoneNumber(phoneNumber);
  const cleanPhone = digits.length > 0 ? digits : sanitizePhoneNumber(siteConfig.whatsappNumber);
  const cleanMessage = sanitizeWhatsAppText(message).slice(0, MAX_WA_MESSAGE_LENGTH);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(cleanMessage)}`;
}

export function buildGeneralInquiryMessage(lang: Language): string {
  if (lang === 'en') {
    return `Hi ${siteConfig.brandName}, I would like to consult about building a website.`;
  }
  return `Halo ${siteConfig.brandName}, saya ingin konsultasi terkait pembuatan website.`;
}

export interface PackageOrderParams {
  lang: Language;
  serviceName: string;
  tierName: string;
  priceLabel: string;
}

export function buildPackageOrderMessage({
  lang,
  serviceName,
  tierName,
  priceLabel,
}: PackageOrderParams): string {
  if (lang === 'en') {
    return [
      `Hi ${siteConfig.brandName}, I want to order a website package:`,
      `- Service: ${serviceName}`,
      `- Package: ${tierName}`,
      `- Estimated Price: ${priceLabel}`,
      ``,
      `Please share the next steps. Thank you!`,
    ].join('\n');
  }

  return [
    `Halo ${siteConfig.brandName}, saya tertarik memesan paket website:`,
    `- Layanan: ${serviceName}`,
    `- Paket: ${tierName}`,
    `- Estimasi Harga: ${priceLabel}`,
    ``,
    `Mohon info langkah selanjutnya. Terima kasih!`,
  ].join('\n');
}

export interface EstimateOrderParams {
  lang: Language;
  serviceName: string;
  scaleName: string;
  addOnNames: string[];
  estimatedTotal: number;
  isCustom: boolean;
  notes?: string;
}

export function buildEstimateMessage({
  lang,
  serviceName,
  scaleName,
  addOnNames,
  estimatedTotal,
  isCustom,
  notes,
}: EstimateOrderParams): string {
  const noneLabel = lang === 'id' ? 'Tidak ada' : 'None';
  const addOnsText = addOnNames.length > 0 ? addOnNames.join(', ') : noneLabel;
  const priceText = isCustom
    ? lang === 'id'
      ? `Harga menyesuaikan (estimasi add-ons: ${formatRupiah(estimatedTotal)})`
      : `Custom quote (selected add-ons: ${formatRupiah(estimatedTotal)})`
    : formatRupiah(estimatedTotal);

  const trimmedNotes = notes ? sanitizeWhatsAppText(notes).trim().slice(0, 500) : '';

  if (lang === 'en') {
    const lines = [
      `Hi ${siteConfig.brandName}, here is my website cost estimate:`,
      `- Website Type: ${serviceName}`,
      `- Scale / Scope: ${scaleName}`,
      `- Add-ons: ${addOnsText}`,
      `- Estimated Total: ${priceText}`,
    ];
    if (trimmedNotes) {
      lines.push(`- Notes: ${trimmedNotes}`);
    }
    lines.push('', 'I would like to discuss this project further.');
    return lines.join('\n');
  }

  const lines = [
    `Halo ${siteConfig.brandName}, berikut hasil estimasi biaya website saya:`,
    `- Jenis Website: ${serviceName}`,
    `- Skala / Halaman: ${scaleName}`,
    `- Fitur Tambahan: ${addOnsText}`,
    `- Estimasi Total: ${priceText}`,
  ];
  if (trimmedNotes) {
    lines.push(`- Catatan: ${trimmedNotes}`);
  }
  lines.push('', 'Saya ingin lanjut konsultasi untuk project ini.');
  return lines.join('\n');
}

export interface ReviewSubmissionParams {
  lang: Language;
  name: string;
  role?: string;
  serviceUsed?: string;
  rating: number;
  quote: string;
}

export function buildReviewSubmissionMessage({
  lang,
  name,
  role,
  serviceUsed,
  rating,
  quote,
}: ReviewSubmissionParams): string {
  const cleanName = sanitizeWhatsAppText(name).trim().slice(0, 80);
  const cleanRole = role ? sanitizeWhatsAppText(role).trim().slice(0, 80) : '';
  const cleanService = serviceUsed ? sanitizeWhatsAppText(serviceUsed).trim().slice(0, 80) : '';
  const cleanQuote = sanitizeWhatsAppText(quote).trim().slice(0, 500);
  const safeRating = Number.isFinite(rating) ? Math.min(5, Math.max(1, Math.round(rating))) : 5;

  if (lang === 'en') {
    const lines = [
      `Hi ${siteConfig.brandName}, here is my client review:`,
      `- Name: ${cleanName}`,
      ...(cleanRole ? [`- Role / Business: ${cleanRole}`] : []),
      ...(cleanService ? [`- Project / Service: ${cleanService}`] : []),
      `- Rating: ${safeRating}/5`,
      `- Review: "${cleanQuote}"`,
    ];
    return lines.join('\n');
  }

  const lines = [
    `Halo ${siteConfig.brandName}, berikut ulasan saya:`,
    `- Nama: ${cleanName}`,
    ...(cleanRole ? [`- Peran / Usaha: ${cleanRole}`] : []),
    ...(cleanService ? [`- Proyek / Layanan: ${cleanService}`] : []),
    `- Rating: ${safeRating}/5`,
    `- Ulasan: "${cleanQuote}"`,
  ];
  return lines.join('\n');
}
