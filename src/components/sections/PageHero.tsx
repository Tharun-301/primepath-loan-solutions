import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { Container } from '../ui/Container';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: ReactNode;
  /** Current page label for the breadcrumb */
  crumb: string;
  actions?: ReactNode;
  aside?: ReactNode;
}

/** Shared top-of-page banner for inner pages: breadcrumb, H1, intro and optional actions/aside. */
export function PageHero({ eyebrow, title, description, crumb, actions, aside }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-navy-100 bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[26rem] w-[26rem] rounded-full bg-sky-100/60 blur-3xl" />
        <div className="absolute -right-32 -bottom-48 h-[22rem] w-[22rem] rounded-full bg-gold-100/70 blur-3xl" />
      </div>
      <Container className={`relative py-12 sm:py-16 ${aside ? 'grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]' : ''}`}>
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <li>
                <Link to="/" className="hover:text-navy-900 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-navy-700">
                {crumb}
              </li>
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-navy-500 uppercase">
            <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          <div className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{description}</div>
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
        </div>
        {aside}
      </Container>
    </section>
  );
}
