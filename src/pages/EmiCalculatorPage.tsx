import { useMemo, useState, type FormEvent } from 'react';
import { Calculator, Info, RotateCcw } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/sections/PageHero';
import { CtaBand } from '../components/sections/CtaBand';
import { Container } from '../components/ui/Container';
import { Callout } from '../components/ui/Callout';
import { buttonClasses } from '../components/ui/Button';
import { TextField } from '../components/forms/FormFields';
import { calculateEmi, parseEmiForm } from '../utils/emi';
import { formatINR, toLakhCrore } from '../utils/format';

type Unit = 'years' | 'months';

export const EMI_DISCLAIMER =
  'EMI results are estimates for informational purposes only. Actual EMI, interest rates, fees, and repayment terms depend on the lender and loan agreement.';

export function EmiCalculatorPage() {
  usePageMeta(
    'EMI Calculator | PrimePath Loan Solutions',
    'Estimate your monthly EMI, total interest and total repayment for a personal loan or home loan using the standard reducing-balance formula.',
  );

  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [unit, setUnit] = useState<Unit>('years');
  const [submitted, setSubmitted] = useState(false);

  const parsed = useMemo(() => parseEmiForm({ principal, rate, tenure, tenureUnit: unit }), [principal, rate, tenure, unit]);
  const result = submitted && parsed.ok ? calculateEmi(parsed.value) : null;
  const errors = submitted && !parsed.ok ? parsed.errors : {};

  // Screen-reader announcement, updated only when Calculate is pressed (not on every keystroke).
  const [announcement, setAnnouncement] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (parsed.ok) {
      const r = calculateEmi(parsed.value);
      setAnnouncement(
        `Estimated monthly EMI ${formatINR(r.emi)}. Total interest ${formatINR(r.totalInterest)}. Total repayment ${formatINR(r.totalPayment)}.`,
      );
    } else {
      setAnnouncement('');
      const first = (['principal', 'rate', 'tenure'] as const).find((k) => parsed.errors[k]);
      if (first) document.getElementById(`emi-${first}`)?.focus();
    }
  };

  const reset = () => {
    setPrincipal('');
    setRate('');
    setTenure('');
    setUnit('years');
    setSubmitted(false);
    setAnnouncement('');
  };

  const principalNumber = Number(principal.replace(/[,\s₹]/g, ''));
  const interestShare = result ? (result.totalInterest / result.totalPayment) * 100 : 0;

  return (
    <>
      <PageHero
        crumb="EMI Calculator"
        eyebrow="EMI Calculator"
        title="Estimate your monthly EMI"
        description={
          <p>
            Enter the loan amount, the annual interest rate quoted by a lender and the tenure to estimate your EMI,
            total interest and total repayment. Works for both personal loans and home loans.
          </p>
        }
      />

      <section aria-labelledby="emi-form-title" className="bg-mist py-16 sm:py-20">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
          <form
            noValidate
            onSubmit={onSubmit}
            className="rounded-3xl border border-navy-100 bg-white p-6 sm:p-8"
            aria-describedby="emi-disclaimer"
          >
            <h2 id="emi-form-title" className="flex items-center gap-3 text-xl font-bold">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <Calculator className="h-5 w-5" aria-hidden="true" />
              </span>
              Loan details
            </h2>

            <div className="mt-6 space-y-5">
              <TextField
                id="emi-principal"
                label="Loan amount (₹)"
                required
                inputMode="numeric"
                autoComplete="off"
                placeholder="e.g. 500000"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                error={errors.principal}
                hint={
                  principalNumber > 0 && Number.isFinite(principalNumber)
                    ? `${formatINR(principalNumber)} (${toLakhCrore(principalNumber)})`
                    : 'Between ₹1,000 and ₹100 crore'
                }
              />

              <TextField
                id="emi-rate"
                label="Annual interest rate (%)"
                required
                inputMode="decimal"
                autoComplete="off"
                placeholder="Enter the rate quoted by the lender"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                error={errors.rate}
                hint="We don’t pre-fill a rate. Use the rate offered to you by a lender, or try different values."
              />

              <div>
                <div className="flex items-end gap-3">
                  <div className="flex-1">
                    <TextField
                      id="emi-tenure"
                      label="Loan tenure"
                      required
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder={unit === 'years' ? 'e.g. 5' : 'e.g. 60'}
                      value={tenure}
                      onChange={(e) => setTenure(e.target.value)}
                      error={errors.tenure}
                    />
                  </div>
                </div>
                <fieldset className="mt-3">
                  <legend className="sr-only">Tenure unit</legend>
                  <div className="inline-flex rounded-xl border border-navy-200 bg-mist p-1">
                    {(['years', 'months'] as const).map((u) => (
                      <label
                        key={u}
                        className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold capitalize transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-sky-200 ${
                          unit === u ? 'bg-navy-900 text-white' : 'text-navy-700 hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="tenure-unit"
                          value={u}
                          checked={unit === u}
                          onChange={() => setUnit(u)}
                          className="sr-only"
                        />
                        {u}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className={buttonClasses({ size: 'lg', className: 'sm:flex-1' })}>
                <Calculator className="h-4 w-4" aria-hidden="true" /> Calculate EMI
              </button>
              <button type="button" onClick={reset} className={buttonClasses({ variant: 'outline', size: 'lg' })}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
              </button>
            </div>
          </form>

          <div className="flex flex-col gap-4">
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {announcement}
            </p>
            <div className="flex flex-1 flex-col justify-center rounded-3xl bg-navy-900 p-6 text-white sm:p-8">
              {result ? (
                <div>
                  <p className="text-sm font-semibold tracking-wide text-gold-300 uppercase">Estimated monthly EMI</p>
                  <p className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl" data-testid="emi-value">
                    {formatINR(result.emi)}
                  </p>
                  <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl bg-white/[0.06] p-4">
                      <dt className="text-xs text-navy-200">Principal</dt>
                      <dd className="mt-1 text-lg font-bold">{formatINR(principalNumber)}</dd>
                    </div>
                    <div className="rounded-2xl bg-white/[0.06] p-4">
                      <dt className="text-xs text-navy-200">Total interest</dt>
                      <dd className="mt-1 text-lg font-bold" data-testid="emi-interest">
                        {formatINR(result.totalInterest)}
                      </dd>
                    </div>
                    <div className="rounded-2xl bg-white/[0.06] p-4">
                      <dt className="text-xs text-navy-200">Total repayment</dt>
                      <dd className="mt-1 text-lg font-bold" data-testid="emi-total">
                        {formatINR(result.totalPayment)}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-8">
                    <div
                      className="flex h-3 overflow-hidden rounded-full bg-white/10"
                      role="img"
                      aria-label={`Principal is ${(100 - interestShare).toFixed(0)}% and interest is ${interestShare.toFixed(0)}% of total repayment`}
                    >
                      <div className="bg-sky-400" style={{ width: `${100 - interestShare}%` }} />
                      <div className="bg-gold-400" style={{ width: `${interestShare}%` }} />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-navy-100">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-sky-400" aria-hidden="true" /> Principal{' '}
                        {(100 - interestShare).toFixed(1)}%
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-gold-400" aria-hidden="true" /> Interest{' '}
                        {interestShare.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold-400">
                    <Calculator className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-lg font-semibold text-white">Your estimate will appear here</p>
                  <p className="mx-auto mt-2 max-w-xs text-sm text-navy-200">
                    Fill in all three fields and select Calculate EMI.
                  </p>
                </div>
              )}
            </div>

            <Callout tone="warning">
              <p id="emi-disclaimer">{EMI_DISCLAIMER}</p>
            </Callout>
          </div>
        </Container>

        <Container className="mt-10">
          <details className="group rounded-2xl border border-navy-100 bg-white p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
              <Info className="h-4 w-4 text-navy-500" aria-hidden="true" /> How is the EMI calculated?
            </summary>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              <p>We use the standard reducing-balance formula used for most loans:</p>
              <p className="rounded-xl bg-mist px-4 py-3 font-mono text-navy-900">EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)</p>
              <p>
                <strong>P</strong> is the loan amount, <strong>r</strong> is the monthly interest rate (annual rate ÷ 12 ÷
                100) and <strong>n</strong> is the number of monthly instalments. If the rate is 0%, EMI is simply the loan
                amount divided by the number of months.
              </p>
              <p>
                The estimate does not include processing fees, insurance, taxes or other charges, and assumes a fixed rate
                for the full tenure.
              </p>
            </div>
          </details>
        </Container>
      </section>

      <CtaBand
        title="Want help understanding your options?"
        text="Share your requirement and we’ll help you understand eligibility, documents and next steps with lenders."
      />
    </>
  );
}
