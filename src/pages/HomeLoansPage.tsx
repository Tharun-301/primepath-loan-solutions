import { ArrowRight, Check, Home } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/sections/PageHero';
import { LoanHeroAside } from '../components/sections/LoanHeroAside';
import { EligibilityDocsSplit } from '../components/sections/EligibilityDocsSplit';
import { ProcessSection } from '../components/sections/ProcessSection';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaBand } from '../components/sections/CtaBand';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ButtonLink, ExternalButton } from '../components/ui/Button';
import { ChatIcon } from '../components/ui/ChatIcon';
import { assistanceSteps, homeDocuments, homeEligibility, homeFaqs, homeLoanTypes } from '../data/loans';
import { whatsappLinkFor } from '../utils/whatsapp';

export function HomeLoansPage() {
  usePageMeta(
    'Home Loan Assistance | PrimePath Loan Solutions',
    'Home loan assistance for purchase, construction, renovation and balance transfer enquiries. Understand eligibility, documents and the process. Final terms are set by the lender.',
  );
  return (
    <>
      <PageHero
        crumb="Home Loans"
        eyebrow="Home Loans"
        title="Home loan assistance for your home journey"
        description={
          <p>
            Buying, building or improving a home is a big step. We help you understand home loan options, property and
            income documents, and the process lenders follow, so you can apply with confidence.
          </p>
        }
        actions={
          <>
            <ButtonLink to="/apply?type=home" size="lg">
              Apply for a Home Loan <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ExternalButton href={whatsappLinkFor('home')} variant="whatsapp" size="lg">
              <ChatIcon /> Chat on WhatsApp
            </ExternalButton>
          </>
        }
        aside={
          <LoanHeroAside
            icon={Home}
            title="Home loan at a glance"
            points={[
              'Secured by the property being purchased, built or improved',
              'Usually a longer repayment tenure than personal loans',
              'Property goes through the lender’s legal and technical checks',
              'You typically contribute part of the property cost yourself',
            ]}
          />
        }
      />

      <section aria-labelledby="hl-types-title" className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="hl-types-title"
            eyebrow="Home loan assistance"
            title="Four ways we can help with a home loan"
            description="Choose the situation closest to yours. Availability of each option depends on the lender."
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {homeLoanTypes.map(({ icon: Icon, title, text, points, note }) => (
              <li key={title} className="flex flex-col rounded-3xl border border-navy-100 bg-white p-7 sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold">{title}</h3>
                </div>
                <p className="mt-4 leading-relaxed text-slate-600">{text}</p>
                <ul className="mt-5 space-y-2.5">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" strokeWidth={3} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                {note && (
                  <p className="mt-5 rounded-xl bg-gold-100/70 px-3 py-2 text-xs font-medium text-gold-700">{note}</p>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <EligibilityDocsSplit
        id="hl-eligibility-title"
        loanName="Home Loan"
        eligibility={homeEligibility}
        documents={homeDocuments}
      />

      <ProcessSection
        id="hl-process-title"
        eyebrow="Assistance process"
        title="How we help with your home loan enquiry"
        description="We help you get ready. The lender makes the decision."
        steps={assistanceSteps}
      />

      <FaqSection
        id="hl-faq-title"
        title="Home loan questions"
        description="Common questions about home loans and how our assistance works."
        items={homeFaqs}
      />

      <CtaBand
        flushTop
        topic="home"
        applyTo="/apply?type=home"
        title="Planning your home loan?"
        text="Share your requirement on WhatsApp or through our enquiry form, and we’ll help you understand the next steps."
      />
    </>
  );
}
