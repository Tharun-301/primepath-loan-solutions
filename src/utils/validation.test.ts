import { describe, expect, it } from 'vitest';
import {
  containsSensitiveData,
  normaliseIndianMobile,
  parseAmount,
  validateApplyForm,
  validateContactForm,
  type ApplyFormValues,
} from './validation';

const validApply: ApplyFormValues = {
  fullName: 'Ravi Kumar',
  mobile: '98765 43210',
  email: '',
  city: 'Warangal',
  loanType: 'home',
  amount: '25,00,000',
  employmentType: '',
  message: '',
  consent: true,
};

describe('normaliseIndianMobile', () => {
  it.each([
    ['9876543210', '9876543210'],
    ['98765 43210', '9876543210'],
    ['+91 98765-43210', '9876543210'],
    ['919876543210', '9876543210'],
    ['09876543210', '9876543210'],
    ['0091 98765 43210', '9876543210'],
  ])('accepts %s', (input, out) => expect(normaliseIndianMobile(input)).toBe(out));

  it.each(['12345', '5876543210', '98765432101', 'abcdefghij', ''])('rejects %s', (input) =>
    expect(normaliseIndianMobile(input)).toBeNull(),
  );
});

describe('parseAmount', () => {
  it('accepts Indian formatting', () => expect(parseAmount('₹ 5,00,000')).toBe(500000));
  it('rejects decimals, zero, words and negatives', () => {
    for (const bad of ['5.5', '0', 'five lakh', '-100', '']) expect(parseAmount(bad)).toBeNull();
  });
});

describe('containsSensitiveData', () => {
  it('flags Aadhaar-like, card-like and PAN-like values', () => {
    expect(containsSensitiveData('my aadhaar 1234 5678 9012')).toBe(true);
    expect(containsSensitiveData('card 4111-1111-1111-1111')).toBe(true);
    expect(containsSensitiveData('PAN ABCDE1234F')).toBe(true);
    expect(containsSensitiveData('OTP: 482913')).toBe(true);
  });
  it('flags 12-digit Aadhaar without spaces, 4-digit PINs and passwords', () => {
    expect(containsSensitiveData('123456789012')).toBe(true);
    expect(containsSensitiveData('atm pin 4321')).toBe(true);
    expect(containsSensitiveData('my password is abc123')).toBe(true);
    expect(containsSensitiveData('card 4111111111111111')).toBe(true);
    expect(containsSensitiveData('5555 4444 3333 1111')).toBe(true);  });
  it('allows normal messages', () => {
    expect(containsSensitiveData('I need a loan of 25 lakh for a 2BHK flat. Call after 6pm.')).toBe(false);
    expect(containsSensitiveData('Salary credited monthly, 2 existing EMIs')).toBe(false);
  });
  it('allows mobile numbers and postal PIN codes in messages (no false alarms)', () => {
    expect(containsSensitiveData('alternate no. +91 98765 43210')).toBe(false);
    expect(containsSensitiveData('call 919876543210 or 09876543210')).toBe(false);
    expect(containsSensitiveData('numbers 9876543210 9876543211')).toBe(false);
    expect(containsSensitiveData('PIN: 560001')).toBe(false);
    expect(containsSensitiveData('pin code 500032, Hyderabad')).toBe(false);
    expect(containsSensitiveData('amounts 500000 1000000 2000000')).toBe(false);
  });
});

describe('validateApplyForm', () => {
  it('passes a valid enquiry', () => expect(validateApplyForm(validApply)).toEqual({}));

  it('requires the mandatory fields', () => {
    const e = validateApplyForm({ ...validApply, fullName: '', mobile: '', city: '', loanType: '', amount: '', consent: false });
    expect(Object.keys(e).sort()).toEqual(['amount', 'city', 'consent', 'fullName', 'loanType', 'mobile']);
  });

  it('accepts names and cities in Indian scripts', () => {
    expect(validateApplyForm({ ...validApply, fullName: 'రవి కుమార్', city: 'వరంగల్' })).toEqual({});
    expect(validateApplyForm({ ...validApply, fullName: 'रवि कुमार' })).toEqual({});
    expect(validateApplyForm({ ...validApply, fullName: 'R2D2' }).fullName).toBeTruthy();
  });

  it('gives specific amount errors', () => {
    expect(validateApplyForm({ ...validApply, amount: '0' }).amount).toMatch(/greater than 0/);
    expect(validateApplyForm({ ...validApply, amount: '500000.50' }).amount).toMatch(/without decimals/);
    expect(validateApplyForm({ ...validApply, amount: 'five lakh' }).amount).toMatch(/numbers only/);
  });

  it('validates optional email only when provided', () => {
    expect(validateApplyForm({ ...validApply, email: 'not-an-email' }).email).toBeTruthy();
    expect(validateApplyForm({ ...validApply, email: 'ravi@example.com' }).email).toBeUndefined();
  });

  it('only allows Personal or Home loan types', () => {
    expect(validateApplyForm({ ...validApply, loanType: 'car' as never }).loanType).toBeTruthy();
  });

  it('blocks sensitive data in the message', () => {
    expect(validateApplyForm({ ...validApply, message: 'PAN ABCDE1234F' }).message).toMatch(/safety/);
  });
});

describe('validateContactForm', () => {
  it('passes a valid message and flags a short one', () => {
    const ok = { fullName: 'Sita', mobile: '9123456780', topic: 'general' as const, message: 'Please call me about a home loan.', consent: true };
    expect(validateContactForm(ok)).toEqual({});
    expect(validateContactForm({ ...ok, message: 'hi' }).message).toBeTruthy();
  });
});
