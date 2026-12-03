import { Briefcase, FileCheck2, Home, UserCheck, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/sections/PageHero';
import { CtaBand } from '../components/sections/CtaBand';
import { Container } from '../components/ui/Container';
import { CheckList } from '../components/ui/CheckList';
import { Callout } from '../components/ui/Callout';
import { homeDocuments, homeEligibility, personalDocuments, personalEligibility } from '../data/loans';

const applicantNotes = [
  {
    icon: Briefcase,
    title: 'If you are salaried',
    items: ['Recent salary slips', 'Bank statements showing salary credits', 'Employment details, if requested by the lender'],
  },
  {
    icon: UserCheck,
    title: 'If you are self-employed',
    items: [
      'Income tax returns for recent years',
      'Business or professional income records',
      'Business bank statements and proof of business, if requested',
    ],
  },
];

function LoanBlock({
  id,
  icon: Icon,
  title,
  intro,
  eligibility,
  documents,
  tone,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  intro: string;
  eligibility: readonly string[];
  documents: readonly string[];
  tone: 'white' | 'mist';
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${tone === 'white' ? 'bg-white' : 'bg-mist'} scroll-mt-24 py-20 sm:py-24`}>
      <Container>
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
          <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </div>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">{intro}</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-navy-100 bg-white p-7 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-xl font-bold">
              <UserCheck className="h-5 w-5 text-navy-500" aria-hidden="true" /> Common eligibility factors
            </h3>
            <CheckList items={eligibility} className="mt-6" />
          </div>
          <div className="rounded-3xl border border-navy-100 bg-white p-7 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-xl font-bold">
              <FileCheck2 className="h-5 w-5 text-navy-500" aria-hidden="true" /> Common document categories
            </h3>
            <CheckList items={documents} className="mt-6" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function EligibilityDocumentsPage() {
  usePageMeta(
    'Eligibility & Documents | PrimePath Loan Solutions',
    'Common eligibility factors and document categories for Personal Loans and Home Loans. Final requirements depend on the lender.',
  );
  return (
    <>
      <PageHero
        crumb="Eligibility & Documents"
        eyebrow="Eligibility & Documents"
        title="Know what lenders typically look for"
        description={
          <p>
            A quick guide to common eligibility factors and documents for Personal Loans and Home Loans. Final
            eligibility and document requirements depend on the lender.
          </p>
        }
        actions={
          <nav aria-label="Jump to section" className="flex flex-wrap gap-3">
            <a href="#personal" className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:border-navy-900">
              <Wallet className="h-4 w-4" aria-hidden="true" /> Personal Loans
            </a>
            <a href="#home" className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:border-navy-900">
              <Home className="h-4 w-4" aria-hidden="true" /> Home Loans
            </a>
          </nav>
        }
      />

      <section className="bg-white pt-12">
        <Container className="grid gap-4 lg:grid-cols-2">
          <Callout tone="info" title="Requirements vary by lender">
            Each bank or financial institution sets its own criteria and may ask for additional documents. Meeting these
            factors does not guarantee approval.
          </Callout>
          <Callout tone="safety" title="Keep your documents safe">
            Please don’t upload or send documents through this website. Share documents only through the lender’s
            official process. Never share OTPs, passwords or card details with anyone.
          </Callout>
        </Container>
      </section>

      <LoanBlock
        id="personal"
        icon={Wallet}
        tone="white"
        title="Personal Loans"
        intro="Lenders mainly assess your income, repayment capacity and credit history, since personal loans are usually unsecured."
        eligibility={personalEligibility}
        documents={personalDocuments}
      />

      <LoanBlock
        id="home"
        icon={Home}
        tone="mist"
        title="Home Loans"
        intro="Along with your income and credit history, lenders also check the property’s legal title and value."
        eligibility={homeEligibility}
        documents={homeDocuments}
      />

      <section aria-labelledby="applicant-title" className="bg-white py-20 sm:py-24">
        <Container>
          <h2 id="applicant-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Income documents by applicant type
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">These generally apply to both Personal Loans and Home Loans.</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {applicantNotes.map(({ icon: Icon, title, items }) => (
              <div key={title} className="rounded-3xl border border-navy-100 bg-mist p-7 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-xl font-bold">
                  <Icon className="h-5 w-5 text-navy-500" aria-hidden="true" /> {title}
                </h3>
                <CheckList items={items} className="mt-5" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        flushTop
        title="Not sure if you’re eligible?"
        text="Share your requirement and we’ll help you understand the common factors lenders consider. Final eligibility is decided by the lender."
      />
    </>
  );
}
