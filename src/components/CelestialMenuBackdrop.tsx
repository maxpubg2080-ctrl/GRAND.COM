import React from 'react';

interface CelestialMenuBackdropProps {
  className?: string;
  variant?: 'header' | 'modal' | 'contact';
}

const CONTACT_STARS = [
  { cx: 6, cy: 12, r: 1.4, tone: 'gold' },
  { cx: 14, cy: 26, r: 1.1, tone: 'white' },
  { cx: 22, cy: 8, r: 1.7, tone: 'white' },
  { cx: 31, cy: 19, r: 1.2, tone: 'gold' },
  { cx: 42, cy: 10, r: 1.3, tone: 'white' },
  { cx: 52, cy: 22, r: 1.6, tone: 'gold' },
  { cx: 63, cy: 9, r: 1.2, tone: 'white' },
  { cx: 74, cy: 17, r: 1.8, tone: 'gold' },
  { cx: 85, cy: 11, r: 1.2, tone: 'white' },
  { cx: 93, cy: 24, r: 1.5, tone: 'white' },
  { cx: 9, cy: 56, r: 1.3, tone: 'white' },
  { cx: 18, cy: 74, r: 1.6, tone: 'gold' },
  { cx: 29, cy: 62, r: 1.1, tone: 'white' },
  { cx: 44, cy: 82, r: 1.4, tone: 'gold' },
  { cx: 58, cy: 68, r: 1.2, tone: 'white' },
  { cx: 71, cy: 86, r: 1.6, tone: 'white' },
  { cx: 83, cy: 72, r: 1.3, tone: 'gold' },
  { cx: 94, cy: 60, r: 1.5, tone: 'white' },
] as const;

/**
 * Evening / Celestial Night-Sky & Space backdrop:
 * - 'header' / 'modal': refined midnight indigo starlight field with golden orbital arc
 * - 'contact': dual-theme space cosmos (crisp light-mode celestial sapphire/gold stars + deep dark-mode starfield nebula)
 */
