import { ArrowRight, Wallet } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/sections/PageHero';
import { LoanHeroAside } from '../components/sections/LoanHeroAside';
import { IconCardGrid } from '../components/sections/IconCardGrid';
import { EligibilityDocsSplit } from '../components/sections/EligibilityDocsSplit';
import { ProcessSection } from '../components/sections/ProcessSection';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaBand } from '../components/sections/CtaBand';
import { ButtonLink, ExternalButton } from '../components/ui/Button';
import { ChatIcon } from '../components/ui/ChatIcon';
import {
  assistanceSteps,
  personalDocuments,
  personalEligibility,
  personalFaqs,
  personalFeatures,
  personalPurposes,
} from '../data/loans';
import { whatsappLinkFor } from '../utils/whatsapp';

export function PersonalLoansPage() {
  usePageMeta(
    'Personal Loan Assistance | PrimePath Loan Solutions',
    'Understand personal loans, common uses, eligibility and documents. PrimePath Loan Solutions helps you explore options and prepare your application. Final terms are set by the lender.',
  );
  return (
    <>
      <PageHero
        crumb="Personal Loans"
        eyebrow="Personal Loans"
        title="Personal loan assistance, explained simply"
        description={
          <p>
            A personal loan can help with planned or unexpected personal expenses. We help you understand how personal
            loans work, what lenders typically look for, and how to prepare before you apply.
          </p>
        }
        actions={
          <>
            <ButtonLink to="/apply?type=personal" size="lg">
              Apply for a Personal Loan <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ExternalButton href={whatsappLinkFor('personal')} variant="whatsapp" size="lg">
              <ChatIcon /> Chat on WhatsApp
            </ExternalButton>
          </>
        }
        aside={
          <LoanHeroAside
            icon={Wallet}
            title="Personal loan at a glance"
            points={[
              'Usually unsecured: no property or gold pledged in most cases',
              'Repaid in monthly EMIs over a tenure agreed with the lender',
              'Can be used for a range of personal needs',
              'Approval depends on income, credit history and existing obligations',
            ]}
          />
        }
      />

      <IconCardGrid
        id="purposes-title"
        eyebrow="Common purposes"
        title="What people use personal loans for"
        description="Personal loans are flexible. These are some common reasons customers enquire with us."
        items={personalPurposes}
      />

      <IconCardGrid
        id="features-title"
        tone="mist"
        columns={4}
        eyebrow="Key features"
        title="Features and possible benefits"
        description="Typical features of personal loans. Actual features and terms vary between lenders."
        items={personalFeatures}
        footnote="Features listed are general in nature and are not offers. The lender’s sanction letter and loan agreement are final."
      />

      <EligibilityDocsSplit
        id="pl-eligibility-title"
        tone="white"
        loanName="Personal Loan"
        eligibility={personalEligibility}
        documents={personalDocuments}
      />

      <ProcessSection
        id="pl-process-title"
        eyebrow="Assistance process"
        title="How we help with your personal loan enquiry"
        description="We help you get ready. The lender makes the decision."
        steps={assistanceSteps}
      />

      <FaqSection
        id="pl-faq-title"
        title="Personal loan questions"
        description="Common questions about personal loans and how our assistance works."
        items={personalFaqs}
      />

      <CtaBand
        flushTop
        topic="personal"
        applyTo="/apply?type=personal"
        title="Interested in a personal loan?"
        text="Share your requirement on WhatsApp or through our enquiry form, and we’ll help you understand the next steps."
      />
    </>
  );
}
