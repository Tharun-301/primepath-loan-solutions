import type { ReactNode } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'gold' | 'whatsapp' | 'outline' | 'outline-light' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 select-none whitespace-nowrap';

const variants: Record<Variant, string> = {
  primary: 'bg-navy-900 text-white hover:bg-navy-700 shadow-sm',
  gold: 'bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-sm',
  whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-dark shadow-sm',
  outline: 'border border-navy-200 bg-white text-navy-900 hover:border-navy-900 hover:bg-navy-50',
  'outline-light': 'border border-white/40 text-white hover:bg-white/10 hover:border-white',
  ghost: 'text-navy-800 hover:bg-navy-50',
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-6 text-base',
};

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

export function buttonClasses({ variant = 'primary', size = 'md', className = '' }: Omit<CommonProps, 'children'>) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

/** Internal navigation styled as a button. */
export function ButtonLink({ to, ...props }: CommonProps & { to: string }) {
  return (
    <Link to={to} className={buttonClasses(props)}>
      {props.children}
    </Link>
  );
}

/** External link (e.g. WhatsApp) styled as a button. Opens in a new tab. */
export function ExternalButton({
  href,
  ariaLabel,
  ...props
}: CommonProps & { href: string; ariaLabel?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} className={buttonClasses(props)}>
      {props.children}
    </a>
  );
}
