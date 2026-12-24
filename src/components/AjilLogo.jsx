import React from 'react';

/**
 * Faceted luxury Swiss-tech "A" monogram with optional slicing assembly animation
 * (one-shot on the loading screen, rhythmic loop in the profile card).
 */
export function AjilMark({ size = 38, animated = false, loop = false }) {
  const mode = loop ? 'slice-loop' : animated ? 'slice-once' : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ajil bespoke A logo"
      style={{
        flexShrink: 0,
        display: 'block',
        borderRadius: Math.round(size * 0.24),
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.55)',
      }}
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
        strokeWidth="1.5"
      />
      <path
        className={mode ? `${mode}-p1` : undefined}
        d="M28.4 15H35.4L26.8 35.6L13.2 46.8L28.4 15Z"
        fill="#FFFFFF"
      />
      <path
        className={mode ? `${mode}-p2` : undefined}
        d="M25.4 38.4L21.8 48H14.2L25.4 38.4Z"
        fill="#FFFFFF"
      />
      <path
        className={mode ? `${mode}-p3` : undefined}
        d="M36.8 16.2L45.4 34.4L37.8 37.4L33.2 26.8L36.8 16.2Z"
        fill="#FFFFFF"
      />
      <path
        className={mode ? `${mode}-p4` : undefined}
        d="M39.8 40.4L46.8 36.8L51 48H44L39.8 40.4Z"
        fill="#FFFFFF"
      />
      <path
        className={mode ? `${mode}-coral` : undefined}
        d="M23.4 48L27.8 37.8L45.8 35L23.4 48Z"
        fill="#FF4D5A"
      />
    </svg>
  );
}

export default function AjilLogo({ size = 36, wordmarkSize = 21 }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}>
      <AjilMark size={size} />
      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontWeight: 800,
          fontSize: wordmarkSize,
          lineHeight: 1,
          letterSpacing: '-0.04em',
          color: '#FFFFFF',
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        Ajil
      </span>
    </div>
  );
}
