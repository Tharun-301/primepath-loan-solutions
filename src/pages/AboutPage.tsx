import { Check, X } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/sections/PageHero';
import { IconCardGrid } from '../components/sections/IconCardGrid';
import { ProcessSection } from '../components/sections/ProcessSection';
import { CtaBand } from '../components/sections/CtaBand';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { whyChoose } from '../data/home';
import { assistanceSteps } from '../data/loans';
import { site } from '../data/site';

const weDo = [
  'Help you understand Personal Loan and Home Loan options',
  'Explain common eligibility factors in simple language',
  'Help you prepare a checklist of commonly required documents',
  'Help you explore available loan options and prepare your application',
  'Stay reachable on WhatsApp for your questions',
];

const weDont = [
  'Lend money or decide on loan approval',
  'Set interest rates, fees or loan amounts',
  'Guarantee approval, amounts or timelines',
  'Ask for OTPs, passwords, PINs or card details',
  'Offer any loan types other than Personal Loans and Home Loans',
];

export function AboutPage() {
  usePageMeta(
    'About Us | PrimePath Loan Solutions',
    'PrimePath Loan Solutions is a loan assistance service that helps customers explore Personal Loan and Home Loan options. We are not a bank or lender.',
  );
  return (
    <>
      <PageHero
        crumb="About Us"
        eyebrow="About PrimePath"
        title="A clearer path to the right loan"
        description={
          <>
            <p>
              {site.name} is a loan assistance service. We help customers who want to explore and apply for Personal
              Loans and Home Loans with banks and financial institutions.
            </p>
            <p className="mt-3 text-base text-slate-500">{site.tagline}</p>
          </>
        }
      />

      <section aria-labelledby="model-title" className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="model-title"
            eyebrow="Our assistance model"
            title="What we do, and what the lender does"
            description="Being clear about roles builds trust. Here is exactly where our assistance starts and stops."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-navy-100 bg-white p-7 sm:p-8">
              <h3 className="text-xl font-bold">PrimePath helps you</h3>
              <ul className="mt-6 space-y-3.5">
                {weDo.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-slate-700">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-400">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-navy-100 bg-mist p-7 sm:p-8">
              <h3 className="text-xl font-bold">PrimePath does not</h3>
              <ul className="mt-6 space-y-3.5">
                {weDont.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-slate-700">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-navy-100">
                      <X className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-slate-500">{site.disclaimer}</p>
        </Container>
      </section>

      <ProcessSection
        id="about-process-title"
        title="How our assistance works"
        description="We help you get ready. The lender makes the decision."
        steps={assistanceSteps}
      />

      <IconCardGrid
        id="values-title"
        tone="mist"
        eyebrow="Our principles"
        title="How we work with every customer"
        items={whyChoose}
      />

      <CtaBand tone="mist" flushTop />
    </>
  );
}
