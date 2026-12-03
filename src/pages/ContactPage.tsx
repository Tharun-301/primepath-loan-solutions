import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Send } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useValidatedForm } from '../hooks/useValidatedForm';
import { PageHero } from '../components/sections/PageHero';
import { Container } from '../components/ui/Container';
import { ChatIcon } from '../components/ui/ChatIcon';
import { buttonClasses } from '../components/ui/Button';
import { CheckboxField, ErrorSummary, SelectField, TextAreaField, TextField } from '../components/forms/FormFields';
import { WhatsAppHandoff } from '../components/forms/WhatsAppHandoff';
import { site } from '../data/site';
import { normaliseIndianMobile, validateContactForm, type ContactFormValues } from '../utils/validation';
import { buildEnquiryMessage, buildWhatsAppLink, whatsappLinkFor } from '../utils/whatsapp';

const topicLabels = { personal: 'Personal Loan', home: 'Home Loan', general: 'General enquiry' } as const;

export function ContactPage() {
  usePageMeta(
    'Contact Us | PrimePath Loan Solutions',
    'Contact PrimePath Loan Solutions on WhatsApp for Personal Loan and Home Loan assistance enquiries.',
  );
  const [handoffLink, setHandoffLink] = useState<string | null>(null);

  const form = useValidatedForm<ContactFormValues>(
    { fullName: '', mobile: '', topic: '', message: '', consent: false },
    validateContactForm,
    (v) => {
      const message = buildEnquiryMessage('Hello PrimePath Loan Solutions, I have a question.', [
        ['Name', v.fullName],
        ['Mobile', normaliseIndianMobile(v.mobile)!],
        ['Topic', v.topic ? topicLabels[v.topic] : ''],
        ['Message', v.message],
      ]);
      const link = buildWhatsAppLink(message);
      window.open(link, '_blank', 'noopener,noreferrer');
      setHandoffLink(link);
    },
  );
  const { values, set, errors } = form;

  return (
    <>
      <PageHero
        crumb="Contact Us"
        eyebrow="Contact Us"
        title="Talk to PrimePath"
        description={
          <p>
            We assist customers with Personal Loan and Home Loan enquiries. The quickest way to reach us is on WhatsApp.
          </p>
        }
      />

      <section className="bg-mist py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <div className="rounded-3xl bg-navy-900 p-6 text-white sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                <ChatIcon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-white">WhatsApp</h2>
              <p className="mt-1 text-2xl font-bold tracking-wide text-gold-300">{site.whatsapp.display}</p>
              <p className="mt-3 text-sm leading-relaxed text-navy-100">
                Send us a message on WhatsApp and we’ll get back to you there.
              </p>
              <a
                href={whatsappLinkFor('general')}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: 'whatsapp', size: 'lg', className: 'mt-6 w-full' })}
              >
                <ChatIcon /> Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-3xl border border-navy-100 bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold">What we can help with</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                PrimePath Loan Solutions is a loan assistance service. We help you explore Personal Loan and Home Loan
                options, understand eligibility and documents, and prepare your application. We are not a bank or lender,
                and the lender makes the final decision.
              </p>
              <div className="mt-4 flex flex-col gap-2 text-sm font-semibold">
                <Link to="/personal-loans" className="inline-flex items-center gap-2 text-navy-700 hover:underline">
                  Personal Loans <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/home-loans" className="inline-flex items-center gap-2 text-navy-700 hover:underline">
                  Home Loans <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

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
              aria-labelledby="contact-form-title"
              className="rounded-3xl border border-navy-100 bg-white p-6 sm:p-8"
            >
              <h2 id="contact-form-title" className="text-xl font-bold">
                Send us a message
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your message opens in WhatsApp for you to send. This website does not store it.
              </p>
              <div className="mt-6">
                <ErrorSummary errors={form.errorList} refCallback={form.summaryRef} />
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <TextField
                  id="contact-name"
                  label="Your name"
                  required
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => set('fullName', e.target.value)}
                  error={errors.fullName}
                />
                <TextField
                  id="contact-mobile"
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
                <div className="sm:col-span-2">
                  <SelectField
                    id="contact-topic"
                    label="Enquiry about"
                    required
                    value={values.topic}
                    onChange={(e) => set('topic', e.target.value as ContactFormValues['topic'])}
                    error={errors.topic}
                  >
                    <option value="">Select a topic</option>
                    <option value="personal">Personal Loan</option>
                    <option value="home">Home Loan</option>
                    <option value="general">General enquiry</option>
                  </SelectField>
                </div>
                <div className="sm:col-span-2">
                  <TextAreaField
                    id="contact-message"
                    label="Message"
                    required
                    maxLength={500}
                    value={values.message}
                    onChange={(e) => set('message', e.target.value)}
                    error={errors.message}
                    hint={`${values.message.length}/500 · Please don’t include Aadhaar, PAN, card numbers, OTPs or passwords.`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <CheckboxField
                    id="contact-consent"
                    checked={values.consent}
                    onChange={(v) => set('consent', v)}
                    error={errors.consent}
                  >
                    I agree that PrimePath Loan Solutions may contact me about this message, and I have read the{' '}
                    <Link to="/privacy-policy" target="_blank" className="font-semibold text-navy-700 underline">
                      Privacy Policy
                    </Link>
                    .
                  </CheckboxField>
                </div>
              </div>
              <button type="submit" className={buttonClasses({ variant: 'whatsapp', size: 'lg', className: 'mt-8 w-full sm:w-auto' })}>
                <Send className="h-4 w-4" aria-hidden="true" /> Continue to WhatsApp
              </button>
            </form>
          )}
        </Container>
      </section>
    </>
  );
}
