import React from 'react';

/**
 * Displays the bespoke generated faceted monochrome + coral-red "A" logo mark
 * paired with crisp Plus Jakarta Sans "Ajil.env" wordmark typography.
 */
export function AjilMark({ size = 38 }) {
  return (
    <img
      src="/ajil-logo.png"
      alt="Ajil bespoke A logo"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        objectFit: 'cover',
        border: '1.5px solid rgba(255, 255, 255, 0.22)',
        background: '#060606',
        display: 'block',
        flexShrink: 0,
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.55)',
      }}
    />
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
          letterSpacing: '-0.045em',
          color: '#FFFFFF',
          display: 'inline-flex',
          alignItems: 'baseline',
        }}
      >
        Ajil
        <span
          style={{
            color: '#FF4D5A',
            fontWeight: 800,
            letterSpacing: '-0.03em',
          }}
        >
          .env
        </span>
      </span>
    </div>
  );
}
