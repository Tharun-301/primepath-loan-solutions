import { Container } from '../ui/Container';
import type { IconItem } from '../../data/types';

interface ProcessSectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
  steps: IconItem[];
}

/** Dark numbered-steps section. The final step is always highlighted as the lender's decision. */
export function ProcessSection({ id, eyebrow = 'How it works', title, description, steps }: ProcessSectionProps) {
  return (
    <section aria-labelledby={id} className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-navy-600/30 blur-3xl"
      />
      <Container className="relative">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">
            <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id={id} className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-200 sm:text-lg">{description}</p>
        </div>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title: stepTitle, text }, i) => {
            const isLender = i === steps.length - 1;
            return (
              <li
                key={stepTitle}
                className={`relative rounded-2xl border p-6 ${
                  isLender ? 'border-gold-500/40 bg-gold-500/[0.06]' : 'border-white/10 bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-3xl font-extrabold text-white/15" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">
                  <span className="sr-only">Step {i + 1}: </span>
                  {stepTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-200">{text}</p>
                {isLender && (
                  <p className="mt-4 inline-block rounded-full bg-gold-500/15 px-3 py-1 text-[0.7rem] font-semibold text-gold-300">
                    Decided by the lender
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
