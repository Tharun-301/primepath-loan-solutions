import { describe, expect, it } from 'vitest';
import { calculateEmi, parseEmiForm } from './emi';
import { formatINR, toLakhCrore } from './format';

describe('calculateEmi', () => {
  it('matches the standard reducing-balance formula (₹10,00,000 at 10% for 20 years)', () => {
    const r = calculateEmi({ principal: 1_000_000, annualRatePercent: 10, tenureMonths: 240 });
    // Reference value computed independently: 9650.216...
    expect(r.emi).toBeCloseTo(9650.22, 2);
    expect(r.totalPayment).toBeCloseTo(9650.216 * 240, 0);
    expect(r.totalInterest).toBeCloseTo(r.totalPayment - 1_000_000, 6);
  });

  it('handles a short personal-loan style case (₹5,00,000 at 12% for 5 years)', () => {
    const r = calculateEmi({ principal: 500_000, annualRatePercent: 12, tenureMonths: 60 });
    expect(r.emi).toBeCloseTo(11122.22, 2);
  });

  it('handles a 0% rate without dividing by zero', () => {
    const r = calculateEmi({ principal: 120_000, annualRatePercent: 0, tenureMonths: 12 });
    expect(r.emi).toBe(10_000);
    expect(r.totalInterest).toBe(0);
  });

  it('rejects invalid input', () => {
    expect(() => calculateEmi({ principal: 0, annualRatePercent: 10, tenureMonths: 12 })).toThrow();
    expect(() => calculateEmi({ principal: 1000, annualRatePercent: -1, tenureMonths: 12 })).toThrow();
    expect(() => calculateEmi({ principal: 1000, annualRatePercent: 10, tenureMonths: 0 })).toThrow();
    expect(() => calculateEmi({ principal: NaN, annualRatePercent: 10, tenureMonths: 12 })).toThrow();
  });
});

describe('parseEmiForm', () => {
  it('parses Indian-formatted amounts and converts years to months', () => {
    const r = parseEmiForm({ principal: '₹ 25,00,000', rate: '8.5', tenure: '20', tenureUnit: 'years' });
    expect(r).toEqual({ ok: true, value: { principal: 2_500_000, annualRatePercent: 8.5, tenureMonths: 240 } });
  });

  it('reports every empty field', () => {
    const r = parseEmiForm({ principal: '', rate: '', tenure: '', tenureUnit: 'years' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['principal', 'rate', 'tenure']);
  });

  it('rejects zero, negative and non-numeric values', () => {
    const r = parseEmiForm({ principal: 'abc', rate: '-2', tenure: '0', tenureUnit: 'months' });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.principal).toMatch(/numbers/);
      expect(r.errors.rate).toMatch(/negative/);
      expect(r.errors.tenure).toMatch(/greater than 0/);
    }
  });

  it('rejects scientific, hex and Infinity notation', () => {
    const r = parseEmiForm({ principal: '1e5', rate: '0x0A', tenure: 'Infinity', tenureUnit: 'years' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['principal', 'rate', 'tenure']);
  });

  it('accepts quarter years that convert to whole months, rejects others', () => {
    expect(parseEmiForm({ principal: '100000', rate: '10', tenure: '2.25', tenureUnit: 'years' })).toMatchObject({
      ok: true,
      value: { tenureMonths: 27 },
    });
    expect(parseEmiForm({ principal: '100000', rate: '10', tenure: '1.1', tenureUnit: 'years' }).ok).toBe(false);
  });

  it('accepts a 0% rate and half years', () => {
    const r = parseEmiForm({ principal: '100000', rate: '0', tenure: '2.5', tenureUnit: 'years' });
    expect(r).toEqual({ ok: true, value: { principal: 100000, annualRatePercent: 0, tenureMonths: 30 } });
  });

  it('rejects fractional months and out-of-range values', () => {
    const r = parseEmiForm({ principal: '500', rate: '60', tenure: '1.5', tenureUnit: 'months' });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.principal).toBeTruthy();
      expect(r.errors.rate).toBeTruthy();
      expect(r.errors.tenure).toBeTruthy();
    }
  });
});

describe('format helpers', () => {
  it('formats rupees with Indian grouping', () => {
    expect(formatINR(1234567.4)).toBe('₹12,34,567');
  });
  it('describes amounts in lakh/crore', () => {
    expect(toLakhCrore(2_500_000)).toBe('25 lakh');
    expect(toLakhCrore(15_000_000)).toBe('1.5 crore');
    expect(toLakhCrore(0)).toBe('');
  });
});
