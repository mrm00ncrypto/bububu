export default function ClaudeBotAvatar({ className = '' }: { className?: string }) {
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
        <radialGradient id="clHeadGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4c1d95" />
        </radialGradient>
        <radialGradient id="clBodyGrad" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#3b0764" />
        </radialGradient>
        <filter id="clOrangeGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Headset arc */}
      <path d="M25 55 Q65 18 105 55" stroke="#ea580c" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="25" cy="58" r="7" fill="#ea580c" filter="url(#clOrangeGlow)" />
      <circle cx="105" cy="58" r="7" fill="#ea580c" filter="url(#clOrangeGlow)" />
      <circle cx="25" cy="58" r="3.5" fill="white" opacity="0.7" />
      <circle cx="105" cy="58" r="3.5" fill="white" opacity="0.7" />

      {/* Head (rounded) */}
      <ellipse cx="65" cy="78" rx="42" ry="44" fill="url(#clHeadGrad)" stroke="#a855f7" strokeWidth="2" />
      {/* Head sheen */}
      <ellipse cx="55" cy="60" rx="20" ry="12" fill="white" opacity="0.08" />

      {/* Left eye */}
      <ellipse cx="50" cy="78" rx="12" ry="10" fill="#1a0030" stroke="#ea580c" strokeWidth="1.5" />
      <ellipse cx="50" cy="79" rx="8" ry="7" fill="#ea580c" opacity="0.9" filter="url(#clOrangeGlow)" />
      <ellipse cx="50" cy="79" rx="4" ry="4" fill="#ff8c00" />
      <circle cx="53" cy="76" r="2" fill="white" opacity="0.8" />

      {/* Right eye */}
      <ellipse cx="80" cy="78" rx="12" ry="10" fill="#1a0030" stroke="#ea580c" strokeWidth="1.5" />
      <ellipse cx="80" cy="79" rx="8" ry="7" fill="#ea580c" opacity="0.9" filter="url(#clOrangeGlow)" />
      <ellipse cx="80" cy="79" rx="4" ry="4" fill="#ff8c00" />
      <circle cx="83" cy="76" r="2" fill="white" opacity="0.8" />

      {/* Pixel mouth */}
      <rect x="50" y="96" width="5" height="5" rx="1" fill="#ea580c" opacity="0.8" />
      <rect x="57" y="93" width="5" height="8" rx="1" fill="#ea580c" opacity="0.9" />
      <rect x="64" y="96" width="5" height="5" rx="1" fill="#ea580c" opacity="0.8" />
      <rect x="71" y="93" width="5" height="8" rx="1" fill="#ea580c" opacity="0.9" />

      {/* Neck */}
      <rect x="55" y="122" width="20" height="10" rx="4" fill="#4c1d95" stroke="#a855f7" strokeWidth="1" />

      {/* Body */}
      <rect x="18" y="132" width="94" height="38" rx="10" fill="url(#clBodyGrad)" stroke="#a855f7" strokeWidth="2" />

      {/* C logo on chest */}
      <path d="M75 145 Q65 141 58 148 Q65 155 75 151"
        stroke="#ea580c" strokeWidth="3" fill="none" strokeLinecap="round" filter="url(#clOrangeGlow)" />

      {/* Chest lights */}
      <circle cx="86" cy="143" r="3.5" fill="#ea580c" opacity="0.9" filter="url(#clOrangeGlow)" />
      <circle cx="94" cy="143" r="3.5" fill="#a855f7" opacity="0.7" />
      <circle cx="86" cy="152" r="3.5" fill="#a855f7" opacity="0.7" />
      <circle cx="94" cy="152" r="3.5" fill="#ea580c" opacity="0.9" filter="url(#clOrangeGlow)" />

      {/* Shoulder bolts */}
      <circle cx="22" cy="140" r="5" fill="#4c1d95" stroke="#a855f7" strokeWidth="1.5" />
      <circle cx="108" cy="140" r="5" fill="#4c1d95" stroke="#a855f7" strokeWidth="1.5" />
    </svg>
  )
}
