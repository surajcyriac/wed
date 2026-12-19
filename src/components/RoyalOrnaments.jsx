import React from 'react'

export function GaneshEmblem({ className = 'w-20 h-20' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lord Ganesh Emblem"
    >
      <defs>
        <linearGradient id="goldEmblem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0BC" />
          <stop offset="45%" stopColor="#DFBC68" />
          <stop offset="100%" stopColor="#A37B2C" />
        </linearGradient>
      </defs>
      {/* Outer scalloped aura */}
      <circle cx="60" cy="60" r="54" stroke="url(#goldEmblem)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
      <circle cx="60" cy="60" r="47" stroke="url(#goldEmblem)" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="42" stroke="url(#goldEmblem)" strokeWidth="0.7" opacity="0.6" />
      {/* Crown (Mukut) */}
      <path
        d="M50 35 C52 24, 68 24, 70 35"
        stroke="url(#goldEmblem)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M54 27 C57 19, 63 19, 66 27"
        stroke="url(#goldEmblem)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="60" cy="20" r="2.2" fill="url(#goldEmblem)" />
      {/* Tilak */}
      <path d="M57 38 Q60 42 63 38" stroke="url(#goldEmblem)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="60" cy="43" r="1.4" fill="url(#goldEmblem)" />
      {/* Left & Right Ears */}
      <path
        d="M46 42 C32 40, 29 58, 39 66 C43 69, 46 65, 47 60"
        stroke="url(#goldEmblem)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M74 42 C88 40, 91 58, 81 66 C77 69, 74 65, 73 60"
        stroke="url(#goldEmblem)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Forehead & Graceful Curved Trunk */}
      <path
        d="M46 42 C48 34, 72 34, 74 42 C74 52, 68 56, 65 62 C63 67, 63 75, 57 79 C52 82, 47 78, 49 73 C51 69, 55 71, 54 74"
        stroke="url(#goldEmblem)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Eyes */}
      <path d="M51 49 Q53.5 47 56 49" stroke="url(#goldEmblem)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M64 49 Q66.5 47 69 49" stroke="url(#goldEmblem)" strokeWidth="1.6" strokeLinecap="round" />
      {/* Base Lotus */}
      <path
        d="M40 86 Q60 94 80 86"
        stroke="url(#goldEmblem)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M48 90 Q60 99 72 90"
        stroke="url(#goldEmblem)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  )
}

export function MarigoldToran() {
  const swags = Array.from({ length: 8 })
  return (
    <div
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      className="fixed top-0 left-0 right-0 z-30 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Top gilded trim */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#8A621A] via-[#F4E0A3] to-[#8A621A] shadow-sm" />
      <div className="flex justify-center w-full animate-toran">
        <svg
          viewBox="0 0 1200 66"
          className="w-full min-w-[760px] max-w-[1440px] h-[44px] sm:h-[54px] drop-shadow-[0_4px_8px_rgba(58,7,18,0.22)]"
          preserveAspectRatio="none"
        >
          <defs>
            <radialGradient id="marigoldBright" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#FFD84D" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
            <radialGradient id="marigoldDeep" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="60%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </radialGradient>
            <linearGradient id="mangoLeaf" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2D6A4F" />
              <stop offset="100%" stopColor="#1B4332" />
            </linearGradient>
          </defs>

          {swags.map((_, i) => {
            const x0 = i * 150
            const xm = x0 + 75
            const x1 = x0 + 150
            return (
              <g key={i}>
                {/* Braided gold swag cord */}
                <path
                  d={`M ${x0} 4 Q ${xm} 42 ${x1} 4`}
                  stroke="#DFBC68"
                  strokeWidth="2.5"
                  fill="none"
                />
                {/* Mango leaves tucked along swag */}
                <path
                  d={`M ${x0 + 28} 16 Q ${x0 + 20} 32 ${x0 + 30} 40 Q ${x0 + 38} 30 ${x0 + 32} 16 Z`}
                  fill="url(#mangoLeaf)"
                />
                <path
                  d={`M ${x1 - 28} 16 Q ${x1 - 20} 32 ${x1 - 30} 40 Q ${x1 - 38} 30 ${x1 - 32} 16 Z`}
                  fill="url(#mangoLeaf)"
                />
                <path
                  d={`M ${xm} 25 Q ${xm - 7} 43 ${xm} 52 Q ${xm + 7} 43 ${xm} 25 Z`}
                  fill="url(#mangoLeaf)"
                />
                {/* Marigold blooms along the curve */}
                <circle cx={x0 + 16} cy={12} r="9" fill="url(#marigoldBright)" />
                <circle cx={x0 + 44} cy={22} r="10" fill="url(#marigoldDeep)" />
                <circle cx={xm} cy={26} r="11.5" fill="url(#marigoldBright)" />
                <circle cx={x1 - 44} cy={22} r="10" fill="url(#marigoldDeep)" />
                <circle cx={x1 - 16} cy={12} r="9" fill="url(#marigoldBright)" />
                {/* Hanging gold bead tassel at center of swag */}
                <line x1={xm} y1={37} x2={xm} y2={52} stroke="#DFBC68" strokeWidth="1.4" />
                <circle cx={xm} cy={55} r="3.2" fill="#F4E0A3" stroke="#9A7428" strokeWidth="0.8" />
                {/* Top junction marigold */}
                <circle cx={x0} cy={8} r="10.5" fill="url(#marigoldDeep)" />
              </g>
            )
          })}
          <circle cx="1200" cy="8" r="10.5" fill="url(#marigoldDeep)" />
        </svg>
      </div>
    </div>
  )
}

export function PaperFlowerCorner({ position = 'tl', className = '' }) {
  const posClasses = {
    tl: 'top-2 -left-8 rotate-12',
    tr: 'top-2 -right-8 -rotate-12 scale-x-[-1]',
    bl: '-bottom-6 -left-8 -rotate-12 scale-y-[-1]',
    br: '-bottom-6 -right-8 rotate-12 scale-[-1]',
  }

  return (
    <svg
      viewBox="0 0 140 140"
      className={`pointer-events-none select-none absolute w-24 h-24 sm:w-36 sm:h-36 opacity-70 ${posClasses[position]} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="blushPetal" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FDF2F4" />
          <stop offset="60%" stopColor="#F4C7CE" />
          <stop offset="100%" stopColor="#E19AA6" />
        </radialGradient>
        <radialGradient id="innerPetal" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FFF7F8" />
          <stop offset="100%" stopColor="#ECAAB5" />
        </radialGradient>
      </defs>
      {/* Subtle gold leaves */}
      <path d="M70 70 Q115 35 130 58 Q105 82 70 70 Z" fill="#DFBC68" opacity="0.35" />
      <path d="M70 70 Q35 115 58 130 Q82 105 70 70 Z" fill="#DFBC68" opacity="0.35" />
      {/* Outer paper petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="70"
          cy="34"
          rx="16"
          ry="28"
          fill="url(#blushPetal)"
          stroke="#E5B0B9"
          strokeWidth="0.6"
          transform={`rotate(${deg} 70 70)`}
        />
      ))}
      {/* Inner rotated paper petals */}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
        <ellipse
          key={deg}
          cx="70"
          cy="45"
          rx="11"
          ry="19"
          fill="url(#innerPetal)"
          transform={`rotate(${deg} 70 70)`}
        />
      ))}
      {/* Golden stamen center */}
      <circle cx="70" cy="70" r="11" fill="#C9A14A" />
      <circle cx="70" cy="70" r="6" fill="#F4E0A3" />
    </svg>
  )
}

export function GoldDivider({ className = 'my-5' }) {
  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-[240px] mx-auto ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C9A14A]/70 to-[#C9A14A]" />
      <svg viewBox="0 0 36 18" className="w-8 h-4 text-[#C9A14A] shrink-0" fill="none">
        <path d="M18 1 L24 9 L18 17 L12 9 Z" fill="currentColor" opacity="0.85" />
        <circle cx="5" cy="9" r="2" fill="currentColor" opacity="0.6" />
        <circle cx="31" cy="9" r="2" fill="currentColor" opacity="0.6" />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C9A14A]/70 to-[#C9A14A]" />
    </div>
  )
}

export function MandalaWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="0.9">
        <circle cx="200" cy="200" r="185" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="160" />
        <circle cx="200" cy="200" r="120" strokeDasharray="2 4" />
        <circle cx="200" cy="200" r="78" />
        {Array.from({ length: 16 }).map((_, i) => {
          const deg = i * 22.5
          return (
            <g key={i} transform={`rotate(${deg} 200 200)`}>
              <path d="M200 40 Q218 85 200 122 Q182 85 200 40 Z" />
              <path d="M200 122 Q210 150 200 175 Q190 150 200 122 Z" opacity="0.7" />
              <circle cx="200" cy="24" r="3" fill="currentColor" />
            </g>
          )
        })}
      </g>
    </svg>
  )
}

export function FestivityArtwork({ type }) {
  switch (type) {
    case 'mehendi':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20" fill="none">
          <circle cx="60" cy="60" r="52" fill="#E8F3EC" stroke="#C9A14A" strokeWidth="1.2" />
          {/* Ornate Paisley / Henna motif */}
          <path
            d="M60 24 C82 28, 88 54, 76 74 C66 90, 44 92, 38 78 C32 64, 42 50, 52 46 C59 43, 62 34, 60 24 Z"
            fill="#1E6B42"
            fillOpacity="0.14"
            stroke="#1E6B42"
            strokeWidth="2"
          />
          <path
            d="M58 38 C70 43, 73 59, 65 70 C58 79, 47 79, 46 70 C45 62, 52 57, 57 54"
            stroke="#C9A14A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="57" cy="66" r="4" fill="#1E6B42" />
          <circle cx="66" cy="48" r="2.2" fill="#C9A14A" />
          <circle cx="48" cy="84" r="2" fill="#C9A14A" />
          <circle cx="78" cy="42" r="2" fill="#1E6B42" />
        </svg>
      )
    case 'haldi':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20" fill="none">
          <circle cx="60" cy="60" r="52" fill="#FFF6D6" stroke="#C9A14A" strokeWidth="1.2" />
          {/* Marigold & Brass Haldi Urli */}
          <path
            d="M30 64 Q60 96 90 64 Z"
            fill="#C9A14A"
            fillOpacity="0.28"
            stroke="#A37B2C"
            strokeWidth="2"
          />
          <ellipse cx="60" cy="64" rx="30" ry="7" fill="#F4B400" stroke="#A37B2C" strokeWidth="1.6" />
          {/* Marigold blooms floating */}
          <circle cx="46" cy="54" r="8" fill="#F59E0B" />
          <circle cx="46" cy="54" r="4" fill="#FDE047" />
          <circle cx="62" cy="48" r="10" fill="#EA580C" />
          <circle cx="62" cy="48" r="5" fill="#FACC15" />
          <circle cx="76" cy="55" r="7.5" fill="#F59E0B" />
          <circle cx="76" cy="55" r="3.5" fill="#FDE047" />
          {/* Sparkle rays */}
          <path d="M60 25 V32 M42 32 L46 37 M78 32 L74 37" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'sangeet':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20" fill="none">
          <circle cx="60" cy="60" r="52" fill="#F7E5E8" stroke="#C9A14A" strokeWidth="1.2" />
          {/* Musical notes & celebratory chandelier sparkles */}
          <path
            d="M46 78 V40 L78 33 V70"
            stroke="#520B1A"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M46 49 L78 42" stroke="#C9A14A" strokeWidth="2" />
          <ellipse cx="40" cy="78" rx="8" ry="6" fill="#520B1A" />
          <ellipse cx="72" cy="70" rx="8" ry="6" fill="#520B1A" />
          <path d="M88 32 L90 38 L96 40 L90 42 L88 48 L86 42 L80 40 L86 38 Z" fill="#C9A14A" />
          <path d="M32 42 L33.5 46 L37.5 47.5 L33.5 49 L32 53 L30.5 49 L26.5 47.5 L30.5 46 Z" fill="#C9A14A" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20" fill="none">
          <circle cx="60" cy="60" r="52" fill="#FBF0DE" stroke="#C9A14A" strokeWidth="1.2" />
          {/* Sacred Kalash with mango leaves & coconut */}
          <path d="M60 44 Q42 26 35 38 Q48 46 60 44 Z" fill="#1E6B42" opacity="0.8" />
          <path d="M60 44 Q78 26 85 38 Q72 46 60 44 Z" fill="#1E6B42" opacity="0.8" />
          <circle cx="60" cy="39" r="9" fill="#8C4A27" stroke="#C9A14A" strokeWidth="1.4" />
          <path
            d="M46 48 H74 L70 55 C82 62, 82 82, 68 88 H52 C38 82, 38 62, 50 55 Z"
            fill="#520B1A"
            fillOpacity="0.14"
            stroke="#520B1A"
            strokeWidth="2"
          />
          <path d="M44 68 Q60 76 76 68" stroke="#C9A14A" strokeWidth="2" />
          <circle cx="60" cy="66" r="3" fill="#C9A14A" />
        </svg>
      )
  }
}
