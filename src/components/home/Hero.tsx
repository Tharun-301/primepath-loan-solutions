import { ArrowRight, Home, Wallet } from 'lucide-react';
import { Container } from '../ui/Container';
import { ButtonLink, ExternalButton } from '../ui/Button';
import { ChatIcon } from '../ui/ChatIcon';
import { HeroIllustration } from './HeroIllustration';
import { heroPoints } from '../../data/home';
import { whatsappLinkFor } from '../../utils/whatsapp';

const quickOptions = [
  { topic: 'personal' as const, label: 'Personal Loan', hint: 'For personal financial needs', icon: Wallet },
  { topic: 'home' as const, label: 'Home Loan', hint: 'Buy, build or improve a home', icon: Home },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      {/* soft background accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-sky-100/60 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-mist to-transparent" />
      </div>

      <Container className="relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-gold-100/60 px-3.5 py-1.5 text-xs font-semibold text-gold-700">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
            Loan assistance for Personal &amp; Home Loans
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[2.35rem] leading-[1.1] font-extrabold tracking-tight sm:text-5xl lg:text-[3.5rem]"
          >
            Your clear path to the right{' '}
            <span className="relative whitespace-nowrap text-navy-600">
              <span className="relative z-10">Personal</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-3 w-full text-gold-400"
              >
                <path d="M2 9 C 60 2, 140 2, 198 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>{' '}
            or <span className="text-navy-600">Home Loan</span>.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            PrimePath Loan Solutions helps you understand your options, check common eligibility factors and prepare
            your documents before you apply with a lender. Simple guidance, honest answers.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ExternalButton href={whatsappLinkFor('general')} variant="whatsapp" size="lg">
              <ChatIcon /> Enquire on WhatsApp
            </ExternalButton>
            <ButtonLink to="/emi-calculator" variant="outline" size="lg">
              Calculate your EMI <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <ul className="mt-9 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {heroPoints.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5 text-sm leading-snug text-slate-600">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-navy-500" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-25px_rgb(11_36_71/0.55)] ring-1 ring-navy-900/10">
            <HeroIllustration className="block h-auto w-full" />
          </div>

          {/* Quick WhatsApp enquiry card */}
          <div className="relative z-10 mx-3 -mt-8 rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_20px_45px_-20px_rgb(11_36_71/0.45)] sm:mx-8 sm:-mt-16 lg:absolute lg:-bottom-10 lg:-left-10 lg:mx-0 lg:mt-0 lg:w-80">
            <p className="text-sm font-bold text-navy-900">What can we help you with?</p>
            <ul className="mt-3 space-y-2">
              {quickOptions.map(({ topic, label, hint, icon: Icon }) => (
                <li key={topic}>
                  <a
                    href={whatsappLinkFor(topic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-navy-100 p-3 transition-colors hover:border-navy-300 hover:bg-mist"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-navy-900">{label}</span>
                      <span className="block text-xs text-slate-500">{hint}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-navy-300 transition-transform group-hover:translate-x-0.5 group-hover:text-navy-700"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.7rem] leading-snug text-slate-500">
              Opens WhatsApp with a pre-filled message. It reaches us only when you tap Send.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
