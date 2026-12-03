import type { FaqItem } from './types';
import { homeFaqs as generalHomeFaqs } from './home';
import { homeFaqs, personalFaqs } from './loans';

export const faqGroups: { id: string; title: string; items: FaqItem[] }[] = [
  { id: 'general', title: 'About PrimePath', items: generalHomeFaqs },
  { id: 'personal-loans', title: 'Personal Loans', items: personalFaqs },
  { id: 'home-loans', title: 'Home Loans', items: homeFaqs },
  {
    id: 'emi-documents',
    title: 'EMI, eligibility & documents',
    items: [
      {
        q: 'Is the EMI calculator result exact?',
        a: 'No. It gives an estimate using the standard reducing-balance formula. Your actual EMI depends on the lender’s final rate, fees, tenure and loan agreement.',
      },
      {
        q: 'How can I improve my chances of approval?',
        a: 'Lenders generally look at stable income, a healthy credit history, manageable existing EMIs and complete, accurate documents. We can explain these factors, but approval is always the lender’s decision.',
      },
      {
        q: 'Which documents will I need?',
        a: 'Commonly identity proof, address proof, income proof and bank statements, plus property documents for home loans. Each lender may ask for different or additional documents. See our Eligibility & Documents page for details.',
      },
      {
        q: 'Can I upload documents on this website?',
        a: 'No. This website does not accept document uploads. Share documents only through the lender’s official process when asked.',
      },
    ],
  },
  {
    id: 'safety',
    title: 'Safety & privacy',
    items: [
      {
        q: 'How does the enquiry form work?',
        a: 'When you complete the form, WhatsApp opens with your details pre-filled. Your enquiry reaches us only if you tap Send in WhatsApp. The website itself does not store your details.',
      },
      {
        q: 'Will PrimePath ever ask for my OTP, password or card details?',
        a: 'Never. Do not share OTPs, passwords, PINs, card details or internet banking credentials with anyone, including anyone claiming to be from PrimePath.',
      },
      {
        q: 'Someone promised me guaranteed approval for a fee. Is that PrimePath?',
        a: 'PrimePath never guarantees loan approval. Be cautious of anyone who promises guaranteed approval or asks for money upfront to “secure” a loan. If in doubt, contact us on WhatsApp using the number on this website.',
      },
    ],
  },
];
