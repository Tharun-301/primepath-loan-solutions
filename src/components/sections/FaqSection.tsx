import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Accordion, type AccordionItem } from '../ui/Accordion';

interface FaqSectionProps {
  id: string;
  title?: string;
  description?: string;
  items: AccordionItem[];
  showAllLink?: boolean;
  tone?: 'white' | 'mist';
}

export function FaqSection({
  id,
  title = 'Questions, answered honestly',
  description = 'Straight answers about what we do, and what only the lender can decide.',
  items,
  showAllLink = true,
  tone = 'white',
}: FaqSectionProps) {
  return (
    <section aria-labelledby={id} className={`${tone === 'white' ? 'bg-white' : 'bg-mist'} py-20 sm:py-24`}>
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading id={id} align="left" eyebrow="FAQs" title={title} description={description} />
          {showAllLink && (
            <Link
              to="/faq"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-navy-700 underline-offset-4 hover:text-navy-900 hover:underline"
            >
              See all FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
        <Accordion items={items} />
      </Container>
    </section>
  );
}
