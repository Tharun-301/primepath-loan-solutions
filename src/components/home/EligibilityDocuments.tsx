import { ArrowRight, CircleCheck, Home, Info, ShieldAlert, Wallet } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { documents, eligibility } from '../../data/home';

const columns = [
  { key: 'personal' as const, title: 'Personal Loans', icon: Wallet },
  { key: 'home' as const, title: 'Home Loans', icon: Home },
];

export function EligibilityDocuments() {
  return (
    <section aria-labelledby="eligibility-title" className="bg-mist py-20 sm:py-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          {/* Eligibility */}
          <div>
            <SectionHeading
              id="eligibility-title"
              align="left"
              eyebrow="Eligibility overview"
              title="What lenders commonly look at"
              description="Every lender sets its own criteria. These are the factors most often considered."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {columns.map(({ key, title, icon: Icon }) => (
                <div key={key} className="rounded-2xl border border-navy-100 bg-white p-6">
                  <h3 className="flex items-center gap-2.5 text-base font-bold">
                    <Icon className="h-5 w-5 text-navy-500" aria-hidden="true" />
                    {title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {eligibility[key].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Final eligibility, loan amount and terms depend on the lender’s policies and assessment.
            </p>
          </div>

          {/* Documents */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Required documents"
              title="Documents you may need"
              description="Keeping these ready usually makes the process smoother. The exact list depends on the lender."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {documents.map(({ icon: Icon, title, text, tag }) => (
                <li key={title} className="flex gap-4 rounded-2xl border border-navy-100 bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="flex flex-wrap items-center gap-2 text-sm font-bold">
                      {title}
                      {tag && (
                        <span className="rounded-full bg-gold-100 px-2 py-0.5 text-[0.65rem] font-semibold text-gold-700">
                          {tag}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>
                Please don’t send documents through this website. Never share OTPs, passwords or card details with
                anyone, including us.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/eligibility-documents"
            className="inline-flex items-center gap-2 font-semibold text-navy-700 underline-offset-4 hover:text-navy-900 hover:underline"
          >
            View full eligibility &amp; document details <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
