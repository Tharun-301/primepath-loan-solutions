import { site } from '../data/site';

export type EnquiryTopic = 'personal' | 'home' | 'general';

export const whatsappMessages: Record<EnquiryTopic, string> = {
  personal:
    'Hello PrimePath Loan Solutions, I am interested in a Personal Loan. Please share more information.',
  home: 'Hello PrimePath Loan Solutions, I am interested in a Home Loan. Please share more information.',
  general:
    'Hello PrimePath Loan Solutions, I would like to know more about your loan assistance services.',
};

/** Builds an official WhatsApp click-to-chat link with a URL-encoded message. */
export function buildWhatsAppLink(message: string, number: string = site.whatsapp.number): string {
  const digits = number.replace(/\D/g, '');
  const text = message.trim();
  return text ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : `https://wa.me/${digits}`;
}

export function whatsappLinkFor(topic: EnquiryTopic): string {
  return buildWhatsAppLink(whatsappMessages[topic]);
}

/** Builds a readable enquiry message from form fields. Empty optional fields are left out. */
export function buildEnquiryMessage(intro: string, fields: [label: string, value: string][]): string {
  const lines = fields.filter(([, value]) => value.trim() !== '').map(([label, value]) => `${label}: ${value.trim()}`);
  return [intro, '', ...lines].join('\n');
}
