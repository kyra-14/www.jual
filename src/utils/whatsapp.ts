import { siteConfig } from '../data/siteConfig';
import type { Language } from '../types/common';
import { formatRupiah } from './formatCurrency';

export function sanitizePhoneNumber(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = siteConfig.whatsappNumber): string {
  const cleanPhone = sanitizePhoneNumber(phoneNumber);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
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

  const trimmedNotes = notes?.trim();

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
