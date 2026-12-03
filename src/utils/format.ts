const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const inrNumber = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

/** ₹1,23,456 (Indian digit grouping, rounded to the nearest rupee) */
export function formatINR(value: number): string {
  return inr.format(Math.round(value));
}

/** 1,23,456 — for showing numbers typed into inputs */
export function formatIndianNumber(value: number): string {
  return inrNumber.format(value);
}

/** Converts a number to a short Indian-English description, e.g. 2500000 → "25 lakh". */
export function toLakhCrore(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '';
  const trim = (n: number) => String(Number(n.toFixed(2)));
  if (value >= 1e7) return `${trim(value / 1e7)} crore`;
  if (value >= 1e5) return `${trim(value / 1e5)} lakh`;
  if (value >= 1e3) return `${trim(value / 1e3)} thousand`;
  return trim(value);
}
