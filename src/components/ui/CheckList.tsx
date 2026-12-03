import { CircleCheck } from 'lucide-react';

export function CheckList({ items, className = '' }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
