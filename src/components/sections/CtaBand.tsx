import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { ButtonLink, ExternalButton } from '../ui/Button';
import { ChatIcon } from '../ui/ChatIcon';
import { whatsappLinkFor, type EnquiryTopic } from '../../utils/whatsapp';

interface CtaBandProps {
  title?: string;
  text?: string;
  topic?: EnquiryTopic;
  applyTo?: string;
  tone?: 'white' | 'mist';
  /** Remove top padding when following a section with the same background */
  flushTop?: boolean;
}

export function CtaBand({
  title = 'Ready to explore your loan options?',
  text = 'Send us a message on WhatsApp or share your requirement through our enquiry form. We’ll help you understand the next steps.',
  topic = 'general',
  applyTo = '/apply',
  tone = 'white',
  flushTop = false,
}: CtaBandProps) {
  return (
    <section
      aria-labelledby="cta-title"
      className={`${tone === 'white' ? 'bg-white' : 'bg-mist'} pb-20 sm:pb-24 ${flushTop ? '' : 'pt-20 sm:pt-24'}`}
    >
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl" />
            <div className="absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-100 sm:text-lg">{text}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ExternalButton href={whatsappLinkFor(topic)} variant="whatsapp" size="lg">
                <ChatIcon /> Chat on WhatsApp
              </ExternalButton>
              <ButtonLink to={applyTo} variant="gold" size="lg">
                Apply Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
            <p className="mt-6 text-xs text-navy-200">
              Final approval, interest rates, eligibility, fees and terms are determined by the lender.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
