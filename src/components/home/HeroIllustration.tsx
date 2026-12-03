/**
 * Original PrimePath illustration: a winding path leading to a modern home.
 * Pure SVG — no stock imagery, no third-party branding, scales without blur.
 */
export function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 440" className={className} role="img" aria-labelledby="hero-ill-title">
      <title id="hero-ill-title">Illustration of a path leading to a modern home</title>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16396b" />
          <stop offset="1" stopColor="#0b2447" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7cc4ef" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7cc4ef" stopOpacity="0" />
        </radialGradient>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#ffffff" fillOpacity="0.08" />
        </pattern>
      </defs>

      <rect width="520" height="440" fill="url(#sky)" />
      <rect width="520" height="440" fill="url(#dots)" />
      <circle cx="390" cy="110" r="150" fill="url(#glow)" />
      <circle cx="400" cy="96" r="34" fill="#c9a54e" fillOpacity="0.9" />

      {/* distant skyline */}
      <g fill="#ffffff" fillOpacity="0.06">
        <rect x="24" y="200" width="38" height="120" rx="3" />
        <rect x="68" y="170" width="30" height="150" rx="3" />
        <rect x="104" y="214" width="44" height="106" rx="3" />
        <rect x="430" y="196" width="34" height="124" rx="3" />
        <rect x="470" y="222" width="40" height="98" rx="3" />
      </g>

      {/* ground */}
      <path d="M0 330 C120 312 260 316 520 300 L520 440 L0 440 Z" fill="#0f2a52" />
      <path d="M0 360 C150 344 330 350 520 336 L520 440 L0 440 Z" fill="#071830" />

      {/* house */}
      <g>
        <rect x="236" y="214" width="196" height="112" rx="4" fill="#f4f7fb" />
        <rect x="236" y="214" width="196" height="10" fill="#d9e3f2" />
        <path d="M222 220 L334 150 L446 220 Z" fill="#1f4479" />
        <path d="M222 220 L334 150 L446 220" fill="none" stroke="#c9a54e" strokeWidth="4" strokeLinejoin="round" />
        <rect x="380" y="160" width="18" height="40" fill="#163563" />
        {/* upper window */}
        <rect x="314" y="176" width="40" height="28" rx="3" fill="#7cc4ef" />
        <path d="M334 176 V204 M314 190 H354" stroke="#f4f7fb" strokeWidth="3" />
        {/* lower windows */}
        <rect x="254" y="240" width="54" height="40" rx="3" fill="#7cc4ef" />
        <path d="M281 240 V280" stroke="#f4f7fb" strokeWidth="3" />
        <rect x="364" y="240" width="50" height="40" rx="3" fill="#7cc4ef" />
        <path d="M389 240 V280" stroke="#f4f7fb" strokeWidth="3" />
        {/* door */}
        <rect x="318" y="252" width="34" height="74" rx="3" fill="#c9a54e" />
        <circle cx="344" cy="292" r="2.5" fill="#0b2447" />
        {/* plant */}
        <circle cx="236" cy="314" r="16" fill="#1fa855" fillOpacity="0.85" />
        <circle cx="222" cy="320" r="11" fill="#178a45" />
      </g>

      {/* the path */}
      <path
        d="M30 430 C 90 400, 70 372, 150 360 S 280 352, 335 328"
        fill="none"
        stroke="#c9a54e"
        strokeOpacity="0.25"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M30 430 C 90 400, 70 372, 150 360 S 280 352, 335 328"
        fill="none"
        stroke="#e3cd94"
        strokeWidth="3"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
      {[
        [62, 410],
        [150, 360],
        [250, 348],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="9" fill="#0b2447" stroke="#c9a54e" strokeWidth="3" />
          <circle cx={x} cy={y} r="3" fill="#c9a54e" />
        </g>
      ))}
    </svg>
  );
}
