export interface EmiInput {
  /** Principal in rupees */
  principal: number;
  /** Annual interest rate in percent, e.g. 9.5 */
  annualRatePercent: number;
  /** Tenure in months */
  tenureMonths: number;
}

export interface EmiResult {
  emi: number;
  totalInterest: number;
  totalPayment: number;
}

export const EMI_LIMITS = {
  principal: { min: 1000, max: 1_000_000_000 },
  rate: { min: 0, max: 50 },
  tenureMonths: { min: 1, max: 480 },
} as const;

/**
 * Standard reducing-balance EMI formula:
 *   EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
 * where r is the monthly rate (annual % / 12 / 100) and n is the number of months.
 * When the rate is 0, EMI is simply P / n.
 */
export function calculateEmi({ principal, annualRatePercent, tenureMonths }: EmiInput): EmiResult {
  if (!Number.isFinite(principal) || principal <= 0) throw new RangeError('Principal must be greater than 0');
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0) throw new RangeError('Rate cannot be negative');
  if (!Number.isInteger(tenureMonths) || tenureMonths <= 0) throw new RangeError('Tenure must be a whole number of months');

  const r = annualRatePercent / 12 / 100;
  const n = tenureMonths;
  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export type EmiFieldErrors = Partial<Record<'principal' | 'rate' | 'tenure', string>>;

/** Validates raw text inputs from the calculator form. Returns parsed values or field errors. */
export function parseEmiForm(raw: { principal: string; rate: string; tenure: string; tenureUnit: 'years' | 'months' }):
  | { ok: true; value: EmiInput }
  | { ok: false; errors: EmiFieldErrors } {
  const errors: EmiFieldErrors = {};
  const clean = (s: string) => s.replace(/[,\s₹]/g, '');
  // Only plain decimal numbers. Number() alone would also accept "1e5", "0x3E8" or "Infinity".
  const toNumber = (s: string) => (/^-?\d+(\.\d+)?$/.test(clean(s)) ? Number(clean(s)) : NaN);

  const principal = toNumber(raw.principal);
  if (clean(raw.principal) === '') errors.principal = 'Enter the loan amount.';
  else if (!Number.isFinite(principal)) errors.principal = 'Enter the loan amount using numbers only.';
  else if (principal < EMI_LIMITS.principal.min) errors.principal = 'Loan amount must be at least ₹1,000.';
  else if (principal > EMI_LIMITS.principal.max) errors.principal = 'Loan amount must be ₹100 crore or less.';

  const rate = toNumber(raw.rate);
  if (clean(raw.rate) === '') errors.rate = 'Enter the annual interest rate quoted by the lender.';
  else if (!Number.isFinite(rate)) errors.rate = 'Enter the interest rate using numbers only.';
  else if (rate < EMI_LIMITS.rate.min) errors.rate = 'Interest rate cannot be negative.';
  else if (rate > EMI_LIMITS.rate.max) errors.rate = 'Interest rate must be 50% or less.';

  const tenureValue = toNumber(raw.tenure);
  const months = raw.tenureUnit === 'years' ? tenureValue * 12 : tenureValue;
  if (clean(raw.tenure) === '') errors.tenure = 'Enter the loan tenure.';
  else if (!Number.isFinite(tenureValue)) errors.tenure = 'Enter the tenure using numbers only.';
  else if (tenureValue <= 0) errors.tenure = 'Tenure must be greater than 0.';
  else if (!Number.isInteger(months)) errors.tenure = raw.tenureUnit === 'years' ? 'Enter years that convert to whole months (e.g. 5, 2.5 or 1.25).' : 'Enter whole months.';
  else if (months > EMI_LIMITS.tenureMonths.max) errors.tenure = 'Tenure must be 40 years (480 months) or less.';

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { principal, annualRatePercent: rate, tenureMonths: months } };
}
