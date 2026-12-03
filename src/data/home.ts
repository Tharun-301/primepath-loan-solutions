import type { FaqItem, IconItem } from './types';
import {
  BadgeCheck,
  Banknote,
  ClipboardList,
  FileSearch,
  FileText,
  Fingerprint,
  Home,
  Landmark,
  LockKeyhole,
  MapPinned,
  MessageCircle,
  MessagesSquare,
  Route,
  Scale,
  ScrollText,
  Target,
  UserRound,
} from 'lucide-react';

export const services = {
  personal: {
    title: 'Personal Loans',
    summary:
      'For personal financial needs, without having to pledge an asset in most cases. We help you understand what lenders typically look for and how to prepare.',
    uses: [
      'Combining existing debts into one EMI',
      'Medical or emergency expenses',
      'Wedding and family occasions',
      'Travel or major planned purchases',
    ],
    to: '/personal-loans',
  },
  home: {
    title: 'Home Loans',
    summary:
      'For buying, building or improving your home. We guide you through the paperwork, property documents and process involved.',
    uses: [
      'Purchasing a house or flat',
      'Constructing a house',
      'Home improvement or renovation',
      'Balance transfer of an existing home loan*',
    ],
    to: '/home-loans',
  },
} as const;

export const whyChoose: IconItem[] = [
  {
    icon: Target,
    title: 'Focused on two loan types',
    text: 'We work only with Personal Loan and Home Loan enquiries, so our guidance stays specific to your need.',
  },
  {
    icon: MessagesSquare,
    title: 'Explained in simple language',
    text: 'Eligibility, documents and the loan process explained clearly, without confusing jargon.',
  },
  {
    icon: ClipboardList,
    title: 'Document readiness',
    text: 'We help you understand which documents are commonly needed so you can prepare before applying.',
  },
  {
    icon: Scale,
    title: 'Honest about who decides',
    text: 'We never promise approval. The lender assesses your application and decides the final rate and terms.',
  },
  {
    icon: MessageCircle,
    title: 'Easy to reach on WhatsApp',
    text: 'Start a conversation from your phone in one tap, at a time that suits you.',
  },
  {
    icon: LockKeyhole,
    title: 'Careful with your information',
    text: 'We never ask for OTPs, passwords, PINs, card details or internet banking credentials.',
  },
];

export const processSteps: IconItem[] = [
  {
    icon: MessageCircle,
    title: 'Share your requirement',
    text: 'Tell us the loan type and the amount you are looking for, on WhatsApp or through our enquiry form.',
  },
  {
    icon: FileSearch,
    title: 'Understand eligibility & documents',
    text: 'We walk you through common eligibility factors and the documents you are likely to need.',
  },
  {
    icon: Route,
    title: 'Explore suitable options',
    text: 'We help you explore available loan options and prepare your application for the lender.',
  },
  {
    icon: Landmark,
    title: 'Lender review & decision',
    text: 'The lender verifies your details and decides on approval, interest rate, fees and final terms.',
  },
];

export const eligibility = {
  personal: [
    'Age within the range set by the lender',
    'A regular source of income (salaried or self-employed)',
    'Credit history and credit score',
    'Existing EMIs and monthly obligations',
  ],
  home: [
    'Income and repayment capacity',
    'Credit history and credit score',
    'Property details, legal and technical checks',
    'Your own contribution towards the property',
  ],
};

export const documents: (IconItem & { tag?: string })[] = [
  { icon: Fingerprint, title: 'Identity proof', text: 'A valid government-issued photo identity document.' },
  { icon: MapPinned, title: 'Address proof', text: 'A document that confirms your current residential address.' },
  { icon: Banknote, title: 'Income proof', text: 'Salary slips, income tax returns or business income records.' },
  { icon: FileText, title: 'Bank statements', text: 'Recent statements of the account where income is credited.' },
  { icon: UserRound, title: 'Photographs', text: 'Recent passport-size photographs, if the lender requires them.' },
  {
    icon: Home,
    title: 'Property documents',
    text: 'Sale agreement, title documents or approved plans, as applicable.',
    tag: 'Home Loans',
  },
];

export const homeFaqs: FaqItem[] = [
  {
    q: 'Is PrimePath Loan Solutions a bank or lender?',
    a: 'No. PrimePath Loan Solutions is a loan assistance service. We help you understand and explore Personal Loan and Home Loan options. The loan itself is provided by a bank or financial institution.',
  },
  {
    q: 'Do you guarantee loan approval?',
    a: 'No. Approval depends entirely on the lender’s assessment of your application, documents and credit profile. Anyone who guarantees approval in advance should be treated with caution.',
  },
  {
    q: 'Who decides the interest rate and fees?',
    a: 'The lender decides the interest rate, processing fees, loan amount and repayment terms based on its own policies and your profile. Always read the lender’s sanction letter and loan agreement carefully.',
  },
  {
    q: 'Which loans can you help with?',
    a: 'We assist only with Personal Loans and Home Loans. Home Loan assistance covers purchase, construction, home improvement and balance transfer enquiries, subject to lender availability.',
  },
  {
    q: 'How do I start?',
    a: 'Tap any WhatsApp button on this website to send us a message, or fill in the Apply Now enquiry form. We will get back to you to understand your requirement.',
  },
  {
    q: 'Will you ask for my OTP or bank password?',
    a: 'Never. PrimePath will never ask for OTPs, passwords, PINs, card details or internet banking credentials. Do not share these with anyone.',
  },
];

export const heroPoints = [
  { icon: BadgeCheck, text: 'Personal Loan & Home Loan assistance' },
  { icon: LockKeyhole, text: 'We never ask for OTPs or passwords' },
  { icon: ScrollText, text: 'Final terms are always set by the lender' },
];
