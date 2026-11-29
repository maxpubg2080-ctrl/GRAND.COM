import React from 'react';

const DEEP_SPACE_STARS = [
  { x: 4, y: 7, r: 1.3, tone: 'white' },
  { x: 11, y: 18, r: 1.7, tone: 'gold' },
  { x: 19, y: 11, r: 1.1, tone: 'blue' },
  { x: 27, y: 26, r: 1.4, tone: 'white' },
  { x: 35, y: 9, r: 1.6, tone: 'gold' },
  { x: 44, y: 21, r: 1.1, tone: 'white' },
  { x: 54, y: 12, r: 1.5, tone: 'blue' },
  { x: 63, y: 29, r: 1.2, tone: 'white' },
  { x: 72, y: 14, r: 1.8, tone: 'gold' },
  { x: 82, y: 22, r: 1.2, tone: 'white' },
  { x: 91, y: 10, r: 1.5, tone: 'blue' },
  { x: 96, y: 31, r: 1.3, tone: 'white' },
  { x: 7, y: 44, r: 1.4, tone: 'blue' },
  { x: 16, y: 58, r: 1.2, tone: 'white' },
  { x: 25, y: 49, r: 1.7, tone: 'gold' },
  { x: 38, y: 63, r: 1.1, tone: 'white' },
  { x: 49, y: 51, r: 1.5, tone: 'blue' },
  { x: 61, y: 67, r: 1.4, tone: 'gold' },
  { x: 74, y: 55, r: 1.2, tone: 'white' },
  { x: 86, y: 46, r: 1.6, tone: 'blue' },
  { x: 93, y: 62, r: 1.3, tone: 'white' },
  { x: 9, y: 79, r: 1.6, tone: 'gold' },
  { x: 22, y: 88, r: 1.2, tone: 'white' },
  { x: 34, y: 81, r: 1.4, tone: 'blue' },
  { x: 47, y: 91, r: 1.1, tone: 'white' },
  { x: 59, y: 83, r: 1.7, tone: 'gold' },
  { x: 71, y: 92, r: 1.3, tone: 'white' },
  { x: 84, y: 80, r: 1.5, tone: 'blue' },
  { x: 94, y: 89, r: 1.4, tone: 'gold' },
] as const;

/**
 * Full-viewport Cosmic / Fazo backdrop displayed across the page when Space mode is selected.
 */
export const SpaceThemeBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      data-testid="space-theme-backdrop"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030816]"
    >
      {/* Subtle deep-space nebulae */}
      <div
        className="absolute -top-32 start-[8%] h-[420px] w-[420px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(3, 147, 210, 0.22) 0%, rgba(15, 23, 42, 0) 72%)',
        }}
      />
      <div
        className="absolute top-[38%] end-[6%] h-[460px] w-[460px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(197, 155, 72, 0.16) 0%, rgba(3, 8, 22, 0) 72%)',
        }}
      />
      <div
        className="absolute bottom-0 start-[28%] h-[380px] w-[520px] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(3, 8, 22, 0) 75%)',
        }}
      />

      {/* Constellation lines & crisp starfield */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <ellipse
          cx="720"
          cy="450"
          rx="620"
          ry="240"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.12"
          strokeWidth="1"
          transform="rotate(-9 720 450)"
        />
        <ellipse
          cx="720"
          cy="470"
          rx="440"
          ry="160"
          fill="none"
          stroke="#E3C27A"
          strokeOpacity="0.14"
          strokeWidth="0.9"
          strokeDasharray="5 7"
          transform="rotate(7 720 470)"
        />

        <polyline
          points="158,162 273,99 388,234 504,81 777,108 1036,126"
          fill="none"
          stroke="#93C5FD"
          strokeOpacity="0.14"
          strokeWidth="0.8"
        />
        <polyline
          points="230,522 360,441 547,567 705,459 878,603 1065,495"
          fill="none"
          stroke="#E3C27A"
          strokeOpacity="0.14"
          strokeWidth="0.8"
        />

        {DEEP_SPACE_STARS.map((star, idx) => (
          <circle
            key={idx}
            cx={star.x * 14.4}
            cy={star.y * 9}
            r={star.r * 1.2}
            fill={
              star.tone === 'gold'
                ? '#E3C27A'
                : star.tone === 'blue'
                ? '#7DD3FC'
                : '#FFFFFF'
            }
            fillOpacity={star.tone === 'white' ? 0.72 : 0.85}
          />
        ))}
      </svg>
    </div>
  );
};
