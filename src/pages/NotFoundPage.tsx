import { ArrowLeft, Compass } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { ButtonLink } from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Page not found | PrimePath Loan Solutions', 'The page you are looking for could not be found.');
  return (
    <section className="bg-mist py-24 sm:py-32">
      <Container className="max-w-2xl text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 text-sm font-bold tracking-[0.18em] text-navy-500 uppercase">Error 404</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">We couldn’t find that page</h1>
        <p className="mt-4 text-slate-600">The link may be broken or the page may have moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
          </ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
