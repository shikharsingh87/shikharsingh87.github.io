/** Unique Obsidian + Amber inline SVG artwork per project index/theme. */
export function CaseArtwork({ index }: { index: number }) {
  const variant = index % 6;

  if (variant === 0) {
    return (
      <svg viewBox="0 0 240 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="art0" cx="70%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="240" height="220" fill="url(#art0)" />
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
          <line x1="20" y1="60" x2="220" y2="60" />
          <line x1="20" y1="110" x2="220" y2="110" />
          <line x1="20" y1="160" x2="220" y2="160" />
          <line x1="70" y1="20" x2="70" y2="200" />
          <line x1="120" y1="20" x2="120" y2="200" />
          <line x1="170" y1="20" x2="170" y2="200" />
        </g>
        <circle cx="120" cy="110" r="46" fill="none" stroke="rgba(245,158,11,0.45)" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="120" cy="110" r="22" fill="rgba(245,158,11,0.12)" stroke="#F59E0B" strokeWidth="1.5" />
        <circle cx="120" cy="64" r="5" fill="#F59E0B" />
        <circle cx="166" cy="110" r="5" fill="#FB923C" />
        <circle cx="120" cy="156" r="4" fill="#F4F4F5" fillOpacity="0.7" />
        <circle cx="74" cy="110" r="4" fill="#F4F4F5" fillOpacity="0.7" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 240 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="art1" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d="M10 175 L55 150 L95 162 L138 108 L178 122 L230 58 L230 220 L10 220 Z" fill="url(#art1)" />
        <polyline points="10,175 55,150 95,162 138,108 178,122 230,58" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="55" cy="150" r="4" fill="#08080A" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="138" cy="108" r="5" fill="#F59E0B" />
        <circle cx="230" cy="58" r="4" fill="#FB923C" />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 240 220" className="h-full w-full" aria-hidden="true">
        <g stroke="rgba(245,158,11,0.45)" strokeWidth="1.5" fill="none">
          <path d="M40 70 H95 V110 H145 V150 H200" />
          <path d="M40 150 H110 V70 H200" stroke="rgba(255,255,255,0.16)" />
        </g>
        <rect x="28" y="58" width="24" height="24" rx="6" fill="rgba(245,158,11,0.16)" stroke="#F59E0B" />
        <rect x="83" y="98" width="24" height="24" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)" />
        <rect x="133" y="138" width="24" height="24" rx="6" fill="rgba(245,158,11,0.22)" stroke="#FB923C" />
        <rect x="188" y="138" width="24" height="24" rx="6" fill="#F59E0B" />
      </svg>
    );
  }

  if (variant === 3) {
    return (
      <svg viewBox="0 0 240 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="art3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FB923C" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#08080A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="120" cy="110" r="85" fill="url(#art3)" />
        <polygon points="120,46 172,78 172,142 120,174 68,142 68,78" fill="none" stroke="rgba(245,158,11,0.5)" strokeWidth="1.3" />
        <polygon points="120,70 152,90 152,130 120,150 88,130 88,90" fill="rgba(245,158,11,0.12)" stroke="#FB923C" strokeWidth="1.3" />
        <circle cx="120" cy="110" r="7" fill="#F59E0B" />
      </svg>
    );
  }

  if (variant === 4) {
    return (
      <svg viewBox="0 0 240 220" className="h-full w-full" aria-hidden="true">
        <rect x="44" y="54" width="70" height="50" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" />
        <rect x="126" y="54" width="70" height="50" rx="10" fill="rgba(245,158,11,0.14)" stroke="#F59E0B" />
        <rect x="44" y="116" width="152" height="50" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(251,146,60,0.45)" />
        <circle cx="64" cy="141" r="6" fill="#F59E0B" />
        <line x1="82" y1="141" x2="168" y2="141" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 220" className="h-full w-full" aria-hidden="true">
      <rect x="64" y="42" width="112" height="136" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" />
      <line x1="84" y1="74" x2="156" y2="74" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
      <line x1="84" y1="96" x2="142" y2="96" stroke="rgba(255,255,255,0.16)" strokeWidth="2" strokeLinecap="round" />
      <line x1="52" y1="114" x2="188" y2="114" stroke="#F59E0B" strokeWidth="2" />
      <line x1="84" y1="136" x2="150" y2="136" stroke="rgba(245,158,11,0.5)" strokeWidth="2" strokeLinecap="round" />
      <line x1="84" y1="154" x2="128" y2="154" stroke="rgba(255,255,255,0.14)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
