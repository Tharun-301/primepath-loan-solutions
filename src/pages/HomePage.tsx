import { usePageMeta } from '../hooks/usePageMeta';
import { Hero } from '../components/home/Hero';
import { Services } from '../components/home/Services';
import { EligibilityDocuments } from '../components/home/EligibilityDocuments';
import { IconCardGrid } from '../components/sections/IconCardGrid';
import { ProcessSection } from '../components/sections/ProcessSection';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaBand } from '../components/sections/CtaBand';
import { homeFaqs, processSteps, whyChoose } from '../data/home';

export function HomePage() {
  usePageMeta(
    'PrimePath Loan Solutions | Personal Loan & Home Loan Assistance',
    'PrimePath Loan Solutions helps you explore Personal Loan and Home Loan options, understand eligibility and documents, and connect with lenders. Final approval and terms are decided by the lender.',
  );
  return (
    <>
      <Hero />
      <Services />
      <IconCardGrid
        id="why-title"
        eyebrow="Why PrimePath"
        title="Guidance you can trust, at every step"
        description="Taking a loan is an important decision. Our job is to make the process clearer, not to make promises only a lender can keep."
        items={whyChoose}
      />
      <ProcessSection
        id="process-title"
        title="A simple, four-step assistance process"
        description="We help you get ready. The lender makes the decision."
        steps={processSteps}
      />
      <EligibilityDocuments />
      <FaqSection id="faq-title" items={homeFaqs} />
      <CtaBand flushTop />
    </>
  );
}
