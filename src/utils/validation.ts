/**
 * Input validation for enquiry forms.
 * Rules are deliberately simple and only check format — they never decide eligibility.
 */

export type LoanType = 'personal' | 'home';
export const loanTypeLabels: Record<LoanType, string> = {
  personal: 'Personal Loan',
  home: 'Home Loan',
};

export const employmentTypes = ['Salaried', 'Self-employed professional', 'Self-employed business', 'Other'] as const;

// Letters from any script (e.g. Telugu, Hindi), plus combining marks, spaces, dots, apostrophes and hyphens.
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,59}$/u;
const CITY_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,49}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Normalises an Indian mobile number. Accepts "98765 43210", "+91 98765-43210", "0091 98765 43210", "09876543210".
 * Returns the 10-digit number, or null if invalid (must start with 6–9).
 */
export function normaliseIndianMobile(input: string): string | null {
  let digits = input.replace(/[\s\-()]/g, '');
  if (digits.startsWith('+91')) digits = digits.slice(3);
  else if (digits.startsWith('0091') && digits.length === 14) digits = digits.slice(4);
  else if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** Indian mobile numbers (optionally with +91 / 0091 / 91 / 0 prefix) are allowed in messages. */
const MOBILE_IN_TEXT = /(?:(?:\+91|\b0091|\b91|\b0)[\s-]?|\b)[6-9]\d{4}[\s-]?\d{5}\b/g;

/**
 * Detects data we must never collect: Aadhaar-like, PAN-like or card-like numbers, or OTP/password/PIN values.
 * Mobile numbers and 6-digit postal PIN codes are deliberately allowed.
 */
export function containsSensitiveData(text: string): boolean {
  const t = text.replace(MOBILE_IN_TEXT, ' ');
  if (/\b[A-Z]{5}\d{4}[A-Z]\b/i.test(t)) return true; // PAN format
  if (/\b\d{12}\b|\b\d{4}([\s-])\d{4}\1\d{4}\b/.test(t)) return true; // Aadhaar: 12 digits, or 4-4-4 groups
  if (/\b\d{13,19}\b|\b\d{4}([\s-])\d{4}\1\d{4}\1\d{1,7}\b/.test(t)) return true; // card numbers
  if (/\b(otp|password|passcode|passwd|cvv|cvc|m-?pin|upi\s*pin|atm\s*pin)\b\s*(is|no\.?|number)?\s*[:=-]?\s*\S*\d/i.test(t))
    return true;
  if (/\bpin\s*(is|no\.?|number)?\s*[:=-]?\s*\d{4}\b(?!\d)/i.test(t)) return true; // 4-digit PIN (postal PIN codes are 6 digits)
  return false;
}

export function parseAmount(input: string): number | null {
  const clean = input.replace(/[,\s₹]/g, '');
  if (!/^\d+$/.test(clean)) return null;
  const n = Number(clean);
  return n > 0 && n <= 10_000_000_000 ? n : null;
}

function amountError(input: string): string | undefined {
  const clean = input.replace(/[,\s₹]/g, '');
  if (!clean) return 'Please enter the loan amount you need.';
  if (/^\d+\.\d+$/.test(clean)) return 'Enter a whole rupee amount without decimals, e.g. 500000.';
  if (!/^\d+$/.test(clean)) return 'Enter the amount in rupees using numbers only, e.g. 500000.';
  if (Number(clean) <= 0) return 'Loan amount must be greater than 0.';
  if (parseAmount(input) === null) return 'Please enter a smaller amount.';
  return undefined;
}

export interface ApplyFormValues {
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  loanType: LoanType | '';
  amount: string;
  employmentType: string;
  message: string;
  consent: boolean;
}

export type FormErrors<T> = Partial<Record<keyof T, string>>;

const SENSITIVE_MSG =
  'For your safety, please remove what looks like an Aadhaar, PAN, card number, OTP or password. We never need these in an enquiry.';

export function validateApplyForm(v: ApplyFormValues): FormErrors<ApplyFormValues> {
  const e: FormErrors<ApplyFormValues> = {};
  const name = v.fullName.trim();
  if (!name) e.fullName = 'Please enter your full name.';
  else if (!NAME_RE.test(name)) e.fullName = 'Use letters only (2–60 characters).';

  if (!v.mobile.trim()) e.mobile = 'Please enter your mobile number.';
  else if (!normaliseIndianMobile(v.mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.';

  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, or leave it blank.';

  const city = v.city.trim();
  if (!city) e.city = 'Please enter your city.';
  else if (!CITY_RE.test(city)) e.city = 'Use letters only (2–50 characters).';

  if (v.loanType !== 'personal' && v.loanType !== 'home') e.loanType = 'Please choose Personal Loan or Home Loan.';

  const amountProblem = amountError(v.amount);
  if (amountProblem) e.amount = amountProblem;

  if (v.employmentType && !(employmentTypes as readonly string[]).includes(v.employmentType))
    e.employmentType = 'Please choose an option from the list.';

  if (v.message.length > 500) e.message = 'Please keep your message under 500 characters.';
  else if (containsSensitiveData(v.message)) e.message = SENSITIVE_MSG;

  if (!v.consent) e.consent = 'Please confirm your consent to continue.';
  return e;
}

export interface ContactFormValues {
  fullName: string;
  mobile: string;
  topic: LoanType | 'general' | '';
  message: string;
  consent: boolean;
}

export function validateContactForm(v: ContactFormValues): FormErrors<ContactFormValues> {
  const e: FormErrors<ContactFormValues> = {};
  const name = v.fullName.trim();
  if (!name) e.fullName = 'Please enter your name.';
  else if (!NAME_RE.test(name)) e.fullName = 'Use letters only (2–60 characters).';

  if (!v.mobile.trim()) e.mobile = 'Please enter your mobile number.';
  else if (!normaliseIndianMobile(v.mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.';

  if (!v.topic) e.topic = 'Please choose what your enquiry is about.';

  const msg = v.message.trim();
  if (!msg) e.message = 'Please type your message.';
  else if (msg.length < 10) e.message = 'Please add a little more detail (at least 10 characters).';
  else if (v.message.length > 500) e.message = 'Please keep your message under 500 characters.';
  else if (containsSensitiveData(v.message)) e.message = SENSITIVE_MSG;

  if (!v.consent) e.consent = 'Please confirm your consent to continue.';
  return e;
}
