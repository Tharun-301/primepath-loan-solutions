import { ChevronDown } from 'lucide-react';

export interface AccordionItem {
  q: string;
  a: string;
}

/** Accessible accordion built on native <details>/<summary> (keyboard support built in). */
export function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="divide-y divide-navy-100 overflow-hidden rounded-2xl border border-navy-100 bg-white">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left font-semibold text-navy-900 transition-colors hover:bg-mist sm:px-6 [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown
              className="h-5 w-5 shrink-0 text-navy-500 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
