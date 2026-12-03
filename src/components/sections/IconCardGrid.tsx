import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import type { IconItem } from '../../data/types';

interface IconCardGridProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  items: IconItem[];
  tone?: 'white' | 'mist';
  columns?: 2 | 3 | 4;
  footnote?: string;
}

const colClass = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' };

/** Section with a heading and a grid of icon cards (used for purposes, features, values). */
export function IconCardGrid({ id, eyebrow, title, description, items, tone = 'white', columns = 3, footnote }: IconCardGridProps) {
  const cardBg = tone === 'white' ? 'bg-white hover:bg-mist' : 'bg-white';
  return (
    <section aria-labelledby={id} className={`${tone === 'white' ? 'bg-white' : 'bg-mist'} py-20 sm:py-24`}>
      <Container>
        <SectionHeading id={id} eyebrow={eyebrow} title={title} description={description} />
        <ul className={`mt-14 grid gap-5 ${colClass[columns]}`}>
          {items.map(({ icon: Icon, title: itemTitle, text }) => (
            <li
              key={itemTitle}
              className={`group rounded-2xl border border-navy-100 p-6 transition-colors hover:border-navy-200 ${cardBg}`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700 ring-1 ring-navy-100 transition-colors group-hover:bg-navy-900 group-hover:text-gold-400">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{itemTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ul>
        {footnote && <p className="mt-6 text-center text-xs text-slate-500">{footnote}</p>}
      </Container>
    </section>
  );
}
