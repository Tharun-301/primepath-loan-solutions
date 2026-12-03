import { describe, expect, it } from 'vitest';
import { buildEnquiryMessage, buildWhatsAppLink, whatsappLinkFor, whatsappMessages } from './whatsapp';

describe('buildEnquiryMessage', () => {
  it('lists filled fields and skips empty ones, and survives URL encoding', () => {
    const msg = buildEnquiryMessage('Hello PrimePath Loan Solutions, I would like to make an enquiry.', [
      ['Name', 'Ravi Kumar'],
      ['Email', '  '],
      ['Loan amount', '₹25,00,000 (25 lakh)'],
    ]);
    expect(msg).toBe(
      'Hello PrimePath Loan Solutions, I would like to make an enquiry.\n\nName: Ravi Kumar\nLoan amount: ₹25,00,000 (25 lakh)',
    );
    expect(new URL(buildWhatsAppLink(msg)).searchParams.get('text')).toBe(msg);
  });
});

describe('buildWhatsAppLink', () => {
  it('uses the wa.me format with the international number', () => {
    expect(buildWhatsAppLink('')).toBe('https://wa.me/916305777760');
  });

  it('URL-encodes the pre-filled message', () => {
    const link = buildWhatsAppLink('Hello & welcome, 50% done?');
    expect(link).toBe('https://wa.me/916305777760?text=Hello%20%26%20welcome%2C%2050%25%20done%3F');
  });

  it('strips non-digits from the number', () => {
    expect(buildWhatsAppLink('', '+91 63057-77760')).toBe('https://wa.me/916305777760');
  });

  it('round-trips each contextual message exactly', () => {
    for (const topic of ['personal', 'home', 'general'] as const) {
      const url = new URL(whatsappLinkFor(topic));
      expect(url.hostname).toBe('wa.me');
      expect(url.pathname).toBe('/916305777760');
      expect(url.searchParams.get('text')).toBe(whatsappMessages[topic]);
    }
  });
});
