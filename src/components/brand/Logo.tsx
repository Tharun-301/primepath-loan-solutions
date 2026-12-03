interface LogoProps {
  /** "light" = for white backgrounds, "dark" = for navy backgrounds */
  tone?: 'light' | 'dark';
  className?: string;
}

/** Original PrimePath mark: a "P" whose bowl opens into a rising gold path. */
export function LogoMark({ tone = 'light', className = 'h-10 w-10' }: LogoProps) {
  const tile = tone === 'light' ? '#0b2447' : '#ffffff';
  const stroke = tone === 'light' ? '#ffffff' : '#0b2447';
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill={tile} />
      <path
        d="M20 48V16h14a10 10 0 0 1 0 20H20"
        fill="none"
        stroke={stroke}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M30 48l14-14" stroke="#c9a54e" strokeWidth="5" strokeLinecap="round" />
      <circle cx="46" cy="32" r="4" fill="#c9a54e" />
    </svg>
  );
}

export function Logo({ tone = 'light', className = '' }: LogoProps) {
  const name = tone === 'light' ? 'text-navy-900' : 'text-white';
  const sub = tone === 'light' ? 'text-navy-500' : 'text-gold-300';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`text-[1.3rem] font-extrabold tracking-tight ${name}`}>
          Prime<span className="text-gold-500">Path</span>
        </span>
        <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.22em] uppercase ${sub}`}>
          Loan Solutions
        </span>
      </span>
    </span>
  );
}
