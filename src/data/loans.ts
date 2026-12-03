import {
  ArrowLeftRight,
  BadgeIndianRupee,
  Building2,
  CalendarClock,
  ClipboardCheck,
  FileSearch,
  Gem,
  HeartPulse,
  Hammer,
  KeyRound,
  Landmark,
  Layers,
  MessageCircle,
  Plane,
  Route,
  ShieldOff,
  Wallet,
} from 'lucide-react';
import type { FaqItem, IconItem } from './types';

/* ---------------------------------------------------------------- Personal Loans */

export const personalPurposes: IconItem[] = [
  {
    icon: Layers,
    title: 'Debt consolidation',
    text: 'Combining several existing debts into a single EMI. Whether this saves money depends on the new loan’s rate, fees and tenure.',
  },
  { icon: HeartPulse, title: 'Medical expenses', text: 'Planned treatment or unexpected medical costs for you or your family.' },
  { icon: Gem, title: 'Wedding expenses', text: 'Costs related to a wedding or other important family occasions.' },
  { icon: Plane, title: 'Travel', text: 'Funding a planned trip within India or abroad.' },
  { icon: Wallet, title: 'Major purchases', text: 'Large planned purchases for your home or personal use.' },
  { icon: CalendarClock, title: 'Other personal needs', text: 'Other genuine personal financial requirements, as permitted by the lender.' },
];

export const personalFeatures: IconItem[] = [
  {
    icon: ShieldOff,
    title: 'Usually no collateral',
    text: 'Personal loans are typically unsecured, so you generally don’t pledge property or gold. The lender decides.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Fixed monthly EMI',
    text: 'Many personal loans are repaid in equal monthly instalments, which can make budgeting easier.',
  },
  {
    icon: CalendarClock,
    title: 'Choice of tenure',
    text: 'Lenders usually offer a range of repayment periods. A longer tenure lowers the EMI but increases total interest.',
  },
  {
    icon: Route,
    title: 'Flexible use',
    text: 'Funds can generally be used for a range of personal needs, subject to the lender’s policy.',
  },
];

export const personalEligibility = [
  'Age within the range set by the lender',
  'Indian resident with a regular source of income',
  'Salaried, or self-employed with a stable business or profession',
  'Credit history and credit score',
  'Existing EMIs and monthly obligations (repayment capacity)',
  'Employment or business stability, as defined by the lender',
] as const;

export const personalDocuments = [
  'Identity proof (a valid government-issued photo ID)',
  'Address proof',
  'Recent salary slips, or income tax returns / business income records if self-employed',
  'Bank statements of the account where income is credited',
  'Recent passport-size photographs, if required',
  'Any additional documents the lender asks for',
] as const;

export const personalFaqs: FaqItem[] = [
  {
    q: 'What is a personal loan?',
    a: 'A personal loan is a loan from a bank or financial institution that you can use for personal needs. It is usually unsecured, which means you typically do not need to pledge an asset. You repay it in monthly instalments (EMIs) over an agreed tenure.',
  },
  {
    q: 'What interest rate will I get?',
    a: 'The lender decides the interest rate based on its policies and your profile, such as income, credit score and existing loans. PrimePath does not set or promise interest rates. Always check the rate in the lender’s sanction letter.',
  },
  {
    q: 'Can a personal loan be used to combine my existing debts?',
    a: 'Some borrowers use a personal loan to repay several existing debts and pay a single EMI instead. This only helps if the overall cost is lower, so compare the new rate, fees and tenure with your current loans. We can help you understand the numbers.',
  },
  {
    q: 'How much can I borrow?',
    a: 'The loan amount is decided by the lender after assessing your income, repayment capacity, credit history and its own policy. We do not promise any specific amount.',
  },
  {
    q: 'How long does approval take?',
    a: 'Processing time depends on the lender, how complete your documents are and verification checks. We cannot guarantee any timeline.',
  },
];

/* ---------------------------------------------------------------- Home Loans */

export const homeLoanTypes: (IconItem & { points: string[]; note?: string })[] = [
  {
    icon: KeyRound,
    title: 'Home purchase',
    text: 'Financing to buy a ready-to-move or under-construction house or flat.',
    points: ['New or resale property, as permitted by the lender', 'Property must pass the lender’s legal and technical checks'],
  },
  {
    icon: Building2,
    title: 'Home construction',
    text: 'Financing to construct a house on a plot you own.',
    points: ['Usually released in stages as construction progresses', 'Approved building plan and cost estimate typically required'],
  },
  {
    icon: Hammer,
    title: 'Home improvement & renovation',
    text: 'Financing for repairs, renovation or upgrades to your existing home.',
    points: ['For example: flooring, painting, plumbing or structural repairs', 'Cost estimates may be requested by the lender'],
  },
  {
    icon: ArrowLeftRight,
    title: 'Balance transfer',
    text: 'Moving an existing home loan from one lender to another.',
    points: ['Borrowers often consider this to seek better terms', 'Compare fees and charges with any savings before deciding'],
    note: 'Availability and terms are subject to lender verification.',
  },
];

export const homeEligibility = [
  'Age within the range set by the lender, including at loan maturity',
  'Stable income and repayment capacity',
  'Credit history and credit score',
  'Existing EMIs and monthly obligations',
  'Property details, legal title and technical valuation',
  'Your own contribution towards the property cost',
] as const;

export const homeDocuments = [
  'Identity proof and address proof of all applicants',
  'Income proof: salary slips or income tax returns / business records',
  'Bank statements of the account where income is credited',
  'Property documents: sale agreement, title documents, approved plan (as applicable)',
  'For construction: approved building plan and cost estimate',
  'For balance transfer: existing loan statement and related documents',
] as const;

export const homeFaqs: FaqItem[] = [
  {
    q: 'What can a home loan be used for?',
    a: 'Home loans are generally used to buy a house or flat, construct a house, or renovate or improve an existing home. Some lenders also allow existing home loans to be transferred to them (balance transfer). Availability depends on the lender.',
  },
  {
    q: 'Do I need to pay a down payment?',
    a: 'Lenders usually finance only part of the property value, so you typically need to contribute the rest yourself. The exact amount depends on the lender’s policy and the property.',
  },
  {
    q: 'Will the lender check the property?',
    a: 'Yes. Lenders usually carry out legal checks on the property title and a technical valuation before approving a home loan.',
  },
  {
    q: 'What is a home loan balance transfer?',
    a: 'It means moving your outstanding home loan from your current lender to a new lender, usually to seek better terms. There can be fees and charges, so compare the total cost before deciding. Availability and terms depend on the new lender.',
  },
  {
    q: 'Do you guarantee my home loan will be approved?',
    a: 'No. Approval, loan amount, interest rate and terms are decided by the lender after its assessment. We help you understand the process and prepare.',
  },
];

/* ---------------------------------------------------------------- Shared process */

export const assistanceSteps: IconItem[] = [
  {
    icon: MessageCircle,
    title: 'Share your requirement',
    text: 'Tell us the loan type and amount you need, on WhatsApp or through the enquiry form.',
  },
  {
    icon: FileSearch,
    title: 'Check eligibility & documents',
    text: 'We explain common eligibility factors and help you prepare a document checklist.',
  },
  {
    icon: ClipboardCheck,
    title: 'Prepare your application',
    text: 'We help you explore available options and get your application ready for the lender.',
  },
  {
    icon: Landmark,
    title: 'Lender review & decision',
    text: 'The lender verifies your details and decides on approval, interest rate, fees and final terms.',
  },
];
