import React from 'react';

/**
 * Architectural monochrome "A" monogram with a subtle coral-red signature wedge,
 * paired with crisp single-line Plus Jakarta Sans wordmark typography for "Ajil."
 */
export function AjilMark({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ajil A monogram"
      style={{ flexShrink: 0 }}
    >
      <rect width="64" height="64" rx="15" fill="#060606" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="13.5"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1.6"
      />
      {/* Sculpted geometric uppercase A */}
      <path
        d="M28.6 14.5H35.4L49.2 48.5H41.9L32 23.4L22.1 48.5H14.8L28.6 14.5Z"
        fill="#FFFFFF"
      />
      {/* Floating ascending coral-red crossbar blade */}
      <path d="M26.8 39.2L36.8 34.4L38.0 38.6L28.0 43.4L26.8 39.2Z" fill="#FF4D5A" />
    </svg>
  );
}

export default function AjilLogo({ size = 36, wordmarkSize = 21 }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <AjilMark size={size} />
      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontWeight: 800,
          fontSize: wordmarkSize,
          lineHeight: 1,
          letterSpacing: '-0.045em',
          color: '#FFFFFF',
          display: 'inline-flex',
          alignItems: 'baseline',
        }}
      >
        Ajil
        <span style={{ color: '#FF4D5A', marginLeft: 1 }}>.</span>
      </span>
    </div>
  );
}
