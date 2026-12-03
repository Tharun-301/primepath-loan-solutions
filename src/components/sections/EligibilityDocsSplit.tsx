import { ArrowRight, FileCheck2, UserCheck } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { CheckList } from '../ui/CheckList';
import { Callout } from '../ui/Callout';

interface Props {
  id: string;
  loanName: string;
  eligibility: readonly string[];
  documents: readonly string[];
  tone?: 'white' | 'mist';
}

/** Two-card eligibility + documents block used on each loan page. */
export function EligibilityDocsSplit({ id, loanName, eligibility, documents, tone = 'mist' }: Props) {
  return (
    <section aria-labelledby={id} className={`${tone === 'mist' ? 'bg-mist' : 'bg-white'} py-20 sm:py-24`}>
      <Container>
        <SectionHeading
          id={id}
          eyebrow="Eligibility & documents"
          title={`What you’ll typically need for a ${loanName}`}
          description="These are common factors and documents. Each lender sets its own requirements and may ask for more."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-navy-100 bg-white p-7 sm:p-8">
            <h3 className="flex items-center gap-3 text-xl font-bold">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              Common eligibility factors
            </h3>
            <CheckList items={eligibility} className="mt-6" />
          </div>
          <div className="rounded-3xl border border-navy-100 bg-white p-7 sm:p-8">
            <h3 className="flex items-center gap-3 text-xl font-bold">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              Common documents
            </h3>
            <CheckList items={documents} className="mt-6" />
          </div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Callout tone="info">Final eligibility, loan amount and document requirements depend on the lender.</Callout>
          <Callout tone="safety">
            Please don’t send documents through this website. Never share OTPs, passwords or card details with anyone,
            including us.
          </Callout>
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/eligibility-documents"
            className="inline-flex items-center gap-2 font-semibold text-navy-700 underline-offset-4 hover:text-navy-900 hover:underline"
          >
            Full eligibility &amp; documents guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
