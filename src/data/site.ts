/**
 * Central business information.
 * Only values the owner has confirmed belong here.
 * Unconfirmed items (address, service area, email, hours, registration) are
 * intentionally absent — add them only after confirmation.
 */
export const site = {
  name: 'PrimePath Loan Solutions',
  shortName: 'PrimePath',
  tagline: 'Your Path to Better Financial Solutions.',
  whatsapp: {
    /** International format without "+" — required by wa.me links. */
    number: '916305777760',
    display: '+91 63057 77760',
  },
  /**
   * While true, legal pages show a visible "draft — pending review" notice.
   * Set to false only after the owner confirms business details and the text is professionally reviewed.
   */
  legalReviewPending: true,
  legalLastUpdated: 'Draft, not yet in effect',
  disclaimer:
    'PrimePath Loan Solutions provides loan assistance and helps customers explore available loan options. We are not a bank, NBFC or lender. Final loan approval, interest rates, eligibility, fees and terms are determined by the respective lender.',
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export const primaryNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Personal Loans', to: '/personal-loans' },
  { label: 'Home Loans', to: '/home-loans' },
  { label: 'EMI Calculator', to: '/emi-calculator' },
  { label: 'Eligibility & Documents', to: '/eligibility-documents' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const footerNav: { heading: string; links: NavItem[] }[] = [
  {
    heading: 'Loans',
    links: [
      { label: 'Personal Loans', to: '/personal-loans' },
      { label: 'Home Loans', to: '/home-loans' },
      { label: 'Apply Now', to: '/apply' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'EMI Calculator', to: '/emi-calculator' },
      { label: 'Eligibility & Documents', to: '/eligibility-documents' },
      { label: 'FAQs', to: '/faq' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Disclaimer', to: '/disclaimer' },
    ],
  },
];
