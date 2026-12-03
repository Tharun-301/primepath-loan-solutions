import type { ReactNode } from 'react';
import { Info, ShieldAlert, TriangleAlert } from 'lucide-react';

const styles = {
  info: { box: 'border-sky-200 bg-sky-50 text-sky-950', icon: Info },
  warning: { box: 'border-amber-200 bg-amber-50 text-amber-950', icon: TriangleAlert },
  safety: { box: 'border-amber-200 bg-amber-50 text-amber-950', icon: ShieldAlert },
} as const;

export function Callout({
  tone = 'info',
  title,
  children,
  className = '',
}: {
  tone?: keyof typeof styles;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const { box, icon: Icon } = styles[tone];
  return (
    <div className={`flex gap-3 rounded-2xl border p-4 text-sm leading-relaxed sm:p-5 ${box} ${className}`}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div className={title ? 'mt-1' : ''}>{children}</div>
      </div>
    </div>
  );
}
