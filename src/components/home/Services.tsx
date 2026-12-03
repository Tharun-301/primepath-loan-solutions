import { ArrowRight, Check, Home, Layers, Wallet } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { ButtonLink, ExternalButton } from '../ui/Button';
import { ChatIcon } from '../ui/ChatIcon';
import { services } from '../../data/home';
import { whatsappLinkFor } from '../../utils/whatsapp';

const cards = [
  { key: 'personal' as const, icon: Wallet, accent: 'from-sky-100 to-white' },
  { key: 'home' as const, icon: Home, accent: 'from-gold-100 to-white' },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" className="bg-mist py-20 sm:py-24 lg:pt-32">
      <Container>
        <SectionHeading
          id="services-title"
          eyebrow="Our services"
          title="Two loan types. Focused guidance."
          description="We assist customers who want to explore and apply for Personal Loans and Home Loans with banks and financial institutions."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {cards.map(({ key, icon: Icon, accent }) => {
            const s = services[key];
            return (
              <article
                key={key}
                className="relative flex flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white p-7 shadow-[0_1px_2px_rgb(11_36_71/0.04)] sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className={`absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${accent}`}
                />
                <div className="relative flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                </div>
                <p className="relative mt-5 leading-relaxed text-slate-600">{s.summary}</p>

                <p className="relative mt-6 text-xs font-bold tracking-[0.16em] text-navy-500 uppercase">
                  Commonly used for
                </p>
                <ul className="relative mt-3 grid gap-2.5 sm:grid-cols-2">
                  {s.uses.map((use) => (
                    <li key={use} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" strokeWidth={3} aria-hidden="true" />
                      {use}
                    </li>
                  ))}
                </ul>
                {key === 'home' && (
                  <p className="relative mt-3 text-xs text-slate-500">
                    *Balance transfer availability and terms are subject to lender verification.
                  </p>
                )}

                <div className="relative mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                  <ButtonLink to={s.to}>
                    Explore {s.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ExternalButton
                    href={whatsappLinkFor(key)}
                    variant="outline"
                    ariaLabel={`Enquire about ${s.title} on WhatsApp (opens in a new tab)`}
                  >
                    <ChatIcon className="h-5 w-5 text-whatsapp" /> Enquire on WhatsApp
                  </ExternalButton>
                </div>
              </article>
            );
          })}
        </div>

        {/* Debt-consolidation highlight — theme drawn from the reference material, stated carefully */}
        <div className="mt-6 flex flex-col gap-5 rounded-3xl bg-navy-900 p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-gold-400">
            <Layers className="h-7 w-7" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white">Juggling multiple EMIs?</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-navy-100">
              Some borrowers use a personal loan to combine existing debts into a single monthly EMI. Whether this
              helps depends on the new loan’s rate, fees and tenure, so we help you understand the numbers before you
              decide. Approval is subject to the lender’s assessment.
            </p>
          </div>
          <ButtonLink to="/emi-calculator" variant="gold" className="shrink-0">
            Estimate an EMI
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
