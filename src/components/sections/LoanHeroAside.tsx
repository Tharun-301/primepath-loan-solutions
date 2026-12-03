import type { LucideIcon } from 'lucide-react';
import { Info } from 'lucide-react';

/** Compact summary card shown beside the hero on loan pages. */
export function LoanHeroAside({ icon: Icon, title, points }: { icon: LucideIcon; title: string; points: string[] }) {
  return (
    <aside className="relative overflow-hidden rounded-3xl bg-navy-900 p-7 text-white shadow-[0_30px_60px_-25px_rgb(11_36_71/0.55)] sm:p-8">
      <div aria-hidden="true" className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gold-500/20 blur-2xl" />
      <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold-400">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="relative mt-5 text-xl font-bold text-white">{title}</h2>
      <ul className="relative mt-4 space-y-3">
        {points.map((p) => (
          <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-navy-100">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
      <p className="relative mt-6 flex gap-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-navy-200">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Interest rates, fees, loan amount and approval are decided by the lender.
      </p>
    </aside>
  );
}
