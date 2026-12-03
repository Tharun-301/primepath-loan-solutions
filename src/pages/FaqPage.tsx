import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/sections/PageHero';
import { CtaBand } from '../components/sections/CtaBand';
import { Container } from '../components/ui/Container';
import { Accordion } from '../components/ui/Accordion';
import { faqGroups } from '../data/faqs';

export function FaqPage() {
  usePageMeta(
    'FAQs | PrimePath Loan Solutions',
    'Answers to common questions about Personal Loans, Home Loans, EMI estimates, documents and how PrimePath’s loan assistance works.',
  );
  return (
    <>
      <PageHero
        crumb="FAQs"
        eyebrow="Frequently asked questions"
        title="Questions, answered honestly"
        description={<p>Clear answers about our assistance service, and about what only the lender can decide.</p>}
      />
      <section className="bg-mist py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-14">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold tracking-[0.18em] text-navy-500 uppercase">Topics</p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-xl border border-navy-100 bg-white px-4 py-2 text-sm font-medium text-navy-800 hover:border-navy-300 lg:border-transparent lg:bg-transparent lg:hover:bg-white"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-12">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
                <h2 id={`${g.id}-title`} className="text-2xl font-bold">
                  {g.title}
                </h2>
                <div className="mt-5">
                  <Accordion items={g.items} />
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand tone="mist" flushTop title="Still have a question?" text="Ask us on WhatsApp. We’re happy to explain." />
    </>
  );
}
