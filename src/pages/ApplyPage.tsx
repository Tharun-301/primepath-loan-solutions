import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Send } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useValidatedForm } from '../hooks/useValidatedForm';
import { PageHero } from '../components/sections/PageHero';
import { Container } from '../components/ui/Container';
import { buttonClasses } from '../components/ui/Button';
import {
  CheckboxField,
  ErrorSummary,
  RadioCards,
  SelectField,
  TextAreaField,
  TextField,
} from '../components/forms/FormFields';
import { FormSideInfo } from '../components/forms/FormSideInfo';
import { WhatsAppHandoff } from '../components/forms/WhatsAppHandoff';
import {
  employmentTypes,
  loanTypeLabels,
  normaliseIndianMobile,
  parseAmount,
  validateApplyForm,
  type ApplyFormValues,
  type LoanType,
} from '../utils/validation';
import { buildEnquiryMessage, buildWhatsAppLink } from '../utils/whatsapp';
import { formatINR, toLakhCrore } from '../utils/format';

const loanOptions: { value: LoanType; label: string; hint: string }[] = [
  { value: 'personal', label: 'Personal Loan', hint: 'For personal financial needs' },
  { value: 'home', label: 'Home Loan', hint: 'Buy, build, improve or transfer' },
];

export function ApplyPage() {
  usePageMeta(
    'Apply Now | PrimePath Loan Solutions',
    'Send a Personal Loan or Home Loan enquiry to PrimePath Loan Solutions through WhatsApp. We never ask for OTPs, passwords or card details.',
  );
  const [params] = useSearchParams();
  const preset = params.get('type');
  // Re-mount the form when ?type= changes (e.g. clicking "Apply Now" in the header while on /apply?type=home),
  // so the loan-type preselection always matches the URL.
  return <ApplyContent key={preset ?? 'none'} preset={preset} />;
}

function ApplyContent({ preset }: { preset: string | null }) {
  const [handoffLink, setHandoffLink] = useState<string | null>(null);

  const form = useValidatedForm<ApplyFormValues>(
    {
      fullName: '',
      mobile: '',
      email: '',
      city: '',
      loanType: preset === 'personal' || preset === 'home' ? preset : '',
      amount: '',
      employmentType: '',
      message: '',
      consent: false,
    },
    validateApplyForm,
    (v) => {
      const amount = parseAmount(v.amount)!;
      const message = buildEnquiryMessage('Hello PrimePath Loan Solutions, I would like to make a loan enquiry.', [
        ['Name', v.fullName],
        ['Mobile', normaliseIndianMobile(v.mobile)!],
        ['Email', v.email],
        ['City', v.city],
        ['Loan type', loanTypeLabels[v.loanType as LoanType]],
        ['Loan amount required', `${formatINR(amount)} (${toLakhCrore(amount)})`],
        ['Employment type', v.employmentType],
        ['Message', v.message],
      ]);
      const link = buildWhatsAppLink(message);
      window.open(link, '_blank', 'noopener,noreferrer');
      setHandoffLink(link);
    },
  );
  const { values, set, errors } = form;
  const amountPreview = parseAmount(values.amount);

  return (
    <>
      <PageHero
        crumb="Apply Now"
        eyebrow="Apply Now"
        title="Start your loan enquiry"
        description={
          <p>
            Tell us a few details about your Personal Loan or Home Loan requirement. Your details open in WhatsApp, and
            you choose whether to send them to us.
          </p>
        }
      />

      <section className="bg-mist py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          {handoffLink ? (
            <WhatsAppHandoff
              link={handoffLink}
              onReset={() => {
                form.reset();
                setHandoffLink(null);
              }}
            />
          ) : (
            <form
              noValidate
              onSubmit={form.handleSubmit}
              aria-labelledby="apply-form-title"
              className="rounded-3xl border border-navy-100 bg-white p-6 sm:p-8"
            >
              <h2 id="apply-form-title" className="text-xl font-bold">
                Your details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Fields marked <span className="text-red-600">*</span> are required.
              </p>

              <div className="mt-6">
                <ErrorSummary errors={form.errorList} refCallback={form.summaryRef} />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <RadioCards
                    name="loanType"
                    legend="Loan type"
                    options={loanOptions}
                    value={values.loanType}
                    onChange={(v) => set('loanType', v)}
                    error={errors.loanType}
                  />
                </div>
                <TextField
                  id="fullName"
                  label="Full name"
                  required
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => set('fullName', e.target.value)}
                  error={errors.fullName}
                />
                <TextField
                  id="mobile"
                  label="Mobile number"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="10-digit mobile number"
                  value={values.mobile}
                  onChange={(e) => set('mobile', e.target.value)}
                  error={errors.mobile}
                />
                <TextField
                  id="email"
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => set('email', e.target.value)}
                  error={errors.email}
                />
                <TextField
                  id="city"
                  label="City"
                  required
                  autoComplete="address-level2"
                  value={values.city}
                  onChange={(e) => set('city', e.target.value)}
                  error={errors.city}
                />
                <TextField
                  id="amount"
                  label="Loan amount required (₹)"
                  required
                  inputMode="numeric"
                  placeholder="e.g. 500000"
                  value={values.amount}
                  onChange={(e) => set('amount', e.target.value)}
                  error={errors.amount}
                  hint={amountPreview ? `${formatINR(amountPreview)} (${toLakhCrore(amountPreview)})` : 'An approximate amount is fine'}
                />
                <SelectField
                  id="employmentType"
                  label="Employment type"
                  value={values.employmentType}
                  onChange={(e) => set('employmentType', e.target.value)}
                  error={errors.employmentType}
                >
                  <option value="">Select (optional)</option>
                  {employmentTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </SelectField>
                <div className="sm:col-span-2">
                  <TextAreaField
                    id="message"
                    label="Message"
                    maxLength={500}
                    placeholder="Anything you’d like us to know, e.g. purpose of the loan"
                    value={values.message}
                    onChange={(e) => set('message', e.target.value)}
                    error={errors.message}
                    hint={`${values.message.length}/500 · Please don’t include Aadhaar, PAN, card numbers, OTPs or passwords.`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <CheckboxField
                    id="consent"
                    checked={values.consent}
                    onChange={(v) => set('consent', v)}
                    error={errors.consent}
                  >
                    I agree that PrimePath Loan Solutions may contact me about this enquiry on WhatsApp or by phone, and I
                    have read the{' '}
                    <Link to="/privacy-policy" target="_blank" className="font-semibold text-navy-700 underline">
                      Privacy Policy
                    </Link>
                    . I understand PrimePath is a loan assistance service, not a lender, and that approval is not
                    guaranteed.
                  </CheckboxField>
                </div>
              </div>

              <button type="submit" className={buttonClasses({ variant: 'whatsapp', size: 'lg', className: 'mt-8 w-full sm:w-auto' })}>
                <Send className="h-4 w-4" aria-hidden="true" /> Continue to WhatsApp
              </button>
              <p className="mt-3 text-xs text-slate-500">
                Opens WhatsApp in a new tab with your details pre-filled. Your enquiry reaches us only when you tap Send
                in WhatsApp. See our{' '}
                <Link to="/privacy-policy" className="underline">
                  Privacy Policy
                </Link>{' '}
                for how this works.
              </p>
            </form>
          )}

          <FormSideInfo />
        </Container>
      </section>
    </>
  );
}
