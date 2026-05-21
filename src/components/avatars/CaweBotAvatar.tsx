export default function CaweBotAvatar({ className = '' }: { className?: string }) {
  return (
    <svg
      width="130"
      height="170"
      viewBox="0 0 130 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <filter id="cBlueGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="cAntennaTip" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00f5ff" />
          <stop offset="100%" stopColor="#0080ff" />
        </radialGradient>
      </defs>

      {/* Antenna */}
      <line x1="65" y1="12" x2="65" y2="32" stroke="#00f5ff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="65" cy="8" r="6" fill="url(#cAntennaTip)" filter="url(#cBlueGlow)" />
      <circle cx="65" cy="8" r="3" fill="white" opacity="0.8" />

      {/* Head */}
      <rect x="22" y="32" width="86" height="72" rx="12" fill="#0d1f3c" stroke="#00f5ff" strokeWidth="2" />
      {/* Head sheen */}
      <rect x="26" y="36" width="78" height="10" rx="5" fill="#1a3a6b" opacity="0.6" />

      {/* Eye left */}
      <rect x="32" y="52" width="26" height="20" rx="4" fill="#001133" stroke="#00f5ff" strokeWidth="1.5" />
      <rect x="36" y="56" width="18" height="12" rx="2" fill="#00f5ff" opacity="0.9" filter="url(#cBlueGlow)" />
      <rect x="40" y="59" width="10" height="6" rx="1" fill="white" opacity="0.7" />

      {/* Eye right */}
      <rect x="72" y="52" width="26" height="20" rx="4" fill="#001133" stroke="#00f5ff" strokeWidth="1.5" />
      <rect x="76" y="56" width="18" height="12" rx="2" fill="#00f5ff" opacity="0.9" filter="url(#cBlueGlow)" />
      <rect x="80" y="59" width="10" height="6" rx="1" fill="white" opacity="0.7" />

      {/* Mouth panel */}
      <rect x="36" y="82" width="58" height="14" rx="4" fill="#001133" stroke="#00a8cc" strokeWidth="1" />
      {/* Mouth pixel grid */}
      {[40, 47, 54, 61, 68, 75, 82].map((x, i) => (
        <rect key={i} x={x} y="86" width="5" height="6" rx="1"
          fill="#00f5ff" opacity={i % 2 === 0 ? 0.9 : 0.3} />
      ))}

      {/* Neck */}
      <rect x="55" y="104" width="20" height="10" rx="4" fill="#0d1f3c" stroke="#00f5ff" strokeWidth="1" />

      {/* Body */}
      <rect x="18" y="114" width="94" height="56" rx="10" fill="#0d1f3c" stroke="#00f5ff" strokeWidth="2" />

      {/* Chest panel */}
      <rect x="30" y="122" width="70" height="36" rx="6" fill="#001133" stroke="#00a8cc" strokeWidth="1" />

      {/* CAWE label */}
      <text x="65" y="136" textAnchor="middle" fontSize="9" fill="#00f5ff"
        fontFamily="monospace" letterSpacing="3" filter="url(#cBlueGlow)">CAWE</text>

      {/* Chest indicator lights */}
      <circle cx="40" cy="148" r="4" fill="#00f5ff" opacity="0.9" filter="url(#cBlueGlow)" />
      <circle cx="52" cy="148" r="4" fill="#0080ff" opacity="0.7" />
      <circle cx="64" cy="148" r="4" fill="#00f5ff" opacity="0.9" filter="url(#cBlueGlow)" />
      <circle cx="76" cy="148" r="4" fill="#0040cc" opacity="0.5" />
      <circle cx="88" cy="148" r="4" fill="#00f5ff" opacity="0.9" filter="url(#cBlueGlow)" />

      {/* Shoulder bolts */}
      <circle cx="22" cy="122" r="5" fill="#0d1f3c" stroke="#00f5ff" strokeWidth="1.5" />
      <circle cx="108" cy="122" r="5" fill="#0d1f3c" stroke="#00f5ff" strokeWidth="1.5" />
    </svg>
  )
}
