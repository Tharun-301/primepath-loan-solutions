import type { ReactNode } from 'react';
import { FileWarning } from 'lucide-react';
import { usePageMeta } from '../../hooks/usePageMeta';
import { PageHero } from './PageHero';
import { Container } from '../ui/Container';
import { site } from '../../data/site';

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

/** Shared layout for Privacy Policy, Terms and Disclaimer. */
export function LegalPage({
  title,
  metaDescription,
  intro,
  sections,
}: {
  title: string;
  metaDescription: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  usePageMeta(`${title} | ${site.name}`, metaDescription);
  return (
    <>
      <PageHero crumb={title} eyebrow="Legal" title={title} description={intro} />
      <section className="bg-white py-14 sm:py-16">
        <Container className="max-w-3xl">
          {site.legalReviewPending && (
            <div role="note" className="mb-10 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
              <FileWarning className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>
                <strong>Draft document.</strong> This page is a draft prepared for review. It will be finalised after the
                business details are confirmed and the text has been reviewed by a qualified professional.
              </p>
            </div>
          )}
          <p className="text-sm text-slate-500">Last updated: {site.legalLastUpdated}</p>
          <div className="mt-8 space-y-10">
            {sections.map((s, i) => (
              <section key={s.heading} aria-labelledby={`legal-${i}`}>
                <h2 id={`legal-${i}`} className="text-xl font-bold">
                  {i + 1}. {s.heading}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-slate-700 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
