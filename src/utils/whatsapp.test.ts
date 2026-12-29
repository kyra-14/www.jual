import {
  buildEstimateMessage,
  buildGeneralInquiryMessage,
  buildPackageOrderMessage,
  buildReviewSubmissionMessage,
  buildWhatsAppUrl,
  sanitizePhoneNumber,
} from './whatsapp';

describe('whatsapp utilities', () => {
  it('sanitizes non-digit characters from phone numbers', () => {
    expect(sanitizePhoneNumber('+62 812-3456-7890')).toBe('6281234567890');
  });

  it('builds an encoded wa.me URL', () => {
    const url = buildWhatsAppUrl('Halo Pixelindo!', '+62 812-0000-1111');
    expect(url).toBe('https://wa.me/6281200001111?text=Halo%20Pixelindo!');
  });

  it('generates general inquiry messages in ID and EN', () => {
    expect(buildGeneralInquiryMessage('id')).toContain('Pixelindo');
    expect(buildGeneralInquiryMessage('en')).toContain('consult');
  });

  it('includes package name, service name, and price in package order messages', () => {
    const msgId = buildPackageOrderMessage({
      lang: 'id',
      serviceName: 'Landing Pages',
      tierName: 'Starter Launch',
      priceLabel: 'Rp 900.000',
    });
    expect(msgId).toContain('Landing Pages');
    expect(msgId).toContain('Starter Launch');
    expect(msgId).toContain('Rp 900.000');

    const msgEn = buildPackageOrderMessage({
      lang: 'en',
      serviceName: 'Company Website',
      tierName: 'Business Core',
      priceLabel: 'Rp 1.500.000',
    });
    expect(msgEn).toContain('Company Website');
    expect(msgEn).toContain('Business Core');
    expect(msgEn).toContain('Rp 1.500.000');
  });

  it('formats estimate messages for both standard and custom builds', () => {
    const standard = buildEstimateMessage({
      lang: 'id',
      serviceName: 'E-Commerce',
      scaleName: 'Standar',
      addOnNames: ['Setup Domain & Hosting', 'SEO Dasar'],
      estimatedTotal: 2500000,
      isCustom: false,
      notes: 'Butuh integrasi QRIS',
    });
    expect(standard).toContain('E-Commerce');
    expect(standard).toContain('Setup Domain & Hosting, SEO Dasar');
    expect(standard).toContain('Rp 2.500.000');
    expect(standard).toContain('Butuh integrasi QRIS');

    const custom = buildEstimateMessage({
      lang: 'en',
      serviceName: 'Custom Application',
      scaleName: 'MVP',
      addOnNames: [],
      estimatedTotal: 0,
      isCustom: true,
    });
    expect(custom).toContain('Custom quote');
    expect(custom).toContain('None');
  });

  it('formats review submission messages in ID and EN', () => {
    const idMsg = buildReviewSubmissionMessage({
      lang: 'id',
      name: 'Budi',
      role: 'UMKM',
      serviceUsed: 'Landing Starter',
      rating: 5,
      quote: 'Sangat membantu',
    });
    expect(idMsg).toContain('Budi');
    expect(idMsg).toContain('5/5');
    expect(idMsg).toContain('Sangat membantu');

    const enMsg = buildReviewSubmissionMessage({
      lang: 'en',
      name: 'Alex',
      rating: 4,
      quote: 'Clean layout',
    });
    expect(enMsg).toContain('Alex');
    expect(enMsg).toContain('4/5');
  });
});
