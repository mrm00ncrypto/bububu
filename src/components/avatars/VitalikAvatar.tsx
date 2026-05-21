export default function VitalikAvatar({ className = '' }: { className?: string }) {
  return (
    <svg
      width="180"
      height="220"
      viewBox="0 0 180 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="vGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b44fff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#b44fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="faceBg" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffe8d0" />
          <stop offset="100%" stopColor="#f5c89a" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glow aura */}
      <ellipse cx="90" cy="130" rx="80" ry="90" fill="url(#vGlow)" />

      {/* Body / shirt */}
      <rect x="45" y="155" width="90" height="65" rx="14" fill="#1a1a3e" />
      {/* ETH diamond on shirt */}
      <g transform="translate(74, 165)" filter="url(#glow)">
        <polygon points="16,0 32,18 16,24 0,18" fill="#00f5ff" opacity="0.9" />
        <polygon points="16,28 32,20 16,38 0,20" fill="#00b8cc" opacity="0.9" />
        <line x1="16" y1="0" x2="16" y2="38" stroke="#ffffff" strokeWidth="0.5" opacity="0.4" />
      </g>
      {/* Shirt collar */}
      <path d="M75 155 L90 168 L105 155" fill="#2a2a5e" />

      {/* Neck */}
      <rect x="80" y="148" width="20" height="12" rx="4" fill="#f5c89a" />

      {/* Head */}
      <ellipse cx="90" cy="110" rx="48" ry="52" fill="url(#faceBg)" />

      {/* Hair - dark navy swept upward */}
      <ellipse cx="90" cy="72" rx="48" ry="28" fill="#1a1a3e" />
      <path d="M42 95 Q38 70 55 58 Q70 48 90 50 Q110 48 125 58 Q142 70 138 95" fill="#1a1a3e" />
      {/* Hair highlights */}
      <path d="M60 60 Q70 52 80 58" stroke="#3a3a6e" strokeWidth="2" fill="none" />
      <path d="M70 55 Q82 48 92 53" stroke="#3a3a6e" strokeWidth="1.5" fill="none" />

      {/* Left ear */}
      <ellipse cx="42" cy="112" rx="7" ry="10" fill="#f5c89a" />
      <ellipse cx="42" cy="112" rx="4" ry="6" fill="#e8b08a" />
      {/* Right ear */}
      <ellipse cx="138" cy="112" rx="7" ry="10" fill="#f5c89a" />
      <ellipse cx="138" cy="112" rx="4" ry="6" fill="#e8b08a" />

      {/* Left eye */}
      <ellipse cx="72" cy="108" rx="14" ry="16" fill="white" />
      <ellipse cx="72" cy="110" rx="10" ry="11" fill="#4a6bff" />
      <ellipse cx="72" cy="110" rx="7" ry="8" fill="#1a2a80" />
      <ellipse cx="72" cy="110" rx="4" ry="4" fill="#050d30" />
      <circle cx="76" cy="106" r="2.5" fill="white" />
      <circle cx="68" cy="108" r="1" fill="white" opacity="0.6" />
      {/* Left eyelash */}
      <path d="M60 102 Q64 98 70 100" stroke="#1a1a3e" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Right eye */}
      <ellipse cx="108" cy="108" rx="14" ry="16" fill="white" />
      <ellipse cx="108" cy="110" rx="10" ry="11" fill="#4a6bff" />
      <ellipse cx="108" cy="110" rx="7" ry="8" fill="#1a2a80" />
      <ellipse cx="108" cy="110" rx="4" ry="4" fill="#050d30" />
      <circle cx="112" cy="106" r="2.5" fill="white" />
      <circle cx="104" cy="108" r="1" fill="white" opacity="0.6" />
      {/* Right eyelash */}
      <path d="M120 102 Q116 98 110 100" stroke="#1a1a3e" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <path d="M88 118 Q90 124 92 118" stroke="#d4916a" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Smile */}
      <path d="M78 132 Q90 142 102 132" stroke="#c0785a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M80 132 Q90 138 100 132" fill="#ffb0a0" opacity="0.4" />

      {/* Cheek blush */}
      <ellipse cx="63" cy="122" rx="9" ry="5" fill="#ff9999" opacity="0.25" />
      <ellipse cx="117" cy="122" rx="9" ry="5" fill="#ff9999" opacity="0.25" />

      {/* Floating Ξ symbol */}
      <text x="150" y="80" fontSize="22" fill="#b44fff" opacity="0.6" filter="url(#glow)">Ξ</text>
    </svg>
  )
}
