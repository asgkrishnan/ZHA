import React from 'react';

interface HexLedAccentProps {
  className?: string;
  opacity?: number;
}

/**
 * Subtle honeycomb hexagonal LED glow SVG motif inspired by the salon's ceiling lights.
 */
export const HexLedAccent: React.FC<HexLedAccentProps> = ({
  className = '',
  opacity = 0.28,
}) => {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={{ opacity }}
    >
      <defs>
        <filter id="hexGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="hexGold" x1="0" y1="0" x2="320" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6F3EC" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#E8CC75" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <g stroke="url(#hexGold)" strokeWidth="1.4" filter="url(#hexGlow)">
        <polygon points="80,18 124,43 124,93 80,118 36,93 36,43" />
        <polygon points="168,18 212,43 212,93 168,118 124,93 124,43" />
        <polygon points="124,93 168,118 168,168 124,193 80,168 80,118" />
        <polygon points="212,93 256,118 256,168 212,193 168,168 168,118" />
      </g>
    </svg>
  );
};