export const CelestialMenuBackdrop: React.FC<CelestialMenuBackdropProps> = ({
  className = '',
  variant = 'header',
}) => {
  if (variant === 'contact') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Light-mode elevated celestial dawn / sapphire canvas vs Dark-mode deep cosmic night sky */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#EDF4FC] via-[#E5EFFB] to-[#DDEAF8] dark:from-[#030916] dark:via-[#07152D] dark:to-[#040C1C]"
        />

        {/* Ambient celestial glow pockets */}
        <div
          className="absolute -top-28 start-[12%] h-96 w-96 rounded-full opacity-50 dark:opacity-100"
          style={{
            background:
              'radial-gradient(circle, rgba(3, 147, 210, 0.16) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-24 end-[8%] h-96 w-96 rounded-full opacity-50 dark:opacity-100"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 175, 97, 0.18) 0%, transparent 70%)',
          }}
        />

        {/* Constellation geometry & starfield */}
        <svg
          viewBox="0 0 1000 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          {/* Large celestial orbital rings */}
          <ellipse
            cx="500"
            cy="310"
            rx="460"
            ry="180"
            fill="none"
            className="stroke-[#0393D2]/20 dark:stroke-[#38BDF8]/20"
            strokeWidth="1"
            transform="rotate(-7 500 310)"
          />
          <ellipse
            cx="520"
            cy="300"
            rx="340"
            ry="120"
            fill="none"
            className="stroke-[#B68934]/20 dark:stroke-[#E3C27A]/25"
            strokeWidth="0.9"
            strokeDasharray="4 6"
            transform="rotate(5 520 300)"
          />

          {/* Constellation lines */}
          <polyline
            points="60,72 220,48 310,114 520,132 740,102 930,144"
            fill="none"
            className="stroke-[#0B396B]/18 dark:stroke-[#93C5FD]/22"
            strokeWidth="0.85"
          />
          <polyline
            points="90,336 180,444 290,372 440,492 710,516 830,432"
            fill="none"
            className="stroke-[#B68934]/22 dark:stroke-[#E3C27A]/22"
            strokeWidth="0.85"
          />

          {/* Decorative crescent moon in upper corner */}
          <path
            d="M882 58 A22 22 0 1 0 906 88 A17 17 0 1 1 882 58 Z"
            className="fill-[#B68934]/45 dark:fill-[#E3C27A]/70"
          />

          {/* Starfield nodes visible in both Light & Dark themes */}
          {CONTACT_STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.cx * 10}
              cy={star.cy * 6}
              r={star.r * 1.4}
              className={
                star.tone === 'gold'
                  ? 'fill-[#B68934]/65 dark:fill-[#E3C27A]/85'
                  : 'fill-[#164E8A]/45 dark:fill-white/80'
              }
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Midnight sky twilight gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 140% at 15% 0%, rgba(14, 52, 102, 0.65) 0%, rgba(7, 19, 38, 0.92) 55%, rgba(4, 11, 24, 0.98) 100%)',
        }}
      />

      {/* Soft celestial horizon arc & subtle starlight */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-80"
      >
        <defs>
          <radialGradient id="celestialGlowLeft" cx="18%" cy="20%" r="45%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="celestialGlowRight" cx="84%" cy="30%" r="40%">
            <stop offset="0%" stopColor="#E3C27A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#E3C27A" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="160" fill="url(#celestialGlowLeft)" />
        <rect width="1440" height="160" fill="url(#celestialGlowRight)" />

        {/* Orbital celestial curves */}
        <path
          d="M-80 132 Q 420 12, 920 88 T 1520 48"
          fill="none"
          stroke="#E3C27A"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <path
          d="M-40 96 Q 680 156, 1480 28"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.12"
          strokeWidth="0.9"
        />

        {/* Fine constellation lines */}
        <polyline
          points="190,34 265,58 340,26 420,46"
          fill="none"
          stroke="#93C5FD"
          strokeOpacity="0.18"
          strokeWidth="0.7"
        />
        <polyline
          points="1040,42 1110,20 1185,54 1260,30"
          fill="none"
          stroke="#E3C27A"
          strokeOpacity="0.2"
          strokeWidth="0.7"
        />

        {/* Subtle crisp star dots */}
        <circle cx="96" cy="28" r="1.1" fill="#FFFFFF" fillOpacity="0.6" />
        <circle cx="190" cy="34" r="1.4" fill="#E3C27A" fillOpacity="0.75" />
        <circle cx="265" cy="58" r="1" fill="#FFFFFF" fillOpacity="0.45" />
        <circle cx="340" cy="26" r="1.2" fill="#93C5FD" fillOpacity="0.7" />
        <circle cx="420" cy="46" r="1" fill="#FFFFFF" fillOpacity="0.5" />
        <circle cx="560" cy="22" r="1.3" fill="#FFFFFF" fillOpacity="0.55" />
        <circle cx="670" cy="48" r="0.9" fill="#E3C27A" fillOpacity="0.65" />
        <circle cx="790" cy="28" r="1.1" fill="#FFFFFF" fillOpacity="0.5" />
        <circle cx="910" cy="52" r="1.2" fill="#38BDF8" fillOpacity="0.6" />
        <circle cx="1040" cy="42" r="1.3" fill="#FFFFFF" fillOpacity="0.65" />
        <circle cx="1110" cy="20" r="1.5" fill="#E3C27A" fillOpacity="0.8" />
        <circle cx="1185" cy="54" r="1.1" fill="#FFFFFF" fillOpacity="0.55" />
        <circle cx="1260" cy="30" r="1.2" fill="#FFFFFF" fillOpacity="0.65" />
        <circle cx="1365" cy="46" r="1.4" fill="#93C5FD" fillOpacity="0.7" />
      </svg>
    </div>
  );
};
